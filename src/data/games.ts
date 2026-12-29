/**
 * Jogos em destaque na seção "Jogos" da home.
 *
 * Imagens: `public/games/<slug>/<nome>.webp` (grande) e `<nome>-mini.webp`
 * (miniatura, 320 px de largura), todas na proporção `aspect` do jogo.
 * A primeira imagem da lista é a que abre no card.
 *
 * Quando o jogo tiver um endereço aberto para todos, preencha `link`:
 * o botão aparece sozinho. Sem `link`, o card fica só com a situação.
 */
export type GameShot = { name: string; alt: string };

export type Game = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: string;
  platforms: string[];
  /** Cor do jogo, usada na luz de fundo e nos detalhes do card. */
  tint: string;
  /** Largura / altura das imagens. */
  aspect: number;
  shots: GameShot[];
  link?: { href: string; label: string };
};

export const GAMES: Game[] = [
  {
    slug: "cordelbound",
    name: "Cordelbound",
    tagline: "Cartas do folclore brasileiro",
    description:
      "Roguelike de montar baralho, desenhado como xilogravura de cordel. Escolha entre Saci, Iara, Caipora, Boto e Cuca, atravesse a Mata Atlântica, o Cerrado e a Amazônia e enfrente, carta a carta, o que mora no caminho.",
    status: "Em desenvolvimento",
    platforms: ["PC", "Steam"],
    tint: "#6fae93",
    aspect: 1232 / 706,
    shots: [
      {
        name: "capa",
        alt: "Capa do Cordelbound: Caipora, Boto, Saci, Iara e Cuca lado a lado na mata",
      },
      { name: "boitata", alt: "Luta da Caipora contra o Boitatá, uma cobra de fogo gigante" },
      { name: "mapa", alt: "Mapa da mata, com os caminhos de lutas, causos, loja e baús" },
      { name: "recompensa", alt: "Escolha de uma entre três cartas para o baralho da Iara" },
    ],
  },
  {
    slug: "kitty-koffee",
    name: "Kitty Koffee",
    tagline: "Cafeteria de gatinhos",
    description:
      "Uma cafeteria cheia de gatinhos! Prepare bebidas, cuide dos gatos, receba os resgatados e encontre um lar para cada um deles.",
    status: "Em breve",
    platforms: ["Android"],
    tint: "#ff9db0",
    aspect: 1024 / 500,
    shots: [
      {
        name: "capa",
        alt: "Capa do Kitty Koffee: um gatinho laranja dentro de uma xícara, na cafeteria",
      },
      { name: "cafe", alt: "Cafeteria cheia de clientes e gatos, com a bancada de bebidas ao lado" },
      { name: "adocao", alt: "Escolha de qual gatinho apresentar para quem quer adotar" },
      { name: "abrigo", alt: "Abrigo dos gatos resgatados, com as fichas de cada um" },
    ],
  },
  {
    slug: "bye-bye-poster",
    name: "Bye Bye Poster",
    tagline: "Um muro gigante, uma unha",
    description:
      "Jogo incremental em primeira pessoa. Raspe um muro coberto por décadas de cartazes de rua, junte o papel, venda e troque a unha por ferramentas cada vez maiores.",
    status: "Em desenvolvimento",
    platforms: ["PC", "Steam"],
    tint: "#f2c53d",
    aspect: 16 / 9,
    shots: [
      { name: "muro", alt: "Mão de luva diante de um muro com camadas de cartazes rasgados" },
      { name: "rua", alt: "Rua de uma cidade brasileira de papelão, com bandeirinhas e placar da obra" },
      { name: "canhao", alt: "Canhão Bafão, uma das ferramentas, apontado para o muro" },
      { name: "praca", alt: "Muro da praça coberto de cima a baixo por milhares de cartazes" },
    ],
  },
];
