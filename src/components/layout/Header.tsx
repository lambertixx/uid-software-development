"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { EASE_OUT } from "@/lib/motion";
import { NAV_LINKS, SITE_TAGLINE } from "@/lib/site";
import styles from "./Header.module.css";

function isActive(pathname: string, href: string) {
  const current = pathname.replace(/\/$/, "") || "/";
  return current === href;
}

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Esconde o header ao rolar para baixo e mostra ao rolar para cima
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 200);
    setScrolled(latest > 24);
  });

  // Trava a rolagem da página com o menu mobile aberto + fecha com Esc
  useEffect(() => {
    if (!menuOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.header
        className={`${styles.header} ${scrolled || menuOpen ? styles.scrolled : ""}`}
        initial={{ y: "-100%" }}
        animate={{ y: hidden && !menuOpen ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        <div className={`container ${styles.inner}`}>
          <Link
            href="/"
            className={styles.logo}
            aria-label="UID Software Development — página inicial"
            onClick={closeMenu}
          >
            <span className={styles.logoMark}>
              UID
              <span className={styles.logoDot} aria-hidden="true" />
            </span>
            <span className={styles.logoText} aria-hidden="true">
              Software
              <br />
              Development
            </span>
          </Link>

          <nav className={styles.nav} aria-label="Navegação principal">
            <ul className={styles.navList}>
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                      aria-current={active ? "page" : undefined}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className={styles.navPill}
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className={styles.navLabel}>{link.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <motion.span
              className={styles.menuLine}
              animate={menuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            />
            <motion.span
              className={styles.menuLine}
              animate={menuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="menu-mobile"
            className={styles.mobileMenu}
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.4rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.4rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.4rem)" }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
          >
            <nav aria-label="Navegação principal (mobile)">
              <ul className={styles.mobileList}>
                {NAV_LINKS.map((link, i) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <li key={link.href} className={styles.mobileItem}>
                      <motion.div
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        exit={{ y: "110%" }}
                        transition={{ duration: 0.7, delay: 0.15 + i * 0.07, ease: EASE_OUT }}
                      >
                        <Link
                          href={link.href}
                          className={`${styles.mobileLink} ${active ? styles.mobileLinkActive : ""}`}
                          aria-current={active ? "page" : undefined}
                          onClick={closeMenu}
                        >
                          <span className={styles.mobileIndex}>0{i + 1}</span>
                          {link.label}
                        </Link>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <motion.p
              className={styles.mobileTagline}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              {SITE_TAGLINE}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
