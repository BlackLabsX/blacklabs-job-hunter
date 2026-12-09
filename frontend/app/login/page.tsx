"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api, apiBase } from "@/lib/api";

export default function Login() {
  const router = useRouter();
  const [opts, setOpts] = useState<{ google: boolean; dev_login: boolean } | null>(null);
  const [down, setDown] = useState(false);

  useEffect(() => {
    api<{ google: boolean; dev_login: boolean }>("/auth/options").then(setOpts).catch(() => setDown(true));
  }, []);

  async function devLogin() {
    await api("/auth/dev-login", { method: "POST" });
    router.replace("/");
  }

  return (
    <main className="hero grid min-h-screen place-items-center px-4">
      <div className="glass relative w-full max-w-md p-8 text-white">
        <h1 className="text-3xl font-light">BlackLabs Job Hunter</h1>
        <p className="mt-2 text-white/75">Sign in to find remote roles and apply with your approval.</p>
        <div className="mt-8 space-y-3">
          {opts?.google && (
            <a href={`${apiBase}/api/v1/auth/google/login`} className="pill-lime block py-3 text-center font-medium">Continue with Google</a>
          )}
          {opts?.dev_login && (
            <button onClick={devLogin} className="block w-full rounded-full border border-white/30 py-3">Continue as local dev user</button>
          )}
          {opts && !opts.google && (
            <p className="text-sm text-white/70">Google sign-in is not configured. Add your Google client ID and secret to .env.</p>
          )}
          {down && <p className="text-sm text-white/80">The API is not reachable. Start it with docker compose up.</p>}
        </div>
      </div>
    </main>
  );
}
