"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const tools = [
  { name: "Git", icon: "🔀" },
  { name: "GitHub", icon: "🐙" },
  { name: "Docker", icon: "🐳" },
  { name: "Vercel", icon: "▲" },
  { name: "Postman", icon: "📮" },
  { name: "Cloudinary", icon: "☁️" },
  { name: "Streamlit", icon: "🎈" },
  { name: "K6", icon: "⚡" },
  { name: "Claude", icon: "🧠" },
  { name: "LangChain", icon: "🕸️" },
  { name: "Supabase", icon: "🗄️" },
  { name: "Figma", icon: "🎨" },
];

export default function Tools() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="glass rounded-[1.8rem] border border-white/5 p-8"
        >
          <div className="mb-6 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-neon">
              Tools & platforms
            </p>
            <p className="mt-2 text-sm text-white/50">
              The everyday stack that keeps product work moving.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.07 }}
                className="hover-lift-soft flex items-center gap-2.5 glass rounded-xl px-5 py-3 border border-white/8 transition duration-150 ease-out hover:border-cyan-neon/25 hover:shadow-[0_0_16px_rgba(0,212,255,0.12)] cursor-default group"
              >
                <span className="text-xl">{tool.icon}</span>
                <span className="font-mono text-sm text-white/60 group-hover:text-white transition-colors">
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
