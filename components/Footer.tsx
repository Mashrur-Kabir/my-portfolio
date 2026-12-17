import { ArrowUp, Mail } from "lucide-react";
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Keycap from "@/components/ui/Keycap";
import Reveal from "@/components/ui/Reveal";
import LiveClock from "@/components/ui/LiveClock";
import ThemeToggle from "./themes/ThemeToggle";

const nav = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["GitHub", "#github"],
  ["Contact", "#contact"],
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
  { icon: Mail, href: "mailto:mashrurkabirriyan@gmail.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <div className="bg-dots absolute inset-0 -z-10 opacity-40" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-14 gap-y-3"
          >
            {nav.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="link-u w-fit font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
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
            <ThemeToggle />
            <Keycap
              href="#home"
              size="icon"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp className="size-4" />
            </Keycap>
          </div>
        </div>

        <Reveal className="mt-14">
          <p
            aria-hidden
            className="wonk select-none text-center font-display text-[clamp(4rem,17.5vw,17rem)] leading-[0.82] tracking-[-0.04em]"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, var(--ink) 15%, transparent 95%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
            }}
          >
            Mashrur<span className="italic">.</span>
          </p>
        </Reveal>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-line py-6 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Md. Mashrur Kabir</p>
          <p>
            Dhaka · <LiveClock /> GMT+6
          </p>
          <p>Next.js · TypeScript · Tailwind · Motion</p>
        </div>
      </div>
    </footer>
  );
}
