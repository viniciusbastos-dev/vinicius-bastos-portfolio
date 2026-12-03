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
      "Desenvolvedor front-end (React, Next.js, TypeScript) que transforma design em interfaces fiéis ao pixel e acessíveis. Arquitetei o front-end do gateway da AbacatePay.",
    "home.tagline": "Transformo design em interfaces fiéis ao pixel, acessíveis e rápidas.",
    "home.about": [
      "Sou desenvolvedor front-end com quase 3 anos de experiência em React, Next.js e TypeScript. Meu trabalho é pegar um design e entregar a interface exatamente como foi pensada, e os designers com quem trabalhei sempre elogiaram essa fidelidade ao Figma. Hoje uso o Claude Code para acelerar a tradução do design para o código, sem abrir mão do detalhe.",
      "Na AbacatePay, um gateway de pagamentos, arquitetei o front-end da v3, liderei a refatoração do dashboard v4 e levei a cobertura de testes E2E de 0 a 70%, incluindo acessibilidade. Quando o produto pede, vou até o back-end: entreguei os fluxos de Boleto e Pix Automático de ponta a ponta.",
      "Também crio meus próprios produtos. O LoveSpark, que construí sozinho, passou de R$ 70 mil em receita em 6 meses.",
    ],
    "home.location": "Moro em Jequié, Bahia, e trabalho remoto.",
    "home.available": "Aberto a vagas de front-end e full stack.",
    "nav.about": "Sobre",
    "nav.label": "Seções da página",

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
      "Front-end developer (React, Next.js, TypeScript) who turns designs into pixel-perfect, accessible interfaces. I architected the AbacatePay gateway front end.",
    "home.tagline": "I turn designs into pixel-perfect interfaces that are accessible and fast.",
    "home.about": [
      "I'm a front-end developer with nearly 3 years of experience in React, Next.js and TypeScript. My job is to take a design and ship the interface exactly as it was meant to be, and the designers I've worked with have always praised that fidelity to Figma. Today I use Claude Code to speed up turning design into code, without giving up the details.",
      "At AbacatePay, a payments gateway, I architected the v3 front end, led the v4 dashboard refactor and took E2E test coverage from 0 to 70%, accessibility included. When the product needs it, I go into the back end: I shipped the Boleto and Pix Automático flows end to end.",
      "I also build my own products. LoveSpark, which I built on my own, passed BRL 70k in revenue in 6 months.",
    ],
    "home.location": "Based in Jequié, Bahia, Brazil (UTC−3). I work remotely.",
    "home.available": "Open to front-end and full stack roles.",
    "nav.about": "About",
    "nav.label": "Page sections",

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
