"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/products", label: "Shop Gifts" },
  { href: "/products?filter=welcome", label: "Gift Programs" },
  { href: "/quote", label: "Bulk Orders" },
  { href: "/about", label: "Our Story" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  return (
    <nav className="bg-warm-cream sticky top-0 z-50 border-b border-charcoal/5">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 h-16 sm:h-20 lg:h-24 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-6 lg:gap-16">
          <Link href="/" className="flex flex-col leading-none group">
            <span className="text-charcoal text-xl sm:text-2xl font-display font-black tracking-tighter uppercase">
              Studio
            </span>
            <span className="text-charcoal text-xs sm:text-sm font-sans font-medium tracking-[0.4em] uppercase -mt-1">
              Gifting
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href.split("?")[0]);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    isActive
                      ? "text-charcoal text-[13px] font-semibold tracking-widest uppercase border-b-2 border-primary pb-0.5 transition-colors"
                      : "text-charcoal/80 hover:text-charcoal text-[13px] font-semibold tracking-widest uppercase border-b-2 border-transparent pb-0.5 hover:border-primary transition-colors"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right CTAs — desktop */}
        <div className="hidden lg:flex items-center gap-10">
          <Link
            href="#"
            className="text-charcoal text-[13px] font-bold tracking-widest uppercase hover:text-primary transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/quote"
            className="bg-primary text-warm-cream px-8 py-3.5 text-[12px] font-bold tracking-[0.15em] uppercase hover:opacity-90 transition-all"
          >
            Corporate Account
          </Link>
        </div>

        {/* Mobile: hamburger */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          className="lg:hidden p-2 -mr-2 text-charcoal hover:text-primary transition-colors"
          onClick={() => setMobileMenuOpen(true)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className="absolute inset-0 bg-charcoal/40"
          onClick={() => setMobileMenuOpen(false)}
        />
        <div className="absolute top-0 right-0 w-full max-w-sm h-full bg-warm-cream shadow-xl flex flex-col">
          <div className="flex items-center justify-between px-4 sm:px-6 h-16 border-b border-charcoal/10">
            <span className="text-charcoal text-sm font-bold tracking-widest uppercase">Menu</span>
            <button
              type="button"
              aria-label="Close menu"
              className="p-2 -mr-2 text-charcoal hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col p-4 sm:p-6 gap-1 overflow-y-auto">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href.split("?")[0]);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-4 px-2 text-[13px] font-semibold tracking-widest uppercase border-b-2 transition-colors ${isActive ? "text-charcoal border-primary" : "text-charcoal/80 border-transparent hover:text-charcoal hover:border-primary"}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-6 pt-6 border-t border-charcoal/10 flex flex-col gap-3">
              <Link
                href="#"
                className="py-3 text-charcoal/80 text-[13px] font-bold tracking-widest uppercase hover:text-charcoal"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </Link>
              <Link
                href="/quote"
                className="bg-primary text-warm-cream px-6 py-4 text-[12px] font-bold tracking-[0.15em] uppercase hover:opacity-90 transition-all text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Corporate Account
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </nav>
  );
}
