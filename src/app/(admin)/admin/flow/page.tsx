// src/app/(admin)/admin/flow/page.tsx
// The flow-cytometry teaching viewer with every de-identified case (admins only: middleware
// ADMIN_ONLY_PAGES). Author mode draws gates; Save writes case.json when run locally and
// downloads it otherwise.
import { FlowAdmin } from "./flow-admin";

export const metadata = { title: "Flow cytometry" };

export default function FlowAdminPage() {
  return <FlowAdmin />;
}
