import { icons } from './icons';

// Pastel grounds + strong ink per cover; original generated mockups, no stock images.
const palettes = [
  { bg: '#d6ebe3', ink: '#145a4e', pop: '#f5cf4a' },
  { bg: '#fde9c9', ink: '#7a4a12', pop: '#ff9e7d' },
  { bg: '#dcecf5', ink: '#1f5873', pop: '#f5cf4a' },
  { bg: '#ffe0d5', ink: '#8c3a24', pop: '#9fd3e8' },
  { bg: '#e7e0f8', ink: '#4b3a86', pop: '#f5cf4a' },
  { bg: '#e4f0cf', ink: '#3f5f1f', pop: '#ff9e7d' },
];
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

function wrap(title: string, max = 16, lines = 3) {
  const out: string[] = []; let cur = '';
  for (const w of title.split(' ')) {
    if ((cur + ' ' + w).trim().length > max) { out.push(cur.trim()); cur = w; } else cur += ' ' + w;
  }
  if (cur.trim()) out.push(cur.trim());
  if (out.length > lines) { out.length = lines; out[lines - 1] = out[lines - 1].replace(/\s*\S*$/, '') + '…'; }
  return out;
}

const doodles = [
  (c: string) => `<g fill="${c}"><circle cx="0" cy="0" r="16"/><g stroke="${c}" stroke-width="3" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="0" y1="-24" x2="0" y2="-30" transform="rotate(${a})"/>`).join('')}</g></g>`,
  (c: string) => `<path d="M-22 6a12 12 0 0 1 4-23 16 16 0 0 1 30 4 10 10 0 0 1 2 19z" fill="${c}"/>`,
  (c: string) => `<path d="M0-22l6 14 15 1-11 10 3 15L0 10l-13 8 3-15-11-10 15-1z" fill="${c}"/>`,
  (c: string) => `<path d="M0 18s-20-11-20-25a10 10 0 0 1 20-4 10 10 0 0 1 20 4c0 14-20 25-20 25z" fill="${c}"/>`,
];

/**
 * Generated product mockup: a tilted worksheet on a pastel ground with the real title.
 * Replace with real covers by adding `images` to product frontmatter.
 */
export function coverSvg(slug: string, icon = 'leaf', variant = 0, title = ''): string {
  const h = hash(slug) + variant * 7;
  const p = palettes[h % palettes.length];
  const tilt = ((h % 7) - 3) * 1.2;
  const doodle = doodles[h % doodles.length](p.pop);
  const lines = wrap(title || slug.replace(/-/g, ' '));
  const t = lines.map((l, i) => `<text x="0" y="${i * 22}" font-size="19" font-weight="700" fill="${p.ink}" style="font-family:var(--font-display,sans-serif)">${esc(l)}</text>`).join('');
  const body = variant === 0
    ? `<g transform="translate(26 ${46 + lines.length * 22})">${[0, 1, 2, 3].map((i) => `<rect x="0" y="${i * 14}" width="${120 - (i % 2) * 34}" height="6" rx="3" fill="${p.ink}" opacity=".18"/>`).join('')}<g transform="translate(118 18)"><circle r="20" fill="${p.bg}"/><g transform="translate(-12 -12)" fill="none" stroke="${p.ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[icon] ?? icons.leaf}"/></g></g></g>`
    : variant === 1
      ? `<g transform="translate(26 40)">${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${c * 50}" y="${r * 44}" width="42" height="36" rx="8" fill="${[p.bg, p.pop, '#fff'][(r + c) % 3]}" stroke="${p.ink}" stroke-opacity=".25"/>`).join('')).join('')}</g>`
      : `<g transform="translate(26 40)">${[0, 1, 2, 3, 4].map((i) => `<circle cx="8" cy="${i * 26 + 6}" r="7" fill="none" stroke="${p.ink}" stroke-width="2"/><rect x="24" y="${i * 26 + 3}" width="${110 - (i % 3) * 20}" height="6" rx="3" fill="${p.ink}" opacity=".2"/>`).join('')}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" role="img" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice" style="display:block;width:100%;height:100%"><rect width="320" height="240" fill="${p.bg}"/><circle cx="${40 + (h % 60)}" cy="${190 - (h % 40)}" r="70" fill="#fff" opacity=".35"/><g transform="translate(272 46)">${doodle}</g><g transform="translate(78 26) rotate(${tilt} 82 100)"><rect x="4" y="8" width="172" height="212" rx="12" fill="${p.ink}" opacity=".12"/><rect width="172" height="212" rx="12" fill="#fff"/><rect width="172" height="10" rx="5" fill="${p.pop}"/>${variant === 0 ? `<g transform="translate(16 40)">${t}</g>` : `<text x="16" y="28" font-size="11" font-weight="700" letter-spacing="1.5" fill="${p.ink}" opacity=".6" style="font-family:var(--font-sans,sans-serif)">PAGE ${variant + 3}</text>`}${variant === 0 ? body.replace('translate(26', 'translate(16') : body.replace('translate(26 40)', 'translate(14 44)')}</g></svg>`;
}
