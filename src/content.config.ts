import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tldr: z.string(),
    category: z.string(),
    categorySlug: z.enum(['web', 'estimates', 'apps', 'marketplaces', 'branding']),
    date: z.string(),
    dateLabel: z.string(),
    readTime: z.string(),
    featured: z.boolean().default(false),
    keywords: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
