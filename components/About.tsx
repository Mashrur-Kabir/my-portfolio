"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  Coffee,
  Layers,
  Music,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import CopyButton from "@/components/ui/CopyButton";

const EMAIL = "mashrurkabirriyan@gmail.com";

const story =
  "I'm a full-stack developer from Dhaka who graduated in July 2026 with a B.Sc. in Computing & Information Systems, majoring in AI in IoT. Somewhere along the way I stopped treating projects as coursework and started treating them as products. I've shipped seven production-grade applications — Multi-Vendor platforms, RAG-powered AI tools and QA frameworks — and my current obsession is quietly embedding intelligence into everyday web software.";

const highlight = new Set(["products", "six", "intelligence", "shipped"]);

const ledger = [
  ["Based in", "Dhaka, Bangladesh"],
  ["Degree", "B.Sc. in CIS · AI in IoT"],
  ["Graduated", "29 July 2026"],
  ["Convocation", "04 January 2027"],
  ["CGPA", "3.97 / 4.00"],
  ["Working", "Solo · full-stack · AI"],
];

const principles = [
  {
    icon: MousePointerClick,
    title: "Thoughtful UX",
    text: "Interfaces that explain themselves and respond instantly.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable systems",
    text: "Validation at every boundary, authorization on the server.",
  },
  {
    icon: Layers,
    title: "Clean architecture",
    text: "Service layers and clear domains instead of tangled handlers.",
  },
  {
    icon: Zap,
    title: "Fast iteration",
    text: "Small, shippable steps with tests guarding the path.",
  },
];

const beyond = [
  { icon: Terminal, label: "Open-source tinkering" },
  { icon: Coffee, label: "Late-night builds" },
  { icon: Music, label: "Music & gaming" },
  { icon: Sparkles, label: "AI experiments" },
];

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const isHot = highlight.has(word.replace(/[^a-z]/gi, "").toLowerCase());
  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.28em] inline-block ${isHot ? "italic text-accent" : ""}`}
    >
      {word}
    </motion.span>
  );
}

export default function About() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = story.split(" ");

  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="bg-dots fade-y absolute inset-0 -z-10 opacity-50" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="01" kicker="About">
          A developer who ships <em>products</em>, not just projects.
        </SectionHeading>

        <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          {/* ───── Sticky ID ledger ───── */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <aside className="panel relative overflow-hidden p-7">
              <div className="bg-hatch absolute -right-10 -top-10 size-40 rotate-12 opacity-80" />
              <p className="relative font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted">
                Field notes — Nº 001
              </p>
              <h3 className="wonk relative mt-2 font-display text-3xl leading-tight">
                Md. Mashrur <span className="italic text-accent">Kabir</span>
              </h3>

              <dl className="relative mt-7 space-y-3.5">
                {ledger.map(([k, v]) => (
                  <div key={k} className="flex items-baseline gap-3 text-sm">
                    <dt className="shrink-0 font-mono text-[0.68rem] uppercase tracking-wider text-muted">
                      {k}
                    </dt>
                    <span className="mb-1 h-px flex-1 border-b border-dashed border-line" />
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="relative mt-7 flex flex-wrap items-center gap-3">
                <CopyButton value={EMAIL} />
                <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-wider text-muted">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-70" />
                    <span className="relative inline-flex size-2 rounded-full bg-accent-2" />
                  </span>
                  Available
                </span>
              </div>

              {/* Barcode strip */}
              <div
                aria-hidden
                className="relative mt-7 h-9 opacity-70"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, var(--ink) 0 2px, transparent 2px 5px, var(--ink) 5px 6px, transparent 6px 10px, var(--ink) 10px 13px, transparent 13px 16px)",
                }}
              />
              <p className="relative mt-2 text-center font-mono text-[0.6rem] tracking-[0.4em] text-muted">
                MK · DHAKA · 2026
              </p>
            </aside>
          </Reveal>

          {/* ───── Story + principles ───── */}
          <div>
            <p
              ref={textRef}
              className="wonk font-display text-[1.7rem] leading-[1.28] tracking-tight sm:text-4xl"
            >
              {words.map((w, i) => {
                const start = i / words.length;
                const end = Math.min(start + 1.6 / words.length, 1);
                return (
                  <Word
                    key={`${w}-${i}`}
                    word={w}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </p>

            <div className="mt-16 grid gap-4 sm:grid-cols-2">
              {principles.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.08}>
                  <div className="panel group h-full p-6 transition-transform duration-300 hover:-translate-y-1.5">
                    <div className="mb-4 grid size-10 place-items-center rounded-xl border border-line bg-surface-2 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-ink">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="wonk font-display text-2xl">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12">
              <p className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted">
                Beyond the code
              </p>
              <div className="flex flex-wrap gap-4 pb-2">
                {beyond.map(({ icon: Icon, label }) => (
                  <span key={label} className="keycap keycap--sm">
                    <Icon className="size-3.5" />
                    {label}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
