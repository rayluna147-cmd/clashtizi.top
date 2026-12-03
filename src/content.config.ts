import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const baseContentSchema = z.object({
  title: z.string(),
  description: z.string(),
  slug: z.string().optional(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  author: z.string().default('Clash 梯子优选编辑部'),
  pubDate: z.string(),
  updatedDate: z.string(),
  coverImage: z.string().optional(),
  keywords: z.array(z.string()).default([]),
  directAnswer: z.string(),
  readingMinutes: z.number().default(6),
  relatedPosts: z.array(z.string()).default([]),
  relatedBrands: z.array(z.string()).default([]),
  faq: z
    .array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    )
    .default([]),
  references: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: baseContentSchema,
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: baseContentSchema,
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: baseContentSchema.extend({
    brandSlug: z.string(),
    isSponsored: z.boolean().default(false),
  }),
});

const comparisons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/comparisons' }),
  schema: baseContentSchema.extend({
    comparedBrands: z.array(z.string()).default([]),
  }),
});

export const collections = {
  articles,
  guides,
  reviews,
  comparisons,
};
