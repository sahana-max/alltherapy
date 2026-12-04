import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// TODO: set to your production domain (also used for sitemap, RSS, canonical URLs, Stripe return URLs)
const onVercel = !!process.env.VERCEL;
const site = process.env.SITE_URL ?? 'https://sagewell.example.com';

export default defineConfig({
  site,
  output: 'static', // pages are prerendered; only /api/* routes opt out with `prerender = false`
  // On Vercel the adapter serves /api/* as functions. Elsewhere (e.g. plain static hosts) we build
  // flat static files into dist/ and the API routes are left out (forms show a "not connected" message).
  adapter: onVercel ? vercel() : undefined,
  integrations: [mdx(), react(), sitemap({ filter: (p) => !p.includes('/checkout/') && !p.includes('/account') })],
  vite: { plugins: [tailwindcss()] },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
});
