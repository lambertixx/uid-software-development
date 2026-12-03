import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { ArrowIcon, ButtonLink } from "@/components/ui/ButtonLink";
import { CONTACT } from "@/lib/site";
import styles from "./CallToAction.module.css";

export function CallToAction() {
  return (
    <section className={styles.section} aria-labelledby="cta-titulo">
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <Reveal y={16}>
          <p className={styles.eyebrow}>
            <span className={styles.index}>(04)</span> Vamos conversar
          </p>
        </Reveal>

        <h2 id="cta-titulo" className={styles.title}>
          <SplitText text="Tem uma ideia?" trigger="inView" by="words" />
          <span className={styles.titleAccent}>
            <SplitText text="Vamos tirar do papel." trigger="inView" by="words" delay={0.25} />
          </span>
        </h2>

        <Reveal delay={0.35} className={styles.actions}>
          <ButtonLink href="/contato" label="Fale com a gente" magnetic icon={<ArrowIcon />} />
          <a href={`mailto:${CONTACT.email}`} className={styles.mail}>
            {CONTACT.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
