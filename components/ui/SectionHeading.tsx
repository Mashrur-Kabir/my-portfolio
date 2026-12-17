import Reveal from "@/components/ui/Reveal";

export default function SectionHeading({
  index,
  kicker,
  children,
}: {
  index: string;
  kicker: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal className="mb-14 sm:mb-20">
      <div className="mb-5 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        <span className="rounded-md border border-line bg-surface px-2 py-1 text-accent">
          {index}
        </span>
        <span>{kicker}</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <h2 className="wonk max-w-4xl font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl [&_em]:text-accent">
        {children}
      </h2>
    </Reveal>
  );
}
