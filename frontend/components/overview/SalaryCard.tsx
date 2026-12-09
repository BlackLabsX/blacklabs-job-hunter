import { GlassCard } from "@/components/ui/GlassCard";
import type { Overview } from "@/lib/api";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function SalaryCard({ data }: { data: Overview["salary_trend"] }) {
  const now = new Date().getMonth();
  const labels = Array.from({ length: 6 }, (_, i) => MONTHS[(now - 5 + i + 12) % 12]);
  const W = 380, H = 120, pad = 14;
  const has = data.length > 1;
  let content = null;
  if (has) {
    const all = data.flatMap((d) => [d.you, d.market]);
    const lo = Math.min(...all), hi = Math.max(...all);
    const x = (i: number) => pad + (i * (W - 2 * pad)) / (data.length - 1);
    const y = (v: number) => H - pad - ((v - lo) / Math.max(1, hi - lo)) * (H - 2 * pad);
    const you = data.map((d, i) => `${x(i)},${y(d.you)}`);
    const mkt = data.map((d, i) => `${x(i)},${y(d.market)}`);
    content = (
      <>
        <defs>
          <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="2" height="6" fill="currentColor" opacity=".55" />
          </pattern>
        </defs>
        <polygon points={`${mkt.join(" ")} ${[...you].reverse().join(" ")}`} fill="url(#hatch)" />
        <polyline points={you.join(" ")} fill="none" stroke="currentColor" strokeWidth="1.5" />
        <polyline points={mkt.join(" ")} fill="none" stroke="var(--lime)" strokeWidth="1.5" />
      </>
    );
  }
  return (
    <GlassCard title="Salary expectations" href="/analytics" className="w-full max-w-[360px]">
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full text-white" role="img"
          aria-label={has ? "Your salary range against the market" : "No salary data yet"}>
          <line x1={pad} x2={W - pad} y1={H - pad} y2={H - pad} stroke="currentColor" opacity=".25" strokeDasharray="2 5" />
          {content}
        </svg>
        {!has && <p className="absolute inset-0 grid place-items-center text-center text-sm text-white/70">No salary data yet. It fills in once jobs with listed pay are found.</p>}
      </div>
      <div className="mt-2 flex justify-between px-1 text-xs text-white/70 tnum">
        {labels.map((l, i) => <span key={i}>{l}</span>)}
      </div>
    </GlassCard>
  );
}
