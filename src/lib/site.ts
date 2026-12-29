export const SITE_NAME = "UID Software Development";
export const SITE_TAGLINE = "Estúdio de software e jogos";
export const SITE_DESCRIPTION =
  "UID Software Development é um estúdio de software e jogos. Criamos apps e jogos para web e Android.";

/** Endereço público do site (usado em metadados, sitemap e robots). */
export const SITE_URL = "https://uid-site-mu.vercel.app";

/**
 * Prova para o Google de que o site é nosso (Search Console / Google Play).
 * NÃO REMOVER: sem a tag na página inicial, a verificação cai.
 */
export const GOOGLE_SITE_VERIFICATION = "5SHuUQ9iffcMHDW4yTE6IYXx6RjGWbD5PfQlvVW1Y-w";

/** Razão social e CNPJ — copiados exatamente como fornecidos. Não reescrever. */
export const LEGAL_NAME = "UID SOFTWARE DEVELOPMENT LTDA";
export const CNPJ = "40.277.557/0001-99";

/** Contato público: só e-mail (telefone e endereço não são exibidos, por escolha). */
export const CONTACT = {
  email: "mlambertitech@gmail.com",
} as const;

/** Texto legal do rodapé. */
export const LEGAL_FOOTER = `${LEGAL_NAME} · CNPJ ${CNPJ}`;

export const NAV_LINKS = [
  { href: "/", label: "Início" },
  { href: "/contato", label: "Contato" },
  { href: "/privacidade", label: "Privacidade" },
] as const;

export const BASE_OPEN_GRAPH = {
  type: "website",
  locale: "pt_BR",
  siteName: SITE_NAME,
} as const;
