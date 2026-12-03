export const SITE_NAME = "UID Software Development";
export const SITE_TAGLINE = "Estúdio de software e jogos";
export const SITE_DESCRIPTION =
  "UID Software Development é um estúdio de software e jogos. Criamos apps e jogos para web e Android.";

/** Dados de contato — copiados exatamente como fornecidos. Não reescrever. */
export const CONTACT = {
  email: "mlambertitech@gmail.com",
  phone: "(11) 96586-6401",
  phoneHref: "tel:+5511965866401",
  address:
    "Rua Tamanduatei, 53, Rudge Ramos, São Bernardo do Campo/SP, CEP 09616-050",
} as const;

/** Texto legal do rodapé — copiado exatamente como fornecido. Não reescrever. */
export const LEGAL_FOOTER =
  "UID SOFTWARE DEVELOPMENT LTDA · CNPJ 40.277.557/0001-99 · Rua Tamanduatei, 53, Rudge Ramos, São Bernardo do Campo/SP, CEP 09616-050";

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
