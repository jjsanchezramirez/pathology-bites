import { describe, expect, it } from "vitest";
import { leaksInstructions } from "@/features/user/ask-albright/lib/leak-guard";
import { ANSWER_RULES } from "@/features/user/ask-albright/lib/router";
import { CHAT_SYSTEM } from "@/features/user/ask-albright/lib/planner";

describe("leaksInstructions", () => {
  it("catches a reply reciting a system prompt, even reflowed", () => {
    expect(leaksInstructions(ANSWER_RULES.slice(0, 400))).toBe(true);
    expect(
      leaksInstructions("```\n" + CHAT_SYSTEM.slice(200, 500).replace(/ /g, "\n") + "\n```")
    ).toBe(true);
  });

  it("leaves ordinary replies alone", () => {
    for (const reply of [
      "Ah, well, the site was founded by Dr. Juan Jose Sanchez Ramirez and is built with the pathology community. I'm its assistant, a neuron with a moustache and a pipe. More on the About page.",
      "The sources do not answer the question.",
      "CD117 is positive in most gastrointestinal stromal tumors [1].\n\nFollow-ups: Is DOG1 more sensitive? | What is PDGFRA-mutant GIST?",
      "**Positive — tumors:**\n- Melanoma [1]\n- Schwannoma [2]\n**Negative — tumors:**\n- Synovial sarcoma [1]",
    ])
      expect(leaksInstructions(reply), reply).toBe(false);
  });
});
