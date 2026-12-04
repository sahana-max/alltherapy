import type { APIRoute } from 'astro';
import { z } from 'astro/zod';
import { json } from '../../lib/stripe';
import { getNewsletterProvider } from '../../lib/newsletter';

export const prerender = !process.env.VERCEL ? true : false;
const Body = z.object({ email: z.string().email().max(254), tag: z.string().max(40).optional(), company: z.string().max(0).optional() /* honeypot */ });

export const POST: APIRoute = async ({ request }) => {
  const ct = request.headers.get('content-type') ?? '';
  const raw = ct.includes('json') ? await request.json().catch(() => null) : Object.fromEntries(await request.formData().catch(() => new FormData()));
  const parsed = Body.safeParse(raw);
  if (!parsed.success) return json({ message: 'Please enter a valid email address.' }, 400);
  try { await getNewsletterProvider().subscribe(parsed.data.email, parsed.data.tag); }
  catch (e) { console.error(e); return json({ message: 'We could not subscribe you right now. Please try again later.' }, 502); }
  return json({ message: 'Thanks! Check your inbox to confirm your subscription.' });
};
