"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    label: "Languages",
    color: "cyan",
    tags: ["JavaScript (ES2022+)", "TypeScript", "Python", "Java"],
  },
  {
    label: "Frontend",
    color: "violet",
    tags: [
      "Next.js 14+",
      "React.js",
      "Tailwind CSS",
      "Framer Motion",
      "TanStack Query",
      "Radix UI",
      "Zod",
      "Axios",
    ],
  },
  {
    label: "Backend",
    color: "cyan",
    tags: [
      "Node.js",
      "Express.js",
      "REST API",
      "Prisma ORM",
      "Stripe",
      "JWT / OAuth",
      "Nodemailer",
      "Better Auth",
    ],
  },
  {
    label: "AI & ML",
    color: "violet",
    tags: [
      "LangChain",
      "LangGraph",
      "ChromaDB",
      "PyTorch",
      "Pydantic",
      "Groq / Llama",
      "RAG Pipelines",
      "Prompt Engineering",
    ],
  },
  {
    label: "Testing & QA",
    color: "cyan",
    tags: [
      "Selenium (Python)",
      "Selenium (Java)",
      "pytest",
      "TestNG",
      "Maven",
      "K6",
      "Locust",
      "Grafana",
      "Prometheus",
      "OWASP",
      "Nmap",
      "POM Pattern",
    ],
  },
  {
    label: "Databases",
    color: "violet",
    tags: ["PostgreSQL", "MongoDB", "MySQL", "ChromaDB"],
  },
  {
    label: "DevOps & Tools",
    color: "cyan",
    tags: ["Git / GitHub", "Docker", "Vercel", "Cloudinary", "Streamlit"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 sm:py-28 lg:py-32 relative">
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-cyan-neon/6 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-14 sm:mb-16">
            <p className="font-mono text-cyan-neon text-sm mb-2">{`// 02. what I work with`}</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Skills & <span className="gradient-text">Technologies</span>
            </h2>
            <div className="mt-4 h-[2px] w-16 bg-linear-to-r from-cyan-neon to-transparent" />
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-neon">
              Focus areas
            </span>
            <span className="rounded-full bg-cyan-neon/10 px-2.5 py-1 text-xs text-cyan-neon">
              Frontend
            </span>
            <span className="rounded-full bg-violet-soft/10 px-2.5 py-1 text-xs text-violet-soft">
              Backend
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-slate-300">
              AI workflows
            </span>
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {skillCategories.map((cat, i) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`hover-lift-card glass rounded-[1.5rem] p-6 border transition duration-150 ease-out group ${
                  cat.color === "cyan"
                    ? "border-cyan-neon/10 hover:border-cyan-neon/30"
                    : "border-violet-soft/10 hover:border-violet-soft/30"
                }`}
              >
                <div className="mb-5 flex items-center gap-3">
                  <div
                    className={`h-5 w-2 rounded-full ${cat.color === "cyan" ? "bg-cyan-neon" : "bg-violet-soft"}`}
                  />
                  <h3
                    className={`font-display text-base font-semibold ${cat.color === "cyan" ? "text-cyan-neon" : "text-violet-soft"}`}
                  >
                    {cat.label}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full border px-3 py-1.5 font-mono text-xs transition-all duration-200 cursor-default ${
                        cat.color === "cyan"
                          ? "border-cyan-neon/15 bg-cyan-neon/5 text-cyan-neon/70 hover:border-cyan-neon/40 hover:bg-cyan-neon/15 hover:text-cyan-neon"
                          : "border-violet-soft/15 bg-violet-soft/5 text-violet-soft/70 hover:border-violet-soft/40 hover:bg-violet-soft/15 hover:text-violet-soft"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
