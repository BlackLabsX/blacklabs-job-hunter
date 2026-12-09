export function PageHeader({ title, blurb, children }: { title: string; blurb: string; children?: React.ReactNode }) {
  return (
    <section className="hero px-4 pb-14 pt-32 md:pl-28 md:pr-10">
      <h1 className="relative text-[40px] font-light leading-none tracking-tight md:text-6xl">{title}</h1>
      <p className="relative mt-3 max-w-xl text-white/80">{blurb}</p>
      {children}
    </section>
  );
}
