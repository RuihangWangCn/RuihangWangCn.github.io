import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()),
    cover: z.object({
      src: z.string(),
      tint: z.string(),
      foreground: z.string()
    }).optional()
  })
});

const blogEn = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()),
    cover: z.object({
      src: z.string(),
      tint: z.string(),
      foreground: z.string()
    }).optional()
  })
});

export const collections = { blog, blog_en: blogEn };
