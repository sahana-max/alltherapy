import { getCollection } from 'astro:content';
export async function publishedPosts() {
  const posts = await getCollection('posts', (p) => !p.data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export const tagSlug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
