import { icons } from './icons';

const palettes = [
  ['#cfe5dd', '#1d6a61', '#f2c9b8'],
  ['#e9efd9', '#4d6b3a', '#f5d9a8'],
  ['#d9e6f0', '#2f5f7a', '#f2c9b8'],
  ['#f3e3d3', '#8a4b2d', '#cfe5dd'],
  ['#e4dff0', '#5a4a86', '#f5d9a8'],
];
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/** Original generated placeholder art (no external images). Replace with real covers via `images` frontmatter. */
export function coverSvg(slug: string, icon = 'leaf', variant = 0): string {
  const h = hash(slug) + variant * 13;
  const [bg, fg, accent] = palettes[h % palettes.length];
  const r = (n: number, m: number) => ((h >>> n) % m);
  const circles = [0, 1, 2].map((i) => `<circle cx="${40 + r(i * 3, 220)}" cy="${30 + r(i * 5 + 1, 150)}" r="${30 + r(i * 2, 50)}" fill="${i % 2 ? accent : fg}" opacity="${i % 2 ? 0.55 : 0.18}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" role="img" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice"><rect width="320" height="240" fill="${bg}"/>${circles}<rect x="104" y="48" width="112" height="144" rx="14" fill="#fff" opacity=".92"/><rect x="120" y="68" width="80" height="8" rx="4" fill="${fg}" opacity=".7"/><rect x="120" y="86" width="56" height="6" rx="3" fill="${fg}" opacity=".3"/><rect x="120" y="100" width="68" height="6" rx="3" fill="${fg}" opacity=".3"/><g transform="translate(136 124) scale(1.8)" fill="none" stroke="${fg}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[icon] ?? icons.leaf}"/></g></svg>`;
}
