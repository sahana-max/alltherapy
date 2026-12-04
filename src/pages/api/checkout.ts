import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { z } from 'astro/zod';
import { getStripe, json } from '../../lib/stripe';

export const prerender = !process.env.VERCEL ? true : false;
const Body = z.object({ slugs: z.array(z.string()).min(1).max(50) });

/** One-time purchase: builds a Stripe Checkout Session. Prices are taken from the content collection, NEVER from the client. */
export const POST: APIRoute = async ({ request, url }) => {
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ message: 'Invalid cart.' }, 400);
  const stripe = getStripe();
  if (!stripe) return json({ message: 'Checkout is not configured yet. TODO: set STRIPE_SECRET_KEY.' }, 503);

  const catalog = new Map((await getCollection('products')).map((p) => [p.data.slug, p.data]));
  const items = [...new Set(parsed.data.slugs)].map((s) => catalog.get(s)).filter((p): p is NonNullable<typeof p> => !!p);
  if (!items.length) return json({ message: 'Those items are no longer available.' }, 400);

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: items.map((p) => ({ quantity: 1, price_data: { currency: 'usd', unit_amount: Math.round((p.salePrice ?? p.price) * 100), product_data: { name: p.title, metadata: { slug: p.slug } } } })),
    metadata: { slugs: items.map((p) => p.slug).join(',').slice(0, 480) },
    allow_promotion_codes: true,
    success_url: `${url.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${url.origin}/cart`,
  });
  return json({ url: session.url });
};
