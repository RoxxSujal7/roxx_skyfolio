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
- **Native UI enhancements** — Zero-dependency `⌘K` / `Ctrl+K` quick navigation palette, right-edge `scaleY` scroll progress rail (hidden under `prefers-reduced-motion`), one-click copy-email button, and a print-friendly [`/resume`](app/resume/page.tsx) page sourced directly from [`content/portfolio.ts`](content/portfolio.ts).
- **Project postcard dialogs** — Accessible native `<dialog>` previews with full feature lists plus Live and Source links.
- **SEO & platform files** — Native Next.js routes for [`/robots.txt`](app/robots.ts), [`/sitemap.xml`](app/sitemap.ts), [`/manifest.webmanifest`](app/manifest.ts), static [`/llms.txt`](public/llms.txt), and a `1200×630` OpenGraph/Twitter preview ([`public/og.png`](public/og.png)).

## Tech Stack

Built with Next.js 16 (Turbopack), React 19, TypeScript, vanilla CSS, and GSAP — zero database, zero Tailwind, zero extra runtime libraries.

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

```sh
npm run lint
npm run typecheck
npm run build
```

## Deploy (Vercel)

Import [`RoxxSujal7/roxx_skyfolio`](https://github.com/RoxxSujal7/roxx_skyfolio) into Vercel using the default Next.js preset. Before going public:

1. Set `NEXT_PUBLIC_SITE_URL` in your Vercel environment variables (defaults to `https://roxx-skyfolio.vercel.app` in [`content/portfolio.ts`](content/portfolio.ts)).
2. Swap in your own character artwork in `public/images/character-*.webp` (recalibrating coordinates in [`components/descent/fall-artwork.ts`](components/descent/fall-artwork.ts) if silhouettes change).
3. Switch `noindex, nofollow` to `index, follow` in [`app/layout.tsx`](app/layout.tsx) and update `X-Robots-Tag` in [`next.config.ts`](next.config.ts). The `/portfolio` → `/` permanent redirect stays configured in [`next.config.ts`](next.config.ts).
