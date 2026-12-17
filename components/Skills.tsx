"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  const [groupId, setGroupId] = useState(skillGroups[0].id);
  const [pick, setPick] = useState<string | null>(null);

  const group = skillGroups.find((g) => g.id === groupId) ?? skillGroups[0];
  const focus = group.skills.find((s) => s.name === pick) ?? null;
  const total = skillGroups.reduce((n, g) => n + g.skills.length, 0);

  const selectGroup = (id: string) => {
    setGroupId(id);
    setPick(null);
  };

  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="bg-grid fade-y absolute inset-0 -z-10 opacity-40" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="02" kicker="Toolkit">
          {total} keys I can <em>play</em> by heart.
        </SectionHeading>

        <div className="grid gap-8 lg:grid-cols-[15rem_1fr] lg:gap-12">
          {/* ───── Category keys ───── */}
          <Reveal>
            <div
              role="tablist"
              aria-label="Skill categories"
              className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-6 pt-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {skillGroups.map((g, i) => (
                <button
                  key={g.id}
                  role="tab"
                  type="button"
                  aria-selected={g.id === groupId}
                  aria-pressed={g.id === groupId}
                  onClick={() => selectGroup(g.id)}
                  className="keycap keycap--sm shrink-0 justify-between lg:w-full"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-accent">0{i + 1}</span>
                    {g.label}
                  </span>
                  <span className="text-muted">{g.skills.length}</span>
                </button>
              ))}
            </div>
          </Reveal>

          {/* ───── Keyboard deck ───── */}
          <Reveal delay={0.1}>
            <div className="panel relative p-4 sm:p-6">
              {/* Screen */}
              <div className="relative overflow-hidden rounded-2xl bg-ink p-5 text-bg sm:p-6">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, currentColor 0 1px, transparent 1px 3px)",
                  }}
                />
                <div className="relative flex items-start justify-between gap-4 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-bg/60">
                  <span>{group.label}</span>
                  <span className="hidden items-center gap-4 sm:flex">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-accent" /> shipped
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full border border-bg/60" />{" "}
                      practised
                    </span>
                  </span>
                </div>

                <div
                  className="relative mt-4 min-h-[5.5rem]"
                  aria-live="polite"
                >
                  <p className="font-mono text-lg sm:text-xl">
                    <span className="text-accent">&gt; </span>
                    {focus ? focus.name : "select a key"}
                    <span className="ml-1 inline-block h-[1.1em] w-2 translate-y-[0.2em] animate-blink bg-accent" />
                  </p>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-bg/70 sm:text-base">
                    {focus ? focus.note : group.blurb}
                  </p>
                </div>
              </div>

              {/* Keys */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  className="mt-7 grid grid-cols-2 gap-x-4 gap-y-6 pb-3 sm:grid-cols-3 xl:grid-cols-4"
                >
                  {group.skills.map((s, i) => {
                    const Icon = s.icon;
                    return (
                      <motion.div
                        key={s.name}
                        initial={{ opacity: 0, y: 18, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 24,
                          delay: i * 0.04,
                        }}
                      >
                        <button
                          type="button"
                          aria-pressed={pick === s.name}
                          onClick={() => setPick(s.name)}
                          onMouseEnter={() => setPick(s.name)}
                          onFocus={() => setPick(s.name)}
                          className="keycap w-full flex-col gap-2.5 px-3 py-5 normal-case tracking-normal"
                        >
                          <span
                            aria-hidden
                            className={`absolute right-2.5 top-2.5 size-2 rounded-full ${
                              s.practiced ? "border border-muted" : "bg-accent"
                            }`}
                          />
                          <Icon className="size-7 text-ink" />
                          <span className="text-[0.78rem] uppercase tracking-wider">
                            {s.name}
                          </span>
                        </button>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
