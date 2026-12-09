"use client";
import Link from "next/link";
import { PageHeader } from "@/components/shell/PageHeader";
import { NAV } from "@/lib/nav";

export function ModulePage({ href }: { href: string }) {
  const item = NAV.find((n) => n.href === href)!;
  return (
    <>
      <PageHeader title={item.label} blurb={item.blurb} />
      <div className="px-4 py-10 md:pl-28 md:pr-10">
        <div className="dock-card max-w-2xl p-8">
          <h2 className="text-xl font-light">Not built yet</h2>
          <p className="mt-2 text-sm text-muted">
            This screen is planned for milestone {item.milestone}. Nothing is shown here until it works with real data.
          </p>
          <Link href="/settings" className="pill mt-5 inline-block px-5 py-2.5 text-sm">See what is connected</Link>
        </div>
      </div>
    </>
  );
}
