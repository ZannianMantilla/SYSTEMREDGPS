"use client";

import { MotionConfig } from "motion/react";
import { SoundProvider } from "./sound";

/** reducedMotion="user": quien pide menos movimiento no ve desplazamientos ni escalas (solo fundidos). */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>{children}</SoundProvider>
    </MotionConfig>
  );
}
