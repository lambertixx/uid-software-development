/**
 * Projetos exibidos na seção "Projetos" da home.
 *
 * Para adicionar o print de um projeto:
 *   1. Salve a imagem em `public/projects/<slug>.png` (ex.: 1600x1000, proporção 16:10).
 *   2. Preencha o campo `image` do projeto abaixo, ex.:
 *        image: { src: "/projects/cat-coffe.png", alt: "Tela inicial do Cat Coffe" }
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
    slug: "cat-coffe",
    name: "Cat Coffe",
    url: "https://muri-cat-coffe.vercel.app/",
    category: "Jogo web",
    description:
      "Uma cafeteria cheia de gatinhos para cuidar, servir e adotar.",
    tags: ["Jogo", "Web"],
    image: {
      src: "/projects/cat-coffe.png",
      alt: "Tela inicial do Cat Coffe: uma cafeteria em pixel art com gatinhos e o menu do jogo",
    },
  },
  {
    slug: "borboleta",
    name: "Borboleta",
    url: "https://borboleta-seven.vercel.app/",
    category: "Experimento web",
    description:
      "Seu carro tem peças que você nem sabe que existem. Um experimento para validar um app de acompanhamento das revisões do carro.",
    tags: ["Web", "Validação de ideia"],
    image: {
      src: "/projects/borboleta.png",
      alt: "Página inicial do Borboleta, com o título “Seu carro tem peças que você nem sabe que existem”",
    },
  },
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
