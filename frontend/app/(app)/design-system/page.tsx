"use client";
import { PageHeader } from "@/components/shell/PageHeader";
import { Chip } from "@/components/ui/Chip";
import { MatchGauge } from "@/components/ui/MatchGauge";
import { Sparkbars } from "@/components/ui/Sparkbars";

export default function DesignSystem() {
  return (
    <>
      <PageHeader title="Design system" blurb="Component reference. Values below are placeholders to show states, not real jobs or scores." />
      <div className="space-y-10 px-4 py-10 md:pl-28 md:pr-10">
        <section>
          <h2 className="mb-4 text-lg font-light">Match gauge</h2>
          <div className="flex flex-wrap gap-8">
            {[null, 42, 79, 96].map((v, i) => <MatchGauge key={i} value={v} />)}
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-lg font-light">Chips</h2>
          <div className="flex flex-wrap gap-2"><Chip>Full time</Chip><Chip>Remote</Chip><Chip active>Senior</Chip></div>
        </section>
        <section className="glass max-w-sm p-6 text-white">
          <h2 className="mb-4 text-lg font-light">Spark bars</h2>
          <Sparkbars values={[3, 5, 4, 7, 6, 9, 5, 8, 6, 7, 4]} />
        </section>
      </div>
    </>
  );
}
