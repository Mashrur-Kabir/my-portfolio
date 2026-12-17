"use client";

import { useActionState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Loader2, Mail, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Keycap from "@/components/ui/Keycap";
import CopyButton from "@/components/ui/CopyButton";
import { sendMessage, type ContactState } from "@/app/actions/contact";

const EMAIL = "mashrurkabirriyan@gmail.com";

const channels = [
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  {
    icon: Phone,
    label: "Phone",
    value: "+880 1715-028727",
    href: "tel:+8801715028727",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: "Message me",
    href: "https://wa.me/8801715028727",
  },
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    value: "md-mashrurkabir9551",
    href: "https://www.linkedin.com/in/md-mashrurkabir9551",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "Mashrur-Kabir",
    href: "https://github.com/Mashrur-Kabir",
  },
];

const field =
  "w-full rounded-xl border border-line bg-surface-2/60 px-4 py-3 text-[0.95rem] outline-none transition-colors placeholder:text-muted/60 focus:border-accent focus:bg-surface";

const initial: ContactState = { status: "idle", message: "" };

export default function Contact() {
  const [state, action, pending] = useActionState(sendMessage, initial);

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50% 40% at 85% 20%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 70%)",
        }}
      />
      <div className="bg-grid fade-y absolute inset-0 -z-10 opacity-40" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="06" kicker="Contact">
          Got an idea? Let&apos;s <em>build</em> it.
        </SectionHeading>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* ───── Channels ───── */}
          <div>
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-muted">
                I&apos;m open to full-time roles and freelance projects. Tell me
                what you&apos;re building — I usually reply within a day.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <CopyButton value={EMAIL} />
                <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-wider text-muted">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-70" />
                    <span className="relative inline-flex size-2 rounded-full bg-accent-2" />
                  </span>
                  Available now
                </span>
              </div>
            </Reveal>

            <ul className="mt-10 space-y-3">
              {channels.map(({ icon: Icon, label, value, href }, i) => (
                <Reveal key={label} delay={i * 0.06}>
                  <li>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="panel group flex items-center gap-4 !rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface-2"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-ink">
                        <Icon className="size-[1.05rem]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                          {label}
                        </span>
                        <span className="block truncate font-medium">
                          {value}
                        </span>
                      </span>
                      <ArrowUpRight className="size-5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </a>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* ───── Form ───── */}
          <Reveal delay={0.1}>
            <form
              action={action}
              className="panel relative overflow-hidden p-6 sm:p-9"
            >
              <div className="bg-hatch absolute -right-12 -top-12 size-44 rotate-12 opacity-70" />

              <p className="relative font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted">
                New message
              </p>
              <h3 className="wonk relative mt-1 font-display text-3xl sm:text-4xl">
                Say <span className="italic text-accent">hello</span>
              </h3>

              <div className="relative mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">
                      Your name
                    </span>
                    <input
                      name="name"
                      type="text"
                      required
                      maxLength={80}
                      autoComplete="name"
                      placeholder="Jane Doe"
                      defaultValue={state.values?.name}
                      className={field}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">
                      Email
                    </span>
                    <input
                      name="email"
                      type="email"
                      required
                      maxLength={120}
                      autoComplete="email"
                      placeholder="jane@company.com"
                      defaultValue={state.values?.email}
                      className={field}
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    maxLength={4000}
                    placeholder="What are you building?"
                    defaultValue={state.values?.message}
                    className={`${field} resize-none`}
                  />
                </label>

                {/* Honeypot — hidden from people, filled by bots */}
                <input
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <Keycap
                    type="submit"
                    variant="accent"
                    size="lg"
                    disabled={pending}
                    className="disabled:pointer-events-none disabled:opacity-70"
                  >
                    {pending ? (
                      <>
                        <Loader2 className="size-4 animate-spin" /> Sending
                      </>
                    ) : (
                      <>
                        <Send className="size-4" /> Send message
                      </>
                    )}
                  </Keycap>

                  <div aria-live="polite" className="min-h-6 text-sm">
                    <AnimatePresence mode="wait">
                      {state.status !== "idle" && !pending && (
                        <motion.p
                          key={state.status + state.message}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          className={`flex items-center gap-2 ${
                            state.status === "success"
                              ? "text-accent-2"
                              : "text-accent"
                          }`}
                        >
                          {state.status === "success" && (
                            <Check className="size-4" />
                          )}
                          {state.message}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
