import type { Status } from "@/lib/api";

const LABEL: Record<Status, string> = { connected: "Connected", disconnected: "Disconnected", unavailable: "Unavailable" };
const COLOR: Record<Status, string> = { connected: "bg-lime", disconnected: "bg-amber-400", unavailable: "bg-neutral-500" };

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs">
      <span className={`h-2 w-2 rounded-full ${COLOR[status]}`} />
      {LABEL[status]}
    </span>
  );
}
