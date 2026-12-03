import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

export default function NotFound() {
  return (
    <section className={`container ${styles.page}`} aria-labelledby="nao-encontrada-titulo">
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <h1 id="nao-encontrada-titulo" className={styles.title}>
        Página não encontrada
      </h1>
      <p className={styles.text}>
        O endereço que você abriu não existe ou mudou de lugar.
      </p>
      <ButtonLink href="/" label="Voltar ao início" />
    </section>
  );
}
