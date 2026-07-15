import { Globe, MessageSquare, Mail, Send, Code2 } from "lucide-react";

const navLinks = [
  "Home",
  "About",
  "Skills",
  "Education",
  "Projects",
  "Contact",
];
const socials = [
  { icon: Globe, href: "https://github.com/Mashrur-Kabir", label: "GitHub" },
  {
    icon: MessageSquare,
    href: "https://www.linkedin.com/in/md-mashrurkabir9551",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:mashrurkabirriyan@gmail.com", label: "Email" },
  {
    icon: Send,
    href: "https://www.facebook.com/share/1Ev1VESDyx/",
    label: "Facebook",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-[1.6rem] border border-white/5 px-6 py-6 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-cyan-neon to-violet-electric flex items-center justify-center">
                <Code2 size={16} className="text-void" />
              </div>
              <span className="font-display font-bold text-white">
                MK<span className="text-white/30">.</span>
              </span>
            </a>

            {/* Quick nav */}
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="font-mono text-xs text-white/40 hover:text-cyan-neon transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 glass rounded-full flex items-center justify-center border border-white/8 text-white/40 transition duration-150 ease-out hover:text-cyan-neon hover:border-cyan-neon/25"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-mono text-xs text-white/25">
              © 2026 Md. Mashrur Kabir — All rights reserved.
            </p>
            <p className="font-mono text-xs text-white/20">
              Built with Next.js · TypeScript · Tailwind
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
