import { Reveal } from "@/components/ui/Reveal";

export default function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-36 pb-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(110% 80% at 70% 0%, #15243f 0%, #0a1428 55%, #060b18 100%)",
        }}
        aria-hidden
      />
      <div className="ring-grid-dark pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div
        className="animate-float-slow pointer-events-none absolute end-[10%] top-[20%] h-64 w-64 rounded-full bg-gold-500/15 blur-[90px]"
        aria-hidden
      />
      <div
        className="animate-float-slow pointer-events-none absolute start-[6%] bottom-[-10%] h-72 w-72 rounded-full bg-navy-600/40 blur-[100px]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-sm font-medium text-gold-300 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="font-display mt-5 text-4xl font-bold leading-[1.12] text-white sm:text-5xl">
            {title}
          </h1>
        </Reveal>
        {lead && (
          <Reveal delay={0.12}>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/65">{lead}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
