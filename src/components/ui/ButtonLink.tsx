import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import styles from "./ButtonLink.module.css";

type ButtonLinkProps = {
  href: string;
  label: string;
  variant?: "primary" | "ghost";
  /** Atração pelo cursor (efeito magnético). */
  magnetic?: boolean;
  /** Abre em nova aba (links para fora do site). */
  external?: boolean;
  icon?: ReactNode;
  className?: string;
};

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ButtonLink({
  href,
  label,
  variant = "primary",
  magnetic = false,
  external = false,
  icon,
  className,
}: ButtonLinkProps) {
  const classes = `${styles.button} ${styles[variant]} ${className ?? ""}`;

  const content = (
    <>
      <span className={styles.fill} aria-hidden="true" />
      <span className={styles.label}>
        <span className={styles.labelInner} data-text={label}>
          {label}
        </span>
      </span>
      {icon !== undefined ? (
        <span className={styles.icon}>{icon}</span>
      ) : null}
    </>
  );

  const isInternalRoute = href.startsWith("/") && !href.startsWith("//");

  const element = isInternalRoute ? (
    <Link href={href} className={classes}>
      {content}
    </Link>
  ) : (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );

  return magnetic ? <Magnetic>{element}</Magnetic> : element;
}
