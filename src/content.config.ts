import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each service is one Markdown file in src/content/services. The filename is the URL slug.
const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    group: z.enum(['books', 'payroll', 'tax']),
    summary: z.string().max(160),
    order: z.number(),
    priceFrom: z.number().optional(),
    includes: z.array(z.string()).min(2),
    seoTitle: z.string().max(60),
    seoDescription: z.string().max(160),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/team' }),
  schema: z.object({
    name: z.string(),
    initials: z.string().max(3),
    experience: z.string(),
    order: z.number(),
  }),
});

export const collections = { services, team };
