"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import styles from "./SpotlightCard.module.css";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  /** Inclinação 3D máxima, em graus (0 desliga). */
  tilt?: number;
};

/**
 * Card com luz que segue o cursor (preenchimento + borda) e inclinação 3D
 * suave. Em telas de toque, só o visual estático é mostrado.
 */
export function SpotlightCard({ children, className, tilt = 6 }: SpotlightCardProps) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 18 });

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    rotateY.set((px - 0.5) * tilt);
    rotateX.set(-(py - 0.5) * tilt);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      className={`${styles.card} ${className ?? ""}`}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 1000 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
}
