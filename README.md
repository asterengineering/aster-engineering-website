# Aster Engineering — immersive multi-page experience

A cinematic, story-led industrial website built with Vite, GSAP and Lenis.

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```
Open the localhost URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Pages
- `/` — Home / brand story
- `/about` — Company story
- `/products` — Product collection
- `/products/needle-valves`
- `/products/ball-valves`
- `/products/gate-valves`
- `/products/manifold-valves`
- `/products/pipe-fittings`
- `/products/siphon-tubes`
- `/manufacturing`, `/industries`, `/gallery`, `/contact`

Each product card links to a separate product page. Direct URLs and refreshes are supported by Vite's SPA fallback.

## Before production launch
- Product render illustrations are concept visuals, not actual Aster product photographs. Replace with approved company images.
- Factory/industrial photos are remote editorial images used for layout direction; verify licensing and replace with company-owned photography.
- Technical ratings, material grades, dimensions, pressure classes, standards and certifications are intentionally not invented. Add only verified specifications.
- Contact form currently opens a pre-filled email draft; connect and test a real backend / company email before launch.
- Confirm all company profile details and contact information with Aster.
