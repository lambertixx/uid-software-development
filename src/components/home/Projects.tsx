"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { ArrowIcon } from "@/components/ui/ButtonLink";
import { hostnameOf, PROJECTS, type Project } from "@/data/projects";
import styles from "./Projects.module.css";

/** A partir desta largura, a seção vira um scroll horizontal "fixado". */
const DESKTOP_QUERY = "(min-width: 901px)";

function ExternalIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M6 12L12 6M7 6h5v5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  if (project.image) {
    return (
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        sizes="(min-width: 901px) 560px, 100vw"
        className={styles.previewImage}
      />
    );
  }

  // Placeholder até o print real ser adicionado em `src/data/projects.ts`
  return (
    <div className={styles.placeholder} aria-hidden="true">
      <div className={styles.placeholderGlow} />
      <div className={styles.placeholderGrid} />
      <span className={styles.placeholderName}>{project.name}</span>
      <span className={styles.placeholderTag}>print em breve</span>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const host = hostnameOf(project.url);

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
    >
      <div className={styles.browser}>
        <div className={styles.browserBar} aria-hidden="true">
          <span className={styles.dots}>
            <span />
            <span />
            <span />
          </span>
          <span className={styles.url}>{host}</span>
        </div>
        <div className={styles.preview}>
          <ProjectPreview project={project} />
        </div>
      </div>

      <div className={styles.meta}>
        <span className={styles.index}>0{index + 1}</span>
        <span className={styles.category}>{project.category}</span>
      </div>

      <div className={styles.nameRow}>
        <h3 className={styles.name}>
          {project.name}
          <span className="sr-only"> (abre {host} em nova aba)</span>
        </h3>
        <span className={styles.visit} aria-hidden="true">
          <ExternalIcon />
        </span>
      </div>

      <p className={styles.description}>{project.description}</p>

      <ul className={styles.tags}>
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </a>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const distance = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const rawX = useTransform(
    [scrollYProgress, distance],
    ([progress, d]: number[]) => -progress * d,
  );
  const x = useSpring(rawX, { stiffness: 260, damping: 40, mass: 0.35 });
  const progressScale = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  // Mede quanto a faixa precisa andar e ajusta a altura da seção para isso
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const media = window.matchMedia(DESKTOP_QUERY);

    const measure = () => {
      if (!media.matches) {
        distance.set(0);
        section.style.height = "";
        return;
      }
      const viewportWidth = document.documentElement.clientWidth;
      const d = Math.max(0, track.scrollWidth - viewportWidth);
      distance.set(d);
      section.style.height = `${window.innerHeight + d}px`;
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [distance]);

  return (
    <section
      id="projetos"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="projetos-titulo"
    >
      <div className={styles.sticky}>
        <motion.div ref={trackRef} className={styles.track} style={{ x }}>
          <div className={styles.intro}>
            <Reveal y={16}>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowIndex}>(02)</span>
                <span className={styles.eyebrowLine} aria-hidden="true" />
                Portfólio
              </p>
            </Reveal>
            <h2 id="projetos-titulo" className={styles.title}>
              <SplitText text="Projetos" trigger="inView" />
            </h2>
            <Reveal delay={0.2}>
              <p className={styles.lead}>
                Alguns trabalhos que já estão no ar — apps e jogos que você pode
                abrir agora mesmo.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className={styles.hint} aria-hidden="true">
                <span>Role para explorar</span>
                <ArrowIcon />
              </p>
            </Reveal>
          </div>

          {PROJECTS.map((project, i) => (
            <Reveal key={project.slug} className={styles.cardWrap} delay={i * 0.08}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}

          <Reveal className={styles.cardWrap} delay={0.3}>
            <Link href="/contato" className={styles.nextCard}>
              <span className={styles.nextPlus} aria-hidden="true">
                +
              </span>
              <span className={styles.nextTitle}>Seu projeto pode ser o próximo.</span>
              <span className={styles.nextCta}>
                Vamos conversar <ArrowIcon />
              </span>
            </Link>
          </Reveal>
        </motion.div>

        <div className={styles.progress} aria-hidden="true">
          <motion.span className={styles.progressBar} style={{ scaleX: progressScale }} />
        </div>
      </div>
    </section>
  );
}
