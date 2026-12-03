"use client";

import { motion, type Variants } from "framer-motion";
import { Fragment } from "react";
import { EASE_OUT } from "@/lib/motion";
import styles from "./SplitText.module.css";

type SplitTextProps = {
  text: string;
  className?: string;
  /** "mount": anima ao carregar. "inView": anima quando entra na tela. */
  trigger?: "mount" | "inView";
  /** Divide por letras (mais dramático) ou por palavras (mais leve). */
  by?: "chars" | "words";
  delay?: number;
  stagger?: number;
  duration?: number;
  /**
   * Quando `true`, não renderiza o texto acessível (use quando o elemento pai
   * já fornece o texto para leitores de tela).
   */
  decorative?: boolean;
};

const container: Variants = {
  hidden: {},
  show: {},
};

const IN_VIEW = { once: true, margin: "0px 0px -10% 0px" } as const;

const piece: Variants = {
  hidden: { y: "115%", rotate: 4 },
  show: { y: "0%", rotate: 0 },
};

/**
 * Revela o texto letra a letra (ou palavra a palavra), cada pedaço subindo
 * de dentro de uma "máscara" — efeito clássico de SplitText do GSAP.
 */
export function SplitText({
  text,
  className,
  trigger = "mount",
  by = "chars",
  delay = 0,
  stagger,
  duration = 1,
  decorative = false,
}: SplitTextProps) {
  const step = stagger ?? (by === "chars" ? 0.035 : 0.08);
  const words = text.split(" ");

  // Índice da primeira letra de cada palavra, para o atraso ser contínuo
  const starts = words.map((_, wi) =>
    words.slice(0, wi).reduce((acc, w) => acc + w.length, 0),
  );

  return (
    <span className={`${styles.root} ${className ?? ""}`}>
      {!decorative && <span className="sr-only">{text}</span>}
      <motion.span
        className={styles.visual}
        aria-hidden="true"
        variants={container}
        initial="hidden"
        animate={trigger === "mount" ? "show" : undefined}
        whileInView={trigger === "inView" ? "show" : undefined}
        viewport={IN_VIEW}
      >
        {words.map((word, wi) => (
          <Fragment key={`${word}-${wi}`}>
            <span className={styles.word}>
              {by === "words" ? (
                <span className={styles.mask}>
                  <motion.span
                    className={styles.piece}
                    variants={piece}
                    transition={{
                      duration,
                      ease: EASE_OUT,
                      delay: delay + wi * step,
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ) : (
                Array.from(word).map((char, ci) => (
                  <span key={`${char}-${ci}`} className={styles.mask}>
                    <motion.span
                      className={styles.piece}
                      variants={piece}
                      transition={{
                        duration,
                        ease: EASE_OUT,
                        delay: delay + (starts[wi] + ci) * step,
                      }}
                    >
                      {char}
                    </motion.span>
                  </span>
                ))
              )}
            </span>
            {wi < words.length - 1 && " "}
          </Fragment>
        ))}
      </motion.span>
    </span>
  );
}
