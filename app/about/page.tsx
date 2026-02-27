import Image from "next/image";
import Link from "next/link";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { teamMembers } from "@/lib/data";

export const metadata = {
  title: "Our Story & Craftsmanship | Studio Gifting",
  description: "Founded on the belief that corporate giving shouldn't feel corporate. Learn the Studio Gifting story.",
};

const IMG_HERO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDXI904ObpyoOceOrY1feu5e8ZZeDiTJA6Qm5I6owTpHUXFJXqxE-C9wY2C0Cs6VaPG9N7-L2zIgSF_e7gR8-eYpuVLTSmvZgO2Wo0Alrby5xRauTUyBZe2Cu8nco6rcQiL_lVm1K5XEV5dfY2D8Svp90r1nRC0SVb02qnI0gymxXFOJ25C8q8WYXwfm_ajgL4HIhVhc92-eVNHUUW2KglNmIcbSU8Ypi6atfseCXQEgRI2tn6VeNDFz6iT2B6j9bVUYayrR84kRE2Z";

const IMG_VALUES =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD6zVTyzvBD9EMe1edMhai54aEnpSUsaGF2FNcCMJ6c2_gXT5e5dLYyGgDoXZFe0IdTd4tB5b_jFsxZMQOTVRbrkAeqYPyPG_gTnlSvPWvyjE3Y0ldRG7Fpmyphbbv2KgTq7dLYKXSIs2LwX5YgnjLug1hj1R_PzBRwh9Z-NZ3CdP9vhv-MJuNgA7Kq9h4NCuVMcLoZpBx1dDHc70-O1tm9nufd1KuNJSd3Fol_j0WvhFtrdAEQZzd7_qa7WpJ9H0CITtKXZMXym8RS";

const timeline = [
  { year: "2014", title: "The Workshop", desc: "Starting in a modest studio in Portland, focusing on hand-wrapped artisanal goods for local businesses." },
  { year: "2018", title: "Scaling Craft", desc: "Developing proprietary logistics that allowed us to maintain artisanal quality at a global scale of 10,000+ units." },
  { year: "2021", title: "Global Reach", desc: "Expanding to serve Fortune 500 companies across 40+ countries with dedicated regional gifting specialists." },
  { year: "2023", title: "B Corp Certified", desc: "Earning B Corp certification, affirming our commitment to rigorous social and environmental performance standards." },
  { year: "2024", title: "Sustainable Future", desc: "Achieving 100% plastic-free packaging and partnering with over 500 independent artisans globally." },
];

const values = [
  { num: "01", title: "Source with Sincerity", desc: "We vet every maker, ensuring their ethical standards align with our commitment to quality and community." },
  { num: "02", title: "The Tactile Experience", desc: "The weight of the cardstock, the texture of the linen ribbon — we design for the senses." },
  { num: "03", title: "Bespoke Scalability", desc: "Our custom-built technology ensures that your 500th gift is as perfect as the very first." },
  { num: "04", title: "Planet-First Packaging", desc: "100% plastic-free, FSC-certified materials. Every box we ship leaves a smaller footprint." },
];

const impactStats = [
  { value: "500+", label: "Independent Artisans" },
  { value: "40+", label: "Countries Served" },
  { value: "100%", label: "Plastic-Free Packaging" },
  { value: "1M+", label: "Gifts Delivered" },
];

const press = ["Forbes", "Fast Company", "Vogue Business", "Inc.", "The FT"];

export default function AboutPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />

      {/* ── HERO SPLIT ── */}
      <section className="min-h-screen flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 bg-deep-moss flex items-center px-4 sm:px-6 md:px-10 lg:px-20 py-16 sm:py-20 md:py-24">
          <div className="max-w-xl">
            <span className="text-warm-cream/60 uppercase tracking-[0.2em] text-xs font-bold mb-4 sm:mb-6 block">
              Our Legacy
            </span>
            <h1 className="text-warm-cream font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.1] mb-6 sm:mb-8">
              The Art of the Intentional Gift.
            </h1>
            <p className="text-warm-cream/80 text-base sm:text-lg md:text-xl leading-relaxed mb-8 sm:mb-10">
              Founded on the belief that corporate giving shouldn&apos;t feel
              corporate. We began in a small workshop with a single mission: to
              bring craftsmanship and human connection back to the professional
              world.
            </p>
            <div className="h-px w-24 bg-warm-cream/30 mb-6 sm:mb-10" />
            <blockquote className="text-warm-cream italic font-display text-xl sm:text-2xl border-l-2 border-warm-cream/20 pl-4 sm:pl-6">
              &ldquo;We don&apos;t just ship boxes; we deliver a physical
              manifestation of your company&apos;s values.&rdquo;
            </blockquote>
          </div>
        </div>
        <div className="w-full md:w-1/2 relative min-h-[400px] sm:min-h-[500px]">
          <Image
            src={IMG_HERO}
            alt="Artisanal craft process"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 md:px-10 bg-warm-cream">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 sm:gap-12 border-t border-deep-moss/20 pt-10 sm:pt-12 md:pt-16">
            <div className="lg:col-span-1">
              <h2 className="text-2xl sm:text-3xl font-display text-charcoal">
                The Journey
              </h2>
            </div>
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 sm:gap-12 md:gap-16">
              {timeline.map((t) => (
                <div key={t.year}>
                  <span className="text-deep-moss font-bold text-xl block mb-4">
                    {t.year}
                  </span>
                  <h3 className="text-charcoal font-bold mb-3">{t.title}</h3>
                  <p className="text-charcoal/60 text-sm leading-relaxed">
                    {t.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 md:px-10 bg-parchment">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 md:gap-20 items-center">
          <div className="order-2 md:order-1">
            <Image
              src={IMG_VALUES}
              alt="Luxury packaging detail"
              width={800}
              height={800}
              className="w-full aspect-square object-cover"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-charcoal font-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-6 sm:mb-8">
              Every detail is a decision.
            </h2>
            <div className="space-y-6 sm:space-y-8">
              {values.map((v) => (
                <div key={v.num} className="flex gap-6">
                  <span className="text-deep-moss font-bold text-lg italic font-display">
                    {v.num}
                  </span>
                  <div>
                    <h4 className="font-bold text-charcoal mb-2">{v.title}</h4>
                    <p className="text-charcoal/70 text-sm">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── IMPACT NUMBERS ── */}
      <section className="bg-charcoal py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-10">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-warm-cream font-display text-3xl sm:text-4xl mb-10 sm:mb-12 md:mb-16">
            Impact by the numbers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-12">
            {impactStats.map((s) => (
              <div key={s.label} className="border-t border-warm-cream/20 pt-6 sm:pt-8">
                <span className="text-warm-cream text-3xl sm:text-4xl md:text-5xl font-display italic block mb-2 sm:mb-3">
                  {s.value}
                </span>
                <span className="text-warm-cream/40 text-[10px] sm:text-xs uppercase tracking-[0.25em] font-bold">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 md:px-10 bg-warm-cream">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 md:mb-20">
            <h2 className="text-charcoal font-display text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6">
              The Humans Behind the Gift
            </h2>
            <p className="text-charcoal/60 text-base sm:text-lg">
              Meet the curators, designers, and artisans who bring your vision
              to life.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
            {teamMembers.map((member) => (
              <div key={member.name} className="group">
                <div className="aspect-[3/4] overflow-hidden mb-6">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={400}
                    height={533}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                  />
                </div>
                <h3 className="text-charcoal text-xl font-bold">{member.name}</h3>
                <p className="text-deep-moss text-xs uppercase tracking-widest font-bold mt-1">
                  {member.role}
                </p>
                <p className="text-charcoal/60 text-sm mt-4 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRESS ── */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 bg-parchment border-t border-charcoal/10">
        <div className="max-w-[1440px] mx-auto">
          <span className="text-charcoal/40 text-[10px] font-black tracking-[0.3em] uppercase mb-6 sm:mb-10 block text-center">
            As featured in
          </span>
          <div className="flex flex-wrap justify-center items-center gap-x-8 sm:gap-x-12 md:gap-x-16 gap-y-6 sm:gap-y-8">
            {press.map((p) => (
              <span
                key={p}
                className="text-charcoal/30 text-lg sm:text-xl md:text-2xl font-display font-bold italic"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-deep-moss py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-10 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-warm-cream font-display text-3xl sm:text-4xl md:text-5xl mb-6 sm:mb-8">
            Ready to tell your story?
          </h2>
          <p className="text-warm-cream/80 text-base sm:text-lg mb-8 sm:mb-10">
            Let&apos;s create a gifting program that reflects your company&apos;s
            unique culture and appreciation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link
              href="/quote"
              className="bg-warm-cream text-deep-moss px-10 py-4 font-bold tracking-widest text-sm uppercase hover:bg-white transition-colors"
            >
              Start a Project
            </Link>
            <a
              href="#"
              className="text-warm-cream text-sm font-bold tracking-wide border-b border-warm-cream/30 pb-1 hover:border-warm-cream transition-colors"
            >
              Download our 2024 Lookbook
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
