import { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { $cart, $cartTotal, removeFromCart } from '../lib/cart';
import { money } from '../lib/format';
import { startCheckout } from './checkout';

export default function CartLines({ onNavigate }: { onNavigate?: () => void }) {
  const stored = useStore($cart);
  const storedTotal = useStore($cartTotal);
  // localStorage-backed state must not affect the first (server-matching) render.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const items = mounted ? stored : [];
  const total = mounted ? storedTotal : 0;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function checkout() {
    setBusy(true); setError('');
    try { window.location.href = await startCheckout(items); }
    catch (e) { setError((e as Error).message); setBusy(false); }
  }

  if (!mounted) return <p className="py-10 text-center text-muted">Loading your cart…</p>;
  if (!items.length) {
    return (
      <div className="py-10 text-center">
        <p className="mb-4 text-muted">Your cart is empty.</p>
        <a href="/shop" className="btn-primary" onClick={onNavigate}>Browse resources</a>
      </div>
    );
  }
  return (
    <div>
      <ul className="divide-y divide-line">
        {items.map((i) => (
          <li key={i.slug} className="flex items-start justify-between gap-3 py-4">
            <div>
              <a href={`/shop/${i.slug}`} className="font-semibold text-fg no-underline hover:underline" onClick={onNavigate}>{i.title}</a>
              <p className="text-sm text-muted">Digital download · single-user license</p>
              <button type="button" className="mt-1 min-h-8 text-sm underline" onClick={() => removeFromCart(i.slug)} aria-label={`Remove ${i.title} from cart`}>Remove</button>
            </div>
            <span className="font-semibold">{money(i.price)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-lg font-bold"><span>Total</span><span>{money(total)}</span></div>
      <p className="mt-1 text-sm text-muted">Taxes calculated at checkout. Prices are confirmed on the server.</p>
      {error && <p role="alert" className="mt-3 rounded-xl bg-accent/10 p-3 text-sm text-accent">{error}</p>}
      <button type="button" className="btn-accent mt-4 w-full" onClick={checkout} disabled={busy} aria-busy={busy}>{busy ? 'Redirecting…' : 'Checkout securely'}</button>
      <p className="mt-3 text-center text-sm text-muted">Save more with <a href="/membership" onClick={onNavigate}>membership</a>.</p>
    </div>
  );
}
