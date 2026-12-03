"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_OUT } from "@/lib/motion";
import styles from "./Games.module.css";

const COLS = 18;
const ROWS = 8;

// "Aleatório" determinístico: o HTML do servidor e do navegador batem
const PIXELS = Array.from({ length: COLS * ROWS }, (_, i) => ({
  delay: ((i * 37) % 29) / 7,
  duration: 2.4 + ((i * 13) % 7) / 3,
  lit: (i * 11) % 7 === 0,
}));

const SOON = "Em breve";

function Gamepad() {
  return (
    <svg viewBox="0 0 200 140" fill="none" aria-hidden="true" className={styles.gamepadSvg}>
      <defs>
        <linearGradient id="gp-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a99dff" />
          <stop offset="1" stopColor="#5b48f0" />
        </linearGradient>
      </defs>
      <path
        d="M58 22h84c26 0 46 20 50 46l6 40c3 20-21 32-35 17l-19-21H56l-19 21c-14 15-38 3-35-17l6-40c4-26 24-46 50-46z"
        fill="url(#gp-body)"
      />
      <path
        d="M58 22h84c26 0 46 20 50 46l6 40c3 20-21 32-35 17l-19-21H56l-19 21c-14 15-38 3-35-17l6-40c4-26 24-46 50-46z"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1.5"
      />
      <rect x="44" y="52" width="10" height="34" rx="3" fill="#0b0820" />
      <rect x="32" y="64" width="34" height="10" rx="3" fill="#0b0820" />
      <circle cx="146" cy="56" r="7" fill="#0b0820" />
      <circle cx="164" cy="72" r="7" fill="#0b0820" />
      <circle cx="128" cy="72" r="7" fill="#0b0820" />
      <circle cx="146" cy="88" r="7" fill="#0b0820" />
      <rect x="86" y="44" width="12" height="6" rx="3" fill="#0b0820" opacity="0.6" />
      <rect x="102" y="44" width="12" height="6" rx="3" fill="#0b0820" opacity="0.6" />
    </svg>
  );
}

export function Games() {
  return (
    <section id="jogos" className={styles.section} aria-labelledby="jogos-titulo">
      <div className="container">
        <div className={styles.header}>
          <SectionHeading
            id="jogos-titulo"
            index="03"
            eyebrow="Diversão"
            title="Jogos"
            description="Criamos jogos para web, Android e PC. O próximo título já está em produção."
          />
        </div>

        <Reveal>
          <article className={styles.card} aria-labelledby="jogos-em-breve">
            <div className={styles.border} aria-hidden="true" />

            <div className={styles.pixels} aria-hidden="true">
              {PIXELS.map((pixel, i) => (
                <span
                  key={i}
                  className={pixel.lit ? styles.pixelLit : styles.pixel}
                  style={{
                    animationDelay: `${pixel.delay.toFixed(2)}s`,
                    animationDuration: `${pixel.duration.toFixed(2)}s`,
                  }}
                />
              ))}
            </div>

            <div className={styles.content}>
              <span className={styles.badge}>
                <span className={styles.badgeDot} aria-hidden="true" />
                Em desenvolvimento
              </span>

              <h3 id="jogos-em-breve" className={styles.soon}>
                <span className="sr-only">{SOON}</span>
                <span aria-hidden="true" className={styles.soonLetters}>
                  {Array.from(SOON).map((char, i) => (
                    <motion.span
                      key={`${char}-${i}`}
                      className={styles.soonChar}
                      initial={{ y: "100%", opacity: 0 }}
                      whileInView={{ y: "0%", opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.05, ease: EASE_OUT }}
                    >
                      <motion.span
                        className={styles.soonWave}
                        animate={{ y: [0, -12, 0] }}
                        transition={{
                          duration: 1.2,
                          delay: 1.4 + i * 0.07,
                          repeat: Infinity,
                          repeatDelay: 2.2,
                          ease: "easeInOut",
                        }}
                      >
                        {char === " " ? " " : char}
                      </motion.span>
                    </motion.span>
                  ))}
                </span>
              </h3>

              <p className={styles.text}>
                <strong className={styles.gameName}>Tudo que ela guardou</strong> é o
                nosso próximo jogo: um incremental de acumulador para PC, com lançamento
                na Steam. Quando ele estiver pronto para jogar, vai aparecer bem aqui.
              </p>

              <ul className={styles.platforms} aria-label="Plataformas">
                <li>PC</li>
                <li>Steam</li>
              </ul>
            </div>

            <div className={styles.visual} aria-hidden="true">
              <motion.div
                className={styles.gamepad}
                animate={{ y: [0, -14, 0], rotate: [-6, -2, -6] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Gamepad />
              </motion.div>
              <motion.div
                className={styles.shadow}
                animate={{ scaleX: [1, 0.8, 1], opacity: [0.6, 0.35, 0.6] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
              {["▲", "●", "■", "✕"].map((glyph, i) => (
                <motion.span
                  key={glyph}
                  className={styles.glyph}
                  style={{
                    left: `${[12, 80, 18, 76][i]}%`,
                    top: `${[18, 14, 74, 70][i]}%`,
                  }}
                  animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{
                    duration: 3 + i * 0.5,
                    delay: i * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {glyph}
                </motion.span>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
