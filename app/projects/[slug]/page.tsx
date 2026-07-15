import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  GitBranch,
  Zap,
  Lightbulb,
  AlertCircle,
} from "lucide-react";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Back */}
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-mono text-xs text-white/50 hover:text-cyan-neon mb-10 transition-colors group"
      >
        <ArrowLeft
          size={14}
          className="group-hover:-translate-x-1 transition-transform"
        />{" "}
        Back to Projects
      </Link>

      {/* Header */}
      <div
        className={`h-1 w-24 rounded-full bg-linear-to-r ${project.gradient} mb-8`}
      />
      <div className="mb-2 flex flex-wrap items-center gap-3">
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
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-2">
        {project.title}
      </h1>
      <p className="text-white/50 font-mono text-sm mb-8">{project.subtitle}</p>

      {/* Action links */}
      <div className="flex flex-wrap gap-3 mb-12">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gradient text-void font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 text-sm"
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        )}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="glass border border-cyan-neon/25 text-cyan-neon font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 text-sm hover:bg-cyan-neon/10 transition-all"
        >
          <GitBranch size={14} /> View Code
        </a>
      </div>

      {/* Stack */}
      <div className="glass rounded-2xl p-6 border border-white/8 mb-8">
        <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
          <Zap size={16} className="text-cyan-neon" /> Tech Stack
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-3 py-1.5 rounded-full bg-cyan-neon/8 border border-cyan-neon/15 text-cyan-neon/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="glass rounded-2xl p-6 border border-white/8 mb-8">
        <h2 className="font-display font-semibold text-white mb-4">
          About This Project
        </h2>
        <p className="text-white/65 leading-relaxed">
          {project.fullDescription}
        </p>
      </div>

      {/* Challenges + Future */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-6 border border-white/8">
          <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
            <AlertCircle size={16} className="text-violet-soft" /> Challenges
          </h2>
          <p className="text-white/60 text-sm leading-relaxed">
            {project.challenges}
          </p>
        </div>
        <div className="glass rounded-2xl p-6 border border-white/8">
          <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
            <Lightbulb size={16} className="text-yellow-400" /> Future
            Improvements
          </h2>
          <p className="text-white/60 text-sm leading-relaxed">
            {project.future}
          </p>
        </div>
      </div>
    </main>
  );
}
