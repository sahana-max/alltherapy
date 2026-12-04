import { useEffect, useMemo, useState } from 'react';
import { coverSvg } from '../lib/cover';
import { money, effectivePrice, type CardProduct } from '../lib/format';

interface Opt { slug: string; name: string; icon?: string }
interface Props { products: CardProduct[]; professions: Opt[]; areas: Opt[]; formats: string[]; ages: string[]; fixed?: { profession?: string; area?: string }; pageSize?: number }
type F = { profession: string[]; area: string[]; format: string[]; age: string[] };
const empty: F = { profession: [], area: [], format: [], age: [] };
const SORTS = { newest: 'Newest', 'price-asc': 'Price: low to high', 'price-desc': 'Price: high to low', title: 'Title A–Z' } as const;

export default function ProductFilters({ products, professions, areas, formats, ages, fixed, pageSize = 12 }: Props) {
  const [f, setF] = useState<F>(empty);
  const [sort, setSort] = useState<keyof typeof SORTS>('newest');
  const [page, setPage] = useState(1);
  const [ready, setReady] = useState(false);
  const [drawer, setDrawer] = useState(false);

  // Read initial state from URL (after mount to avoid hydration mismatch).
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const list = (k: string) => (q.get(k) ?? '').split(',').filter(Boolean);
    setF({ profession: list('profession'), area: list('area'), format: list('format'), age: list('age') });
    setSort((q.get('sort') as keyof typeof SORTS) in SORTS ? (q.get('sort') as keyof typeof SORTS) : 'newest');
    setPage(Math.max(1, Number(q.get('page')) || 1));
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    const q = new URLSearchParams();
    (Object.keys(f) as (keyof F)[]).forEach((k) => f[k].length && q.set(k, f[k].join(',')));
    if (sort !== 'newest') q.set('sort', sort);
    if (page > 1) q.set('page', String(page));
    history.replaceState(null, '', q.toString() ? `?${q}` : location.pathname);
  }, [f, sort, page, ready]);

  const filtered = useMemo(() => {
    const list = products.filter((p) =>
      (!fixed?.profession || p.professions.includes(fixed.profession)) &&
      (!fixed?.area || p.practiceAreas.includes(fixed.area)) &&
      (!f.profession.length || f.profession.some((x) => p.professions.includes(x))) &&
      (!f.area.length || f.area.some((x) => p.practiceAreas.includes(x))) &&
      (!f.format.length || f.format.some((x) => p.format.includes(x as never))) &&
      (!f.age.length || f.age.includes(p.ageRange)));
    const by = { newest: (a: CardProduct, b: CardProduct) => b.publishedAt - a.publishedAt, 'price-asc': (a: CardProduct, b: CardProduct) => effectivePrice(a) - effectivePrice(b), 'price-desc': (a: CardProduct, b: CardProduct) => effectivePrice(b) - effectivePrice(a), title: (a: CardProduct, b: CardProduct) => a.title.localeCompare(b.title) }[sort];
    return [...list].sort(by);
  }, [products, f, sort, fixed]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const cur = Math.min(page, pages);
  const shown = filtered.slice((cur - 1) * pageSize, cur * pageSize);
  const toggle = (k: keyof F, v: string) => { setF((s) => ({ ...s, [k]: s[k].includes(v) ? s[k].filter((x) => x !== v) : [...s[k], v] })); setPage(1); };
  const active = Object.values(f).flat().length;
  const iconOf = (p: CardProduct) => areas.find((a) => a.slug === p.practiceAreas[0])?.icon ?? 'leaf';

  const Group = ({ legend, k, opts }: { legend: string; k: keyof F; opts: { value: string; label: string }[] }) => (
    <fieldset className="mb-5">
      <legend className="mb-2 font-bold">{legend}</legend>
      <ul className="space-y-1">
        {opts.map((o) => (
          <li key={o.value}><label className="flex min-h-9 cursor-pointer items-center gap-2.5">
            <input type="checkbox" className="size-5 accent-(--primary)" checked={f[k].includes(o.value)} onChange={() => toggle(k, o.value)} />
            <span>{o.label}</span>
          </label></li>
        ))}
      </ul>
    </fieldset>
  );
  const panel = (
    <>
      {!fixed?.profession && <Group legend="Profession" k="profession" opts={professions.map((p) => ({ value: p.slug, label: p.name }))} />}
      {!fixed?.area && <Group legend="Practice area" k="area" opts={areas.map((p) => ({ value: p.slug, label: p.name }))} />}
      <Group legend="Format" k="format" opts={formats.map((x) => ({ value: x, label: x }))} />
      <Group legend="Age group" k="age" opts={ages.map((x) => ({ value: x, label: x }))} />
      {active > 0 && <button type="button" className="btn-ghost w-full" onClick={() => { setF(empty); setPage(1); }}>Clear all filters ({active})</button>}
    </>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <aside className="hidden lg:block" aria-label="Filters"><div className="sticky top-24">{panel}</div></aside>
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p role="status" aria-live="polite" className="text-muted">{filtered.length} resource{filtered.length === 1 ? '' : 's'}</p>
          <div className="flex items-center gap-2">
            <button type="button" className="btn-ghost lg:hidden" onClick={() => setDrawer(true)} aria-expanded={drawer}>Filters{active ? ` (${active})` : ''}</button>
            <label className="flex items-center gap-2"><span className="text-sm font-semibold">Sort</span>
              <select className="input !w-auto" value={sort} onChange={(e) => { setSort(e.target.value as keyof typeof SORTS); setPage(1); }}>
                {Object.entries(SORTS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
          </div>
        </div>
        {drawer && (
          <div className="card mb-5 p-4 lg:hidden" role="region" aria-label="Filters">
            {panel}
            <button type="button" className="btn-primary w-full" onClick={() => setDrawer(false)}>Show {filtered.length} results</button>
          </div>
        )}
        {shown.length === 0 ? (
          <div className="card p-10 text-center"><p className="mb-4">No resources match those filters.</p><button type="button" className="btn-primary" onClick={() => { setF(empty); setPage(1); }}>Clear filters</button></div>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((p) => (
              <li key={p.slug} className="slide-in">
                <article className="card lift group relative flex h-full flex-col overflow-hidden">
                  <div className="zoom-media relative aspect-[4/3] overflow-hidden bg-soft">
                    <div className="h-full w-full" dangerouslySetInnerHTML={{ __html: coverSvg(p.slug, iconOf(p), 0, p.title) }} />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      {p.includedInMembership && <span className="rounded-full bg-surface/95 px-3 py-1 text-xs font-bold text-fg shadow-sm">✓ In membership</span>}
                      {p.salePrice && <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-fg shadow-sm">Sale</span>}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">{p.format.join(' · ')}</p>
                    <h3 className="text-lg"><a href={`/shop/${p.slug}`} className="text-fg no-underline after:absolute after:inset-0">{p.title}</a></h3>
                    <div className="mt-auto flex items-end justify-between pt-3">
                      <p className="font-display text-xl font-bold">{p.salePrice ? <><span>{money(p.salePrice)}</span> <s className="text-sm font-normal text-muted"><span className="sr-only">Original price </span>{money(p.price)}</s></> : money(p.price)}</p>
                      <span className="text-sm text-muted">{p.ageRange}</span>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
        {pages > 1 && (
          <nav aria-label="Pagination" className="mt-8 flex flex-wrap justify-center gap-2">
            <button type="button" className="btn-ghost" disabled={cur === 1} onClick={() => { setPage(cur - 1); scrollTo({ top: 0 }); }}>Previous</button>
            {Array.from({ length: pages }, (_, n) => (
              <button key={n} type="button" className={`${n + 1 === cur ? 'btn-primary' : 'btn-ghost'} !px-4`} aria-current={n + 1 === cur ? 'page' : undefined} aria-label={`Page ${n + 1}`} onClick={() => { setPage(n + 1); scrollTo({ top: 0 }); }}>{n + 1}</button>
            ))}
            <button type="button" className="btn-ghost" disabled={cur === pages} onClick={() => { setPage(cur + 1); scrollTo({ top: 0 }); }}>Next</button>
          </nav>
        )}
      </div>
    </div>
  );
}
