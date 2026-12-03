## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Este projeto

Portfólio pessoal de Vinícius Bastos (viniciusbastos.dev), em português (`/`) e inglês (`/en`). Use `bun`, não npm.

- Leia `DESIGN.md` antes de mudar qualquer tela. Ele define as cores, a tipografia e o que evitar.
- Skills do projeto em `.claude/skills`: `frontend-design` (direção visual), `transitions-dev` (animações em CSS) e `web-design-guidelines` (revisão de acessibilidade e UX antes de publicar).
- Todo texto existe nos dois idiomas: projetos em `src/content/projects/{pt,en}`, interface em `src/i18n/ui.ts`, experiência em `src/data/profile.ts`.
- Nunca invente números, cargos ou resultados. A fonte é o currículo ou o próprio Vinícius.
- Currículos: os PDFs na raiz são locais e estão no `.gitignore`. Os publicados no site são `public/vinicius-bastos-curriculo.pdf` (pt) e `public/vinicius-bastos-resume.pdf` (en): para atualizar, substitua esses dois arquivos.
- Links externos para os produtos passam por `withUtm()` (`src/lib/utm.ts`), para o tráfego aparecer no analytics de cada produto.
