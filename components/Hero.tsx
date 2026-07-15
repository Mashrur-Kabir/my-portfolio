"use client";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  ExternalLink,
  Globe,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import Image from "next/image";

const socials = [
  { icon: Globe, href: "https://github.com/Mashrur-Kabir", label: "GitHub" },
  {
    icon: Send,
    href: "https://www.linkedin.com/in/md-mashrurkabir9551",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:mashrurkabirriyan@gmail.com", label: "Email" },
  {
    icon: MessageCircle,
    href: "https://www.facebook.com/share/1Ev1VESDyx/",
    label: "Facebook",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 xl:py-40"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(61,220,255,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(143,93,255,0.16),transparent_24%)]" />
      <div className="absolute left-1/3 top-0 -z-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 -z-10 h-80 w-80 rounded-full bg-violet-500/10 blur-[130px]" />

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 lg:flex-row lg:items-center lg:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl text-center lg:text-left"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-slate-950/50 px-4 py-2 text-sm text-cyan-300 shadow-[0_0_24px_rgba(61,220,255,0.12)] backdrop-blur">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(61,220,255,0.9)]" />
            Available for opportunities
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl lg:text-7xl">
            I build{" "}
            <span className="text-gradient">modern digital products</span> that
            feel effortless.
          </h1>

          <p className="mt-5 font-mono text-sm uppercase tracking-[0.3em] text-cyan-300/80">
            Full-Stack Web Developer • Next.js • Node.js • AI
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-300 sm:text-xl">
            I design and ship polished experiences for startups, products, and
            ambitious teams — blending scalable engineering with thoughtful UI
            and AI-driven workflows.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              href="#projects"
              className="hover-lift-soft inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_30px_rgba(61,220,255,0.24)] transition duration-150 ease-out hover:shadow-[0_16px_40px_rgba(61,220,255,0.32)]"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href="/Mashrur_Kabir_CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="hover-lift-soft inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-white/5 px-6 py-3 text-sm font-semibold text-cyan-300 transition duration-150 ease-out hover:border-cyan-400/40 hover:bg-cyan-400/10"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href="#contact"
              className="hover-lift-soft inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition duration-150 ease-out hover:border-violet-400/40 hover:text-violet-300"
            >
              Contact Me <ExternalLink size={14} />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="hover-lift-soft flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition duration-150 ease-out hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative w-full max-w-[360px] sm:max-w-[420px]"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/35 via-violet-500/20 to-transparent blur-[70px]" />
          <div className="relative rounded-[2rem] border border-white/10 bg-slate-950/70 p-3 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="relative overflow-hidden rounded-[1.6rem] border border-cyan-400/20 bg-slate-900/60 p-2">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(61,220,255,0.2),transparent_60%)]" />
              <Image
                src="/MyPhoto.png"
                alt="Md. Mashrur Kabir"
                width={720}
                height={900}
                priority
                quality={95}
                className="h-auto w-full rounded-[1.3rem] object-cover object-center"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
