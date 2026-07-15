"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, GitBranch, ArrowRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/projects";

const filters = ["All", "fullstack", "ai", "qa"] as const;
type Filter = (typeof filters)[number];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState<Filter>("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24 sm:py-28 lg:py-32 relative">
      <div className="absolute left-1/3 bottom-0 w-96 h-96 bg-violet-electric/6 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12 sm:mb-14">
            <p className="font-mono text-cyan-neon text-sm mb-2">{`// 05. things I&apos;ve built`}</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="mt-4 h-[2px] w-16 bg-linear-to-r from-cyan-neon to-transparent" />
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`font-mono text-xs px-5 py-2 rounded-full border transition-all duration-200 capitalize ${
                  active === f
                    ? "bg-cyan-neon/15 border-cyan-neon/40 text-cyan-neon"
                    : "border-white/10 text-white/50 hover:border-white/25 hover:text-white/75"
                }`}
              >
                {f === "All"
                  ? "All"
                  : f === "fullstack"
                    ? "Full-Stack"
                    : f === "ai"
                      ? "AI / ML"
                      : "QA"}
              </button>
            ))}
          </div>

          {/* Project grid */}
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="hover-lift-card glass rounded-[1.6rem] border border-white/5 overflow-hidden transition duration-150 ease-out hover:border-cyan-neon/20 hover:shadow-[0_16px_50px_rgba(0,212,255,0.12)] group flex flex-col"
              >
                {/* Card header gradient */}
                <div
                  className={`h-2 w-full bg-linear-to-r ${project.gradient}`}
                />

                <div className="p-6 flex flex-col flex-1">
                  {/* Category badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/40 capitalize">
                      {project.category === "fullstack"
                        ? "Full-Stack"
                        : project.category === "ai"
                          ? "AI / ML"
                          : "QA"}
                    </span>
                    {project.featured && (
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-cyan-neon/10 border border-cyan-neon/20 text-cyan-neon">
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-1 group-hover:text-cyan-neon transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs text-white/40 mb-4">
                    {project.subtitle}
                  </p>
                  <p className="text-white/60 text-sm leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  {/* Stack tags (first 4) */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-1 rounded bg-white/5 border border-white/8 text-white/50"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="font-mono text-[10px] px-2 py-1 rounded bg-white/5 border border-white/8 text-white/40">
                        +{project.stack.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="flex items-center gap-1.5 text-cyan-neon text-xs font-medium transition duration-150 ease-out"
                    >
                      View Details <ArrowRight size={13} />
                    </Link>
                    <div className="ml-auto flex gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 glass rounded-full flex items-center justify-center border border-white/10 text-white/50 transition duration-150 ease-out hover:text-cyan-neon hover:border-cyan-neon/30"
                        >
                          <ExternalLink size={13} />
                        </a>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 glass rounded-full flex items-center justify-center border border-white/10 text-white/50 hover:text-cyan-neon hover:border-cyan-neon/30 transition-all"
                      >
                        <GitBranch size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
