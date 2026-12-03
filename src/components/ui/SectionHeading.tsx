import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  as?: "h1" | "h2";
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  id,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div className={styles.heading}>
      <Reveal y={16}>
        <p className={styles.eyebrow}>
          <span className={styles.index}>({index})</span>
          <span className={styles.line} aria-hidden="true" />
          {eyebrow}
        </p>
      </Reveal>
      <Heading id={id} className={styles.title}>
        <SplitText text={title} trigger="inView" by="words" />
      </Heading>
      {description ? (
        <Reveal delay={0.15}>
          <p className={styles.description}>{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
