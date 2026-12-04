import { useState } from 'react';
import Svg from './Svg';
import { useDialog } from './useDialog';

interface Item { name: string; slug: string }
export default function MobileMenu({ areas, professions }: { areas: Item[]; professions: Item[] }) {
  const [open, setOpen] = useState(false);
  const ref = useDialog(open, () => setOpen(false));
  const link = 'block rounded-xl px-3 py-2.5 font-medium text-fg no-underline hover:bg-soft';
  return (
    <>
      <button type="button" className="btn !px-3 hover:bg-soft lg:hidden" aria-label="Open menu" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Svg name="menu" />
      </button>
      <dialog ref={ref} aria-label="Menu" className="m-0 ml-auto h-dvh max-h-none w-[min(24rem,100vw)] max-w-none overflow-y-auto bg-bg p-0 text-fg backdrop:bg-black/50" onClick={(e) => e.target === ref.current && setOpen(false)}>
        <div className="flex items-center justify-between border-b border-line p-4">
          <span className="font-serif text-xl font-bold text-primary">Menu</span>
          <button type="button" className="btn !px-3 hover:bg-soft" aria-label="Close menu" onClick={() => setOpen(false)}><Svg name="close" /></button>
        </div>
        <nav aria-label="Mobile" className="space-y-1 p-4" onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}>
          <a href="/shop" className={link}>All resources</a>
          <a href="/membership" className={link}>Membership</a>
          <a href="/blog" className={link}>Blog</a>
          <a href="/account" className={link}>Account / login</a>
          <details className="rounded-xl">
            <summary className="cursor-pointer rounded-xl px-3 py-2.5 font-medium hover:bg-soft">Practice areas</summary>
            <ul className="ml-3 border-l border-line pl-2">{areas.map((a) => <li key={a.slug}><a className={link} href={`/category/${a.slug}`}>{a.name}</a></li>)}</ul>
          </details>
          <details className="rounded-xl">
            <summary className="cursor-pointer rounded-xl px-3 py-2.5 font-medium hover:bg-soft">Find your profession</summary>
            <ul className="ml-3 border-l border-line pl-2">{professions.map((a) => <li key={a.slug}><a className={link} href={`/profession/${a.slug}`}>{a.name}</a></li>)}</ul>
          </details>
        </nav>
      </dialog>
    </>
  );
}
