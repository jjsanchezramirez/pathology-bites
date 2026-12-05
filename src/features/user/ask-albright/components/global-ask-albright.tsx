"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { ASK_ALBRIGHT_ENABLED } from "../lib/enabled";

// The launcher (~1k lines + the animated avatar) is code-split and mounts after
// hydration: nothing of it is on any page's critical path, and it makes no
// request until the visitor reaches for it.
const AskAlbrightLauncher = dynamic(
  () => import("./ask-albright-launcher").then((m) => m.AskAlbrightLauncher),
  { ssr: false }
);

const SIGNED_IN_AREA = /^\/(dashboard|admin)(\/|$)/;

/**
 * Ask Dr. Albright on every page, mounted once from the root layout. In the
 * dashboard and admin he answers as the signed-in user; elsewhere he gives
 * visitors a few free questions (and a signed-in visitor their usual history).
 * The pages he stays off are listed in the launcher's HIDDEN.
 */
export function GlobalAskAlbright() {
  const pathname = usePathname() ?? "";
  if (!ASK_ALBRIGHT_ENABLED) return null;
  const variant = SIGNED_IN_AREA.test(pathname) ? "user" : "public";
  return <AskAlbrightLauncher key={variant} variant={variant} />;
}
