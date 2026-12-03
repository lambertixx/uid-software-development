import type { ReactNode } from "react";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import styles from "./Services.module.css";

const iconProps = {
  width: 28,
  height: 28,
  viewBox: "0 0 28 28",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const BrowserIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="22" height="18" rx="3" />
    <path d="M3 10h22M7 7.5h.01M9.5 7.5h.01M12 7.5h.01" />
    <path d="M11 14.5l-2 2 2 2M17 14.5l2 2-2 2" />
  </svg>
);

const PhoneIcon = () => (
  <svg {...iconProps}>
    <rect x="8" y="3" width="12" height="22" rx="3" />
    <path d="M12.5 21h3" />
    <path d="M11.5 10.5l2 2 3-3.5" />
  </svg>
);

const GamepadIcon = () => (
  <svg {...iconProps}>
    <path d="M8.5 9h11a5 5 0 0 1 4.9 6l-.9 4.5a2.6 2.6 0 0 1-4.5 1.2L17 18.5h-6l-2 2.2a2.6 2.6 0 0 1-4.5-1.2L3.6 15A5 5 0 0 1 8.5 9z" />
    <path d="M9 12.5v3M7.5 14h3M18 13h.01M20 15h.01" />
  </svg>
);

const JoystickIcon = () => (
  <svg {...iconProps}>
    <rect x="8" y="3" width="12" height="22" rx="3" />
    <circle cx="14" cy="11" r="2.5" />
    <path d="M11 17h.01M14 18.5h.01M17 17h.01" />
  </svg>
);

type Service = {
  title: string;
  description: string;
  tags: string[];
  icon: ReactNode;
};

const SERVICES: Service[] = [
  {
    title: "Apps para web",
    description:
      "Sites e aplicações web rápidas, responsivas e fáceis de usar — do protótipo ao produto no ar.",
    tags: ["Web", "Responsivo", "Performance"],
    icon: <BrowserIcon />,
  },
  {
    title: "Apps para Android",
    description:
      "Aplicativos pensados para o dia a dia de quem vive no celular, prontos para a Google Play.",
    tags: ["Android", "Mobile", "Google Play"],
    icon: <PhoneIcon />,
  },
  {
    title: "Jogos para web",
    description:
      "Jogos leves que abrem direto no navegador: sem instalar nada, é só clicar e jogar.",
    tags: ["Web", "Navegador", "Casual"],
    icon: <GamepadIcon />,
  },
  {
    title: "Jogos para Android",
    description:
      "Jogos mobile feitos para o toque, com partidas rápidas e aquele gostinho de “só mais uma”.",
    tags: ["Android", "Mobile", "Touch"],
    icon: <JoystickIcon />,
  },
];

export function Services() {
  return (
    <section id="servicos" className={styles.section} aria-labelledby="servicos-titulo">
      <div className="container">
        <div className={styles.header}>
          <SectionHeading
            id="servicos-titulo"
            index="01"
            eyebrow="Serviços"
            title="O que fazemos"
            description="Apps e jogos para web e Android. Cuidamos de tudo — da ideia e do design ao código e à publicação."
          />
        </div>

        <Stagger className={styles.grid}>
          {SERVICES.map((service, i) => (
            <StaggerItem key={service.title} className={styles.cell}>
              <SpotlightCard className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.icon}>{service.icon}</span>
                  <span className={styles.number}>0{i + 1}</span>
                </div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardText}>{service.description}</p>
                <ul className={styles.tags} aria-label="Tecnologias e plataformas">
                  {service.tags.map((tag) => (
                    <li key={tag} className={styles.tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
