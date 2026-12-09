import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function GlassCard({ title, href, children, className = "" }: {
  title: string; href?: string; children: ReactNode; className?: string;
}) {
  return (
    <section className={`glass relative p-6 ${className}`}>
      <header className="mb-4 flex items-start justify-between">
        <h2 className="text-[17px] font-light">{title}</h2>
        {href && (
          <Link href={href} aria-label={`Open ${title}`} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20">
            <ArrowUpRight size={16} />
          </Link>
        )}
      </header>
      {children}
    </section>
  );
}

export function Delta({ value }: { value: number | null }) {
  if (value == null) return null;
  return <sup className="ml-1 text-[11px] text-white/60">{value > 0 ? "+" : ""}{value}</sup>;
}
