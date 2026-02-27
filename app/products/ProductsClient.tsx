"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  products,
  type Product,
  type ProductCategory,
  CATEGORY_LABELS,
} from "@/lib/data";
import {
  getQuote,
  addToQuoteStorage,
  type QuoteItem,
} from "@/lib/quoteStorage";

const CATEGORIES = Object.keys(CATEGORY_LABELS) as ProductCategory[];

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const initialFilter = (searchParams.get("filter") as ProductCategory) || "all";
  const [activeFilter, setActiveFilter] = useState<ProductCategory>(initialFilter);
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setQuoteItems(getQuote());
  }, []);

  useEffect(() => {
    const filter = (searchParams.get("filter") as ProductCategory) || "all";
    setActiveFilter(filter);
  }, [searchParams]);

  const filtered =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.category === activeFilter);

  const addToQuote = (product: Product) => {
    const next = addToQuoteStorage(product);
    setQuoteItems(next);
    if (next.some((i) => i.product.id === product.id)) {
      setToast(`${product.name} added to quote`);
      setTimeout(() => setToast(null), 2500);
    }
  };

  return (
    <>
      {/* Category filter tabs */}
      <div className="flex items-center gap-4 sm:gap-6 md:gap-8 border-b border-charcoal/10 pb-4 sm:pb-6 overflow-x-auto no-scrollbar mb-8 sm:mb-10 md:mb-12 -mx-4 sm:-mx-6 md:mx-0 px-4 sm:px-6 md:px-0">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={
              activeFilter === cat
                ? "text-sm font-bold tracking-widest uppercase border-b-2 border-primary pb-1 whitespace-nowrap text-charcoal"
                : "text-sm font-medium tracking-widest uppercase text-charcoal/40 hover:text-charcoal transition-colors whitespace-nowrap"
            }
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 sm:gap-6">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-[#FDFCF9] p-4 flex flex-col relative group cursor-pointer transition-all duration-300 border-2 border-transparent hover:border-primary"
          >
            <div className="aspect-square w-full mb-6 overflow-hidden bg-sage/20">
              <Image
                src={product.image}
                alt={product.name}
                width={300}
                height={300}
                className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex flex-col gap-1 flex-1">
              <h3 className="font-bold text-sm tracking-tight text-charcoal">
                {product.name}
              </h3>
              <p className="text-xs text-charcoal/60 font-medium">
                ₹{product.priceINR.toLocaleString()} / unit ·{" "}
                <span className="text-charcoal/40">MOQ {product.moq}</span>
              </p>
            </div>
            <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 mt-4">
              <button
                onClick={() => addToQuote(product)}
                className="w-full bg-primary text-warm-cream py-3 text-[10px] font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
              >
                {quoteItems.some((i) => i.product.id === product.id)
                  ? "✓ Added"
                  : "Add to Quote"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bespoke CTA */}
      <div className="mt-12 sm:mt-16 md:mt-20 bg-parchment p-8 sm:p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-10">
        <div className="text-center md:text-left">
          <span className="text-primary text-[10px] font-black tracking-[0.3em] uppercase mb-3 sm:mb-4 block">
            Bespoke Service
          </span>
          <h2 className="text-charcoal font-display text-2xl sm:text-3xl md:text-4xl font-medium mb-3 sm:mb-4">
            Can&apos;t find what you&apos;re looking for?
          </h2>
          <p className="text-charcoal/60 text-base sm:text-lg max-w-lg">
            Our gifting specialists curate entirely bespoke boxes sourced from
            our global artisan network. Tell us what you need.
          </p>
        </div>
        <Link
          href="/quote"
          className="flex-shrink-0 bg-primary text-warm-cream px-8 sm:px-10 md:px-12 py-4 sm:py-5 font-bold tracking-[0.15em] text-[12px] uppercase hover:opacity-90 transition-all w-full sm:w-auto text-center"
        >
          SPEAK TO A SPECIALIST
        </Link>
      </div>

      {/* Floating quote counter */}
      {quoteItems.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-8 sm:bottom-8 z-50 animate-fade-up max-w-md sm:max-w-none mx-auto">
          <Link
            href="/quote"
            className="flex items-center justify-center gap-3 sm:gap-4 bg-charcoal text-warm-cream px-4 sm:px-6 py-3 sm:py-4 shadow-2xl hover:bg-primary transition-colors"
          >
            <span className="text-lg sm:text-xl">🛒</span>
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase">
              {quoteItems.length} item{quoteItems.length !== 1 ? "s" : ""} in quote
            </span>
            <span className="text-warm-cream/60 text-xs sm:text-sm">→</span>
          </Link>
        </div>
      )}

      {/* Toast notification */}
      {toast && (
        <div className="fixed top-20 sm:top-24 right-4 sm:right-8 left-4 sm:left-auto z-50 bg-primary text-warm-cream px-4 sm:px-6 py-3 text-sm font-medium shadow-xl animate-fade-in text-center sm:text-left max-w-xs sm:max-w-none mx-auto sm:mx-0">
          {toast}
        </div>
      )}
    </>
  );
}
