/**
 * Projetos exibidos na seção "Projetos" da home.
 *
 * Para adicionar o print de um projeto:
 *   1. Salve a imagem em `public/projects/<slug>.png` (ex.: 1600x1000, proporção 16:10).
 *   2. Preencha o campo `image` do projeto abaixo, ex.:
 *        image: { src: "/projects/cat-coffe.png", alt: "Tela inicial do Cat Coffe" }
 *
 * Enquanto `image` estiver vazio, o card mostra um placeholder animado.
 * As descrições abaixo são provisórias (tiradas do próprio site de cada projeto).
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
    slug: "cat-coffe",
    name: "Cat Coffe",
    url: "https://muri-cat-coffe.vercel.app/",
    category: "Jogo web",
    description:
      "Uma cafeteria cheia de gatinhos para cuidar, servir e adotar.",
    tags: ["Jogo", "Web"],
  },
  {
    slug: "borboleta",
    name: "Borboleta",
    url: "https://borboleta-seven.vercel.app/",
    category: "Web",
    description: "Seu carro tem peças que você nem sabe que existem.",
    tags: ["Web"],
  },
  {
    slug: "cuida-ai",
    name: "Cuida Aí",
    url: "https://cuidaai-phi.vercel.app/",
    category: "App web",
    description:
      "Cadastre os remédios do seu gatinho, veja a tabelinha de horários e marque cada dose que deu.",
    tags: ["App", "Web"],
  },
  {
    slug: "pontra",
    name: "Pontra",
    url: "https://www.pontra.com.br/",
    category: "Jogo web",
    description: "Uma letra por vez. Consegue fechar a ponte?",
    tags: ["Jogo", "Web"],
  },
];

export function hostnameOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}
