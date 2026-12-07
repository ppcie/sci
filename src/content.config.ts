
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const conteudos = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/conteudos',

    generateId: ({ entry }) =>
      entry.replace(/\\/g, '/').replace(/\.md$/i, ''),
  }),

  schema: z.object({
    title: z.string(),
    description: z.string(),
    area: z.string(),
    module: z.string(),
    slug: z.string(),
    order: z.number().int().positive(),
    type: z.enum(['aula', 'artigo', 'exercicio']),
    draft: z.boolean().default(false),
    tool: z.string().optional(),

    references: z.array(
      z.object({
        author: z.string(),
        title: z.string(),
        publication: z.string().optional(),
      })
    ).optional(),
  }),
});

export const collections = { conteudos };
