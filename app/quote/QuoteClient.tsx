"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { products, type Product } from "@/lib/data";
import {
  getQuote,
  setQuote,
  type QuoteItem,
} from "@/lib/quoteStorage";

const INITIAL_ITEMS: QuoteItem[] = [
  { product: products[4], qty: 50 }, // Executive Suite
  { product: products[2], qty: 25 }, // Copper Brew
  { product: products[5], qty: 75 }, // Linen Correspondence
];

const SUGGESTED = [products[3], products[9], products[7], products[11]];

const STEPS = ["Select Items", "Briefing", "Review", "Proposal"];

export default function QuoteClient() {
  const [items, setItems] = useState<QuoteItem[]>(INITIAL_ITEMS);
  const [hydrated, setHydrated] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    company: "",
    name: "",
    email: "",
    event: "",
    delivery: "",
    distribution: "Single Location",
    branding: "",
    budget: "$15,000 – $50,000",
    additional: "",
  });

  useEffect(() => {
    const stored = getQuote();
    if (stored.length > 0) {
      setItems(stored);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    setQuote(items);
  }, [hydrated, items]);

  const totalUnits = items.reduce((s, i) => s + i.qty, 0);
  const totalUSD = items.reduce((s, i) => s + i.product.priceUSD * i.qty, 0);

  const updateQty = (id: string, qty: number) => {
    setItems((prev) =>
      prev.map((i) => (i.product.id === id ? { ...i, qty: Math.max(1, qty) } : i))
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== id));
  };

  const handleSubmit = () => {
    if (!form.email || !form.name) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <>
      {/* Progress steps */}
      <div className="flex items-center gap-0 mb-10 sm:mb-12 md:mb-16 overflow-x-auto no-scrollbar pb-2">
        {STEPS.map((step, i) => (
          <div key={step} className="flex items-center flex-shrink-0">
            <div className="flex items-center gap-2 sm:gap-3">
              <div
                className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-[10px] sm:text-xs font-bold flex-shrink-0 ${
                  i < 2
                    ? "bg-primary text-warm-cream"
                    : "border-2 border-charcoal/20 text-charcoal/30"
                }`}
              >
                {i < 2 ? (i === 0 ? "✓" : i + 1) : i + 1}
              </div>
              <span
                className={`text-[10px] sm:text-xs font-bold uppercase tracking-widest whitespace-nowrap ${
                  i < 2 ? "text-charcoal" : "text-charcoal/30"
                }`}
              >
                {step}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="w-8 sm:w-12 md:w-16 h-px bg-charcoal/20 mx-2 sm:mx-3 flex-shrink-0" />
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-12 sm:gap-16 md:gap-20">
        {/* ── LEFT: ITEMS ── */}
        <div className="flex-1">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/40 mb-6 sm:mb-8">
            Selected Items
          </h2>

          {items.length === 0 ? (
            <div className="py-12 text-center border border-charcoal/10 rounded-sm">
              <p className="text-charcoal/60 text-sm mb-4">Your quote is empty.</p>
              <Link
                href="/products"
                className="text-primary font-bold text-sm uppercase tracking-widest hover:underline"
              >
                Browse collections to add items
              </Link>
            </div>
          ) : (
          <div className="space-y-8 sm:space-y-10">
            {items.map(({ product, qty }) => (
              <div
                key={product.id}
                className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start group animate-slide-in"
              >
                {/* Thumb */}
                <div className="w-full sm:w-32 aspect-[4/5] sm:aspect-[4/5] max-w-[200px] sm:max-w-none bg-sage flex-shrink-0 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={128}
                    height={160}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col sm:flex-row sm:justify-between gap-4 w-full">
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold">{product.name}</h3>
                    <p className="text-charcoal/50 text-xs mt-1 uppercase tracking-widest font-semibold">
                      SKU: {product.sku}
                    </p>
                    <p className="text-charcoal/40 text-xs mt-2 line-clamp-2 sm:line-clamp-none">
                      {product.description}
                    </p>
                    <div className="mt-3 sm:mt-4 flex items-center gap-4">
                      <button
                        onClick={() => removeItem(product.id)}
                        className="text-xs underline font-bold uppercase tracking-widest text-charcoal/30 hover:text-red-500 transition-colors"
                      >
                        Remove
                      </button>
                      <Link
                        href="/products"
                        className="text-xs underline font-bold uppercase tracking-widest text-charcoal/30 hover:text-primary transition-colors"
                      >
                        Edit
                      </Link>
                    </div>
                  </div>

                  {/* Qty + price */}
                  <div className="text-left sm:text-right flex-shrink-0 flex flex-row sm:flex-col gap-4 sm:gap-0 items-center sm:items-end">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.15em] font-bold text-charcoal/60 mb-1 block">
                        Quantity
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={qty}
                        onChange={(e) =>
                          updateQty(product.id, parseInt(e.target.value) || 1)
                        }
                        className="w-20 text-center border border-charcoal/20 bg-transparent text-sm py-2 focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-primary">
                        Est. ${product.priceUSD} / unit
                      </p>
                      <p className="mt-1 text-xs text-charcoal/40">
                        Total: ${(product.priceUSD * qty).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          )}

          {/* Add more */}
          <div className="mt-10 pt-8 border-t border-charcoal/10">
            <Link
              href="/products"
              className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-charcoal/40 hover:text-primary transition-colors"
            >
              <span className="text-xl">＋</span> Add more items
            </Link>
          </div>

          {/* Totals */}
          <div className="mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-8 border-t border-charcoal/20 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/40">
                Total Volume
              </p>
              <p className="text-2xl sm:text-3xl font-bold mt-1">{totalUnits} Units</p>
            </div>
            <div className="sm:text-right">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/40">
                Estimated Subtotal
              </p>
              <p className="text-2xl sm:text-3xl font-bold mt-1">
                ${totalUSD.toLocaleString()}
              </p>
            </div>
          </div>

          {totalUnits >= 50 && (
            <div className="mt-6 inline-flex items-center gap-2 bg-primary/10 px-4 py-2">
              <span className="text-primary text-sm">✓</span>
              <span className="text-primary text-xs font-bold uppercase tracking-widest">
                Free branded packaging applied — {totalUnits}+ units
              </span>
            </div>
          )}

          <p className="mt-6 text-xs text-charcoal/50 italic max-w-md">
            Final pricing including customization and logistics will be provided
            in your formal quote within 4 hours.
          </p>
        </div>

        {/* ── RIGHT: FORM ── */}
        <div className="w-full lg:w-[450px] bg-charcoal/[0.03] p-6 sm:p-8 md:p-10 flex-shrink-0">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal/40 mb-8">
            Event Briefing
          </h2>

          {submitted ? (
            <div className="bg-primary text-warm-cream p-8 animate-fade-up">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">✓</span>
                <span className="font-bold text-sm uppercase tracking-widest">
                  Quote Submitted!
                </span>
              </div>
              <p className="text-warm-cream/80 text-sm leading-relaxed mb-6">
                A specialist will reach out within 4 hours with your formal
                proposal for{" "}
                <strong>
                  {totalUnits} units / ${totalUSD.toLocaleString()}
                </strong>
                .
              </p>
              <Link
                href="/products"
                className="text-warm-cream/70 text-xs underline uppercase tracking-widest hover:text-warm-cream"
              >
                Continue browsing
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <label className="text-[10px] uppercase tracking-[0.15em] font-bold text-charcoal/60 mb-1 block">
                  Company Name
                </label>
                <input
                  className="w-full border-b border-charcoal/20 bg-transparent text-sm py-3 focus:border-primary focus:outline-none"
                  placeholder="e.g. Acme Corp"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.15em] font-bold text-charcoal/60 mb-1 block">
                  Your Name
                </label>
                <input
                  className={`w-full border-b bg-transparent text-sm py-3 focus:border-primary focus:outline-none ${
                    !form.name && submitted ? "border-red-400" : "border-charcoal/20"
                  }`}
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.15em] font-bold text-charcoal/60 mb-1 block">
                  Work Email *
                </label>
                <input
                  className={`w-full border-b bg-transparent text-sm py-3 focus:border-primary focus:outline-none ${
                    !form.email && submitted ? "border-red-400" : "border-charcoal/20"
                  }`}
                  placeholder="you@company.com"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.15em] font-bold text-charcoal/60 mb-1 block">
                  Event or Project Name
                </label>
                <input
                  className="w-full border-b border-charcoal/20 bg-transparent text-sm py-3 focus:border-primary focus:outline-none"
                  placeholder="e.g. Q4 Client Appreciation"
                  value={form.event}
                  onChange={(e) => setForm({ ...form, event: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.15em] font-bold text-charcoal/60 mb-1 block">
                    Desired Delivery
                  </label>
                  <input
                    className="w-full border-b border-charcoal/20 bg-transparent text-sm py-3 focus:border-primary focus:outline-none"
                    type="date"
                    value={form.delivery}
                    onChange={(e) =>
                      setForm({ ...form, delivery: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.15em] font-bold text-charcoal/60 mb-1 block">
                    Distribution
                  </label>
                  <select
                    className="w-full border-b border-charcoal/20 bg-transparent text-sm py-3 focus:border-primary focus:outline-none"
                    value={form.distribution}
                    onChange={(e) =>
                      setForm({ ...form, distribution: e.target.value })
                    }
                  >
                    <option>Single Location</option>
                    <option>Multi-Address (Global)</option>
                    <option>Multi-Address (Domestic)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.15em] font-bold text-charcoal/60 mb-1 block">
                  Branding Requirements
                </label>
                <textarea
                  className="w-full border-b border-charcoal/20 bg-transparent text-sm py-3 focus:border-primary focus:outline-none resize-none"
                  placeholder="Ribbon colors, logo placement, custom note cards..."
                  rows={3}
                  value={form.branding}
                  onChange={(e) =>
                    setForm({ ...form, branding: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.15em] font-bold text-charcoal/60 mb-1 block">
                  Budget Range
                </label>
                <select
                  className="w-full border-b border-charcoal/20 bg-transparent text-sm py-3 focus:border-primary focus:outline-none"
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                >
                  <option>Under $5,000</option>
                  <option>$5,000 – $15,000</option>
                  <option>$15,000 – $50,000</option>
                  <option>$50,000 – $100,000</option>
                  <option>$100,000+</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.15em] font-bold text-charcoal/60 mb-1 block">
                  Additional Requirements
                </label>
                <textarea
                  className="w-full border-b border-charcoal/20 bg-transparent text-sm py-3 focus:border-primary focus:outline-none resize-none"
                  placeholder="Dietary restrictions, sustainability requirements..."
                  rows={2}
                  value={form.additional}
                  onChange={(e) =>
                    setForm({ ...form, additional: e.target.value })
                  }
                />
              </div>

              <div className="pt-6">
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-primary text-warm-cream py-5 font-bold tracking-[0.2em] uppercase text-sm hover:opacity-95 transition-opacity disabled:opacity-60"
                >
                  {loading ? "Submitting…" : "SUBMIT FOR QUOTE"}
                </button>

                <div className="mt-6 flex items-start gap-3">
                  <span className="text-primary text-lg mt-0.5">⏰</span>
                  <p className="text-xs leading-relaxed text-charcoal/70">
                    <strong>A specialist will reach out within 4 hours</strong>{" "}
                    to finalize logistics, confirm inventory, and provide a
                    formal proposal.
                  </p>
                </div>
              </div>

              {/* Trust indicators */}
              <div className="mt-6 pt-8 border-t border-charcoal/10 space-y-4">
                {[
                  ["🔒", "Your data is secure and never sold"],
                  ["🛡", "No payment required until proposal accepted"],
                  ["🎧", "Dedicated specialist assigned to your account"],
                ].map(([icon, text]) => (
                  <div key={text} className="flex items-center gap-3">
                    <span className="text-deep-moss text-base">{icon}</span>
                    <span className="text-xs text-charcoal/60">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── SUGGESTED PRODUCTS ── */}
      <section className="bg-parchment py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-10 mt-12 sm:mt-16 md:mt-20 -mx-4 sm:-mx-6 md:-mx-8 lg:-mx-10">
        <div className="px-4 sm:px-6 md:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-xl sm:text-2xl font-display font-medium text-charcoal">
              You might also like
            </h2>
            <Link
              href="/products"
              className="text-xs font-bold uppercase tracking-widest text-charcoal/40 hover:text-charcoal transition-colors flex items-center gap-2"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {SUGGESTED.map((p) => (
              <Link
                key={p.id}
                href="/products"
                className="group bg-warm-cream p-4 border-2 border-transparent hover:border-primary transition-all"
              >
                <div className="aspect-square mb-4 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-sm font-bold text-charcoal">{p.name}</h3>
                <p className="text-xs text-charcoal/50 mt-1">
                  ₹{p.priceINR.toLocaleString()} / unit · MOQ {p.moq}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
