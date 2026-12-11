import "server-only";

import { after } from "next/server";
import { warmPathTalk } from "@/shared/services/pathtalk";
import { loadKbSnapshot } from "./kb-snapshot";

/**
 * Get this instance ready while the reader is still typing: the panel opening
 * asks for it, so the first question doesn't also pay for the function
 * starting, the PathTalk handshake and the knowledge-base file. Runs after the
 * response; failures just mean the question does that work itself.
 */
export function warmUp(): void {
  const run = () => Promise.allSettled([warmPathTalk(), loadKbSnapshot()]);
  try {
    after(run);
  } catch {
    // No request scope (scripts, tests): nothing to warm.
  }
}
