"use client";

import { ThemeProvider } from "next-themes";
import { MotionConfig } from "motion/react";
import { ReactLenis } from "lenis/react";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">
        <ReactLenis root options={{ lerp: 0.1, anchors: true }}>
          {children}
        </ReactLenis>
      </MotionConfig>
    </ThemeProvider>
  );
}
