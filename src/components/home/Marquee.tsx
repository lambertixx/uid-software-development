"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";
import styles from "./Marquee.module.css";

const COPIES = 4;

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

type MarqueeRowProps = {
  items: string[];
  /** Velocidade base, em % da largura de uma cópia por segundo. */
  baseVelocity: number;
  variant?: "solid" | "outline";
};

/**
 * Faixa infinita que acelera, inverte e "entorta" de acordo com a
 * velocidade da rolagem da página.
 */
function MarqueeRow({ items, baseVelocity, variant = "solid" }: MarqueeRowProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-2500, 2500], [10, -10]);
  const x = useTransform(baseX, (v) => `${wrap(-100 / COPIES, 0, v)}%`);
  const direction = useRef(1);
  const reduceMotion = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) direction.current = -1;
    else if (velocityFactor.get() > 0) direction.current = 1;

    moveBy += direction.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className={styles.row}>
      <motion.div
        className={`${styles.track} ${variant === "outline" ? styles.outline : ""}`}
        style={{ x, skewX }}
      >
        {Array.from({ length: COPIES }, (_, copy) => (
          <span key={copy} className={styles.group}>
            {items.map((item) => (
              <span key={item} className={styles.item}>
                {item}
                <span className={styles.star} aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function Marquee() {
  return (
    <section className={styles.marquee} aria-hidden="true">
      <div className={styles.band}>
        <MarqueeRow
          baseVelocity={-1.4}
          items={["Apps web", "Apps Android", "Jogos web", "Jogos Android", "Interfaces", "Do protótipo ao lançamento"]}
        />
        <MarqueeRow
          baseVelocity={1.1}
          variant="outline"
          items={["Next.js", "React", "TypeScript", "Android", "Game design", "Performance", "UI / UX"]}
        />
      </div>
    </section>
  );
}
