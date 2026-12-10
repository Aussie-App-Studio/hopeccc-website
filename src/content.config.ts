import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const ministries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ministries' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    schedule: z.string().optional(),
    location: z.string().optional(),
    audience: z.string().optional(),
    order: z.number().default(10),
    imageKey: z.enum(['hope-street', 'growth-groups', 'craft']).optional(),
    externalUrl: z.string().url().optional(),
    externalLabel: z.string().optional(),
  }),
});

const sermons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sermons' }),
  schema: z.object({
    title: z.string(),
    speaker: z.string(),
    date: z.coerce.date(),
    passage: z.string().optional(),
    series: z.string().optional(),
    youtubeId: z.string(),
    summary: z.string().optional(),
  }),
});

const beliefs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/beliefs' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['Ecumenical Creed', 'Three Forms of Unity']),
    order: z.number(),
    summary: z.string(),
    sourceUrl: z.string().url().optional(),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    eyebrow: z.string().optional(),
    subtitle: z.string(),
  }),
});

export const collections = { ministries, sermons, beliefs, resources };
