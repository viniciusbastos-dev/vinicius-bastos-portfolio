import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Um arquivo por projeto e por idioma:
 *   src/content/projects/pt/lovespark.md
 *   src/content/projects/en/lovespark.md
 * O nome do arquivo é o slug e liga as duas traduções.
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    /** Uma linha: o que o produto é, para quem. Aparece na lista da home. */
    summary: z.string(),
    /** Meta description da página do projeto (até ~155 caracteres). */
    description: z.string().max(170),
    /** O resultado que vai na coluna da direita da lista. */
    outcome: z.string(),
    role: z.string(),
    period: z.string(),
    url: z.url(),
    stack: z.array(z.string()),
    order: z.number(),
  }),
});

export const collections = { projects };
