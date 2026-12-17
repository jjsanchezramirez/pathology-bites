"use client";

import { FlowLibrary } from "@/features/public/flow-sim/FlowLibrary";
import { LBCL } from "@/features/public/flow-sim/cases";

export function FlowAdmin() {
  return <FlowLibrary authored={LBCL} />;
}
