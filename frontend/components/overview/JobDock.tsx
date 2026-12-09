"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { FilterSelect } from "@/components/ui/Chip";
import { MatchGauge } from "@/components/ui/MatchGauge";

const FILTERS = [
  { key: "date", label: "Date posted", options: ["This week", "Today", "Last 3 days", "This month"] },
  { key: "remote", label: "Remote scope", options: ["Remote", "Remote worldwide", "Remote Europe", "Remote North America", "Remote Middle East", "Remote Asia"] },
  { key: "salary", label: "Salary", options: ["Any salary", "$60k – $90k", "$90k – $130k", "$130k+"] },
  { key: "type", label: "Employment type", options: ["Full time", "Part time", "Contract", "Freelance", "Internship"] },
  { key: "level", label: "Seniority", options: ["Senior", "Lead", "Staff", "Principal", "Mid-level", "Junior"] },
];

export function JobDock() {
  const [values, setValues] = useState<Record<string, string>>(Object.fromEntries(FILTERS.map((f) => [f.key, f.options[0]])));
  return (
    <section className="bg-bg px-4 pb-10 pt-6 md:px-10" aria-label="Jobs">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((f) => (
            <FilterSelect key={f.key} label={f.label} value={values[f.key]} options={f.options}
              onChange={(v) => setValues((s) => ({ ...s, [f.key]: v }))} />
          ))}
          <button aria-label="More filters" className="grid h-11 w-11 place-items-center rounded-full bg-fg text-bg">
            <SlidersHorizontal size={16} />
          </button>
        </div>
        <div className="flex items-center gap-3 text-muted">
          <button disabled aria-label="Previous job" className="pill grid h-11 w-11 place-items-center opacity-40"><ChevronLeft size={16} /></button>
          <span className="tnum text-2xl font-light text-fg">00 <span className="text-sm text-muted">/ 00</span></span>
          <button disabled aria-label="Next job" className="pill grid h-11 w-11 place-items-center opacity-40"><ChevronRight size={16} /></button>
        </div>
      </div>

      <div className="dock-card flex flex-col items-start gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="max-w-xl">
          <h3 className="text-xl font-light">No jobs yet</h3>
          <p className="mt-2 text-sm text-muted">
            Connect a job source and set your preferences. Matches appear here with a score, and you decide which ones to apply to.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/settings" className="pill-lime px-5 py-2.5 text-sm font-medium">Review connections</Link>
            <Link href="/profile" className="pill px-5 py-2.5 text-sm">Set up your profile</Link>
          </div>
        </div>
        <MatchGauge value={null} />
      </div>
    </section>
  );
}
