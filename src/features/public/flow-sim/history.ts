/** Undo and redo for an editor whose whole state is one immutable value. */

/** Edits with the same key this close together (typing a name) are one step. */
const BURST = 1000;
const MAX_STEPS = 200;

export class History<T extends { work: unknown }> {
  private past: T[] = [];
  private future: T[] = [];
  private key: string | undefined;
  private at = 0;

  /**
   * Call before each edit with the state it is about to change. Edits under one key make one step:
   * a "drag:" key however long the drag takes, any other key only in a quick burst.
   */
  record(state: T, key?: string, now = Date.now()) {
    const joins = !!key && key === this.key && (key.startsWith("drag:") || now - this.at < BURST);
    this.key = key;
    this.at = now;
    this.future = [];
    // Several edits made by one action all start from the same state.
    if ((joins && this.past.length) || this.past[this.past.length - 1]?.work === state.work) return;
    this.past.push(state);
    if (this.past.length > MAX_STEPS) this.past.shift();
  }

  /** The state before the last step, given the one on screen; null when there is nothing to undo. */
  undo = (now: T): T | null => this.step(this.past, this.future, now);
  redo = (now: T): T | null => this.step(this.future, this.past, now);

  private step(from: T[], to: T[], now: T): T | null {
    const next = from.pop();
    if (!next) return null;
    to.push(now);
    this.key = undefined;
    return next;
  }

  clear() {
    this.past = [];
    this.future = [];
    this.key = undefined;
  }
}

/** Ctrl/Cmd+Z, and Ctrl/Cmd+Shift+Z or Ctrl+Y. Text fields keep their own undo. */
export function undoKey(e: KeyboardEvent): "undo" | "redo" | null {
  if (!(e.metaKey || e.ctrlKey) || e.altKey || e.defaultPrevented) return null;
  const el = e.target instanceof HTMLElement ? e.target : null;
  if (el?.closest("input, textarea, [contenteditable=true], [role=dialog], [role=listbox], [role=menu]")) return null;
  const k = e.key.toLowerCase();
  if (k === "z") return e.shiftKey ? "redo" : "undo";
  return k === "y" && e.ctrlKey ? "redo" : null;
}
