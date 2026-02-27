export type ProductCategory =
  | "all"
  | "welcome"
  | "executive"
  | "wellness"
  | "tech"
  | "eco";

export interface Product {
  id: string;
  name: string;
  sku: string;
  priceINR: number;
  priceUSD: number;
  moq: number;
  category: Exclude<ProductCategory, "all">;
  image: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  title: string;
}

const IMG = {
  a: "https://lh3.googleusercontent.com/aida-public/AB6AXuD6zVTyzvBD9EMe1edMhai54aEnpSUsaGF2FNcCMJ6c2_gXT5e5dLYyGgDoXZFe0IdTd4tB5b_jFsxZMQOTVRbrkAeqYPyPG_gTnlSvPWvyjE3Y0ldRG7Fpmyphbbv2KgTq7dLYKXSIs2LwX5YgnjLug1hj1R_PzBRwh9Z-NZ3CdP9vhv-MJuNgA7Kq9h4NCuVMcLoZpBx1dDHc70-O1tm9nufd1KuNJSd3Fol_j0WvhFtrdAEQZzd7_qa7WpJ9H0CITtKXZMXym8RS",
  b: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOY3LvdyAg45Fy-AbGzyGRH_ZTzyjz0Qr4pe-UIqbLXIFNPv1hJrE_LkEllmaI2ujVnChf3vT5L0TeHqS6GOxQVvy3q-kXrz6WTsWbDvayDW6SM7hfYxYl0MhsxOh10n4C5nqMrPXbZiwnuYi1mkdmBmc1VUCGqhSsc4oWJ8d217gz5Jr0WArtrE37ZezW3-ovx1XD1RGo5PTUU_ivS_6CoIwtUi3Fl3vChO4WUN3SORefunP5BxRy8thS_38FTW0Au3dpDu2nY0UP",
  c: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsaHf-EjV9ay9o_KFvkiJ8W1W7lOoKJRwYjg3F3xgfHCqyGKT-8h-y1QD5o6ZlbP1sZI_7Ae2xmQ_mBJbUbK2efmDZIXDnpABSdYOVcQfneBmRnM0_KYOarZFni4LYn3fpcS2aqHb_EFIk1PldTeLKwlHllXrcQe6DYjQOsAbsF2qvI-2d8_FW4WQbZVMo8FWBI2X2PFi67ocCbyxSHeEKTWRZNcFR49RUC1NoQDQTJCW8CM6aktF11m1tFkdS0pDIWOB2DACRIiby",
  d: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBvoUAdwYImwC4DVyQOmoserxcnQrT8kCzLDwQgwByYinzvLjKkUOIi0c5MZnnHEVBEsPNaCIGMu4NjIKBNLCwdyZKpL1efr78kyH4WTE-KSNevx0NCYJm1HYHpYeIh4JcfzPX-6aWacZqjYTcgtxqu8gJsIeXbVp1TmIFRDgfkVUH3OH_OQFbb9qpvsfe4lxGWEYf8vPH5yMtv0ySfZlH3hlqMOxo7jf_oCRZA0MHizJkEuS_Wu08Laj4FJro111rLQbCVBjk-Zek",
  e: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXI904ObpyoOceOrY1feu5e8ZZeDiTJA6Qm5I6owTpHUXFJXqxE-C9wY2C0Cs6VaPG9N7-L2zIgSF_e7gR8-eYpuVLTSmvZgO2Wo0Alrby5xRauTUyBZe2Cu8nco6rcQiL_lVm1K5XEV5dfY2D8Svp90r1nRC0SVb02qnI0gymxXFOJ25C8q8WYXwfm_ajgL4HIhVhc92-eVNHUUW2KglNmIcbSU8Ypi6atfseCXQEgRI2tn6VeNDFz6iT2B6j9bVUYayrR84kRE2Z",
};

export const products: Product[] = [
  { id: "1", name: "The Artisan Wellness Set", sku: "SG-WEL-01", priceINR: 2450, priceUSD: 30, moq: 25, category: "wellness", image: IMG.a, description: "Ceramic bowl, hand-poured candle, linen pouch" },
  { id: "2", name: "Vellum Leather Journal", sku: "SG-WLC-02", priceINR: 1250, priceUSD: 15, moq: 50, category: "welcome", image: IMG.b, description: "Full-grain leather cover, acid-free pages" },
  { id: "3", name: "Copper Brew Assembly", sku: "SG-WEL-03", priceINR: 3800, priceUSD: 46, moq: 15, category: "wellness", image: IMG.c, description: "Hand-finished copper french press, single-origin beans" },
  { id: "4", name: "Matte Minimalist Hub", sku: "SG-TCH-04", priceINR: 5200, priceUSD: 63, moq: 10, category: "tech", image: IMG.d, description: "USB-C hub, wireless charger, cable organiser" },
  { id: "5", name: "The Executive Suite", sku: "SG-EXC-05", priceINR: 8500, priceUSD: 103, moq: 5, category: "executive", image: IMG.e, description: "Curated premium box — pen, journal, candle, tote" },
  { id: "6", name: "Linen Correspondence", sku: "SG-WLC-06", priceINR: 950, priceUSD: 12, moq: 100, category: "welcome", image: IMG.a, description: "Premium linen notepad, envelopes, wax seal" },
  { id: "7", name: "Glass Hydration Vessel", sku: "SG-WEL-07", priceINR: 1850, priceUSD: 22, moq: 30, category: "wellness", image: IMG.c, description: "Hand-blown borosilicate glass, bamboo lid" },
  { id: "8", name: "Hemp Fiber Carryall", sku: "SG-ECO-08", priceINR: 1400, priceUSD: 17, moq: 50, category: "eco", image: IMG.b, description: "Organic hemp tote, certified fair-trade production" },
  { id: "9", name: "Ebony Modular Tray", sku: "SG-EXC-09", priceINR: 2100, priceUSD: 25, moq: 25, category: "executive", image: IMG.d, description: "Solid ebony wood, interlocking tray system" },
  { id: "10", name: "Brushed Brass Scent", sku: "SG-WEL-10", priceINR: 3250, priceUSD: 39, moq: 20, category: "wellness", image: IMG.e, description: "Handcrafted brass vessel, 100% natural soy wax" },
  { id: "11", name: "The Nomad Tech Kit", sku: "SG-TCH-11", priceINR: 4500, priceUSD: 55, moq: 15, category: "tech", image: IMG.a, description: "Travel adapter, portable charger, cable roll" },
  { id: "12", name: "Solaris Tea Ceremony", sku: "SG-WEL-12", priceINR: 5800, priceUSD: 70, moq: 10, category: "wellness", image: IMG.b, description: "Gold-rimmed glass teapot, curated tea selection" },
  { id: "13", name: "Seed Paper Stationery", sku: "SG-ECO-13", priceINR: 780, priceUSD: 9, moq: 100, category: "eco", image: IMG.c, description: "Plantable notecards embedded with wildflower seeds" },
  { id: "14", name: "Obsidian Pen Collection", sku: "SG-EXC-14", priceINR: 4100, priceUSD: 50, moq: 20, category: "executive", image: IMG.d, description: "Matte black precision pen set, magnetic case" },
  { id: "15", name: "Slate Wireless Charger", sku: "SG-TCH-15", priceINR: 3600, priceUSD: 44, moq: 20, category: "tech", image: IMG.e, description: "15W fast wireless pad, natural slate surface" },
  { id: "16", name: "The Welcome Box", sku: "SG-WLC-16", priceINR: 6200, priceUSD: 75, moq: 10, category: "welcome", image: IMG.a, description: "Complete first-day kit, fully brandable" },
  { id: "17", name: "Bamboo Desk Essentials", sku: "SG-ECO-17", priceINR: 2800, priceUSD: 34, moq: 25, category: "eco", image: IMG.b, description: "Bamboo pen cup, phone stand, card holder" },
  { id: "18", name: "Full-Grain Portfolio", sku: "SG-EXC-18", priceINR: 7200, priceUSD: 87, moq: 10, category: "executive", image: IMG.c, description: "A4 leather portfolio, tablet sleeve, card pockets" },
];

export const teamMembers: TeamMember[] = [
  { name: "Elena Vance", role: "Lead Curator", bio: "With 15 years in luxury retail, Elena leads our selection process, ensuring every item tells a cohesive story.", image: IMG.b },
  { name: "Marcus Thorne", role: "Head of Design", bio: "Marcus oversees the visual identity of our packaging, balancing minimalist aesthetics with brand resonance.", image: IMG.c },
  { name: "Sarah Chen", role: "Master Artisan", bio: "Leading our assembly team, Sarah ensures that every ribbon is tied and every box is packed with perfection.", image: IMG.d },
  { name: "Rohan Mehta", role: "Head of Sustainability", bio: "Rohan drives our zero-waste ambitions, partnering with suppliers and certifying our B Corp commitments.", image: IMG.e },
  { name: "Ana Sousa", role: "Global Logistics Lead", bio: "Ana orchestrates our 99.9% on-time delivery rate across 40+ countries with precision and calm.", image: IMG.b },
  { name: "David Park", role: "Client Experience Director", bio: "David ensures every client relationship is as thoughtful as the gifts we curate — from first brief to final delivery.", image: IMG.c },
];

export const testimonials: Testimonial[] = [
  { quote: "Our new hire program transformed overnight. Every employee posted their welcome kit on LinkedIn — the brand exposure alone was worth it.", author: "Sarah M.", title: "Head of People, Fintech Scale-up" },
  { quote: "We gifted 800 clients during the holidays. Studio Gifting handled everything — the quality, the logistics, the branding. Flawless execution.", author: "James L.", title: "VP Marketing, Enterprise SaaS" },
  { quote: "The sustainability credentials matter enormously to us. 100% plastic-free, ethically sourced — it aligns perfectly with our company values.", author: "Priya K.", title: "CSR Director, Global Consulting" },
];

export const occasions = [
  { label: "Welcome Collections", title: "Employee Onboarding", image: IMG.a, bg: "bg-sage" },
  { label: "Relationship Building", title: "Client Appreciation", image: IMG.b, bg: "bg-deep-moss/20" },
  { label: "Seasonal Joy", title: "Holiday Gifting", image: IMG.c, bg: "bg-eucalyptus" },
  { label: "Custom Celebrations", title: "Milestones & Events", image: IMG.d, bg: "bg-[#D4DCD3]" },
];

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  all: "All Collections",
  welcome: "Employee Welcome",
  executive: "Executive Suites",
  wellness: "Wellness & Home",
  tech: "Tech Essentials",
  eco: "Eco-Conscious",
};
