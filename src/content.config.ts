import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const musings = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './musings' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './projects' }),
  schema: z.object({
    title: z.string(),
    status: z.string().optional(),
    link: z.string().url().optional(),
    order: z.number().default(100),
  }),
});

export const collections = { musings, projects };
