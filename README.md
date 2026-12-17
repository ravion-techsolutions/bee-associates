# Bee Associates — Website

A modern, static, single-page website for **Bee Associates** (Solar Panel & CCTV solutions) in Cherukunnu, Kannur, Kerala.

Built with **React + Vite + Tailwind CSS + Framer Motion**. No backend required.

## Business details (used in site)

- **Name:** Bee Associates
- **Address:** First Floor, Haleemas Shopping Center, Opposite Gramapanchayath, Cherukunnu, Kannur - 670301, Kerala, India
- **Phone / WhatsApp:** 89431 86090 (+91 89431 86090)
- **Services:** Solar panel supply & installation, CCTV camera supply & installation
- **Service area:** Cherukunnu, Kannur and nearby areas

## Quick start

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

The production-ready static files are output to `dist/`.

## Deploy

This is a static site — deploy the `dist/` folder to any static host.

### Netlify
- Build command: `npm run build`
- Publish directory: `dist`
- A `public/_redirects` file is included for SPA fallback.

### Vercel
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

### GitHub Pages
- `vite.config.js` sets `base: './'` for relative-asset hosting.
- Build and publish the `dist/` folder (e.g. with GitHub Actions or `gh-pages`).
- If deploying to a project subpath and you prefer absolute paths, set `base: '/<repo-name>/'` in `vite.config.js`.

## Where to edit content

Most editable business/content data is centralized:

- `src/config/site.js` — **main config**: name, phone, WhatsApp number, address, hours, map links, social links, stats. **Update the `TODO` placeholder values here before launch.**
- `src/data/content.js` — services, benefits, why-us items, steps, testimonials, brands, FAQs.
- `src/data/gallery.js` — gallery/project images (swap Unsplash placeholders with real photos in `public/images/`).
- `src/utils/calculator.js` — solar savings calculator assumptions/formulas (tariff, units/kW, cost benchmark, CO₂ factor) with clear comments.
- `index.html` — SEO meta tags, Open Graph/Twitter tags, canonical URL, and JSON-LD LocalBusiness schema (update the domain/URLs when you have the real domain).
- `public/robots.txt` and `public/sitemap.xml` — update the domain.
- `public/manifest.json` — PWA name/theme.

## Features

- Single-page layout with sticky anchor navigation
- Mobile-first responsive design (360px up)
- Solar savings calculator (transparent assumptions, WhatsApp quote CTA with estimate)
- CCTV package finder (step-by-step recommendation → WhatsApp quote)
- Contact form with validation that opens WhatsApp with prefilled enquiry (no backend)
- Embedded Google Map (iframe, no API key) + Get Directions link
- Floating WhatsApp button with quick-reply popup
- Mobile sticky action bar (Call / WhatsApp / Directions)
- Scroll-reveal/hover micro-interactions
- Respects `prefers-reduced-motion`
- SEO: meta/OG/Twitter, canonical, sitemap, robots, JSON-LD LocalBusiness
- PWA basics: manifest + icons
- Accessible: semantic HTML, labels, keyboard support, focus states, skip link
- 404 fallback page

## Notes / assumptions

- **Placeholders marked `TODO`:** stats, email, social profile URLs, exact geo coordinates, gallery photos, testimonials, and brand names. Replace with real data before going live.
- The solar calculator uses transparent Kerala-oriented assumptions (see `src/utils/calculator.js`) and shows an estimate-only disclaimer. Confirm with a real site visit/quote.
- Net metering/subsidy text is worded as "assistance/guidance" (not a guarantee).
- Google Maps embed uses a query-string embed (no API key). Confirm the pin location is correct.
- A commented analytics hook can be added in config if you later choose a cookie-free analytics tool.
- The "Malayalam tagline" in the hero is a simple decorative line; verify/replace it if you prefer different wording.

## Tech

- React 18 (via Vite template)
- Vite
- Tailwind CSS (v4, `@tailwindcss/vite`)
- Framer Motion
- lucide-react
- react-helmet-async

## License

Private project for Bee Associates.
