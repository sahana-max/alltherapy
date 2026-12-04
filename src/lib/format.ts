// Client-safe helpers (no astro:content import).
export const money = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: n % 1 ? 2 : 0 }).format(n);
export const effectivePrice = (p: { price: number; salePrice?: number }) => p.salePrice ?? p.price;
export const MEMBERSHIP = { monthly: 14, annual: 119 } as const;
export const formatDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const readingTime = (text = '') => Math.max(1, Math.round(text.split(/\s+/).length / 200));
export interface CardProduct {
  slug: string; title: string; price: number; salePrice?: number; shortDescription: string;
  professions: string[]; practiceAreas: string[]; format: string[]; ageRange: string;
  includedInMembership: boolean; publishedAt: number; pages: number;
}
