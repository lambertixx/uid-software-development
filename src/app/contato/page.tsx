import type { Metadata } from "next";
import { ContactCards } from "@/components/contact/ContactCards";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { BASE_OPEN_GRAPH } from "@/lib/site";
import styles from "./contato.module.css";

const title = "Contato";
const description =
  "Fale com a UID Software Development por e-mail ou telefone. Estamos em São Bernardo do Campo/SP.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { ...BASE_OPEN_GRAPH, title: `${title} · UID Software Development`, description },
};

export default function ContatoPage() {
  return (
    <div className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />

      <section className={`container ${styles.hero}`} aria-labelledby="contato-titulo">
        <Reveal y={16}>
          <p className={styles.eyebrow}>
            <span className={styles.index}>(contato)</span>
            <span className={styles.line} aria-hidden="true" />
            Fale com a UID
          </p>
        </Reveal>

        <h1 id="contato-titulo" className={styles.title}>
          <SplitText text="Contato" delay={0.1} stagger={0.045} duration={1.1} />
        </h1>

        <Reveal delay={0.35}>
          <p className={styles.lead}>
            Tem um projeto em mente ou quer saber mais sobre o estúdio? Escolha o
            canal que preferir — a gente responde por lá.
          </p>
        </Reveal>
      </section>

      <section className="container" aria-label="Canais de contato">
        <ContactCards />
      </section>
    </div>
  );
}
