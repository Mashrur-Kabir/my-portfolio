"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  SiCelery,
  SiDocker,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiSelenium,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { IconType } from "react-icons";
import Keycap from "@/components/ui/Keycap";
import Magnetic from "@/components/ui/Magnetic";
import LiveClock from "@/components/ui/LiveClock";

const EASE = [0.22, 1, 0.36, 1] as const;

const headline = [
  { w: "I" },
  { w: "build" },
  { w: "digital" },
  { w: "products" },
  { w: "that" },
  { w: "feel" },
  { w: "effortless.", accent: true },
];

const socials = [
  { icon: FaGithub, href: "https://github.com/Mashrur-Kabir", label: "GitHub" },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/md-mashrurkabir9551",
    label: "LinkedIn",
  },
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/share/1Ev1VESDyx/",
    label: "Facebook",
  },
  {
    icon: Mail,
    href: "mailto:mashrurkabirriyan@gmail.com",
    label: "Email",
  },
];

const stack: { name: string; icon: IconType }[] = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Prisma", icon: SiPrisma },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "Python", icon: SiPython },
  { name: "PyTorch", icon: SiPytorch },
  { name: "Redis", icon: SiRedis },
  { name: "Celery", icon: SiCelery },
  { name: "Nginx", icon: SiNginx },
  { name: "Docker", icon: SiDocker },
  { name: "Selenium", icon: SiSelenium },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax: photo drifts slower than the page.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  // 3D tilt following the pointer.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), {
    stiffness: 150,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), {
    stiffness: 150,
    damping: 18,
  });
  const onTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onTiltEnd = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate overflow-hidden pt-32 sm:pt-36"
    >
      {/* Background layers */}
      <div className="bg-grid fade-y absolute inset-0 -z-10 opacity-60" />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 45% at 82% 28%, color-mix(in oklab, var(--accent) 24%, transparent), transparent 70%), radial-gradient(40% 40% at 8% 78%, color-mix(in oklab, var(--accent-2) 18%, transparent), transparent 70%)",
        }}
      />

      <div className="mx-auto grid min-h-[calc(100svh-9rem)] max-w-7xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        {/* ───── Text column ───── */}
        <motion.div style={{ y: textY }}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mb-8 flex flex-wrap items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted"
          >
            <span className="glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-ink">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-accent-2" />
              </span>
              Open to full-time &amp; freelance
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" />
              Dhaka · <LiveClock /> GMT+6
            </span>
          </motion.div>

          <h1 className="wonk font-display text-[clamp(3.1rem,8.6vw,7.4rem)] leading-[0.92] tracking-[-0.03em]">
            <span className="sr-only">
              I build digital products that feel effortless.
            </span>
            <span aria-hidden>
              {headline.map(({ w, accent }, i) => (
                <span
                  key={w}
                  className="mr-[0.22em] inline-block overflow-hidden pb-[0.14em] pr-[0.06em] align-bottom"
                >
                  <motion.span
                    initial={{ y: "115%", rotate: 4 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{
                      duration: 1,
                      delay: 0.15 + i * 0.07,
                      ease: EASE,
                    }}
                    className={`inline-block ${accent ? "italic text-accent" : ""}`}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            <span className="font-medium text-ink">Mashrur Kabir</span> — a
            full-stack developer from Dhaka. I ship polished products: scalable
            backends, considered interfaces and AI workflows that quietly do the
            heavy lifting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-5"
          >
            <Magnetic>
              <Keycap href="#projects" variant="accent" size="lg">
                View projects <ArrowUpRight className="size-4" />
              </Keycap>
            </Magnetic>
            <Keycap
              href="/Mashrur_Kabir_CV.pdf"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download className="size-4" /> Résumé
            </Keycap>
            <div className="ml-1 flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <Keycap
                  key={label}
                  href={href}
                  size="icon"
                  aria-label={label}
                  title={label}
                >
                  <Icon className="size-4" />
                </Keycap>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* ───── Portrait column ───── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
          onPointerMove={onTilt}
          onPointerLeave={onTiltEnd}
          style={{ perspective: 1000 }}
        >
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative"
          >
            {/* Offset outline for depth */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-[2rem] border border-accent/60" />

            <div className="panel relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-surface-2 p-2">
              <div className="bg-hatch absolute inset-0 opacity-70" />
              <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[1.5rem]">
                <motion.div
                  style={{ y: imgY }}
                  className="absolute inset-x-0 -top-[8%] h-[116%]"
                >
                  <Image
                    src="/MyPhoto.png"
                    alt="Portrait of Md. Mashrur Kabir"
                    fill
                    priority
                    sizes="(min-width: 1024px) 34vw, 80vw"
                    className="object-cover object-top"
                  />
                </motion.div>
              </div>
            </div>

            {/* Rotating badge */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 22, ease: "linear", repeat: Infinity }}
              className="absolute -bottom-8 -left-6 size-32 sm:-left-10 sm:size-36"
              style={{ translateZ: 60 }}
            >
              <svg viewBox="0 0 100 100" className="size-full">
                <circle cx="50" cy="50" r="49" className="fill-accent" />
                <defs>
                  <path
                    id="badge-circle"
                    d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="fill-accent-ink font-mono text-[9.4px] uppercase tracking-[0.14em]">
                  <textPath href="#badge-circle">
                    Full-stack • AI • IoT • QA • Full-stack •
                  </textPath>
                </text>
              </svg>
            </motion.div>
            <div
              className="absolute -bottom-8 -left-6 grid size-32 place-items-center sm:-left-10 sm:size-36"
              style={{ transform: "translateZ(70px)" }}
            >
              <ArrowDown className="size-7 text-accent-ink" />
            </div>

            {/* Floating chips */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -right-2 top-[12%] flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted sm:-right-6"
            >
              <span className="size-1.5 rounded-full bg-accent" />
              Now building · AI × Web
            </motion.div>
            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.8,
              }}
              className="panel absolute -right-2 bottom-[16%] -rotate-3 px-4 py-3 sm:-right-6"
              style={{ transform: "translateZ(40px)", borderRadius: "1rem" }}
            >
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                Graduated
              </p>
              <p className="wonk font-display text-2xl leading-none">
                July <span className="italic text-accent">2026</span>
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* ───── Tech marquee ───── */}
      <div className="relative border-y border-line bg-surface/60 py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 pr-12">
          {[...stack, ...stack].map(({ name, icon: Icon }, i) => (
            <span
              key={`${name}-${i}`}
              className="flex items-center gap-3 font-mono text-sm uppercase tracking-wider text-muted"
            >
              <Icon className="size-5 text-ink" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
