"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/nav";

export function SideRail() {
  const path = usePathname();
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  return (
    <>
      <nav aria-label="Main" className="glass fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1 !rounded-full p-2 md:flex">
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} aria-label={label} aria-current={active(href) ? "page" : undefined}
            className={`group relative grid h-11 w-11 place-items-center rounded-full transition-colors ${active(href) ? "bg-lime text-limeink" : "text-white hover:bg-white/15"}`}>
            <Icon size={18} />
            <span className="pointer-events-none absolute left-14 whitespace-nowrap rounded-full bg-surface px-3 py-1.5 text-xs text-fg opacity-0 shadow-lg ring-1 ring-[var(--line)] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {label}
            </span>
          </Link>
        ))}
      </nav>
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 flex gap-1 overflow-x-auto border-t border-line bg-surface/95 p-2 backdrop-blur md:hidden">
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}
            className={`flex min-w-[76px] flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[11px] ${active(href) ? "bg-lime text-limeink" : "text-muted"}`}>
            <Icon size={18} />
            <span className="whitespace-nowrap">{label.replace(" Jobs", "")}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
