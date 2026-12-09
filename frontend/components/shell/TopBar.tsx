"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MapPin, Search, Settings } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { api } from "@/lib/api";
import type { User } from "@/lib/api";

const REGIONS = ["Remote worldwide", "Remote Europe", "Remote North America", "Remote Middle East", "Remote Asia"];

export function TopBar({ user }: { user: User }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [region, setRegion] = useState(REGIONS[0]);
  const initials = (user.name || user.email).slice(0, 1).toUpperCase();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/discover?${new URLSearchParams({ q, region })}`);
  }
  async function signOut() {
    await api("/auth/logout", { method: "POST" });
    router.replace("/login");
  }

  return (
    <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-4 px-4 py-5 text-white md:px-10">
      <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="BlackLabs Job Hunter home">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-[#10140a] text-sm font-semibold">BL</span>
        <span className="hidden text-lg font-light tracking-wide sm:block">BlackLabs</span>
      </Link>

      <form onSubmit={submit} role="search" className="glass flex h-14 max-w-[640px] flex-1 items-center gap-2 !rounded-full pl-5 pr-1.5">
        <Search size={16} className="shrink-0 opacity-70" aria-hidden />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Job title, skill or company" aria-label="Job title, skill or company"
          className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/60 focus:outline-none" />
        <span className="hidden h-5 w-px bg-white/25 sm:block" />
        <MapPin size={16} className="hidden shrink-0 opacity-70 sm:block" aria-hidden />
        <select value={region} onChange={(e) => setRegion(e.target.value)} aria-label="Remote region"
          className="hidden max-w-[170px] bg-transparent text-sm text-white focus:outline-none sm:block">
          {REGIONS.map((r) => <option key={r} className="bg-[#141614]">{r}</option>)}
        </select>
        <button className="h-11 rounded-full bg-white px-6 text-sm font-medium text-[#10140a]">Search</button>
      </form>

      <div className="flex shrink-0 items-center gap-2">
        <ThemeToggle />
        <Link href="/settings" aria-label="Settings" className="grid h-10 w-10 place-items-center rounded-full bg-black/30 hover:bg-black/45">
          <Settings size={16} />
        </Link>
        <details className="relative">
          <summary aria-label="Account menu" className="grid h-10 w-10 cursor-pointer list-none place-items-center overflow-hidden rounded-full bg-lime text-sm font-medium text-limeink">
            {user.picture ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={user.picture} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" /> : initials}
          </summary>
          <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-line bg-surface p-3 text-fg shadow-xl">
            <p className="truncate text-sm">{user.name ?? user.email}</p>
            <p className="truncate text-xs text-muted">{user.email}</p>
            <button onClick={signOut} className="mt-3 w-full rounded-full border border-line py-2 text-sm hover:bg-white/5">Sign out</button>
          </div>
        </details>
      </div>
    </header>
  );
}
