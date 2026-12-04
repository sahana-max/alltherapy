import Stripe from 'stripe';

/** TODO: set STRIPE_SECRET_KEY (and price IDs for membership) in Vercel project env vars. See .env.example. */
export function getStripe() {
  const key = import.meta.env.STRIPE_SECRET_KEY ?? process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return new Stripe(key);
}
export const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
