import { LEGAL_FOOTER } from "@/lib/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.legal}>{LEGAL_FOOTER}</p>
      </div>
    </footer>
  );
}
