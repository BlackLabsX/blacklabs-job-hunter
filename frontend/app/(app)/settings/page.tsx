"use client";
import { PageHeader } from "@/components/shell/PageHeader";
import { StatusBadge } from "@/components/ui/StatusDot";
import type { Integration } from "@/lib/api";
import { useApi } from "@/lib/useApi";

export default function SettingsPage() {
  const { data, error, loading } = useApi<{ items: Integration[] }>("/integrations/status");
  const groups = Array.from(new Set(data?.items.map((i) => i.group) ?? []));
  return (
    <>
      <PageHeader title="Settings" blurb="Every connection is shown as it really is: connected, disconnected or unavailable." />
      <div className="space-y-8 px-4 py-10 md:pl-28 md:pr-10">
        {loading && <p className="text-muted">Checking connections…</p>}
        {error && <p className="text-muted">Could not load connection status.</p>}
        {groups.map((g) => (
          <section key={g}>
            <h2 className="mb-3 text-lg font-light capitalize">{g}</h2>
            <ul className="dock-card divide-y divide-[var(--line)]">
              {data!.items.filter((i) => i.group === g).map((i) => (
                <li key={i.key} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                  <div>
                    <p>{i.name}</p>
                    <p className="text-xs text-muted">{i.detail}</p>
                  </div>
                  <StatusBadge status={i.status} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
