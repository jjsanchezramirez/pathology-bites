import { CircleCheck, CircleDashed, Files } from "lucide-react";
import { StatCard, StatGrid } from "@/shared/components/ui/page-layout";

export interface FileUsage {
  name: string;
  /** Titles of the lessons or pages that show it; empty when nothing does. */
  usedIn: string[];
}

const SHOWN = 3;
const list = (names: string[]) =>
  names.slice(0, SHOWN).join(", ") +
  (names.length > SHOWN ? ` and ${names.length - SHOWN} more` : "");

/** Total, in use and not in use, for one kind of media. */
export function UsageCards({ label, files }: { label: string; files: FileUsage[] }) {
  const used = files.filter((f) => f.usedIn.length > 0);
  const unused = files.filter((f) => f.usedIn.length === 0);
  const places = [...new Set(used.flatMap((f) => f.usedIn))];
  return (
    <StatGrid columns={3}>
      <StatCard label={`Total ${label}`} value={files.length} icon={Files} />
      <StatCard
        label="In Use"
        value={used.length}
        icon={CircleCheck}
        tone={used.length ? "success" : "default"}
        hint={used.length ? `In ${list(places)}` : "None shown anywhere yet"}
      />
      <StatCard
        label="Not in Use"
        value={unused.length}
        icon={CircleDashed}
        tone={unused.length ? "warning" : "default"}
        hint={unused.length ? list(unused.map((f) => f.name)) : "All in use"}
      />
    </StatGrid>
  );
}
