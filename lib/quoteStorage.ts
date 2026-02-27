import type { Product } from "@/lib/data";

const STORAGE_KEY = "studio-gifting-quote";

export interface QuoteItem {
  product: Product;
  qty: number;
}

function isClient(): boolean {
  return typeof window !== "undefined";
}

export function getQuote(): QuoteItem[] {
  if (!isClient()) return [];
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as QuoteItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function setQuote(items: QuoteItem[]): void {
  if (!isClient()) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

/** Check if a product is already in the quote (by id). */
export function isInQuote(productId: string): boolean {
  return getQuote().some((i) => i.product.id === productId);
}

/** Add a product to the quote with default qty (MOQ). If already present, no-op. Returns new quote. */
export function addToQuoteStorage(product: Product, defaultQty?: number): QuoteItem[] {
  const current = getQuote();
  if (current.some((i) => i.product.id === product.id)) return current;
  const qty = defaultQty ?? product.moq;
  const next = [...current, { product, qty }];
  setQuote(next);
  return next;
}

/** Remove a product from the quote by id. Returns new quote. */
export function removeFromQuoteStorage(productId: string): QuoteItem[] {
  const next = getQuote().filter((i) => i.product.id !== productId);
  setQuote(next);
  return next;
}

/** Update quantity for a product. Returns new quote. */
export function updateQuoteQty(productId: string, qty: number): QuoteItem[] {
  const next = getQuote().map((i) =>
    i.product.id === productId ? { ...i, qty: Math.max(1, qty) } : i
  );
  setQuote(next);
  return next;
}
