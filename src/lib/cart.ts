import { cookies } from "next/headers";

export type CartLine = { productId: string; qty: number };

const KEY = "cart";

export function readCart(): CartLine[] {
  const val = cookies().get(KEY)?.value;
  if (!val) return [];
  try { return JSON.parse(val) as CartLine[]; } catch { return []; }
}

export function writeCart(lines: CartLine[]) {
  cookies().set(KEY, JSON.stringify(lines), { path: "/", httpOnly: false });
}

export function addToCart(productId: string, qty = 1) {
  const cart = readCart();
  const i = cart.findIndex(l => l.productId === productId);
  if (i >= 0) cart[i].qty += qty; else cart.push({ productId, qty });
  writeCart(cart);
}

export function removeFromCart(productId: string) {
  writeCart(readCart().filter(l => l.productId !== productId));
}

export function clearCart() {
  writeCart([]);
}
