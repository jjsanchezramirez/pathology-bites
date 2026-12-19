import { describe, expect, it } from "vitest";
import { History, undoKey } from "./history";

const s = (n: number) => ({ work: n });

describe("undo history", () => {
  it("steps back and forward, and a new edit drops what was undone", () => {
    const h = new History<{ work: number }>();
    h.record(s(0));
    h.record(s(1));
    expect(h.undo(s(2))).toEqual(s(1));
    expect(h.undo(s(1))).toEqual(s(0));
    expect(h.undo(s(0))).toBeNull();
    expect(h.redo(s(0))).toEqual(s(1));
    h.record(s(1));
    expect(h.redo(s(9))).toBeNull();
    expect(h.undo(s(9))).toEqual(s(1));
  });

  it("makes one step of a drag, of a burst of typing, and of edits made together", () => {
    const h = new History<{ work: number }>();
    h.record(s(0), "drag:1", 0);
    h.record(s(1), "drag:1", 60_000);
    h.record(s(2), "drag:2", 60_001);
    h.record(s(3), "name", 70_000);
    h.record(s(4), "name", 70_500);
    h.record(s(5), "name", 80_000);
    h.record(s(6));
    h.record(s(6));
    const back: number[] = [];
    for (let now = s(7), p; (p = h.undo(now)); now = p) back.push(p.work);
    expect(back).toEqual([6, 5, 3, 2, 0]);
  });

  it("does not join an edit to a step that was undone", () => {
    const h = new History<{ work: number }>();
    h.record(s(0), "name", 0);
    h.undo(s(1));
    h.record(s(0), "name", 10);
    expect(h.undo(s(2))).toEqual(s(0));
  });
});

describe("undo keys", () => {
  const press = (init: KeyboardEventInit, on: HTMLElement = document.body) => {
    if (on !== document.body) document.body.append(on);
    let got: string | null = "not called";
    const listen = (e: KeyboardEvent) => (got = undoKey(e));
    window.addEventListener("keydown", listen);
    on.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, ...init }));
    window.removeEventListener("keydown", listen);
    return got;
  };
  it("reads Ctrl and Cmd, and leaves text fields their own undo", () => {
    expect(press({ key: "z", ctrlKey: true })).toBe("undo");
    expect(press({ key: "z", metaKey: true })).toBe("undo");
    expect(press({ key: "Z", metaKey: true, shiftKey: true })).toBe("redo");
    expect(press({ key: "y", ctrlKey: true })).toBe("redo");
    expect(press({ key: "z" })).toBeNull();
    expect(press({ key: "z", ctrlKey: true }, document.createElement("input"))).toBeNull();
    expect(press({ key: "z", ctrlKey: true }, document.createElement("select"))).toBe("undo");
  });
});
