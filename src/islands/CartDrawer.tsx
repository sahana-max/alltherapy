import { useStore } from '@nanostores/react';
import { $cartOpen } from '../lib/cart';
import Svg from './Svg';
import CartLines from './CartLines';
import { useDialog } from './useDialog';

export default function CartDrawer() {
  const open = useStore($cartOpen);
  const close = () => $cartOpen.set(false);
  const ref = useDialog(open, close);
  return (
    <dialog ref={ref} aria-labelledby="cart-title" className="m-0 ml-auto h-dvh max-h-none w-[min(26rem,100vw)] max-w-none overflow-y-auto bg-bg p-0 text-fg backdrop:bg-black/50" onClick={(e) => e.target === ref.current && close()}>
      <div className="flex items-center justify-between border-b border-line p-4">
        <h2 id="cart-title" className="text-2xl">Your cart</h2>
        <button type="button" className="btn !px-3 hover:bg-soft" aria-label="Close cart" onClick={close}><Svg name="close" /></button>
      </div>
      <div className="p-4"><CartLines onNavigate={close} /></div>
    </dialog>
  );
}
