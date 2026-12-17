"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import Keycap from "@/components/ui/Keycap";

export default function CopyButton({
  value,
  label = "Copy email",
}: {
  value: string;
  label?: string;
}) {
  const [done, setDone] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      /* clipboard blocked — nothing to do */
    }
  };

  return (
    <Keycap size="sm" onClick={copy} aria-live="polite">
      {done ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {done ? "Copied" : label}
    </Keycap>
  );
}
