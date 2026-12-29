# UID Software Development — site institucional

Site estático em Next.js (App Router + TypeScript), CSS Modules e Framer Motion.

## Rodando

Requer Node 20.9+ (o `.nvmrc` aponta para o 24):

```bash
nvm use
npm install
npm run dev      # http://localhost:3000
npm run build    # gera o site estático em out/
```

## Páginas

- `/` — hero, "O que fazemos", jogos, projetos (scroll horizontal no desktop) e chamada para contato
- `/contato` — e-mail
- `/privacidade` — Política de Privacidade

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Jogos em destaque (nome, texto, situação, link, imagens) | `src/data/games.ts` |
| Imagens dos jogos | `public/games/<slug>/` |
| Projetos (nome, link, descrição, print) | `src/data/projects.ts` |
| Prints dos projetos | `public/projects/<slug>.png` |
| URL do site, contato e texto legal do rodapé | `src/lib/site.ts` |
| Cores, fontes e espaçamentos | `src/app/globals.css` (`:root`) |
| Texto da Política de Privacidade | `src/app/privacidade/page.tsx` |

## Deploy

`next.config.ts` usa `output: "export"`; na Vercel basta importar o repositório
(framework: Next.js) — o build gera tudo estático.
