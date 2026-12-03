import type { Metadata } from "next";
import { CallToAction } from "@/components/home/CallToAction";
import { Games } from "@/components/home/Games";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Projects } from "@/components/home/Projects";
import { Services } from "@/components/home/Services";
import { BASE_OPEN_GRAPH, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

const title = `${SITE_NAME} — ${SITE_TAGLINE}`;
const description =
  "Estúdio de software e jogos. Criamos apps e jogos para web e Android — conheça nossos projetos.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { ...BASE_OPEN_GRAPH, title, description },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <Projects />
      <Games />
      <CallToAction />
    </>
  );
}
