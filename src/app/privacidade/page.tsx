import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { BASE_OPEN_GRAPH } from "@/lib/site";
import styles from "./privacidade.module.css";

const title = "Política de Privacidade";
const description =
  "Política de Privacidade da UID Software Development: como tratamos as informações de quem usa nossos sites, apps e jogos.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { ...BASE_OPEN_GRAPH, title: `${title} · UID Software Development`, description },
};

export default function PrivacidadePage() {
  return (
    <div className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />

      <article className={`container ${styles.article}`} aria-labelledby="privacidade-titulo">
        <header className={styles.header}>
          <Reveal y={16}>
            <p className={styles.eyebrow}>
              <span className={styles.index}>(documento)</span>
              <span className={styles.line} aria-hidden="true" />
              Legal
            </p>
          </Reveal>

          <h1 id="privacidade-titulo" className={styles.title}>
            <SplitText text={title} by="words" delay={0.1} stagger={0.1} />
          </h1>
        </header>

        <Reveal delay={0.35}>
          {/* O texto final da política entra aqui (seções com <h2> + <p> já estão estilizadas). */}
          <div className={styles.prose}>
            <p>
              Esta página vai reunir a Política de Privacidade da UID Software
              Development, explicando como tratamos as informações de quem usa
              nossos sites, apps e jogos. O texto completo será publicado em breve.
            </p>
          </div>
        </Reveal>
      </article>
    </div>
  );
}
