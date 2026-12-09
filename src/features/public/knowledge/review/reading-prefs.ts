// A review page's reading settings (text size, typeface), kept in one first-party cookie like the
// cookie choice (shared/utils/cookie-consent.ts). A preference, not tracking: it is set only when
// the reader changes a setting and never leaves the browser.
//
// The pages are cached (ISR), so the server cannot read the cookie. An inline script, the first
// child of the review's root element, applies it before the first paint (READING_PREFS_SCRIPT);
// the toolbar changes it afterwards. Both set data attributes on that element, which review.css
// reads; React never renders them, so hydration does not fight the script.

/** Small, default, large, larger: the default is the second of four. */
export type TextSize = "s" | "m" | "l" | "xl";
export type Typeface = "serif" | "sans";
export interface ReadingPrefs {
  size: TextSize;
  face: Typeface;
}

export const READING_COOKIE = "pb_reading";
const MAX_AGE = 60 * 60 * 24 * 365; // one year
export const DEFAULT_PREFS: ReadingPrefs = { size: "m", face: "serif" };

/** "<size>.<face>", e.g. "xl.sans". Anything else reads as the defaults. */
export function parseReadingPrefs(raw: string | null | undefined): ReadingPrefs {
  const [size, face] = (raw ?? "").split(".");
  return {
    size: size === "s" || size === "l" || size === "xl" ? size : "m",
    face: face === "sans" ? "sans" : "serif",
  };
}

export function readReadingPrefs(): ReadingPrefs {
  if (typeof document === "undefined") return DEFAULT_PREFS;
  const hit = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${READING_COOKIE}=`));
  return parseReadingPrefs(hit ? decodeURIComponent(hit.slice(READING_COOKIE.length + 1)) : null);
}

export function saveReadingPrefs(p: ReadingPrefs): void {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${READING_COOKIE}=${p.size}.${p.face}; path=/; max-age=${MAX_AGE}; SameSite=Lax${secure}`;
}

export function applyReadingPrefs(el: HTMLElement | null, p: ReadingPrefs): void {
  if (!el) return;
  el.dataset.size = p.size;
  el.dataset.face = p.face;
}

/** Runs during parsing, before paint: the same reading as parseReadingPrefs, in plain ES5. */
export const READING_PREFS_SCRIPT = `(function(){try{var e=document.currentScript&&document.currentScript.parentElement;if(!e)return;var m=document.cookie.match(/(?:^|; )${READING_COOKIE}=([^;]*)/);var v=(m?decodeURIComponent(m[1]):"").split(".");e.dataset.size=v[0]==="s"||v[0]==="l"||v[0]==="xl"?v[0]:"m";e.dataset.face=v[1]==="sans"?"sans":"serif"}catch(x){}})();`;
