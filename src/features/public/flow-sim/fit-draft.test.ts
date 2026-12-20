import { describe, expect, it } from "vitest";
import { fitDraft } from "./saved-case";
import type { CaseDef, PopDef, TubeDef } from "./types";

const pop = (id: string): PopDef => ({ id, name: id, color: "#000", gates: [] }) as unknown as PopDef;
const tube = (id: string, cleanup?: PopDef[]): TubeDef =>
  ({ id, label: id, populations: [], panels: [], show: [], ...(cleanup && { cleanup }) }) as unknown as TubeDef;
const kase = (tubes: TubeDef[]): CaseDef => ({ id: "c", title: "C", tubes }) as unknown as CaseDef;

describe("fitDraft", () => {
  it("drops tubes deleted since the draft was made", () => {
    const out = fitDraft(kase(["tube1", "tube4", "tube5"].map((t) => tube(t))), kase([tube("tube4")]));
    expect(out.tubes.map((t) => t.id)).toEqual(["tube4"]);
  });

  it("gives a tube the cleanup gates it gained since", () => {
    const out = fitDraft(kase([tube("tube4")]), kase([tube("tube4", [pop("Singlets")])]));
    expect(out.tubes[0].cleanup?.map((p) => p.id)).toEqual(["Singlets"]);
  });

  it("keeps the draft's own cleanup gates", () => {
    const out = fitDraft(kase([tube("tube4", [pop("Mine")])]), kase([tube("tube4", [pop("Saved")])]));
    expect(out.tubes[0].cleanup?.map((p) => p.id)).toEqual(["Mine"]);
  });

  it("falls back to the case when no draft tube is left", () => {
    const now = kase([tube("tube4")]);
    expect(fitDraft(kase([tube("tube1")]), now)).toBe(now);
  });
});
