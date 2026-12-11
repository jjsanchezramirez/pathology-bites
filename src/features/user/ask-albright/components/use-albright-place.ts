"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/**
 * Where Dr. Albright sits, and how he gets there.
 *
 * He rests on the left or right edge at any height. Drag him by the seated
 * figure: he leans the way he is dragged, glides to the nearer edge on release
 * and settles with a small squash. Tucked, he shrinks to a small pill at the
 * same spot. Place and tuck are remembered per browser. On a phone he starts
 * tucked.
 *
 * Reduced motion: no lean, glide or squash; he moves straight to his spot.
 */

export type AlbrightSide = "left" | "right";

interface Place {
  side: AlbrightSide;
  /** Distance from the bottom of the viewport, px, while closed. */
  bottom: number;
  tucked: boolean;
}

const KEY = "pb-albright-place";
const DEFAULT: Place = { side: "right", bottom: 16, tucked: false };
const PHONE = "(max-width: 767px)";
/** Gap to the viewport edges, px. */
export const ALBRIGHT_EDGE = 16;
/** Movement before a press becomes a drag rather than a tap, px. */
const DRAG_START = 6;
/** Height of the closed launcher (figure + pill), for clamping, px. */
const CLOSED_HEIGHT = 130;

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

function readPlace(): Place {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (p && (p.side === "left" || p.side === "right") && typeof p.bottom === "number") {
      return { side: p.side, bottom: p.bottom, tucked: !!p.tucked };
    }
  } catch {
    // Unreadable or blocked storage: the default place.
  }
  // No choice made yet. On a phone he'd cover the page, so he starts minimized.
  return { ...DEFAULT, tucked: !!window.matchMedia?.(PHONE)?.matches };
}

function writePlace(p: Place) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // Private mode or full storage: the place just isn't remembered.
  }
}

export function useAlbrightPlace(
  containerRef: RefObject<HTMLDivElement | null>,
  figureRef: RefObject<HTMLSpanElement | null>
) {
  const [place, setPlace] = useState<Place>(DEFAULT);
  const [dragging, setDragging] = useState(false);
  /** True for the one commit in which a drop moves him: no CSS transition there. */
  const [settling, setSettling] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(0);
  /** Width of the dashboard's fixed left rail, px (0 where there is none). */
  const [railInset, setRailInset] = useState(0);

  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    rect: DOMRect;
    moved: boolean;
    lastX: number;
    lastY: number;
    lastT: number;
    lean: number;
  } | null>(null);
  const dropFrom = useRef<{ left: number; top: number } | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    setPlace(readPlace());
    const onResize = () => setViewportHeight(window.innerHeight);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // The dashboard sidebar publishes its width on <html data-app-rail>.
  useEffect(() => {
    const html = document.documentElement;
    const read = () => setRailInset(Number(html.dataset.appRail) || 0);
    read();
    const observer = new MutationObserver(read);
    observer.observe(html, { attributes: true, attributeFilter: ["data-app-rail"] });
    return () => observer.disconnect();
  }, []);

  // Let the page keep other corner widgets (scroll-to-top) on the other side.
  useEffect(() => {
    document.documentElement.dataset.albrightSide = place.side;
    return () => {
      delete document.documentElement.dataset.albrightSide;
    };
  }, [place.side]);

  const update = useCallback((change: Partial<Place>) => {
    setPlace((p) => {
      const next = { ...p, ...change };
      writePlace(next);
      return next;
    });
  }, []);

  const resetDrag = () => {
    if (containerRef.current) containerRef.current.style.transform = "";
    if (figureRef.current) figureRef.current.style.transform = "";
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || !containerRef.current) return;
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      rect: containerRef.current.getBoundingClientRect(),
      moved: false,
      lastX: e.clientX,
      lastY: e.clientY,
      lastT: e.timeStamp,
      lean: 0,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const el = containerRef.current;
    if (!d || d.id !== e.pointerId || !el) return;
    // The press ended somewhere we never heard about: a drag lands where it
    // was let go (and snaps to its wall); a press that never moved is forgotten.
    if (e.buttons === 0) return drop(d.lastX, d.lastY);
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < DRAG_START) return;
      d.moved = true;
      setDragging(true);
      try {
        (e.currentTarget as Element).setPointerCapture(e.pointerId);
      } catch {
        // No such active pointer (already released): the drag still follows
        // moves over the button, and pointerup ends it as usual.
      }
    }
    el.style.transform = `translate(${dx}px, ${dy}px)`;
    if (!reducedMotion() && figureRef.current) {
      const velocity = (e.clientX - d.lastX) / Math.max(1, e.timeStamp - d.lastT);
      d.lean = d.lean * 0.7 + clamp(velocity * 14, -14, 14) * 0.3;
      figureRef.current.style.transform = `rotate(${d.lean.toFixed(1)}deg)`;
    }
    d.lastX = e.clientX;
    d.lastY = e.clientY;
    d.lastT = e.timeStamp;
  };

  /**
   * End the press at (x, y). A drag always lands: he moves to the nearer wall
   * at the height he was let go. (Every way a press can end comes here, so a
   * missed pointerup can never leave him floating mid-page.)
   */
  const drop = (x: number, y: number) => {
    const d = drag.current;
    drag.current = null;
    if (!d || !d.moved) return;
    suppressClick.current = true;
    const dx = x - d.x;
    const dy = y - d.y;
    const left = d.rect.left + dx;
    const top = d.rect.top + dy;
    dropFrom.current = { left, top };
    setDragging(false);
    setSettling(true);
    update({
      side: left + d.rect.width / 2 < window.innerWidth / 2 ? "left" : "right",
      bottom: clamp(
        window.innerHeight - (d.rect.bottom + dy),
        ALBRIGHT_EDGE,
        window.innerHeight - d.rect.height - ALBRIGHT_EDGE
      ),
    });
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (drag.current?.id !== e.pointerId) return;
    drop(e.clientX, e.clientY);
  };

  // Capture lost mid-drag (the button re-rendered away, the window lost
  // focus): land where he was last seen.
  const onLostPointerCapture = (e: React.PointerEvent) => {
    const d = drag.current;
    if (d && d.id === e.pointerId) drop(d.lastX, d.lastY);
  };

  const onPointerCancel = () => {
    drag.current = null;
    setDragging(false);
    resetDrag();
  };

  // After a drop: glide from where he was let go to his new spot, then squash.
  useLayoutEffect(() => {
    const from = dropFrom.current;
    const el = containerRef.current;
    if (!from || !el) return;
    dropFrom.current = null;
    resetDrag();
    const to = el.getBoundingClientRect();
    requestAnimationFrame(() => setSettling(false));
    if (reducedMotion()) return;
    el.animate(
      [
        { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` },
        { transform: "translate(0, 0)" },
      ],
      { duration: 280, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
    );
    figureRef.current?.animate(
      [
        { transform: "scale(1, 1)" },
        { transform: "scale(1.08, 0.9)", offset: 0.5 },
        { transform: "scale(0.97, 1.04)", offset: 0.78 },
        { transform: "scale(1, 1)" },
      ],
      {
        duration: 420,
        delay: 200,
        easing: "ease-out",
        transformOrigin: "50% 100%",
      } as KeyframeAnimationOptions
    );
    // resetDrag reads refs only; the effect runs once per drop, keyed on place.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [place]);

  /** True (once) when the click that just fired ended a drag: ignore it. */
  const consumeDrag = () => {
    const was = suppressClick.current;
    suppressClick.current = false;
    return was;
  };

  const bottom = viewportHeight
    ? clamp(
        place.bottom,
        ALBRIGHT_EDGE,
        Math.max(ALBRIGHT_EDGE, viewportHeight - CLOSED_HEIGHT - ALBRIGHT_EDGE)
      )
    : place.bottom;

  return {
    side: place.side,
    bottom,
    tucked: place.tucked,
    setTucked: (tucked: boolean) => update({ tucked }),
    railInset,
    dragging,
    /** No CSS transition while dragging or in the commit a drop lands in. */
    still: dragging || settling,
    consumeDrag,
    dragHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onLostPointerCapture,
    },
  };
}
