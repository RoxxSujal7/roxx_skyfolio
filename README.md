# Sujal Kumar — Portfolio

I’m Sujal Kumar, an Electronics & Communication Engineering student at Bhagalpur College of Engineering who builds full-stack web apps, AI-enabled portals, and college fest websites.

Find me on [GitHub](https://github.com/RoxxSujal7) or [LinkedIn](https://www.linkedin.com/in/sujalroxx7/), or email me at [sujalsah9@gmail.com](mailto:sujalsah9@gmail.com).

## Homepage Preview

![Sujal Kumar Portfolio Homepage](docs/homepage-preview.png)

## Architecture

Interactive diagram: [`docs/architecture.html`](docs/architecture.html) · Source spec: [`docs/architecture.json`](docs/architecture.json)

![Sujal Kumar Portfolio Architecture](docs/architecture-preview.png)

## Featured Projects

- **[Ambedkar Archive](https://ambedkar-archive.vercel.app/)** ([Source](https://github.com/RoxxSujal7/brsih2026)) — Sole Developer. Independently designed and built the frontend, Node.js/Express API, MongoDB database, Gemini AI research assistant, and English, Hindi, and Marathi voice interface.
- **[UDAAN 2026](https://roxx-udaan-bce.pages.dev/)** ([Source](https://github.com/RoxxSujal7/roxx-udaan-bce)) — Sole Developer. Independently designed and built the fest website, React islands, Cloudflare Pages Functions API, Supabase database, six-step registration, championship results, gallery, archive, and admin dashboard.
- **[TECHNORITI '27](https://technoritibce.in/)** ([Source](https://github.com/RoxxSujal7/roxx-bce-technoriti)) — Owner & Sole Developer (in progress). Independently designing and building the React/TypeScript frontend, Supabase database, and 15 Edge Functions for 26 competitions, four-step registration, UPI verification, QR passes, multi-checkpoint attendance scanning, and MFA-protected role-based admin access.

## Features

- **Interactive hero & scroll descent** — Draggable yo-yo spring physics, scroll-driven character descent, SVG flight-path experience timeline, and a footer Dino runner game.
- **Native UI enhancements** — Zero-dependency `⌘K` / `Ctrl+K` quick navigation palette (ArrowUp/ArrowDown wrap, Enter open, Escape focus return, live announcements), right-edge `scaleY` scroll progress rail (hidden under `prefers-reduced-motion`), one-click copy-email button, and a print-friendly [`/resume`](app/resume/page.tsx) page with a 1-page A4 PDF download ([`public/Sujal-Kumar-Resume.pdf`](public/Sujal-Kumar-Resume.pdf)) sourced from [`content/portfolio.ts`](content/portfolio.ts).
- **Project postcards & case studies** — Accessible native `<dialog>` previews linking to statically generated case study pages at [`/work/[id]`](app/work/%5Bid%5D/page.tsx) (`ambedkar-archive`, `udaan-2026`, `technoriti-27`).
- **Custom 404 page** — Interactive [`DriftSpace404`](app/not-found.tsx) page featuring a Three.js 3D tether, draggable astronaut physics, visor glint shader, starfield, reduced-motion support, and SVG fallback.
- **SEO, GEO & security** — Native Next.js routes for [`/robots.txt`](app/robots.ts), [`/sitemap.xml`](app/sitemap.ts) (including case studies), [`/manifest.webmanifest`](app/manifest.ts), static [`/llms.txt`](public/llms.txt), per-route canonicals, `Person` JSON-LD on `/`, a `1200×630` OpenGraph/Twitter preview ([`public/og.png`](public/og.png)), and baseline HTTP security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`).

## Tech Stack

Built with Next.js 16 (Turbopack), React 19, TypeScript, vanilla CSS, GSAP, and Three.js (404 page only) — zero database, zero Tailwind.

## Run Locally

Requires Node.js 20.9 or later and npm.

```sh
git clone https://github.com/RoxxSujal7/roxx_skyfolio.git
cd roxx_skyfolio
npm ci
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). On Windows PowerShell, use `npm.cmd` if `npm` is blocked.

## Verification

Runs automatically in GitHub Actions CI on pushes and pull requests to `main`:

```sh
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

## Deploy (Vercel)

Import [`RoxxSujal7/roxx_skyfolio`](https://github.com/RoxxSujal7/roxx_skyfolio) into Vercel using the default Next.js preset. Before going public:

1. Set `NEXT_PUBLIC_SITE_URL` in your Vercel environment variables (defaults to `https://roxx-skyfolio.vercel.app` in [`content/portfolio.ts`](content/portfolio.ts)).
2. Swap in your own character artwork in `public/images/character-*.webp` (recalibrating coordinates in [`components/descent/fall-artwork.ts`](components/descent/fall-artwork.ts) if silhouettes change).
3. Switch `noindex, nofollow` to `index, follow` in [`app/layout.tsx`](app/layout.tsx), [`app/resume/page.tsx`](app/resume/page.tsx), [`app/work/[id]/page.tsx`](app/work/%5Bid%5D/page.tsx), and update `X-Robots-Tag` in [`next.config.ts`](next.config.ts) (keep `noindex` on [`app/not-found.tsx`](app/not-found.tsx)). The `/portfolio` → `/` permanent redirect stays configured in [`next.config.ts`](next.config.ts).
