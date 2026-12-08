import { describe, it, expect, beforeEach, vi } from "vitest";

// Deterministic provider/key resolution: model id "provider:variant" → provider.
// "nokey:*" simulates a provider with no configured API key.
//
// Keys live in ai-keys.ts (server-only), separate from the model catalog, so
// they need their own mock — the catalog is importable from client components
// and the keys deliberately are not.
vi.mock("@/shared/config/ai-keys", () => ({
  getApiKey: (provider: string) => (provider === "nokey" ? "" : "test-key"),
}));

vi.mock("@/shared/config/ai-models", () => ({
  getModelProvider: (model: string) => model.split(":")[0],
  resolveModelId: (model: string) => model,
  AI_TASKS: {
    "wsi-question": {
      chain: ["groq:a", "cerebras:a", "cloudflare:a"],
      maxTokens: 2000,
      temperature: 0.7,
      timeoutMs: 12_000,
      deadlineMs: 35_000,
      jsonMode: false,
    },
  },
}));

const { callModel } = vi.hoisted(() => ({ callModel: vi.fn() }));
vi.mock("@/shared/services/ai-providers", () => ({ callModel }));

vi.mock("@/shared/utils/logging", () => ({
  log: { debug: vi.fn(), warn: vi.fn(), error: vi.fn(), info: vi.fn() },
}));

import {
  callWithFallback,
  classifyError,
  runAITask,
  _resetProviderCooldowns,
} from "@/shared/services/ai-fallback";

beforeEach(() => {
  _resetProviderCooldowns();
  vi.clearAllMocks();
  callModel.mockReset();
});

describe("classifyError", () => {
  it("treats rate-limit / quota as immediate fallback with a long cooldown", () => {
    for (const msg of [
      "429 Too Many Requests",
      "rate limit exceeded",
      "quota exceeded",
      "billing issue",
    ]) {
      expect(classifyError(new Error(msg))).toEqual({ action: "next", cooldownMs: 60_000 });
    }
  });

  it("keeps a quota 429 as fallback even though it says 'please try again'", () => {
    // Verbatim from a production log, 2026-08-10. Providers phrase a daily-cap
    // 429 with a retry hint, so the message contains BOTH "rate limit" and
    // "try again". Classification must not be decided by whichever substring is
    // checked first: this needs to fail over, not re-hit the same model in
    // 400ms against a limit that clears in 45 minutes.
    const groqDailyCap =
      "groq API error: 429 Too Many Requests \u2014 Rate limit reached for model " +
      "`llama-3.3-70b-versatile` in organization `org_01kx922vhte7w85wqaa85h9xv4` " +
      "service tier `on_demand` on tokens per day (TPD): Limit 100000, Used 98339, " +
      "Requested 4784. Please try again in 44m58.272s.";
    expect(classifyError(new Error(groqDailyCap))).toEqual({
      action: "next",
      cooldownMs: 60_000,
    });
  });

  it("treats auth failure as fallback with a short cooldown", () => {
    for (const msg of ["401 Unauthorized", "invalid api key", "403 Forbidden"]) {
      expect(classifyError(new Error(msg))).toEqual({ action: "next", cooldownMs: 15_000 });
    }
  });

  it("treats timeout / network as fallback with a short cooldown (no same-provider retry)", () => {
    for (const msg of ["groq API timeout after 10s", "fetch failed", "ECONNRESET"]) {
      expect(classifyError(new Error(msg))).toEqual({ action: "next", cooldownMs: 15_000 });
    }
  });

  it("treats 'briefly busy' signals as same-provider retry with no cooldown", () => {
    for (const msg of ["503 Service Unavailable", "overloaded", "please try again"]) {
      expect(classifyError(new Error(msg))).toEqual({ action: "retry", cooldownMs: 0 });
    }
  });

  it("treats request-specific errors as fallback without penalising the provider", () => {
    for (const msg of ["context length exceeded", "model not found", "totally unknown error"]) {
      expect(classifyError(new Error(msg))).toEqual({ action: "next", cooldownMs: 0 });
    }
  });

  it("accepts a raw string as well as an Error", () => {
    expect(classifyError("rate limit")).toEqual({ action: "next", cooldownMs: 60_000 });
  });
});

describe("callWithFallback", () => {
  it("returns the first model's result without touching the rest", async () => {
    const calls: string[] = [];
    const result = await callWithFallback(
      ["groq:a", "cerebras:a"],
      async (model) => {
        calls.push(model);
        return `ok:${model}`;
      },
      "test"
    );
    expect(result).toBe("ok:groq:a");
    expect(calls).toEqual(["groq:a"]);
  });

  it("skips a provider's remaining models after a provider-level failure", async () => {
    const calls: string[] = [];
    const result = await callWithFallback(
      ["groq:a", "groq:b", "cerebras:a"],
      async (model) => {
        calls.push(model);
        if (model.startsWith("groq")) throw new Error("rate limit");
        return `ok:${model}`;
      },
      "test"
    );
    expect(result).toBe("ok:cerebras:a");
    // groq:b must be skipped — groq already failed at the provider level.
    expect(calls).toEqual(["groq:a", "cerebras:a"]);
  });

  it("still tries a sibling model after a request-specific (non-provider) error", async () => {
    const calls: string[] = [];
    const result = await callWithFallback(
      ["groq:a", "groq:b"],
      async (model) => {
        calls.push(model);
        if (model === "groq:a") throw new Error("context length exceeded");
        return `ok:${model}`;
      },
      "test"
    );
    expect(result).toBe("ok:groq:b");
    expect(calls).toEqual(["groq:a", "groq:b"]);
  });

  it("skips providers with no API key", async () => {
    const calls: string[] = [];
    const result = await callWithFallback(
      ["nokey:a", "groq:a"],
      async (model) => {
        calls.push(model);
        return `ok:${model}`;
      },
      "test"
    );
    expect(result).toBe("ok:groq:a");
    expect(calls).toEqual(["groq:a"]);
  });

  it("deprioritises a provider that failed on a previous call", async () => {
    // Call 1: groq rate-limits → cools down; cerebras serves.
    await callWithFallback(
      ["groq:a", "cerebras:a"],
      async (model) => {
        if (model.startsWith("groq")) throw new Error("rate limit");
        return "ok";
      },
      "test"
    );

    // Call 2: groq is still cooling, so cerebras should be tried FIRST.
    const calls: string[] = [];
    await callWithFallback(
      ["groq:a", "cerebras:a"],
      async (model) => {
        calls.push(model);
        return "ok";
      },
      "test"
    );
    expect(calls[0]).toBe("cerebras:a");
  });

  it("clears a provider's cooldown after it succeeds again", async () => {
    // Cool groq down.
    await callWithFallback(
      ["groq:a", "cerebras:a"],
      async (model) => {
        if (model.startsWith("groq")) throw new Error("rate limit");
        return "ok";
      },
      "test"
    );
    // Single-provider chain forces groq to be tried despite cooling — it succeeds
    // and its cooldown is cleared.
    await callWithFallback(["groq:a"], async () => "ok", "test");

    // Now groq is healthy again → tried first ahead of cerebras.
    const calls: string[] = [];
    await callWithFallback(
      ["groq:a", "cerebras:a"],
      async (model) => {
        calls.push(model);
        return "ok";
      },
      "test"
    );
    expect(calls[0]).toBe("groq:a");
  });

  it("retries the SAME provider once on a transient 503, then succeeds", async () => {
    const calls: string[] = [];
    let attempts = 0;
    const result = await callWithFallback(
      ["groq:a", "cerebras:a"],
      async (model) => {
        calls.push(model);
        if (model === "groq:a" && attempts++ === 0) throw new Error("503 service unavailable");
        return `ok:${model}`;
      },
      "test"
    );
    // Same provider retried, no fallover to cerebras.
    expect(result).toBe("ok:groq:a");
    expect(calls).toEqual(["groq:a", "groq:a"]);
  });

  it("only tries the override model and ignores the chain", async () => {
    const calls: string[] = [];
    const result = await callWithFallback(
      ["groq:a", "cerebras:a"],
      async (model) => {
        calls.push(model);
        return `ok:${model}`;
      },
      "test",
      { modelOverride: "cloudflare:x" }
    );
    expect(result).toBe("ok:cloudflare:x");
    expect(calls).toEqual(["cloudflare:x"]);
  });

  it("throws when every model is exhausted", async () => {
    await expect(
      callWithFallback(
        ["groq:a", "cerebras:a"],
        async () => {
          throw new Error("rate limit");
        },
        "test"
      )
    ).rejects.toThrow(/All models exhausted/);
  });
});

describe("callWithFallback deadline budget", () => {
  const slowFailure = (ms: number) => async () => {
    await new Promise((r) => setTimeout(r, ms));
    throw new Error("context length exceeded"); // request-specific: no cooldown, keeps walking
  };

  it("stops walking the chain once the budget is spent", async () => {
    const calls: string[] = [];
    await expect(
      callWithFallback(
        ["groq:a", "cerebras:a", "cloudflare:a"],
        async (model) => {
          calls.push(model);
          return slowFailure(50)();
        },
        "test",
        { deadlineMs: 60, maxRetries: 0 }
      )
    ).rejects.toThrow(/All models exhausted/);

    // First attempt always runs (0ms elapsed). Second starts at ~50ms, still
    // inside 60. By ~100ms the budget is gone, so the third is never started.
    expect(calls).toEqual(["groq:a", "cerebras:a"]);
  });

  it("names the deadline in the error so a timeout is not mistaken for a provider fault", async () => {
    await expect(
      callWithFallback(["groq:a", "cerebras:a", "cloudflare:a"], slowFailure(50), "test", {
        deadlineMs: 60,
        maxRetries: 0,
      })
    ).rejects.toThrow(/deadline 60ms exhausted/);
  });

  it("walks the whole chain when no deadline is set", async () => {
    const calls: string[] = [];
    await expect(
      callWithFallback(
        ["groq:a", "cerebras:a", "cloudflare:a"],
        async (model) => {
          calls.push(model);
          return slowFailure(20)();
        },
        "test",
        { maxRetries: 0 }
      )
    ).rejects.toThrow(/All models exhausted/);
    expect(calls).toEqual(["groq:a", "cerebras:a", "cloudflare:a"]);
  });
});

describe("runAITask", () => {
  it("passes the task profile through to the provider call", async () => {
    callModel.mockResolvedValue({ content: "hello" });
    await runAITask("wsi-question", "the prompt", { system: "be brief" });

    const [provider, model, apiKey, prompt, opts] = callModel.mock.calls[0];
    expect({ provider, model, apiKey, prompt }).toEqual({
      provider: "groq",
      model: "groq:a",
      apiKey: "test-key",
      prompt: "the prompt",
    });
    expect(opts).toMatchObject({
      system: "be brief",
      maxTokens: 2000,
      temperature: 0.7,
      timeoutMs: 12_000,
      jsonMode: false,
    });
  });

  it("cuts an attempt's timeout to what is left of the caller's budget", async () => {
    callModel.mockResolvedValue({ content: "hello" });
    await runAITask("wsi-question", "p", { budgetMs: 5_000 });
    const timeoutMs = callModel.mock.calls[0][4].timeoutMs;
    expect(timeoutMs).toBeLessThanOrEqual(5_000);
    expect(timeoutMs).toBeGreaterThan(4_000);
  });

  it("keeps the task's own timeout when the caller's budget is larger", async () => {
    callModel.mockResolvedValue({ content: "hello" });
    await runAITask("wsi-question", "p", { budgetMs: 50_000 });
    expect(callModel.mock.calls[0][4].timeoutMs).toBe(12_000);
  });

  it("starts no attempt once the caller's budget is spent", async () => {
    await expect(runAITask("wsi-question", "p", { budgetMs: 0 })).rejects.toThrow(/deadline/);
    expect(callModel).not.toHaveBeenCalled();
  });

  it("advances to the next model when parsing fails, not just when the call fails", async () => {
    // The reason parse runs inside the attempt: a model that answers 200 with
    // unusable content is as useless as one that errors, and should fail over.
    callModel
      .mockResolvedValueOnce({ content: "not json" })
      .mockResolvedValueOnce({ content: '{"ok":true}' });

    const result = await runAITask("wsi-question", "p", {
      parse: (content) => {
        const value = JSON.parse(content) as { ok: boolean };
        return value;
      },
    });

    expect(callModel).toHaveBeenCalledTimes(2);
    expect(result.model).toBe("cerebras:a");
    expect(result.parsed).toEqual({ ok: true });
  });

  it("treats empty content as a failure worth failing over", async () => {
    callModel.mockResolvedValueOnce({ content: "" }).mockResolvedValueOnce({ content: "real" });
    const result = await runAITask("wsi-question", "p");
    expect(callModel).toHaveBeenCalledTimes(2);
    expect(result.content).toBe("real");
  });

  it("reports the model that actually answered", async () => {
    callModel
      .mockRejectedValueOnce(new Error("429 rate limit"))
      .mockResolvedValueOnce({ content: "ok" });
    const result = await runAITask("wsi-question", "p");
    expect(result.model).toBe("cerebras:a");
  });
});
