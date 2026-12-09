export function Sparkbars({ values }: { values: number[] }) {
  const n = 11;
  const data = values.length ? values.slice(-n) : Array(n).fill(null);
  const max = Math.max(1, ...values);
  const hi = values.length ? values.indexOf(Math.max(...values.slice(-n))) : -1;
  return (
    <div className="flex h-16 items-end justify-between gap-1.5" aria-hidden>
      {data.map((v: number | null, i: number) => (
        <div key={i} className="flex w-1.5 flex-col items-center gap-1">
          <div className={`w-1.5 rounded-full ${v != null && i === hi ? "bg-lime" : "bg-white/70"}`}
            style={{ height: v == null ? 10 : 10 + (v / max) * 38 }} />
          <div className="h-1.5 w-1.5 rounded-full bg-white/25" />
        </div>
      ))}
    </div>
  );
}
