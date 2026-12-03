"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { EASE_OUT } from "@/lib/motion";
import { CONTACT } from "@/lib/site";
import styles from "./ContactCards.module.css";

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M4 7l8 6 8-6" />
  </svg>
);

const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);

const PinIcon = () => (
  <svg {...iconProps}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export function ContactCards() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      // Sem permissão de área de transferência: o link mailto continua disponível
    }
  }

  return (
    <Stagger className={styles.grid} delay={0.3}>
      <StaggerItem className={`${styles.cell} ${styles.cellWide}`}>
        <SpotlightCard className={styles.card} tilt={3}>
          <div className={styles.cardHead}>
            <span className={styles.icon}>
              <MailIcon />
            </span>
            <h2 className={styles.label}>E-mail</h2>
          </div>

          <a href={`mailto:${CONTACT.email}`} className={styles.email}>
            {CONTACT.email}
          </a>

          <div className={styles.actions}>
            <a href={`mailto:${CONTACT.email}`} className={styles.pill}>
              Enviar e-mail
            </a>
            <button type="button" className={styles.pill} onClick={copyEmail}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "copied" : "copy"}
                  className={styles.pillLabel}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                >
                  {copied ? "Copiado!" : "Copiar e-mail"}
                </motion.span>
              </AnimatePresence>
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "E-mail copiado para a área de transferência" : ""}
            </span>
          </div>
        </SpotlightCard>
      </StaggerItem>

      <StaggerItem className={styles.cell}>
        <SpotlightCard className={styles.card}>
          <div className={styles.cardHead}>
            <span className={styles.icon}>
              <PhoneIcon />
            </span>
            <h2 className={styles.label}>Telefone</h2>
          </div>
          <a href={CONTACT.phoneHref} className={styles.value}>
            {CONTACT.phone}
          </a>
        </SpotlightCard>
      </StaggerItem>

      <StaggerItem className={styles.cell}>
        <SpotlightCard className={styles.card}>
          <div className={styles.cardHead}>
            <span className={styles.icon}>
              <PinIcon />
            </span>
            <h2 className={styles.label}>Endereço</h2>
          </div>
          <address className={styles.address}>{CONTACT.address}</address>
        </SpotlightCard>
      </StaggerItem>
    </Stagger>
  );
}
