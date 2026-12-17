import { FlowLibrary } from "@/features/public/flow-sim/FlowLibrary";

export const metadata = { title: "Flow cytometry" };

/** The full-width case editor; the list of cases is the Flow tab of /admin/media. Admins only (middleware). */
export default function FlowEditorPage() {
  return <FlowLibrary />;
}
