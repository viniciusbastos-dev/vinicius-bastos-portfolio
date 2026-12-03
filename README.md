# viniciusbastos.dev

Portfólio de Vinícius Bastos, em português e inglês. Feito com [Astro](https://astro.build), Tailwind CSS e Markdown.

## Rodar

```sh
bun install
bun run dev       # http://localhost:4321
bun run build     # gera o site estático em dist/
bun run preview   # serve o dist/ localmente
```

## Onde fica cada coisa

| O quê | Arquivo |
| --- | --- |
| Projetos (um arquivo por idioma) | `src/content/projects/{pt,en}/<slug>.md` |
| Experiência, contatos e dados pessoais | `src/data/profile.ts` |
| Textos da interface | `src/i18n/ui.ts` |
| Cores, tipografia, animação do hero | `src/styles/global.css` |
| Tags de SEO, hreflang, Open Graph | `src/layouts/Layout.astro` |
| Regras de design | `DESIGN.md` |
| Currículos para download | `public/vinicius-bastos-curriculo.pdf` e `public/vinicius-bastos-resume.pdf` |
| UTM dos links para os produtos | `src/lib/utm.ts` |

## Adicionar um projeto

1. Crie `src/content/projects/pt/<slug>.md` e `src/content/projects/en/<slug>.md` com o mesmo `<slug>`.
2. Preencha o frontmatter (o schema está em `src/content.config.ts`). `order` define a posição na lista.
3. As páginas `/projetos/<slug>` e `/en/projects/<slug>` e o sitemap são gerados no build.

## URLs

- `/` e `/en`: página inicial
- `/projetos/<slug>` e `/en/projects/<slug>`: estudo de caso
- `/sitemap-index.xml` e `/robots.txt`
