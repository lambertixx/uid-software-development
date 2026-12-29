import { GameCard } from "@/components/home/GameCard";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GAMES } from "@/data/games";
import styles from "./Games.module.css";

export function Games() {
  return (
    <section id="jogos" className={styles.section} aria-labelledby="jogos-titulo">
      <div className="container">
        <div className={styles.header}>
          <SectionHeading
            id="jogos-titulo"
            index="02"
            eyebrow="Novidades"
            title="Jogos"
            description="Criamos jogos para web, Android e PC. Estes são os três em que estamos trabalhando agora."
          />
        </div>

        <div className={styles.list}>
          {GAMES.map((game) => (
            <Reveal key={game.slug}>
              <GameCard game={game} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
