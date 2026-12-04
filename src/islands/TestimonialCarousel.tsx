import { useEffect, useRef, useState } from 'react';
import Svg from './Svg';

interface T { name: string; role: string; quote: string; rating: number }
export default function TestimonialCarousel({ items }: { items: T[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const go = (n: number) => setI((n + items.length) % items.length);

  useEffect(() => { setReduced(matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  useEffect(() => {
    if (paused || userPaused || reduced) return;
    const t = setInterval(() => setI((x) => (x + 1) % items.length), 7000);
    return () => clearInterval(t);
  }, [paused, userPaused, reduced, items.length]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    if (e.key === 'Home') { e.preventDefault(); go(0); }
    if (e.key === 'End') { e.preventDefault(); go(items.length - 1); }
  };

  return (
    <div ref={root} role="group" aria-roledescription="carousel" aria-label="Customer testimonials" onKeyDown={onKey}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={(e) => { if (!root.current?.contains(e.relatedTarget as Node)) setPaused(false); }}>
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur md:p-14" aria-live={paused || userPaused || reduced ? 'polite' : 'off'} aria-atomic="true">
        {items.map((t, n) => (
          <figure key={t.name} role="group" aria-roledescription="slide" aria-label={`${n + 1} of ${items.length}`} hidden={n !== i} className={`mx-auto max-w-3xl text-center ${n === i ? 'slide-in' : ''}`}>
            <p className="sr-only">Rated {t.rating} out of 5</p>
            <div className="mb-6 flex justify-center gap-1 text-accent" aria-hidden="true">
              {Array.from({ length: 5 }, (_, s) => <Svg key={s} name="star" size={20} className={s < t.rating ? 'fill-current' : 'opacity-30'} />)}
            </div>
            <blockquote className="font-serif text-2xl leading-snug text-ink-fg md:text-4xl">“{t.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center justify-center gap-3 text-left"><span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-accent font-display text-lg font-bold text-accent-fg">{t.name[0]}</span><span className="font-semibold text-ink-fg">{t.name}<span className="block text-sm font-normal text-ink-muted">{t.role}</span></span></figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-3">
        <button type="button" className="btn-ink-ghost !px-3" onClick={() => go(i - 1)} aria-label="Previous testimonial"><Svg name="left" /></button>
        <button type="button" className="btn-ink-ghost !px-3" onClick={() => setUserPaused(!userPaused)} aria-label={userPaused ? 'Start automatic rotation' : 'Stop automatic rotation'} aria-pressed={userPaused}><Svg name={userPaused ? 'play' : 'pause'} /></button>
        <ul className="flex gap-1" aria-label="Choose testimonial">
          {items.map((t, n) => (
            <li key={t.name}><button type="button" onClick={() => setI(n)} aria-label={`Show testimonial ${n + 1}`} aria-current={n === i} className="grid h-8 min-w-8 place-items-center"><span className={`block h-2.5 rounded-full transition-all duration-500 ${n === i ? 'w-8 bg-accent' : 'w-2.5 bg-white/30'}`} /></button></li>
          ))}
        </ul>
        <button type="button" className="btn-ink-ghost !px-3" onClick={() => go(i + 1)} aria-label="Next testimonial"><Svg name="right" /></button>
      </div>
    </div>
  );
}
