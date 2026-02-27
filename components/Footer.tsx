import Link from "next/link";

const companyLinks = [
  { href: "/about", label: "Our Story" },
  { href: "#", label: "Careers" },
  { href: "#", label: "Sustainability" },
  { href: "#", label: "Press" },
];

const supportLinks = [
  { href: "#", label: "FAQ" },
  { href: "#", label: "Shipping & Returns" },
  { href: "/quote", label: "Bulk Inquiry" },
  { href: "#", label: "Contact Us" },
];

const collectionLinks = [
  { href: "/products?filter=welcome", label: "Employee Onboarding" },
  { href: "/products?filter=executive", label: "Executive Suites" },
  { href: "/products?filter=wellness", label: "Wellness & Home" },
  { href: "/products?filter=tech", label: "Tech Essentials" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-warm-cream pt-16 sm:pt-20 md:pt-24 lg:pt-32 pb-10 sm:pb-12 md:pb-16 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 sm:gap-16 md:gap-20 pb-16 sm:pb-20 md:pb-24 border-b border-warm-cream/10">
          {/* Brand */}
          <div className="col-span-1 sm:col-span-2 md:col-span-1">
            <div className="flex flex-col leading-none mb-6 sm:mb-8 md:mb-10">
              <span className="text-warm-cream text-xl sm:text-2xl font-display font-black tracking-tighter uppercase">
                Studio
              </span>
              <span className="text-warm-cream text-xs sm:text-sm font-sans font-medium tracking-[0.4em] uppercase -mt-1">
                Gifting
              </span>
            </div>
            <p className="text-warm-cream/50 font-light text-sm leading-relaxed mb-6 sm:mb-8 max-w-md">
              Setting the standard for corporate generosity. We help world-class
              brands connect with people through thoughtful, curated physical
              experiences.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                aria-label="Website"
                className="text-warm-cream/40 hover:text-warm-cream transition-colors text-xl"
              >
                🌐
              </a>
              <a
                href="#"
                aria-label="Email"
                className="text-warm-cream/40 hover:text-warm-cream transition-colors text-xl"
              >
                ✉
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-10">
              Collections
            </h4>
            <ul className="flex flex-col gap-5 text-sm font-light text-warm-cream/60">
              {collectionLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="hover:text-warm-cream transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-10">
              Company
            </h4>
            <ul className="flex flex-col gap-5 text-sm font-light text-warm-cream/60">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="hover:text-warm-cream transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-10">
              Support
            </h4>
            <ul className="flex flex-col gap-5 text-sm font-light text-warm-cream/60">
              {supportLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="hover:text-warm-cream transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 sm:mt-12 md:mt-16 text-[10px] font-bold tracking-[0.2em] text-warm-cream/30 uppercase flex flex-col md:flex-row justify-between gap-4 sm:gap-6 text-center md:text-left">
          <p>© 2024 Studio Gifting Co. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 justify-center md:justify-end">
            <a href="#" className="hover:text-warm-cream transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-warm-cream transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
