import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blogs = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blogs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.string(),
    category: z.enum(['Engineering', 'Math & Strategy', 'Open Source']),
    readTime: z.string(),
    badge: z.string(),
    interactiveWidget: z.string(),
  }),
});

export const collections = { blogs };
