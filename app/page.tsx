import Image from "next/image";
import Link from "next/link";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { occasions, testimonials } from "@/lib/data";

const HERO_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDXI904ObpyoOceOrY1feu5e8ZZeDiTJA6Qm5I6owTpHUXFJXqxE-C9wY2C0Cs6VaPG9N7-L2zIgSF_e7gR8-eYpuVLTSmvZgO2Wo0Alrby5xRauTUyBZe2Cu8nco6rcQiL_lVm1K5XEV5dfY2D8Svp90r1nRC0SVb02qnI0gymxXFOJ25C8q8WYXwfm_ajgL4HIhVhc92-eVNHUUW2KglNmIcbSU8Ypi6atfseCXQEgRI2tn6VeNDFz6iT2B6j9bVUYayrR84kRE2Z";

const stats = [
  { value: "10,000+", label: "Brands Gifted" },
  { value: "50+", label: "Curated Categories" },
  { value: "99.9%", label: "Delivery Rate" },
  { value: "Global", label: "Shipping Support" },
];

const howItWorks = [
  { step: "01", title: "Curate", desc: "Browse our collections or work with a specialist to build a bespoke selection from our network of 500+ artisans." },
  { step: "02", title: "Customize", desc: "Add your logo, choose ribbon colors, write personal notes. We handle every detail to make it feel distinctly yours." },
  { step: "03", title: "Deliver", desc: "We ship globally with a 99.9% on-time delivery rate. Track every package from assembly to doorstep." },
];

const features = [
  "Fully branded, custom-assembled boxes",
  "Delivered direct to home address or office",
  "Sustainable materials, no single-use plastic",
  "Scales from 10 to 10,000 units seamlessly",
];

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-[70vh] sm:min-h-[80vh] lg:h-[90vh] w-full flex items-center bg-deep-moss overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={HERO_IMG}
            alt="Luxury gift box with artisanal products"
            fill
            priority
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/20 to-transparent" />
        </div>

        <div className="relative z-20 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 w-full">
          <div className="max-w-3xl flex flex-col items-start gap-6 sm:gap-8 md:gap-10 animate-fade-up">
            <h1 className="text-warm-cream text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium leading-[1.05] tracking-tight">
              Gifts That Make
              <br />
              Companies Feel Human
            </h1>
            <p className="text-warm-cream/90 text-base sm:text-lg md:text-xl font-light max-w-xl leading-relaxed">
              Elevate your corporate gifting with curated collections designed
              for craft and scale. Sustainable, intentional, and unforgettable.
            </p>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-8 mt-2 sm:mt-4">
              <Link href="/products" className="btn-outline-cream text-center px-6 py-4 sm:px-10 sm:py-5">
                EXPLORE COLLECTIONS
              </Link>
              <Link
                href="/about"
                className="text-warm-cream text-[12px] sm:text-[13px] font-bold tracking-[0.15em] uppercase flex items-center gap-3 group border-b border-warm-cream/30 pb-1 hover:border-warm-cream transition-colors"
              >
                Talk to a gifting specialist
                <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="bg-warm-cream border-b border-charcoal/5 py-10 sm:py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="flex flex-wrap justify-start items-center gap-x-12 sm:gap-x-16 md:gap-x-20 gap-y-6 sm:gap-y-8">
            {stats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-8 sm:gap-12 md:gap-20">
                <div className="flex flex-col gap-2">
                  <span className="stat-number text-2xl sm:text-3xl">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
                {i < stats.length - 1 && (
                  <div className="w-[1px] h-10 sm:h-12 bg-charcoal/10 hidden sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── OCCASIONS GRID ── */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-12 max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-4 sm:gap-6 mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-charcoal text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">
            Gifting for every occasion
          </h2>
          <p className="text-charcoal/50 text-lg sm:text-xl font-light max-w-2xl leading-relaxed">
            From first days to major milestones, we curate the moments that
            matter most to your team and clients.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {occasions.map((o) => (
            <Link href="/products" key={o.title} className="group cursor-pointer">
              <div className={`aspect-[3/4] ${o.bg} mb-4 sm:mb-6 md:mb-8 overflow-hidden`}>
                <Image
                  src={o.image}
                  alt={o.title}
                  width={400}
                  height={533}
                  className="w-full h-full object-cover mix-blend-multiply opacity-70 group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex flex-col items-start">
                <span className="section-label">{o.label}</span>
                <h3 className="text-charcoal text-xl sm:text-2xl font-display group-hover:italic transition-all">
                  {o.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── FEATURED PROGRAM ── */}
      <section className="bg-primary py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-12 sm:gap-16 md:gap-20 items-center">
          <div className="lg:w-1/2">
            <span className="text-warm-cream/50 text-[10px] font-black tracking-[0.3em] uppercase mb-4 sm:mb-6 block">
              Featured Program
            </span>
            <h2 className="text-warm-cream text-3xl sm:text-4xl md:text-5xl font-display font-medium leading-tight mb-6 sm:mb-8">
              The Complete Onboarding Experience
            </h2>
            <p className="text-warm-cream/70 text-base sm:text-lg font-light leading-relaxed mb-8 sm:mb-10 max-w-lg">
              Make every new hire feel seen from day one. Our signature welcome
              kits are curated to reflect your culture — and arrive before they
              do.
            </p>
            <ul className="flex flex-col gap-3 sm:gap-4 mb-8 sm:mb-12">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-4">
                  <span className="text-warm-cream/60 text-base sm:text-lg">✓</span>
                  <span className="text-warm-cream/80 text-xs sm:text-sm">{f}</span>
                </li>
              ))}
            </ul>
            <Link href="/quote" className="btn-outline-cream inline-block px-6 py-4 sm:px-10 sm:py-5">
              BUILD YOUR PROGRAM
            </Link>
          </div>
          <div className="lg:w-1/2 aspect-[4/3] w-full max-w-lg mx-auto lg:max-w-none overflow-hidden">
            <Image
              src={HERO_IMG}
              alt="Gift program preview"
              width={800}
              height={600}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-12 max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-4 sm:gap-6 mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-charcoal text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">
            How it works
          </h2>
          <p className="text-charcoal/50 text-lg sm:text-xl font-light max-w-2xl leading-relaxed">
            A specialist-led process designed to make bulk gifting effortless at
            any scale.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 md:gap-16 border-t border-charcoal/10 pt-10 sm:pt-12 md:pt-16">
          {howItWorks.map((step) => (
            <div key={step.step} className="flex flex-col gap-4 sm:gap-6">
              <span className="text-primary text-4xl sm:text-5xl font-display italic">
                {step.step}
              </span>
              <h3 className="text-charcoal text-xl sm:text-2xl font-display">{step.title}</h3>
              <p className="text-charcoal/60 text-sm sm:text-base leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-warm-cream border-t border-charcoal/5 py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-charcoal text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight mb-12 sm:mb-16 md:mb-20">
            What our clients say
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
            {testimonials.map((t) => (
              <div
                key={t.author}
                className="flex flex-col gap-8 border-t-2 border-primary pt-8"
              >
                <p className="text-charcoal/70 text-lg font-display italic leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="text-charcoal font-bold text-sm uppercase tracking-widest">
                    {t.author}
                  </p>
                  <p className="text-charcoal/40 text-xs uppercase tracking-widest mt-1">
                    {t.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="bg-parchment py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-10">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-charcoal text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight mb-3 sm:mb-4">
              Ready to start gifting?
            </h2>
            <p className="text-charcoal/60 text-base sm:text-lg font-light">
              Submit your brief and a specialist will build your custom proposal
              within 4 hours.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 md:gap-8 flex-shrink-0">
            <Link href="/quote" className="btn-primary w-full sm:w-auto text-center">
              GET A QUOTE
            </Link>
            <Link
              href="/products"
              className="text-charcoal text-[12px] sm:text-[13px] font-bold tracking-widest uppercase border-b-2 border-charcoal/20 pb-1 hover:border-charcoal transition-all"
            >
              Browse Gifts
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
