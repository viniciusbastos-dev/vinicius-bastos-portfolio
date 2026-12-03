import type { Locale } from "../i18n/ui";

export const profile = {
  name: "Vinícius Bastos",
  fullName: "Vinícius Bastos Silva",
  email: "viniciusbsilva57@gmail.com",
  github: "https://github.com/viniciusbastos-dev",
  linkedin: "https://www.linkedin.com/in/vinicius-bastos-silva/",
  /** PDFs em public/. Fonte: Vinicius_Bastos_{Curriculo,Resume}_Frontend.pdf */
  resume: { pt: "/vinicius-bastos-curriculo.pdf", en: "/vinicius-bastos-resume.pdf" },
  jobTitle: { pt: "Desenvolvedor front-end", en: "Front-end developer" },
  locality: "Jequié",
  region: "BA",
  country: "BR",
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Design systems",
    "Web accessibility",
    "Core Web Vitals",
    "Playwright",
    "React Native",
    "Node.js",
    "Payment gateways",
    "Pix",
  ],
} as const;

type Localized = Record<Locale, string>;

export type Job = {
  company: string;
  url?: string;
  role: Localized;
  /** AAAA-MM */
  start: string;
  /** AAAA-MM; omitido quando é o emprego atual */
  end?: string;
  context: Localized;
  highlights: Record<Locale, string[]>;
};

/**
 * Do mais recente para o mais antigo.
 * Fonte: Vinicius_Bastos_Resume_Frontend.pdf (dez/2026). Front-end primeiro, experiência full stack depois.
 */
export const experience: Job[] = [
  {
    company: "AbacatePay",
    url: "https://abacatepay.com",
    role: { pt: "Desenvolvedor full stack", en: "Full stack developer" },
    start: "2025-06",
    end: "2026-10",
    context: {
      pt: "Gateway brasileiro de pagamentos via API: Pix, Boleto, cartão e assinaturas.",
      en: "Brazilian API-first payments gateway: Pix, Boleto, cards and subscriptions.",
    },
    highlights: {
      pt: [
        "Arquitetei o front-end da v3: separei a landing page, focada em SEO, da aplicação do dashboard em projetos independentes, com a stack que escolhi.",
        "Liderei a refatoração do dashboard v4 e defini regras e convenções de React, Next.js e TypeScript pensadas para desenvolvimento com IA, adotadas pelo time todo.",
        "Tornei os testes automatizados padrão no v4 (Jest, Testing Library e Playwright), incluindo acessibilidade e WCAG, e levei a cobertura E2E de 0 a 70%.",
        "Implementei, com o time, o redesenho completo das telas a partir do Figma, com biblioteca de componentes (Tailwind CSS e Daisy UI) e dark mode.",
        "No back-end, assumi e entreguei de ponta a ponta os fluxos de Boleto e Pix Automático, e reduzi a latência das APIs de 200 ms para 60 ms.",
      ],
      en: [
        "Architected the v3 front end: split the SEO-focused landing page from the dashboard application into independent projects, on a stack I chose.",
        "Led the v4 dashboard refactor and set React, Next.js and TypeScript rules and conventions designed for AI-assisted development, adopted by the whole team.",
        "Made automated testing the standard across v4 (Jest, Testing Library and Playwright), including accessibility and WCAG, and took E2E coverage from 0 to 70%.",
        "Shipped, with the team, the full screen redesign from Figma, with a component library (Tailwind CSS and Daisy UI) and dark mode.",
        "On the back end, took over and shipped the Boleto and Pix Automático flows end to end, and cut API latency from 200 ms to 60 ms.",
      ],
    },
  },
  {
    company: "AbacatePay",
    url: "https://abacatepay.com",
    role: { pt: "Desenvolvedor front-end", en: "Front-end developer" },
    start: "2024-11",
    end: "2025-05",
    context: {
      pt: "Entrei quando o produto ainda era uma ideia e cuidei do front-end do gateway até o lançamento, no início de 2025.",
      en: "Joined while the product was still an idea and owned the gateway front end through its launch in early 2025.",
    },
    highlights: {
      pt: ["Estruturei os componentes reutilizáveis do dashboard v2 e construí, com o time, as melhorias da plataforma."],
      en: ["Structured the reusable components of dashboard v2 and built the platform improvements with the team."],
    },
  },
  {
    company: "Otther",
    role: { pt: "Desenvolvedor front-end", en: "Front-end developer" },
    start: "2025-04",
    end: "2025-09",
    context: {
      pt: "Contratado pela Otther e alocado na Supera, no projeto da FHEMIG (rede pública de saúde de Minas Gerais), em paralelo à AbacatePay.",
      en: "Hired by Otther and placed at Supera on the FHEMIG project (Minas Gerais public healthcare network), alongside AbacatePay.",
    },
    highlights: {
      pt: [
        "Entreguei 7 módulos de dashboard em 3 meses com React e Chakra UI, cumprindo todos os prazos do contrato.",
        "Entreguei 2 módulos críticos em uma semana, sem nenhum retorno do QA.",
      ],
      en: [
        "Shipped 7 dashboard modules in 3 months with React and Chakra UI, meeting every contractual deadline.",
        "Shipped 2 critical modules in one week with zero QA returns.",
      ],
    },
  },
  {
    company: "Moon Language Academy",
    role: { pt: "Desenvolvedor front-end", en: "Front-end developer" },
    start: "2024-07",
    end: "2024-10",
    context: {
      pt: "Plataforma de ensino de idiomas, em meio período.",
      en: "Language learning platform, part time.",
    },
    highlights: {
      pt: [
        "Construí a plataforma do zero com Next.js, Tailwind CSS, React Hook Form e Zod.",
        "Reduzi em 30% os erros de preenchimento com validação em tempo real.",
      ],
      en: [
        "Built the platform from scratch with Next.js, Tailwind CSS, React Hook Form and Zod.",
        "Cut user input errors by 30% with real-time validation.",
      ],
    },
  },
  {
    company: "Lukrey Tecnologia",
    role: { pt: "Desenvolvedor front-end", en: "Front-end developer" },
    start: "2024-02",
    end: "2024-07",
    context: {
      pt: "Produto de gestão e aluguel de veículos.",
      en: "Vehicle fleet management and rental product.",
    },
    highlights: {
      pt: [
        "Construí do zero o painel administrativo em React e o app em React Native.",
        "Configurei o CI/CD no Azure DevOps, com deploys diários sem downtime.",
      ],
      en: [
        "Built the React admin panel and the React Native app from scratch.",
        "Set up CI/CD on Azure DevOps with daily zero-downtime deploys.",
      ],
    },
  },
];
