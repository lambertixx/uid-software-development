import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera um site 100% estático na pasta `out/` (hospedagem grátis na Vercel).
  output: "export",
  // Export estático não tem servidor de otimização de imagens.
  images: {
    unoptimized: true,
  },
  // `cacheComponents` / `partialPrefetching` (padrão do create-next-app) foram
  // removidos: ainda não são suportados com `output: "export"`
  // (ver node_modules/next/dist/docs/app/guides/static-exports.md).
};

export default nextConfig;
