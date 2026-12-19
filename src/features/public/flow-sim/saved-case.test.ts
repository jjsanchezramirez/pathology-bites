import { expect, it } from "vitest";
import { readSavedCase } from "./saved-case";
import type { CaseDef } from "./types";

it("drops populations built with the old Combine, and what lies inside them", () => {
  const pop = (id: string, more = {}) => ({ id, name: id, color: "#000000", gates: [], ...more });
  const tube = readSavedCase({
    id: "c",
    title: "c",
    tubes: [
      {
        id: "t",
        label: "t",
        dataUrl: "",
        populations: [pop("a"), pop("mix", { combine: { add: ["a"], subtract: [] } }), pop("in-mix", { parent: "mix" })],
        panels: [{ x: "A", y: "B" }, { x: "A", y: "B", source: "in-mix" }],
        show: ["a", "mix"],
      },
    ],
  } as unknown as CaseDef).tubes[0];
  expect(tube.populations.map((p) => p.id)).toEqual(["a"]);
  expect(tube.panels).toEqual([{ x: "A", y: "B" }]);
  expect(tube.show).toEqual(["a"]);
});
