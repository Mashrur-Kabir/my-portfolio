"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import SectionHeading from "@/components/ui/SectionHeading";
import Keycap from "@/components/ui/Keycap";
import ProjectArt from "@/components/ui/ProjectArt";
import { categoryLabel, projects, type Project } from "@/data/projects";

function Card({
  project,
  i,
  total,
  progress,
}: {
  project: Project;
  i: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const scale = useTransform(
    progress,
    [i / total, 1],
    [1, Math.max(0.88, 1 - (total - 1 - i) * 0.035)],
  );
  const flip = i % 2 === 1;

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      className="lg:sticky lg:pb-20"
      style={{ top: `calc(6.5rem + ${i * 1.25}rem)` }}
    >
      <motion.article
        style={{ scale }}
        onPointerMove={onMove}
        className="panel group relative origin-top overflow-hidden rounded-[2rem]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(480px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklab, var(--accent) 13%, transparent), transparent 62%)",
          }}
        />

        <div className="grid lg:min-h-[27rem] lg:grid-cols-[1.05fr_0.95fr]">
          {/* Text */}
          <div className="relative z-20 flex flex-col p-7 sm:p-10">
            <div className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">
              <span>
                <span className="text-accent">0{i + 1}</span> / 0{total}
              </span>
              <span className="flex items-center gap-2">
                {project.featured && (
                  <span className="rounded-md bg-accent px-2 py-0.5 text-accent-ink">
                    Featured
                  </span>
                )}
                <span className="rounded-md border border-line px-2 py-0.5">
                  {categoryLabel[project.category]}
                </span>
              </span>
            </div>

            <h3 className="wonk mt-6 font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl">
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors hover:text-accent"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted">
              {project.subtitle}
            </p>
            <p className="mt-5 max-w-lg leading-relaxed text-muted">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 7).map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-wider"
                >
                  {t}
                </span>
              ))}
              {project.stack.length > 7 && (
                <span className="px-1 py-1 font-mono text-[0.65rem] text-muted">
                  +{project.stack.length - 7}
                </span>
              )}
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-4 pt-9">
              <Keycap
                href={`/projects/${project.slug}`}
                variant="accent"
                size="sm"
              >
                Case study <ArrowUpRight className="size-3.5" />
              </Keycap>
              {project.liveUrl && (
                <Keycap href={project.liveUrl} size="sm">
                  <ExternalLink className="size-3.5" /> Live
                </Keycap>
              )}
              <Keycap href={project.githubUrl} size="sm">
                <FaGithub className="size-3.5" /> Code
              </Keycap>
            </div>
          </div>

          {/* Art */}
          <ProjectArt
            slug={project.slug}
            className={`min-h-64 border-t border-line transition-transform duration-700 lg:min-h-full lg:border-t-0 ${
              flip ? "lg:order-first lg:border-r" : "lg:border-l"
            } border-line`}
          />
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="bg-grid fade-y absolute inset-0 -z-10 opacity-40" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="03" kicker="Selected work">
          {projects.length} things I&apos;ve <em>built</em> and shipped.
        </SectionHeading>

        <div ref={listRef} className="space-y-8 lg:space-y-0">
          {projects.map((p, i) => (
            <Card
              key={p.slug}
              project={p}
              i={i}
              total={projects.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
