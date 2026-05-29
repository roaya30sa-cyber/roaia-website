import { Reveal } from "@/components/ui/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "center" | "start";
  tone?: "dark" | "light";
}) {
  const isLight = tone === "light"; // light = on dark background -> light text
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : "text-start"}`}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={`inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] ${
              isLight ? "text-gold-300" : "text-gold-600"
            }`}
          >
            <span className="h-px w-6 bg-gold-500" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={`font-display mt-3 text-3xl font-bold leading-tight sm:text-4xl ${
            isLight ? "text-white" : "text-navy-900"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.1}>
          <p
            className={`mt-4 text-lg leading-relaxed ${
              isLight ? "text-white/65" : "text-slate-600"
            }`}
          >
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}
