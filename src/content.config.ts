import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { FORMATS, AGE_RANGES } from './lib/constants';


const products = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    price: z.number().positive(),
    salePrice: z.number().positive().optional(),
    shortDescription: z.string().max(200),
    images: z.array(z.string()).default([]),
    professions: z.array(z.string()).min(1),
    practiceAreas: z.array(z.string()).min(1),
    format: z.array(z.enum(FORMATS)).min(1),
    ageRange: z.enum(AGE_RANGES),
    pages: z.number().int().positive(),
    includedInMembership: z.boolean().default(true),
    featured: z.boolean().default(false),
    publishedAt: z.coerce.date(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    author: z.string(),
    draft: z.boolean().default(false),
  }),
});

const testimonials = defineCollection({
  loader: file('./src/content/testimonials.json'),
  schema: z.object({ id: z.string(), name: z.string(), role: z.string(), quote: z.string(), rating: z.number().min(1).max(5) }),
});

const taxonomy = z.object({ id: z.string(), name: z.string(), slug: z.string(), description: z.string(), icon: z.string() });
const professions = defineCollection({ loader: file('./src/content/professions.json'), schema: taxonomy });
const practiceAreas = defineCollection({ loader: file('./src/content/practice-areas.json'), schema: taxonomy });

export const collections = { products, posts, testimonials, professions, practiceAreas };
