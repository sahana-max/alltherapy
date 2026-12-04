import type { CartItem } from '../lib/cart';

export async function startCheckout(items: CartItem[]): Promise<string> {
  const r = await fetch('/api/checkout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ slugs: items.map((i) => i.slug) }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.url) throw new Error(j.message ?? 'Checkout is unavailable right now.');
  return j.url as string;
}
