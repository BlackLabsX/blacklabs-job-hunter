"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { SideRail } from "@/components/shell/SideRail";
import { TopBar } from "@/components/shell/TopBar";
import { ApiError } from "@/lib/api";
import type { User } from "@/lib/api";
import { useApi } from "@/lib/useApi";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { data: user, error, loading } = useApi<User>("/auth/me");

  useEffect(() => {
    if (error?.status === 401) router.replace("/login");
  }, [error, router]);

  if (loading) return <div className="grid min-h-screen place-items-center text-muted">Loading…</div>;
  if (error && error.status !== 401) {
    return (
      <div className="grid min-h-screen place-items-center p-6 text-center">
        <div>
          <h1 className="text-2xl font-light">The API is not reachable</h1>
          <p className="mt-2 text-muted">Start the backend with <code>docker compose up</code> and reload.</p>
        </div>
      </div>
    );
  }
  if (!user) return null;
  return (
    <div className="relative min-h-screen pb-24 md:pb-0">
      <TopBar user={user} />
      <SideRail />
      <main>{children}</main>
    </div>
  );
}
