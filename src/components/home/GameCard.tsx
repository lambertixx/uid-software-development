"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { ArrowIcon, ButtonLink } from "@/components/ui/ButtonLink";
import type { Game } from "@/data/games";
import { EASE_OUT } from "@/lib/motion";
import styles from "./Games.module.css";

/** Card de um jogo: imagem grande, miniaturas que a trocam e o texto ao lado. */
export function GameCard({ game }: { game: Game }) {
  const [current, setCurrent] = useState(0);
  const shot = game.shots[current];
  const titleId = `jogo-${game.slug}`;
  const src = (name: string) => `/games/${game.slug}/${name}`;

  return (
    <article
      className={styles.card}
      aria-labelledby={titleId}
      style={{ "--tint": game.tint, "--aspect": game.aspect } as CSSProperties}
    >
      <div className={styles.border} aria-hidden="true" />

      <div className={styles.gallery}>
        {/* A miniatura fica por baixo enquanto a imagem grande carrega */}
        <div
          className={styles.screen}
          style={{ backgroundImage: `url(${src(`${shot.name}-mini.webp`)})` }}
        >
          <motion.div
            key={shot.name}
            className={styles.shot}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <Image
              src={src(`${shot.name}.webp`)}
              alt={shot.alt}
              fill
              sizes="(min-width: 901px) 700px, 100vw"
            />
          </motion.div>
        </div>

        <ul className={styles.thumbs} aria-label={`Imagens de ${game.name}`}>
          {game.shots.map((item, i) => (
            <li key={item.name}>
              <button
                type="button"
                className={styles.thumb}
                aria-label={`Mostrar imagem ${i + 1}: ${item.alt}`}
                aria-pressed={i === current}
                onClick={() => setCurrent(i)}
              >
                <Image src={src(`${item.name}-mini.webp`)} alt="" fill sizes="170px" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.content}>
        <span className={styles.badge}>
          <span className={styles.badgeDot} aria-hidden="true" />
          {game.status}
        </span>

        <div>
          <h3 id={titleId} className={styles.name}>
            {game.name}
          </h3>
          <p className={styles.tagline}>{game.tagline}</p>
        </div>

        <p className={styles.text}>{game.description}</p>

        <ul className={styles.platforms} aria-label="Plataformas">
          {game.platforms.map((platform) => (
            <li key={platform}>{platform}</li>
          ))}
        </ul>

        {game.link ? (
          <ButtonLink href={game.link.href} label={game.link.label} external icon={<ArrowIcon />} />
        ) : null}
      </div>
    </article>
  );
}
