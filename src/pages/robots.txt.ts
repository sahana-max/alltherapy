import type { APIContext } from 'astro';
export function GET({ site }: APIContext) {
  const body = `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /checkout/\nDisallow: /account\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
