"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Terminal, Zap, Coffee, Music } from "lucide-react";

const interests = [
  { icon: Terminal, label: "Open-Source Tinkering" },
  { icon: Coffee, label: "Coffee & Late-Night Builds" },
  { icon: Music, label: "Music & Gaming" },
  { icon: Zap, label: "AI Research & Experiments" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 sm:py-28 lg:py-32 relative">
      <div className="absolute left-0 top-1/2 w-72 h-72 bg-violet-electric/8 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="mb-14 sm:mb-16">
            <p className="font-mono text-cyan-neon text-sm mb-2">{`// 01. who am I`}</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="mt-4 h-[2px] w-16 bg-linear-to-r from-cyan-neon to-transparent" />
          </div>

          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.55 }}
              className="section-shell rounded-[2rem] p-8 sm:p-10"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-neon/20 bg-cyan-neon/10 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.28em] text-cyan-neon">
                <span className="h-2 w-2 rounded-full bg-cyan-neon" />
                Product-minded engineer
              </div>
              <div className="mt-6 space-y-5 text-base leading-8 text-white/70">
                <p>
                  Hey — I&apos;m Mashrur. I&apos;m a final-year Computing &
                  Information Systems student at Daffodil International
                  University, graduating June 2026, and somewhere along the way
                  I made a shift from just understanding how things work to
                  actually{" "}
                  <span className="font-semibold text-white">
                    shipping things that work
                  </span>
                  .
                </p>
                <p>
                  That shift happened when I stopped treating projects as
                  coursework and started treating them as products. Since then
                  I&apos;ve built six production-grade applications — full-stack
                  SaaS platforms, AI-assisted workflows, and operational tools
                  that are designed to feel effortless for end users.
                </p>
                <p>
                  My current obsession is the intersection of web development
                  and AI. I&apos;ve been building with{" "}
                  <span className="font-semibold text-violet-soft">
                    LangChain, RAG pipelines, ChromaDB
                  </span>
                  , and experimenting with LLM-based automation because I
                  believe the most compelling software over the next few years
                  will be the kind that quietly embeds intelligence into daily
                  workflows.
                </p>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-slate-400">
                  What I care about
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "Thoughtful UX",
                    "Reliable systems",
                    "Clean architecture",
                    "Fast iteration",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyan-neon/15 bg-cyan-neon/10 px-3 py-1 text-xs text-cyan-neon"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.45 }}
                className="glass rounded-[1.6rem] p-6 border border-cyan-neon/10"
              >
                <h3 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="h-4 w-1.5 rounded-full bg-cyan-neon" />
                  Quick Info
                </h3>
                {[
                  ["🎓", "B.Sc. CIS — Daffodil International University"],
                  ["📅", "Graduating June 2026"],
                  ["⭐", "CGPA: 3.96 / 4.00"],
                  ["📍", "Dhaka, Bangladesh"],
                  ["💼", "Open to full-time & freelance"],
                  ["✉️", "mashrurkabirriyan@gmail.com"],
                ].map(([emoji, text]) => (
                  <div
                    key={text}
                    className="flex items-start gap-3 py-2 text-sm text-white/70"
                  >
                    <span className="mt-0.5">{emoji}</span>
                    <span>{text}</span>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.45 }}
                className="glass rounded-[1.6rem] p-6 border border-violet-soft/10"
              >
                <h3 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="h-4 w-1.5 rounded-full bg-violet-soft" />
                  Beyond Code
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {interests.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="hover-lift-soft flex items-center gap-3 rounded-xl border border-white/8 bg-white/5 px-3 py-3 transition duration-150 ease-out hover:border-cyan-neon/20 group"
                    >
                      <Icon
                        size={16}
                        className="text-cyan-neon/60 transition-colors group-hover:text-cyan-neon shrink-0"
                      />
                      <span className="text-xs text-white/60 transition-colors group-hover:text-white/80">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
