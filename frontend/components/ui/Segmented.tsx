"use client";
export function Segmented<T extends string>({ options, value, onChange }: {
  options: { value: T; label: string }[]; value: T; onChange: (v: T) => void;
}) {
  return (
    <div role="tablist" className="flex rounded-full bg-black/40 p-1">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button key={o.value} role="tab" aria-selected={active} onClick={() => onChange(o.value)}
            className={`h-9 flex-1 rounded-full text-sm transition-colors ${active ? "bg-lime text-limeink" : "text-white/80 hover:text-white"}`}>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
