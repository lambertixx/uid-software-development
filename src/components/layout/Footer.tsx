import Link from "next/link";
import { LEGAL_FOOTER } from "@/lib/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <nav aria-label="Links do rodapé">
          <ul className={styles.links}>
            <li>
              <Link href="/privacidade">Política de Privacidade</Link>
            </li>
            <li>
              <Link href="/contato">Contato</Link>
            </li>
          </ul>
        </nav>
        <p className={styles.legal}>{LEGAL_FOOTER}</p>
      </div>
    </footer>
  );
}
