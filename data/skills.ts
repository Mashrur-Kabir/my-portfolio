import type { ComponentType } from "react";
import { FaJava } from "react-icons/fa6";
import {
  SiApachemaven,
  SiCelery,
  SiCloudinary,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFramer,
  SiGit,
  SiGrafana,
  SiJavascript,
  SiK6,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOwasp,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPrometheus,
  SiPydantic,
  SiPytest,
  SiPython,
  SiPytorch,
  SiRadixui,
  SiReact,
  SiRedis,
  SiSelenium,
  SiStreamlit,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiZod,
} from "react-icons/si";
import {
  Bug,
  Brain,
  Database,
  Gauge,
  KeyRound,
  Layers,
  Plug,
  Radar,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

type Icon = ComponentType<{ className?: string }>;

export type Skill = {
  name: string;
  icon: Icon;
  note: string;
  /** true = learned & practised hands-on, not yet shipped in a big project */
  practiced?: boolean;
};

export type SkillGroup = {
  id: string;
  label: string;
  blurb: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    blurb: "Four languages, picked for the job in front of me.",
    skills: [
      {
        name: "JavaScript",
        icon: SiJavascript,
        note: "ES2022+ — the backbone of my product work.",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        note: "Strict types across client, server and shared schemas.",
      },
      {
        name: "Python",
        icon: SiPython,
        note: "AI pipelines, automation and test suites.",
      },
      {
        name: "Java",
        icon: FaJava,
        note: "TestNG + Maven automation framework.",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    blurb: "Fast, accessible interfaces with careful motion.",
    skills: [
      {
        name: "Next.js",
        icon: SiNextdotjs,
        note: "App Router and SSR — Cinemania, Velvet Bite, this site.",
      },
      { name: "React", icon: SiReact, note: "Hooks-first UIs on React 19." },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        note: "v4 design tokens and component systems.",
      },
      {
        name: "Framer Motion",
        icon: SiFramer,
        note: "Scroll, layout and gesture animation.",
      },
      {
        name: "TanStack Query",
        icon: Layers,
        note: "Server-state caching and mutations on Cinemania.",
      },
      {
        name: "Radix UI",
        icon: SiRadixui,
        note: "Accessible primitives in Velvet Bite.",
      },
      {
        name: "Zod",
        icon: SiZod,
        note: "Schema validation at every API boundary.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    blurb: "Service-layer APIs with auth and billing done properly.",
    skills: [
      {
        name: "Node.js",
        icon: SiNodedotjs,
        note: "Runtime for every API I've shipped.",
      },
      {
        name: "Express",
        icon: SiExpress,
        note: "Domain-separated, service-driven backends.",
      },
      {
        name: "REST APIs",
        icon: Plug,
        note: "Resource design, error contracts, validation.",
      },
      {
        name: "Prisma",
        icon: SiPrisma,
        note: "Type-safe PostgreSQL access and migrations.",
      },
      {
        name: "Stripe",
        icon: SiStripe,
        note: "Subscriptions, webhooks and idempotency.",
      },
      {
        name: "JWT & OAuth",
        icon: KeyRound,
        note: "Google OAuth, JWT sessions, server-side role checks.",
      },
      {
        name: "Better Auth",
        icon: ShieldCheck,
        note: "Role-scoped sessions on Velvet Bite.",
      },
    ],
  },
  {
    id: "infra",
    label: "Infra & DevOps",
    blurb: "Shipping, serving and keeping things fast.",
    skills: [
      {
        name: "Docker",
        icon: SiDocker,
        note: "Containerised services and reproducible environments.",
      },
      {
        name: "Git & GitHub",
        icon: SiGit,
        note: "Branching, PR flow and CI-ready repos.",
      },
      {
        name: "Vercel",
        icon: SiVercel,
        note: "Production deploys for every Next.js project.",
      },
      {
        name: "Redis",
        icon: SiRedis,
        note: "Caching and queues — learned hands-on.",
        practiced: true,
      },
      {
        name: "Celery",
        icon: SiCelery,
        note: "Background jobs and scheduled tasks — learned hands-on.",
        practiced: true,
      },
      {
        name: "Nginx",
        icon: SiNginx,
        note: "Reverse proxy and serving config — learned hands-on.",
        practiced: true,
      },
    ],
  },
  {
    id: "ai",
    label: "AI & ML",
    blurb: "Grounded, cited, evaluated — not just a chat box.",
    skills: [
      {
        name: "LangChain",
        icon: SiLangchain,
        note: "Retrieval chains for the legal RAG assistant.",
      },
      {
        name: "LangGraph",
        icon: Workflow,
        note: "Multi-step retrieval and citation validation.",
      },
      {
        name: "ChromaDB",
        icon: Database,
        note: "Vector index for chunked legal documents.",
      },
      {
        name: "PyTorch",
        icon: SiPytorch,
        note: "Classifiers and the BASAP research pipeline.",
      },
      {
        name: "Pydantic",
        icon: SiPydantic,
        note: "Typed, validated model I/O.",
      },
      { name: "Groq & Llama", icon: Zap, note: "Fast open-model inference." },
      {
        name: "RAG pipelines",
        icon: Layers,
        note: "OCR → parse → chunk → index → cite.",
      },
      {
        name: "Prompt engineering",
        icon: Brain,
        note: "Structured prompts and generation constraints.",
      },
    ],
  },
  {
    id: "qa",
    label: "Testing & QA",
    blurb: "A full testing pyramid: unit, UI, load and security.",
    skills: [
      {
        name: "Selenium",
        icon: SiSelenium,
        note: "Python and Java, Page Object Model.",
      },
      {
        name: "pytest",
        icon: SiPytest,
        note: "Fixtures, parametrisation, clean suites.",
      },
      {
        name: "TestNG",
        icon: Bug,
        note: "Groups, dependencies and data providers.",
      },
      { name: "Maven", icon: SiApachemaven, note: "Reproducible Java builds." },
      {
        name: "K6",
        icon: SiK6,
        note: "Load tests streaming metrics to Grafana.",
      },
      { name: "Locust", icon: Gauge, note: "Python-driven load scenarios." },
      { name: "Grafana", icon: SiGrafana, note: "Real-time test dashboards." },
      {
        name: "Prometheus",
        icon: SiPrometheus,
        note: "Metrics collection for load runs.",
      },
      {
        name: "OWASP",
        icon: SiOwasp,
        note: "Security testing against the OWASP checklist.",
      },
      { name: "Nmap", icon: Radar, note: "Network scanning and recon basics." },
    ],
  },
  {
    id: "data",
    label: "Databases",
    blurb: "Relational, document and hosted Postgres.",
    skills: [
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        note: "Primary store for Cinemania via Prisma.",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        note: "Document store behind Bistro Noir.",
      },
      { name: "MySQL", icon: SiMysql, note: "Relational modelling and joins." },
      {
        name: "Supabase",
        icon: SiSupabase,
        note: "Hosted Postgres, auth and storage.",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    blurb: "The everyday kit that keeps product work moving.",
    skills: [
      {
        name: "Postman",
        icon: SiPostman,
        note: "API exploration and collections.",
      },
      { name: "Figma", icon: SiFigma, note: "Layout and interface sketches." },
      {
        name: "Claude",
        icon: Sparkles,
        note: "Daily pair-programmer and reviewer.",
      },
      {
        name: "Cloudinary",
        icon: SiCloudinary,
        note: "Image upload and delivery.",
      },
      {
        name: "Streamlit",
        icon: SiStreamlit,
        note: "Rapid frontends for AI tools.",
      },
    ],
  },
];
