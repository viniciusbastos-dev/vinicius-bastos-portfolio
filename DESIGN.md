# DESIGN.md

Regras de design do viniciusbastos.dev. Leia antes de criar ou mudar qualquer tela.

## Brief

- **Assunto:** Vinícius Bastos, desenvolvedor **front-end** (React, Next.js, TypeScript) de Jequié (BA), com experiência full stack. Arquitetou o front-end do gateway da AbacatePay e cria os próprios SaaS (LoveSpark, Finthy, YourSelfie).
- **Público:** recrutadores e líderes técnicos de vagas de front-end, no Brasil e fora. Vagas full stack também interessam, mas vêm em segundo lugar.
- **Trabalho da página:** em 10 segundos, dizer quem ele é, o que constrói e a prova disso. Depois, levar ao contato.
- **Ordem das provas:** primeiro o trabalho de front-end (arquitetura, testes, design system, acessibilidade), depois o back-end. Vale para a home, a experiência e as páginas de projeto.

## Tokens

| Nome | Claro | Escuro | Uso |
| --- | --- | --- | --- |
| `paper` | `#f7f8fa` | `#0f1420` | fundo |
| `ink` | `#1a2030` | `#e7eaf0` | texto principal, títulos |
| `muted` | `#586072` | `#9aa3b5` | texto de apoio, datas |
| `line` | `#dce0e7` | `#253047` | divisórias, marcadores de lista |
| `accent` | `#0a6b61` | `#5fcabb` | hover de links, foco, seleção. Só isso. |

O azul-tinta e o verde-petróleo vêm do mundo de bancos e do Pix: o assunto do trabalho, não uma moda.
O tema segue `prefers-color-scheme`. Não há botão de tema.

**Tipografia:** uma família só, Bricolage Grotesque (variável, 200–800), servida pelo Astro Fonts.
- Corpo: 17px, `line-height` 1.6, peso 400.
- Títulos: peso 600, `line-height` 1.1, `text-wrap: balance`.
- Nome na home: `clamp(2.5rem, 5vw, 3.4rem)`, `tracking -0.025em`. Abaixo dele, o cargo e uma frase curta sobre fidelidade ao design.
- Números comparáveis (datas, resultados) usam `tabular-nums`.

**Layout:** largura máxima de 68rem.
- Home, a partir de 1024px: duas colunas. A da esquerda (nome, cargo, frase, menu das seções e links) fica fixa enquanto a da direita (Sobre, Experiência, Projetos, Contato) rola. A estrutura se inspira no portfólio da Brittany Chiang, mas cores, fonte, textos e detalhes são próprios; não copie o texto nem os detalhes visuais dela.
- Abaixo de 1024px, as colunas se empilham.
- Páginas de projeto: coluna única com cabeçalho no topo.
- Texto corrido usa `.measure` (38rem, cerca de 70 caracteres).
- A partir de 1320px aparecem as barras fixas dos cantos inferiores (`SideRails.astro`): GitHub e LinkedIn à esquerda, e-mail na vertical à direita.

## Princípios

1. **Quem ele é em uma olhada.** Nome, cargo e uma frase na coluna da esquerda, sempre à vista. Nada de título gritando: o posicionamento é amplo (front-end com fidelidade ao design), e pagamentos e SaaS aparecem como contexto no Sobre.
2. **Prova em vez de adjetivo.** Números reais (0 → 70% de E2E, R$ 70 mil, 200 → 60 ms) no lugar de "apaixonado por tecnologia".
3. **A lista de projetos é um extrato.** Nome e descrição à esquerda, resultado alinhado à direita, uma divisória fina entre as linhas. Nada de cards.
4. **Uma animação só.** A apresentação da esquerda entra uma vez com o "Texts reveal" do transitions.dev; o menu só destaca a seção visível (cor, peso e um leve deslocamento). A troca de página usa View Transitions nativas. As duas respeitam `prefers-reduced-motion`.
5. **Cada projeto tem a sua página**, com título, descrição e dados estruturados próprios. É isso que o Google indexa.

## O que não fazer

Estes padrões fazem a página parecer gerada ou template (ver a skill `frontend-design`):

- rótulo em CAIXA ALTA espaçada acima de cada título;
- numeração 01 / 02 / 03 em coisas que não são sequência (a experiência é uma sequência, por isso tem datas);
- fonte mono para rótulos pequenos, "→" no fim de links, metadados com " · ";
- destacar uma palavra do título em outra cor ou itálico;
- cards iguais com a mesma sombra e o mesmo raio de borda;
- fade e slide em cada seção, hover em todo card, cursor customizado, preloader;
- fundo creme com destaque terracota, ou preto com verde-ácido.

## Texto

- Primeira pessoa, voz ativa, frases curtas. Português e inglês com o mesmo conteúdo.
- Números com espaço inseguível: `200 ms`, `R$ 70 mil` (use ` `).
- Nomes de produtos e empresas com `translate="no"`.
- Nunca inventar números ou resultados. Tudo vem dos currículos ou do próprio Vinícius.

## Checagem

Antes de publicar uma mudança de UI, rode a skill `web-design-guidelines` nos arquivos alterados.
