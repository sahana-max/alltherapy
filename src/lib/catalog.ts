import { getCollection, type CollectionEntry } from 'astro:content';
import type { CardProduct } from './format';
export * from './format';

export type Product = CollectionEntry<'products'>;

export async function allProducts() {
  const items = await getCollection('products');
  return items.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}
export const slugOf = (p: Product) => p.data.slug;

export async function taxonomies() {
  const [professions, practiceAreas] = await Promise.all([getCollection('professions'), getCollection('practiceAreas')]);
  return { professions: professions.map((p) => p.data), practiceAreas: practiceAreas.map((p) => p.data) };
}

/** Light-weight shape sent to React islands (no MDX bodies). */
export function toCard(p: Product): CardProduct {
  const d = p.data;
  return {
    slug: d.slug, title: d.title, price: d.price, salePrice: d.salePrice, shortDescription: d.shortDescription,
    professions: d.professions, practiceAreas: d.practiceAreas, format: d.format, ageRange: d.ageRange,
    includedInMembership: d.includedInMembership, publishedAt: d.publishedAt.getTime(), pages: d.pages,
  };
}


