"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Palette } from "lucide-react";
import Keycap from "@/components/ui/Keycap";
import { palettes } from "@/lib/palettes";

export default function PaletteSwitcher() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (id: string) => {
    document.documentElement.setAttribute("data-palette", id);
    try {
      localStorage.setItem("palette", id);
    } catch {
      /* storage unavailable — palette just won't persist */
    }
  };

  return (
    <div ref={ref} className="relative">
      <Keycap
        size="icon"
        aria-label="Choose colour palette"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <Palette className="size-4" />
      </Keycap>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="glass absolute right-0 top-full z-10 mt-4 w-max rounded-2xl p-3 shadow-xl"
          >
            <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
              Palette
            </p>
            <div className="flex gap-2">
              {palettes.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  data-swatch={p.id}
                  className="swatch"
                  aria-label={p.label}
                  title={p.label}
                  onClick={() => choose(p.id)}
                  style={{
                    background: `linear-gradient(135deg, ${p.swatch[0]} 50%, ${p.swatch[1]} 50%)`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
