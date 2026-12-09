type Props = { value: number | null; size?: number; label?: string };

export function matchLabel(v: number) {
  if (v >= 85) return "Strong match";
  if (v >= 70) return "Good match";
  if (v >= 50) return "Partial match";
  return "Weak match";
}

export function MatchGauge({ value, size = 132, label }: Props) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const pct = value == null ? 0 : Math.max(0, Math.min(100, value));
  const text = label ?? (value == null ? "No score yet" : matchLabel(pct));
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }} role="img"
      aria-label={value == null ? "No match score yet" : `${pct} percent, ${text}`}>
      <svg viewBox="0 0 120 120" width={size} height={size} className="-rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--line)" strokeWidth="7" strokeDasharray="2 5" />
        {value != null && (
          <circle cx="60" cy="60" r={r} fill="none" stroke="var(--lime)" strokeWidth="7" strokeLinecap="round"
            strokeDasharray={`${(pct / 100) * c} ${c}`} style={{ transition: "stroke-dasharray .6s ease" }} />
        )}
      </svg>
      <div className="absolute text-center leading-tight">
        <div className="tnum text-[34px] font-light">
          {value == null ? "—" : pct}
          {value != null && <span className="text-lg">%</span>}
        </div>
        <div className="text-[11px] text-muted">{text}</div>
      </div>
    </div>
  );
}
