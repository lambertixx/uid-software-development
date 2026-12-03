"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Respeita a preferência "reduzir movimento" do sistema operacional:
 * animações de transformação são desligadas, mantendo apenas opacidade.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
