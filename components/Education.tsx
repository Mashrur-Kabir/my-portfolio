"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Star, BookOpen } from "lucide-react";

const coursework = [
  "Modern Web Development & Engineering",
  "Data Structures & Algorithms",
  "Database Management Systems",
  "Machine Learning",
  "Artificial Intelligence",
  "Software Quality Assurance",
  "IoT",
  "Cloud Computing",
];

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 sm:py-28 lg:py-32 relative">
      <div className="absolute left-1/4 top-1/2 w-96 h-96 bg-violet-electric/6 rounded-full blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-16">
            <p className="font-mono text-cyan-neon text-sm mb-2">{`// 03. academic background`}</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              <span className="gradient-text">Education</span>
            </h2>
            <div className="mt-4 h-[2px] w-16 bg-linear-to-r from-cyan-neon to-transparent" />
          </div>

          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass glow-border rounded-[2rem] p-8 border border-cyan-neon/15 hover:border-cyan-neon/30 transition-all overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.18)]"
            >
              <div className="absolute top-0 right-0 h-32 w-32 bg-linear-to-bl from-cyan-neon/10 to-transparent" />

              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-neon/20 bg-linear-to-br from-cyan-neon/20 to-violet-electric/20">
                  <GraduationCap size={24} className="text-cyan-neon" />
                </div>

                <div className="flex-1">
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="mb-1 font-display text-xl font-bold text-white">
                        B.Sc. in Computing & Information Systems
                      </h3>
                      <p className="font-medium text-cyan-neon">
                        Daffodil International University
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block font-mono text-xs text-white/40">
                        May 2022 – Jun 2026
                      </span>
                      <div className="mt-2 flex items-center justify-end gap-1.5">
                        <Star
                          size={14}
                          className="text-yellow-400"
                          fill="currentColor"
                        />
                        <span className="font-display text-2xl font-bold text-cyan-neon">
                          3.96
                        </span>
                        <span className="text-sm text-white/40">/ 4.00</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                    <div className="mb-3 flex items-center gap-2">
                      <BookOpen size={14} className="text-violet-soft" />
                      <span className="font-mono text-xs uppercase tracking-[0.3em] text-violet-soft">
                        Relevant Coursework
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {coursework.map((course) => (
                        <span
                          key={course}
                          className="cursor-default rounded-full border border-violet-soft/15 bg-violet-soft/8 px-3 py-1.5 font-mono text-xs text-violet-soft/70 transition-all hover:border-violet-soft/30 hover:text-violet-soft"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
