/**
 * Projetos exibidos na seção "Projetos" da home: só o que já abre no navegador.
 * Os jogos em destaque ficam em `src/data/games.ts`.
 *
 * Para adicionar o print de um projeto:
 *   1. Salve a imagem em `public/projects/<slug>.png` (ex.: 1600x1000, proporção 16:10).
 *   2. Preencha o campo `image` do projeto abaixo, ex.:
 *        image: { src: "/projects/pontra.png", alt: "Partida do Pontra" }
 *
 * Enquanto `image` estiver vazio, o card mostra um placeholder animado.
 * Os prints atuais são da tela inicial de cada site (1280x800).
 */
export type Project = {
  slug: string;
  name: string;
  url: string;
  category: string;
  description: string;
  tags: string[];
  image?: { src: string; alt: string };
};

export const PROJECTS: Project[] = [
  {
    slug: "cuida-ai",
    name: "Cuida Aí",
    url: "https://cuidaai-phi.vercel.app/",
    category: "App web",
    description:
      "Cadastre os remédios do seu gatinho, veja a tabelinha de horários e marque cada dose que deu.",
    tags: ["App", "Web"],
    image: {
      src: "/projects/cuida-ai.png",
      alt: "Tela inicial do Cuida Aí, com o botão para cadastrar o remédio do gatinho",
    },
  },
  {
    slug: "pontra",
    name: "Pontra",
    url: "https://www.pontra.com.br/",
    category: "Jogo web",
    description: "Uma letra por vez. Consegue fechar a ponte?",
    tags: ["Jogo", "Web"],
    image: {
      src: "/projects/pontra.png",
      alt: "Partida do Pontra: ligar a palavra MAR até SOL trocando uma letra por vez",
    },
  },
];

export function hostnameOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}
