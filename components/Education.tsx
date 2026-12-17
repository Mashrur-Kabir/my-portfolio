"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "motion/react";
import { GraduationCap } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

/* ───────── Data (from the official transcript) ───────── */

type Course = { code: string; title: string; lab?: boolean; note?: string };

const courseGroups: { id: string; label: string; courses: Course[] }[] = [
  {
    id: "web",
    label: "Software & Web",
    courses: [
      {
        code: "CIS 499",
        title: "Project / Thesis / Internship",
        note: "Capstone · 9 cr",
      },
      { code: "CIS 324", title: "Web Engineering", lab: true },
      { code: "CIS 133", title: "Website Development Essentials", lab: true },
      { code: "CIS 235", title: "Software Engineering" },
      { code: "CIS 411", title: "Software Quality Assurance and Testing" },
      { code: "CIS 216", title: "Object Oriented Programming", lab: true },
      { code: "CIS 115", title: "Structured Programming", lab: true },
    ],
  },
  {
    id: "core",
    label: "Core CS",
    courses: [
      { code: "CIS 122", title: "Data Structure", lab: true },
      { code: "CIS 132", title: "Algorithms", lab: true },
      { code: "CIS 123", title: "Discrete Mathematics" },
      { code: "CIS 232", title: "Operating Systems", lab: true },
      { code: "CIS 222", title: "Database Management System", lab: true },
      { code: "CIS 211", title: "Computer Networks", lab: true },
      { code: "CIS 131", title: "Computer Architecture and Organization" },
      { code: "STA 101", title: "Statistics-I" },
    ],
  },
  {
    id: "ai",
    label: "AI & Data",
    courses: [
      { code: "CIS 313", title: "Artificial Intelligence", lab: true },
      { code: "IoT 429", title: "Machine Learning for IoT", lab: true },
      { code: "CIS 312", title: "Big Data Analytics and Applications" },
      { code: "IoT 439", title: "IoT and Data Analytics", lab: true },
    ],
  },
  {
    id: "systems",
    label: "Systems & Security",
    courses: [
      { code: "CIS 325", title: "Cloud Computing" },
      {
        code: "CIS 311",
        title: "Network Security and Cryptography",
        lab: true,
      },
      {
        code: "CIS 331",
        title: "Introduction to Blockchain and Cryptocurrencies",
      },
      {
        code: "IoT 336",
        title: "Introduction to IoT and Embedded Systems",
        lab: true,
      },
      { code: "IoT 417", title: "Microprocessor and Embedded Systems" },
      { code: "IoT 325", title: "Electronic Devices and Circuits", lab: true },
      { code: "CIS 121", title: "Introduction to Industry 4.0" },
    ],
  },
  {
    id: "is",
    label: "Info Systems & Business",
    courses: [
      {
        code: "CIS 323",
        title: "Information System Architecture and Planning",
        lab: true,
      },
      { code: "CIS 231", title: "Information System Analysis" },
      { code: "CIS 221", title: "Information Systems Engineering" },
      { code: "CIS 414", title: "Information System Management" },
      { code: "MGT 422", title: "Industrial Management" },
      { code: "FIN 232", title: "Financial Management System" },
      { code: "ECO 314", title: "Economics" },
      { code: "ACC 213", title: "Accounting" },
    ],
  },
];

const timeline = [
  { label: "Enrolled", date: "Summer 2022", done: true },
  { label: "Result published", date: "28 Jul 2026", done: true },
  { label: "Graduated", date: "29 Jul 2026", done: true },
  { label: "Convocation", date: "04 Jan 2027", done: false },
];

const CONVOCATION = new Date("2027-01-04T00:00:00+06:00").getTime();

/* ───────── Small pieces ───────── */

function CountUp({ to, decimals = 2 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => v.toFixed(decimals));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, to, value]);

  return <motion.span ref={ref}>{text}</motion.span>;
}

function Tile({ value, label }: { value: number | null; label: string }) {
  const display = value === null ? "--" : String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative grid h-16 w-full place-items-center overflow-hidden rounded-xl border border-line bg-surface-2 sm:h-20">
        <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={display}
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="wonk font-display text-3xl tabular-nums sm:text-4xl"
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
        {label}
      </span>
    </div>
  );
}

function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const first = setTimeout(() => setNow(Date.now()), 0);
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  if (now !== null && now >= CONVOCATION) {
    return (
      <p className="wonk font-display text-3xl italic text-accent">
        Convocation completed 🎓
      </p>
    );
  }

  const diff = now === null ? null : CONVOCATION - now;
  const parts =
    diff === null
      ? [null, null, null, null]
      : [
          Math.floor(diff / 86_400_000),
          Math.floor((diff / 3_600_000) % 24),
          Math.floor((diff / 60_000) % 60),
          Math.floor((diff / 1000) % 60),
        ];

  return (
    <div className="grid grid-cols-4 gap-2.5">
      {["Days", "Hours", "Min", "Sec"].map((l, i) => (
        <Tile key={l} label={l} value={parts[i]} />
      ))}
    </div>
  );
}

/* ───────── Section ───────── */

export default function Education() {
  const [tab, setTab] = useState(courseGroups[0].id);
  const group = courseGroups.find((g) => g.id === tab) ?? courseGroups[0];

  return (
    <section id="education" className="relative py-28 sm:py-36">
      <div className="bg-dots fade-y absolute inset-0 -z-10 opacity-50" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="04" kicker="Education">
          Four years, one <em>degree</em>, a strong finish.
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          {/* ───── Diploma ───── */}
          <Reveal>
            <article className="panel relative h-full overflow-hidden p-7 sm:p-10">
              <div className="bg-hatch absolute inset-0 opacity-40" />
              <div className="pointer-events-none absolute inset-3 rounded-[1.1rem] border border-dashed border-line" />

              {/* Seal */}
              <div className="absolute right-6 top-6 hidden size-28 sm:block">
                <motion.svg
                  viewBox="0 0 100 100"
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 40,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                  className="size-full"
                >
                  <circle cx="50" cy="50" r="49" className="fill-accent" />
                  <defs>
                    <path
                      id="seal-circle"
                      d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    />
                  </defs>
                  <text className="fill-accent-ink font-mono text-[8.2px] uppercase tracking-[0.12em]">
                    <textPath href="#seal-circle">
                      Daffodil International University • 2022 – 2026 •
                    </textPath>
                  </text>
                </motion.svg>
                <GraduationCap className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 text-accent-ink" />
              </div>

              <div className="relative">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted">
                  Bachelor of Science · 4-year programme
                </p>
                <h3 className="wonk mt-3 max-w-xl font-display text-4xl leading-[1.02] tracking-tight sm:text-5xl">
                  Computing &amp;{" "}
                  <span className="italic text-accent">Information</span> System
                </h3>
                <p className="mt-4 text-lg">
                  Major in{" "}
                  <span className="font-medium">
                    Artificial Intelligence in IoT
                  </span>
                </p>
                <p className="mt-1 text-muted">
                  Daffodil International University · Dhaka · 43rd batch
                </p>

                {/* Stats */}
                <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-3">
                  <div className="col-span-2 sm:col-span-1">
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                      Final CGPA
                    </p>
                    <p className="wonk mt-1 font-display text-7xl leading-none tracking-tight sm:text-8xl">
                      <CountUp to={3.97} />
                      <span className="ml-2 text-xl text-muted">/ 4.00</span>
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                      Credits
                    </p>
                    <p className="wonk mt-1 font-display text-5xl leading-none">
                      <CountUp to={142} decimals={0} />
                      <span className="ml-1.5 text-lg text-muted">/ 142</span>
                    </p>
                    <p className="mt-2 text-sm text-muted">
                      All requirements completed
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                      Grading
                    </p>
                    <p className="wonk mt-1 font-display text-5xl leading-none">
                      UGC
                    </p>
                    <p className="mt-2 text-sm text-muted">4.00 scale</p>
                  </div>
                </div>

                {/* Timeline */}
                <ol className="relative mt-12 grid grid-cols-4 gap-2">
                  <div className="absolute left-[12.5%] right-[12.5%] top-[0.45rem] h-px bg-line" />
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.4,
                      delay: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute left-[12.5%] top-[0.45rem] h-px w-[50%] origin-left bg-accent"
                  />
                  {timeline.map((t) => (
                    <li key={t.label} className="relative text-center">
                      <span
                        className={`relative mx-auto block size-3.5 rounded-full border-2 ${
                          t.done
                            ? "border-accent bg-accent"
                            : "border-accent bg-bg"
                        }`}
                      />
                      <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-wider text-muted">
                        {t.label}
                      </p>
                      <p className="text-sm font-medium">{t.date}</p>
                    </li>
                  ))}
                </ol>

                <p className="mt-9 text-sm text-muted">
                  Official transcript available on request.
                </p>
              </div>
            </article>
          </Reveal>

          {/* ───── Convocation ticket ───── */}
          <Reveal delay={0.12}>
            <aside className="panel relative flex h-full flex-col p-7">
              <span className="absolute -left-3 top-[58%] size-6 rounded-full border border-line bg-bg" />
              <span className="absolute -right-3 top-[58%] size-6 rounded-full border border-line bg-bg" />

              <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted">
                Admit one · Convocation
              </p>
              <h3 className="wonk mt-2 font-display text-4xl leading-none">
                04 <span className="italic text-accent">Jan</span> 2027
              </h3>
              <p className="mt-2 text-sm text-muted">
                Daffodil International University, Dhaka
              </p>

              <div className="mt-8">
                <Countdown />
              </div>

              <div className="my-8 border-t border-dashed border-line" />

              <p className="text-sm leading-relaxed text-muted">
                Degree completed on 29 July 2026. The ceremony is the formal
                finish line.
              </p>
              <div
                aria-hidden
                className="mt-auto h-8 pt-6 opacity-60"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, var(--ink) 0 2px, transparent 2px 5px, var(--ink) 5px 6px, transparent 6px 10px, var(--ink) 10px 13px, transparent 13px 16px)",
                  backgroundSize: "100% 2rem",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "bottom",
                  height: "3.5rem",
                }}
              />
            </aside>
          </Reveal>
        </div>

        {/* ───── Coursework ───── */}
        <Reveal className="mt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted">
                Relevant coursework
              </p>
              <h3 className="wonk mt-1 font-display text-3xl sm:text-4xl">
                What the transcript{" "}
                <span className="italic text-accent">says</span>
              </h3>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Coursework categories"
            className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-6 pt-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {courseGroups.map((g) => (
              <button
                key={g.id}
                role="tab"
                type="button"
                aria-selected={tab === g.id}
                aria-pressed={tab === g.id}
                onClick={() => setTab(g.id)}
                className="keycap keycap--sm shrink-0"
              >
                {g.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.ul
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.12 } }}
              transition={{ duration: 0.35 }}
              className="grid gap-3 md:grid-cols-2"
            >
              {group.courses.map((c, i) => (
                <motion.li
                  key={c.code}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.4 }}
                  className="panel flex items-center gap-4 !rounded-2xl px-4 py-3.5 transition-colors hover:bg-surface-2"
                >
                  <span className="w-16 shrink-0 font-mono text-xs text-accent">
                    {c.code}
                  </span>
                  <span className="flex-1 text-[0.95rem] leading-snug">
                    {c.title}
                  </span>
                  {c.note && (
                    <span className="shrink-0 font-mono text-[0.6rem] uppercase tracking-wider text-muted">
                      {c.note}
                    </span>
                  )}
                  {c.lab && (
                    <span className="shrink-0 rounded-md border border-line px-1.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-wider text-muted">
                      + Lab
                    </span>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
