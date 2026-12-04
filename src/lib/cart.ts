import { persistentAtom } from '@nanostores/persistent';
import { atom, computed } from 'nanostores';

export interface CartItem { slug: string; title: string; price: number }

/** Cart lives in localStorage. Prices here are display-only: the checkout endpoint re-prices from the catalog. */
export const $cart = persistentAtom<CartItem[]>('sagewell:cart', [], { encode: JSON.stringify, decode: (v) => { try { const x = JSON.parse(v); return Array.isArray(x) ? x : []; } catch { return []; } } });
export const $cartOpen = atom(false);
export const $cartCount = computed($cart, (c) => c.length);
export const $cartTotal = computed($cart, (c) => c.reduce((s, i) => s + i.price, 0));

export function addToCart(item: CartItem) {
  if ($cart.get().some((i) => i.slug === item.slug)) { $cartOpen.set(true); return; }
  $cart.set([...$cart.get(), item]);
  $cartOpen.set(true);
}
export const removeFromCart = (slug: string) => $cart.set($cart.get().filter((i) => i.slug !== slug));
export const clearCart = () => $cart.set([]);
