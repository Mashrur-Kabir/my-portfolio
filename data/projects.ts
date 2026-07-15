export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  stack: string[];
  description: string;
  fullDescription: string;
  liveUrl?: string;
  githubUrl: string;
  challenges: string;
  future: string;
  featured: boolean;
  category: "fullstack" | "ai" | "qa";
  gradient: string;
}

export const projects: Project[] = [
  {
    slug: "cinemania",
    title: "Cinemania",
    subtitle: "Full-Stack Social Streaming Platform",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Node.js",
      "Express 5",
      "PostgreSQL",
      "Prisma",
      "Stripe",
      "TanStack Query",
      "Framer Motion",
      "JWT",
      "Google OAuth",
      "Cloudinary",
    ],
    description:
      "Production-grade streaming platform with movie discovery, subscription-gated content, real-time feeds, nested comments, achievements, and full Stripe billing lifecycle.",
    fullDescription:
      "Cinemania is a full-scale social streaming platform built end-to-end as a solo project. Users can discover movies, engage with real-time activity feeds, post nested comments, earn achievements, and access gated content through Stripe subscription tiers. The project involved designing a complete billing lifecycle — trial, active, cancellation, and webhook reconciliation — alongside a unified client/server monorepo.",
    liveUrl: "https://cinemania-client.vercel.app",
    githubUrl: "https://github.com/Mashrur-Kabir/cinemania",
    challenges:
      "The hardest part was reliably syncing Stripe webhook events with subscription state — idempotency keys, retry handling, and race conditions between webhook delivery and client redirects all needed careful orchestration. Merging the original separate client and server repos into a unified monorepo mid-project also required rewriting CI and environment configs without breaking production.",
    future:
      "A recommendation engine powered by viewing history and a real-time admin analytics dashboard showing revenue, churn, and engagement metrics.",
    featured: true,
    category: "fullstack",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    slug: "velvet-bite",
    title: "Velvet Bite",
    subtitle: "Multi-Role Food Ordering Platform",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Node.js",
      "Express",
      "Tailwind CSS v4",
      "React 19",
      "Radix UI",
      "Framer Motion",
      "Zod",
      "Better Auth",
    ],
    description:
      "Production-ready Customer/Provider/Admin ordering platform with domain-separated, service-driven backend and hierarchical RBAC across three user roles.",
    fullDescription:
      "Velvet Bite is a three-sided marketplace — customers browse and order, providers manage menus and fulfil orders, and admins oversee the full platform. The backend is organized by domain with a strict service layer, keeping business logic testable and independent of transport. Better Auth handles authentication with per-role session scoping, while Zod enforces schema validation at every API boundary.",
    liveUrl: "https://velvet-bite-client.vercel.app",
    githubUrl: "https://github.com/Mashrur-Kabir/Velvet-Bite",
    challenges:
      "Designing clean RBAC across three distinct roles without duplicating authorization logic. The solution was a centralized permission matrix evaluated at the service layer, with middleware only handling session extraction — not authorization decisions.",
    future:
      "Real-time order tracking via WebSockets and a delivery-partner interface with route optimization.",
    featured: true,
    category: "fullstack",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    slug: "legal-ai",
    title: "Pearson Specter Litt",
    subtitle: "Legal AI — RAG Document Assistant",
    stack: [
      "Python",
      "LangChain",
      "LangGraph",
      "ChromaDB",
      "Streamlit",
      "OCR",
      "RAG",
      "Groq",
      "Llama",
    ],
    description:
      "Ingests messy legal documents via OCR → parsing → chunking → vector indexing, then retrieves grounded evidence to auto-generate cited case summaries and legal memos.",
    fullDescription:
      "This system was built to make unstructured legal documents queryable. Raw PDFs (often scanned) are processed through an OCR pipeline, parsed, semantically chunked, and indexed in ChromaDB. At query time, LangGraph orchestrates a multi-step retrieval-augmented generation flow — retrieving the most relevant chunks, validating citation grounding, and generating structured memos with explicit source references. Built on a Streamlit frontend for rapid interaction.",
    githubUrl: "https://github.com/Mashrur-Kabir/pearson_spectar_litt",
    challenges:
      "Keeping citations grounded across noisy OCR text. Characters misread by OCR would propagate through embeddings and surface in generated output. The fix was a post-retrieval validation step that re-checks cited passage boundaries against the raw text before generation.",
    future:
      "Multi-document cross-referencing across entire case files, and domain-tuned embeddings trained on legal corpora for higher retrieval precision.",
    featured: true,
    category: "ai",
    gradient: "from-emerald-500 to-cyan-600",
  },
  {
    slug: "basap",
    title: "BASAP",
    subtitle: "Bias-Aware Synthetic Augmentation Pipeline",
    stack: [
      "Python",
      "PyTorch",
      "LangChain",
      "Pydantic",
      "LLM Prompting",
      "Text Classification",
    ],
    description:
      "4-stage ML research pipeline (Diagnose → Generate → Filter → Evaluate) that reduces demographic bias in LLM-generated synthetic training data.",
    fullDescription:
      "BASAP addresses a critical problem in synthetic data generation: LLMs amplify demographic biases and produce lexically repetitive text at scale. The pipeline runs four stages — bias diagnosis on existing data, controlled generation with demographic balancing constraints, a diversity-aware filter, and evaluation against human-written baselines. Key finding: AI-generated training data is 2.37× more lexically repetitive than equivalent human text, a metric the filter uses to flag and resample low-diversity batches.",
    githubUrl: "https://github.com/Mashrur-Kabir/BASAP",
    challenges:
      "Measuring bias without ground-truth demographic labels. The solution used proxy signals — name-entity distributions, pronoun ratios, and embedding-space clustering — to estimate demographic skew without requiring labelled data.",
    future:
      "Extend the pipeline to multilingual datasets and additional domains beyond text classification.",
    featured: false,
    category: "ai",
    gradient: "from-orange-500 to-rose-600",
  },
  {
    slug: "bistro-noir",
    title: "Bistro Noir",
    subtitle: "MERN Restaurant Ordering App",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase Auth",
      "Stripe",
      "JWT",
    ],
    description:
      "Full-stack restaurant ordering platform with role-based access — customers browse, cart, and pay via Stripe; admins manage menu, users, and orders through a dedicated dashboard.",
    fullDescription:
      "Bistro Noir is a complete restaurant ordering system built on the MERN stack. Customers browse a categorised menu, manage a cart, and complete checkout through Stripe. Admins access a separate dashboard to create/edit menu items, manage user accounts, and track order status. Authentication uses Firebase on the client with JWT verification server-side — authorization is enforced independently at the API layer regardless of frontend state.",
    githubUrl: "https://github.com/Mashrur-Kabir/bistro-noir",
    challenges:
      "Securing role-based routes end-to-end. The key decision was enforcing admin authorization exclusively server-side via JWT verification and role checks, so the API is safe even if someone bypasses the frontend entirely.",
    future:
      "Real-time order status updates via WebSockets, table reservation system, and a customer review module.",
    featured: false,
    category: "fullstack",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    slug: "automation-selenium",
    title: "Automation Exercise QA",
    subtitle: "Selenium + pytest + K6 Test Suite",
    stack: ["Python", "Selenium", "pytest", "K6", "Grafana", "POM Pattern"],
    description:
      "End-to-end QA automation suite covering functional UI testing, API testing, and load testing with real-time Grafana dashboards.",
    fullDescription:
      "A full QA automation framework targeting the Automation Exercise demo e-commerce site. Selenium with the Page Object Model covers UI flows (registration, login, cart, checkout). pytest organizes test suites with fixtures and parametrize. K6 stress-tests critical endpoints, streaming metrics to Grafana for real-time visualization. The project demonstrates a complete testing pyramid: unit → integration → UI → load.",
    githubUrl:
      "https://github.com/Mashrur-Kabir/automation-with-python-selenium",
    challenges:
      "Keeping Selenium tests stable against dynamic DOM changes. Explicit waits and element-level retry logic in the POM base class reduced flakiness significantly.",
    future:
      "CI integration via GitHub Actions and cross-browser parallel execution with Selenium Grid.",
    featured: false,
    category: "qa",
    gradient: "from-teal-500 to-green-600",
  },
  {
    slug: "selenium-maven",
    title: "Selenium Maven Framework",
    subtitle: "Java + TestNG Automation Framework",
    stack: ["Java", "Selenium", "TestNG", "Maven", "POM Pattern"],
    description:
      "Structured Java-based Selenium automation framework with TestNG test organization, Maven lifecycle management, and Page Object Model architecture.",
    fullDescription:
      "A production-style Java automation framework built for scale. TestNG drives test organization with groups, dependencies, and data providers. Maven manages dependencies and lifecycle phases for clean, reproducible builds. The POM architecture strictly separates page representation from test logic, making the framework easy to extend. Demonstrates Java-side automation capability alongside the Python/pytest stack.",
    githubUrl: "https://github.com/Mashrur-Kabir/selenium-project-maven",
    challenges:
      "Managing cross-browser WebDriver setup consistently across environments. A driver factory pattern with system-property-based config solved environment-specific issues without hardcoding paths.",
    future:
      "Integrate with Allure for richer test reporting and extend to API testing with REST Assured.",
    featured: false,
    category: "qa",
    gradient: "from-red-500 to-pink-600",
  },
];
