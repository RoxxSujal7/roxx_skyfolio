# Sujal Kumar — Portfolio

I’m Sujal Kumar, an Electronics & Communication Engineering student at Bhagalpur College of Engineering who builds full-stack web apps, AI-enabled portals, and college fest websites.

Find me on [GitHub](https://github.com/RoxxSujal7) or [LinkedIn](https://www.linkedin.com/in/sujalroxx7/), or email me at [sujalsah9@gmail.com](mailto:sujalsah9@gmail.com).

## Homepage Preview

![Sujal Kumar Portfolio Homepage](docs/homepage-preview.png)

## Architecture

Interactive diagram: [`docs/architecture.html`](docs/architecture.html) · Source spec: [`docs/architecture.json`](docs/architecture.json)

![Sujal Kumar Portfolio Architecture](docs/architecture-preview.png)

## Featured Projects

- **[Ambedkar Archive](https://ambedkar-archive.vercel.app/)** ([Source](https://github.com/RoxxSujal7/brsih2026)) — Searchable archive of Dr. B. R. Ambedkar’s writings with a Gemini AI research assistant and English, Hindi, and Marathi voice support.
- **[UDAAN 2026](https://roxx-udaan-bce.pages.dev/)** ([Source](https://github.com/RoxxSujal7/roxx-udaan-bce)) — Sports and cultural fest website with six-step registration, championship results, gallery, archive, and admin dashboard, built solo.
- **[TECHNORITI '27](https://technoritibce.in/)** ([Source](https://github.com/RoxxSujal7/roxx-bce-technoriti)) — Tech fest portal with 26 competitions, four-step registration, UPI verification, QR passes, multi-checkpoint attendance scanning, and MFA-protected role-based admin access.

## Tech Stack

Built with Next.js, React, TypeScript, CSS, and GSAP. No database or environment variables required.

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

## Notes

- Indexing is currently set to `noindex, nofollow` in [`app/layout.tsx`](app/layout.tsx) and [`next.config.ts`](next.config.ts), along with the `/portfolio` → `/` redirect.
