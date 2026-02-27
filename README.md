# Studio Gifting — Next.js + Tailwind CSS

Premium B2B corporate gifting website built with **Next.js 14 App Router** and **Tailwind CSS**.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, occasions grid, how it works, testimonials |
| `/products` | Collections — filterable product grid (6 categories, 18 products) |
| `/about` | Our Story — timeline, values, team, impact stats |
| `/quote` | Quote Builder — interactive cart with live totals + briefing form |

## Tech Stack

- **Next.js 14** — App Router, Server + Client Components
- **Tailwind CSS** — custom design tokens, component layer utilities
- **TypeScript** — strict types throughout
- **next/font** — Google Fonts (Playfair Display + Inter) with zero layout shift
- **next/image** — optimized images with remote patterns

## Project Structure

```
studio-gifting/
├── app/
│   ├── layout.tsx          # Root layout — fonts, metadata
│   ├── globals.css         # Tailwind base + custom component classes
│   ├── page.tsx            # / Homepage
│   ├── products/
│   │   ├── page.tsx        # Server wrapper
│   │   └── ProductsClient.tsx  # Client — filter state, toast, floating cart
│   ├── about/
│   │   └── page.tsx        # Server — static content
│   └── quote/
│       ├── page.tsx        # Server wrapper
│       └── QuoteClient.tsx # Client — qty, remove, form, submission
├── components/
│   ├── AnnouncementBar.tsx
│   ├── Navbar.tsx          # Active-link detection via usePathname
│   ├── Footer.tsx
│   └── ProductCard.tsx     # Reusable card with hover reveal
├── lib/
│   └── data.ts             # All products, team, testimonials, copy
├── tailwind.config.ts      # Custom colors, fonts, animations
└── next.config.ts          # Image remote patterns
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:3000

# Production build
npm run build && npm start
```

## Design System

### Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#1F4D34` | CTAs, borders, accents |
| `warm-cream` | `#F5EDD8` | Backgrounds, light text on dark |
| `charcoal` | `#1A1A1A` | Body text, footer |
| `deep-moss` | `#4E6B4F` | Section backgrounds, team section |
| `sage` | `#BDC9BC` | Subtle backgrounds, image overlays |
| `parchment` | `#E8E1CD` | Alternating section bg |

### Typography
- **Display**: Playfair Display (headings, editorial callouts, italic numbers)
- **Sans**: Inter (body, labels, navigation)

### Custom Tailwind Classes (globals.css)
- `.product-card` — hover border + child `.add-btn` reveal
- `.btn-primary` — filled green CTA
- `.btn-outline-cream` — bordered cream CTA (for dark backgrounds)
- `.nav-link` / `.nav-link-active` — navigation states
- `.section-label` — tiny green uppercase eyebrow
- `.stat-number` / `.stat-label` — stats formatting

## Key Features

- **Smart product filtering** — URL-param driven (`/products?filter=eco`) with instant client-side switching
- **Floating quote counter** — appears when items are added on the products page
- **Toast notifications** — confirms add-to-quote actions
- **Live quote totals** — qty inputs recalculate subtotals in real-time
- **Form submission flow** — loading state + success confirmation
- **Active nav links** — `usePathname` highlights current page
- **Grayscale-to-color team** — hover reveals color on About page team photos
