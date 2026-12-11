import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every .md file in src/content/blog is a post (files starting with _ are ignored).
const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.string().default('Web Development'),
    draft: z.boolean().default(false), // true = hidden until you set it to false
  }),
});

export const collections = { blog };
