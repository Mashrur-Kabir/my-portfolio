"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Mail,
  Phone,
  Globe,
  MessageSquare,
  Send,
  CheckCircle,
} from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
    );
    window.open(
      `mailto:mashrurkabirriyan@gmail.com?subject=${subject}&body=${body}`,
    );
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-24 sm:py-28 lg:py-32 relative">
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-violet-electric/8 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-16">
            <p className="font-mono text-cyan-neon text-sm mb-2">{`// 07. let&apos;s talk`}</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <div className="mt-4 h-[2px] w-16 bg-linear-to-r from-cyan-neon to-transparent" />
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left — info */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-neon/20 bg-cyan-neon/10 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.28em] text-cyan-neon">
                <span className="h-2 w-2 rounded-full bg-cyan-neon" />
                Open for new work
              </div>
              <p className="text-base leading-relaxed text-white/60">
                I&apos;m actively looking for opportunities — whether it&apos;s
                a full-time role, a freelance project, or just an interesting
                conversation about something you&apos;re building. My inbox is
                always open and I usually reply within a day.
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    value: "mashrurkabirriyan@gmail.com",
                    href: "mailto:mashrurkabirriyan@gmail.com",
                  },
                  {
                    icon: Phone,
                    label: "Phone / WhatsApp",
                    value: "+880 1715-028727",
                    href: "tel:+8801715028727",
                  },
                  {
                    icon: Globe,
                    label: "LinkedIn",
                    value: "md-mashrurkabir9551",
                    href: "https://www.linkedin.com/in/md-mashrurkabir9551",
                  },
                  {
                    icon: MessageSquare,
                    label: "GitHub",
                    value: "Mashrur-Kabir",
                    href: "https://github.com/Mashrur-Kabir",
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-lift-soft flex items-center gap-4 glass rounded-xl p-4 border border-white/5 transition duration-150 ease-out hover:border-cyan-neon/20 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-cyan-neon/10 border border-cyan-neon/20 flex items-center justify-center group-hover:bg-cyan-neon/20 transition-colors shrink-0">
                      <Icon size={16} className="text-cyan-neon" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-white/40">{label}</p>
                      <p className="text-white/80 text-sm font-medium group-hover:text-cyan-neon transition-colors">
                        {value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right — form */}
            <form
              onSubmit={handleSubmit}
              className="glass rounded-[1.8rem] p-8 border border-white/8 space-y-5 shadow-[0_18px_50px_rgba(0,0,0,0.18)]"
            >
              <h3 className="font-display font-semibold text-white text-lg mb-2">
                Send a Message
              </h3>

              <div>
                <label className="font-mono text-xs text-white/40 mb-2 block">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Md. Example"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-cyan-neon/40 focus:bg-cyan-neon/5 transition-all"
                />
              </div>

              <div>
                <label className="font-mono text-xs text-white/40 mb-2 block">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-cyan-neon/40 focus:bg-cyan-neon/5 transition-all"
                />
              </div>

              <div>
                <label className="font-mono text-xs text-white/40 mb-2 block">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="What's on your mind?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-cyan-neon/40 focus:bg-cyan-neon/5 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full btn-gradient text-void font-semibold py-3 rounded-xl flex items-center justify-center gap-2 text-sm"
              >
                {sent ? (
                  <>
                    <CheckCircle size={16} /> Opening your email client…
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
