"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
  onAddToQuote?: (product: Product) => void;
}

export default function ProductCard({ product, onAddToQuote }: ProductCardProps) {
  return (
    <div className="product-card">
      <div className="aspect-square w-full mb-6 overflow-hidden bg-sage/30">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={400}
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

      <div className="add-btn mt-4">
        {onAddToQuote ? (
          <button
            onClick={() => onAddToQuote(product)}
            className="w-full bg-primary text-warm-cream py-3 text-[10px] font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
          >
            Add to Quote
          </button>
        ) : (
          <Link
            href="/quote"
            className="block w-full bg-primary text-warm-cream py-3 text-[10px] font-bold uppercase tracking-widest text-center hover:opacity-90 transition-opacity"
          >
            Add to Quote
          </Link>
        )}
      </div>
    </div>
  );
}
