import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Keycap from "@/components/ui/Keycap";
import Reveal from "@/components/ui/Reveal";
import ProjectArt from "@/components/ui/ProjectArt";
import { categoryLabel, projects } from "@/data/projects";
import PaletteSwitcher from "@/components/themes/PaletteSwitcher";
import ThemeToggle from "@/components/themes/ThemeToggle";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    openGraph: {
      title: `${p.title} — ${p.subtitle}`,
      description: p.description,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();

  const project = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <main className="relative min-h-screen pb-24">
      <div className="bg-grid fade-y absolute inset-x-0 top-0 -z-10 h-[40rem] opacity-40" />

      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 pt-6 sm:px-8">
        <Keycap href="/#projects" size="sm">
          <ArrowLeft className="size-3.5" /> All projects
        </Keycap>
        <div className="flex items-center gap-2">
          <PaletteSwitcher />
          <ThemeToggle />
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mt-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-accent">0{i + 1}</span> / 0{projects.length} ·{" "}
            {categoryLabel[project.category]}
            {project.featured && " · Featured"}
          </p>
          <h1 className="wonk mt-4 font-display text-6xl leading-[0.92] tracking-tight sm:text-8xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-xl text-muted">
            {project.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            {project.liveUrl && (
              <Keycap href={project.liveUrl} variant="accent">
                <ExternalLink className="size-4" /> Live demo
              </Keycap>
            )}
            <Keycap href={project.githubUrl}>
              <FaGithub className="size-4" /> View code
            </Keycap>
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <ProjectArt
            slug={project.slug}
            className="aspect-[16/9] rounded-[2rem] border border-line sm:aspect-[16/7]"
          />
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.62fr_1.38fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-8 lg:self-start">
            <aside className="panel p-6">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted">
                Tech stack
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-wider"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 border-t border-dashed border-line pt-5 font-mono text-[0.68rem] uppercase tracking-wider text-muted">
                <p className="flex justify-between">
                  <span>Category</span>
                  <span className="text-ink">
                    {categoryLabel[project.category]}
                  </span>
                </p>
                <p className="mt-2 flex justify-between">
                  <span>Role</span>
                  <span className="text-ink">Solo · end to end</span>
                </p>
              </div>
            </aside>
          </Reveal>

          <div className="space-y-16">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                01 — Overview
              </p>
              <p className="mt-4 text-lg leading-[1.75] text-muted sm:text-xl">
                {project.fullDescription}
              </p>
            </Reveal>

            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                02 — The hard part
              </p>
              <blockquote className="wonk mt-4 border-l-2 border-accent pl-6 font-display text-2xl italic leading-snug sm:text-3xl">
                {project.challenges}
              </blockquote>
            </Reveal>

            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                03 — What&apos;s next
              </p>
              <p className="mt-4 text-lg leading-[1.75] text-muted">
                {project.future}
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-24">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { p: prev, dir: "Previous", icon: ArrowLeft },
              { p: next, dir: "Next", icon: ArrowRight },
            ].map(({ p, dir, icon: Icon }) => (
              <Link
                key={dir}
                href={`/projects/${p.slug}`}
                className={`panel group p-6 transition-transform duration-300 hover:-translate-y-1 ${
                  dir === "Next" ? "sm:text-right" : ""
                }`}
              >
                <p
                  className={`flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted ${
                    dir === "Next" ? "sm:justify-end" : ""
                  }`}
                >
                  {dir === "Previous" && <Icon className="size-3.5" />}
                  {dir} project
                  {dir === "Next" && <Icon className="size-3.5" />}
                </p>
                <p className="wonk mt-2 font-display text-3xl transition-colors group-hover:text-accent">
                  {p.title}
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Keycap href="/#contact" variant="accent">
              Start a project together <ArrowUpRight className="size-4" />
            </Keycap>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
