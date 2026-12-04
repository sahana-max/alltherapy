import type { APIRoute } from 'astro';
import { z } from 'astro/zod';
import { getStripe, json } from '../../lib/stripe';

export const prerender = !process.env.VERCEL ? true : false;
const Body = z.object({ plan: z.enum(['monthly', 'annual']) });

/** Subscription checkout. TODO: create two recurring Prices in Stripe and set the env vars below. */
export const POST: APIRoute = async ({ request, url }) => {
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ message: 'Choose monthly or annual.' }, 400);
  const stripe = getStripe();
  const price = parsed.data.plan === 'monthly' ? process.env.STRIPE_PRICE_MEMBERSHIP_MONTHLY : process.env.STRIPE_PRICE_MEMBERSHIP_ANNUAL;
  if (!stripe || !price) return json({ message: 'Membership checkout is not configured yet. TODO: set STRIPE_SECRET_KEY and STRIPE_PRICE_MEMBERSHIP_* env vars.' }, 503);
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    line_items: [{ price, quantity: 1 }],
    allow_promotion_codes: true,
    success_url: `${url.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&type=membership`,
    cancel_url: `${url.origin}/membership`,
  });
  return json({ url: session.url });
};
