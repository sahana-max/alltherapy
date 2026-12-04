import type { APIRoute } from 'astro';
import { z } from 'astro/zod';
import { json } from '../../lib/stripe';

export const prerender = !process.env.VERCEL ? true : false;
const ContactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(100),
  email: z.string().trim().email('Please enter a valid email address.').max(254),
  topic: z.enum(['support', 'sales', 'partnerships', 'other']),
  message: z.string().trim().min(10, 'Please write at least 10 characters.').max(4000),
  company: z.string().max(0).optional(), // honeypot
});

export const POST: APIRoute = async ({ request }) => {
  const parsed = ContactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ message: 'Please fix the highlighted fields.', errors: parsed.error.flatten().fieldErrors }, 400);
  // TODO: deliver the message (Resend / Postmark / Slack webhook). Stubbed: logs only.
  console.info('[contact:stub]', parsed.data.topic, parsed.data.email.replace(/(.).+(@.+)/, '$1***$2'));
  return json({ message: 'Thanks. We received your message and will reply within two business days.' });
};
