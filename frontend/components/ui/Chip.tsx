import type { ReactNode } from "react";

export function Chip({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs ${active ? "bg-lime text-limeink" : "border border-line text-fg"}`}>
      {children}
    </span>
  );
}

export function FilterSelect({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: string[];
}) {
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className="pill h-11 appearance-none bg-transparent px-5 pr-9 text-sm text-fg">
        {options.map((o) => <option key={o} value={o} className="bg-surface text-fg">{o}</option>)}
      </select>
      <svg className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
        <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </label>
  );
}
