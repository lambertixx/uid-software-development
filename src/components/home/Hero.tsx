"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, type PointerEvent } from "react";
import { SplitText } from "@/components/motion/SplitText";
import { ArrowIcon, ButtonLink } from "@/components/ui/ButtonLink";
import { EASE_OUT } from "@/lib/motion";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import styles from "./Hero.module.css";

/** Selos que orbitam nos anéis decorativos do hero. */
const INNER_CHIPS = [
  { label: "</>", angle: -30 },
  { label: "Web", angle: 90 },
  { label: "▶", angle: 210 },
];

const OUTER_CHIPS = [
  { label: "Android", angle: 20 },
  { label: "Jogos", angle: 140 },
  { label: "Apps", angle: 250 },
];

function chipPosition(angle: number) {
  const rad = (angle * Math.PI) / 180;
  // Arredondado para o HTML do servidor e do navegador serem idênticos
  return {
    left: `${(50 + 50 * Math.cos(rad)).toFixed(3)}%`,
    top: `${(50 + 50 * Math.sin(rad)).toFixed(3)}%`,
  };
}

const fadeIn = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: EASE_OUT },
});

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax ao rolar para fora do hero
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const orbitScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  // Holofote que segue o cursor
  const pointerX = useMotionValue(-1000);
  const pointerY = useMotionValue(-1000);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(139, 124, 255, 0.16), transparent 70%)`;

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left);
    pointerY.set(event.clientY - rect.top);
  }

  return (
    <section
      ref={sectionRef}
      className={styles.hero}
      onPointerMove={handlePointerMove}
      aria-labelledby="hero-title"
    >
      {/* Fundo: grade, auroras e holofote */}
      <div className={styles.backdrop} aria-hidden="true">
        <motion.div className={styles.grid} style={{ y: gridY }} />
        <motion.div
          className={`${styles.orb} ${styles.orbA}`}
          animate={{ x: [0, 90, -50, 0], y: [0, -70, 40, 0], scale: [1, 1.15, 0.92, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className={`${styles.orb} ${styles.orbB}`}
          animate={{ x: [0, -80, 60, 0], y: [0, 60, -30, 0], scale: [1, 0.9, 1.1, 1] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className={`${styles.orb} ${styles.orbC}`}
          animate={{ x: [0, 40, -30, 0], y: [0, 50, -40, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div className={styles.spotlight} style={{ background: spotlight }} />
        <div className={styles.vignette} />
      </div>

      {/* Anéis orbitais decorativos */}
      <motion.div
        className={styles.orbitWrap}
        style={{ scale: orbitScale, rotate: orbitRotate }}
        aria-hidden="true"
      >
        <motion.div
          className={styles.orbit}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, delay: 0.3, ease: EASE_OUT }}
        >
          <div className={`${styles.ring} ${styles.ringOuter}`}>
            {OUTER_CHIPS.map((chip) => (
              <span key={chip.label} className={styles.chipAnchor} style={chipPosition(chip.angle)}>
                <span className={`${styles.chip} ${styles.chipOuter}`}>{chip.label}</span>
              </span>
            ))}
          </div>
          <div className={`${styles.ring} ${styles.ringInner}`}>
            {INNER_CHIPS.map((chip) => (
              <span key={chip.label} className={styles.chipAnchor} style={chipPosition(chip.angle)}>
                <span className={`${styles.chip} ${styles.chipInner}`}>{chip.label}</span>
              </span>
            ))}
          </div>
          <div className={styles.ringCore} />
          <div className={styles.core}>
            <span>UID</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Conteúdo */}
      <motion.div
        className={`container ${styles.content}`}
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.p className={styles.eyebrow} {...fadeIn(0.15)}>
          <span className={styles.pulse} aria-hidden="true" />
          Apps · Jogos · Web · Android
        </motion.p>

        <h1 id="hero-title" className={styles.title}>
          <span className="sr-only">{SITE_NAME}</span>
          <span className={styles.titleUid}>
            <SplitText text="UID" decorative delay={0.25} stagger={0.08} duration={1.2} />
            <motion.span
              className={styles.titleDot}
              aria-hidden="true"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.75 }}
            />
          </span>
          <span className={styles.titleRest}>
            <SplitText text="Software Development" decorative delay={0.5} stagger={0.022} />
          </span>
        </h1>

        <motion.p className={styles.subtitle} {...fadeIn(1)}>
          <span className={styles.subtitleLine} aria-hidden="true" />
          {SITE_TAGLINE}
        </motion.p>

        <motion.p className={styles.lead} {...fadeIn(1.15)}>
          Criamos apps e jogos para web e Android — com código cuidadoso, design
          atento e aquela atenção aos detalhes que faz tudo parecer simples.
        </motion.p>

        <motion.div className={styles.actions} {...fadeIn(1.3)}>
          <ButtonLink href="#projetos" label="Ver projetos" magnetic icon={<ArrowIcon />} />
          <ButtonLink href="/contato" label="Fale com a gente" variant="ghost" magnetic />
        </motion.div>
      </motion.div>

      <motion.a
        href="#servicos"
        className={styles.scrollCue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <span>Role</span>
        <span className={styles.scrollTrack} aria-hidden="true">
          <span className={styles.scrollThumb} />
        </span>
      </motion.a>
    </section>
  );
}
