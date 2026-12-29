import type { CartItem } from '../context/AppContext';

/** Puts the pack sizes of one product together, so 500g and 250g show as one item. */
export function groupByProduct(items: CartItem[]): CartItem[][] {
  const groups = new Map<string, CartItem[]>();
  for (const item of items)
    groups.set(item.product.id, [...(groups.get(item.product.id) ?? []), item]);
  return [...groups.values()].map((packs) =>
    packs.sort((a, b) => (a.weightGrams ?? 0) - (b.weightGrams ?? 0))
  );
}

/** Such as "750g" or "1.25kg". */
export function totalWeight(packs: CartItem[]) {
  const grams = packs.reduce((sum, p) => sum + (p.weightGrams ?? 0) * p.quantity, 0);
  return grams < 1000 ? `${grams}g` : `${grams / 1000}kg`;
}

export const totalPrice = (packs: CartItem[]) =>
  packs.reduce((sum, p) => sum + p.product.price * p.quantity, 0);
