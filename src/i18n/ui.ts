export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

/** Valor de `lang`/`hreflang` e de `og:locale` para cada idioma. */
export const localeMeta: Record<Locale, { htmlLang: string; ogLocale: string; label: string }> = {
  pt: { htmlLang: "pt-BR", ogLocale: "pt_BR", label: "Português" },
  en: { htmlLang: "en", ogLocale: "en_US", label: "English" },
};

/** Caminho base de cada página, por idioma. */
const routes = {
  home: { pt: "/", en: "/en" },
  project: { pt: "/projetos", en: "/en/projects" },
} as const;

export function homePath(locale: Locale) {
  return routes.home[locale];
}

export function projectPath(locale: Locale, slug: string) {
  return `${routes.project[locale]}/${slug}`;
}

export const ui = {
  pt: {
    "nav.projects": "Projetos",
    "nav.experience": "Experiência",
    "nav.contact": "Contato",
    "nav.skip": "Pular para o conteúdo",
    "lang.switch": "English",
    "lang.switchShort": "EN",

    "home.title": "Vinícius Bastos, desenvolvedor front-end (React e Next.js)",
    "home.description":
      "Desenvolvedor front-end com React, Next.js e TypeScript. Arquitetei o front-end do gateway da AbacatePay e criei o LoveSpark, que faturou R$ 70 mil em 6 meses.",
    "home.headline": "Construo interfaces para produtos de pagamento e SaaS, e entendo o que roda por trás delas.",
    "home.intro":
      "Sou Vinícius Bastos, desenvolvedor front-end com quase 3 anos de experiência em React, Next.js e TypeScript. Na AbacatePay, arquitetei o front-end do gateway, liderei a refatoração do dashboard v4 e levei a cobertura de testes E2E de 0 a 70%. Quando o produto pede, vou até o back-end: entreguei os fluxos de Boleto e Pix Automático de ponta a ponta.",
    "home.location": "Moro em Jequié, Bahia, e trabalho remoto.",
    "home.available": "Aberto a vagas de front-end e full stack.",

    "resume.short": "Currículo (PDF)",
    "resume.pt": "Currículo em português (PDF)",
    "resume.en": "Résumé in English (PDF)",

    "projects.heading": "Projetos",
    "projects.intro": "Produtos que criei e mantenho, do código à operação.",

    "experience.heading": "Experiência",
    "experience.present": "atual",

    "contact.heading": "Contato",
    "contact.text":
      "O jeito mais rápido de falar comigo é por e-mail.",
    "contact.email": "Enviar e-mail",

    "project.role": "Papel",
    "project.period": "Período",
    "project.stack": "Stack",
    "project.visit": "Visitar o site",
    "project.back": "Voltar para a página inicial",
    "project.others": "Outros projetos",

    "footer.source": "Código no GitHub",
  },
  en: {
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.contact": "Contact",
    "nav.skip": "Skip to content",
    "lang.switch": "Português",
    "lang.switchShort": "PT",

    "home.title": "Vinícius Bastos, front-end developer (React and Next.js)",
    "home.description":
      "Front-end developer (React, Next.js, TypeScript). I architected the AbacatePay gateway front end and built LoveSpark, a SaaS that made BRL 70k in 6 months.",
    "home.headline": "I build interfaces for payment and SaaS products, and I understand what runs behind them.",
    "home.intro":
      "I'm Vinícius Bastos, a front-end developer with nearly 3 years of experience in React, Next.js and TypeScript. At AbacatePay I architected the gateway front end, led the v4 dashboard refactor and took E2E test coverage from 0 to 70%. When the product needs it, I go into the back end: I shipped the Boleto and Pix Automático flows end to end.",
    "home.location": "Based in Jequié, Bahia, Brazil (UTC−3). I work remotely.",
    "home.available": "Open to front-end and full stack roles.",

    "resume.short": "Résumé (PDF)",
    "resume.pt": "Currículo em português (PDF)",
    "resume.en": "Résumé in English (PDF)",

    "projects.heading": "Projects",
    "projects.intro": "Products I built and still run, from the code to the operation.",

    "experience.heading": "Experience",
    "experience.present": "present",

    "contact.heading": "Contact",
    "contact.text": "Email is the fastest way to reach me.",
    "contact.email": "Send an email",

    "project.role": "Role",
    "project.period": "Period",
    "project.stack": "Stack",
    "project.visit": "Visit the site",
    "project.back": "Back to the home page",
    "project.others": "Other projects",

    "footer.source": "Source on GitHub",
  },
} as const;

export type UiKey = keyof (typeof ui)["pt"];

export function useTranslations(locale: Locale) {
  return (key: UiKey) => ui[locale][key];
}
