# Carter Steinhoff — Portfolio

A cinematic, image-led portfolio for Carter Steinhoff, built with Next.js App Router, Tailwind CSS, TypeScript, and Biome.

Production: [cartersteinhoff.co](https://cartersteinhoff.co)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Content updates

- Identity, email, location, and portfolio projects live in `src/data/site.ts`.
- Page copy lives in each route under `src/app`.
- Final project images belong in `public/images` and should be served through `next/image`.
- The contact form posts to `/api/contact`, verifies the browser with BotID Basic, and sends through Resend. Configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` as server-only Vercel environment variables. `NEXT_PUBLIC_CONTACT_EMAIL` controls the visible fallback email link.
- Production uses `NEXT_PUBLIC_SITE_URL=https://cartersteinhoff.co` so canonical metadata, robots, structured data, and the sitemap share one public origin.

The homepage and Portfolio page currently feature RetailBoss, Pay It Forward Card Shows, and the Provepharm microsite. Each project has a dedicated case study under `src/app/portfolio/[slug]`, and the Services page lives at `src/app/services/page.tsx`.

## Project screenshots

- `public/images/retailboss-*.webp` — current homepage, jobs, events, reports, brands, and rankings screens from RetailBoss.
- `public/images/footwear-magazine-*.webp` — current homepage, release calendar, brand, video, size-converter, and article screens from Footwear Magazine.
- `public/images/local-city-places-*.webp` — current public homepage, marketplace, merchant, state, story, sweepstakes, and signup screens from Local City Places.
- `public/images/pay-it-forward-*.webp` — current homepage, shows, dealer, and about screens from Pay It Forward Card Shows.
- `public/images/provepharm-*.webp` — archived homepage, product, Bludigo, and press-release screens from the Provepharm microsite.

Browser capture sources stay local under the ignored `output` directory. Refresh the compact WebPs when a featured site changes materially.

## Generated photography

- `public/images/studio-hero.webp` — identity-referenced studio hero generated from Carter's supplied portrait.
- `public/images/drive-in-wide.webp` and `drive-in-tall.webp` — generated desert drive-in scenes with a blank screen; the homepage places real project screenshots on it.
- `public/images/drive-in-{pay-it-forward,footwear-magazine,retailboss,local-city-places}.webp` — close crops of each live homepage, captured December 31, 2026 for the drive-in screen.
- `public/images/carter-steinhoff-headshot.webp` — Carter's own photo, unedited, for the homepage hero and the site header.
- `public/images/phoenix-night.webp` — generated Phoenix night editorial landscape.

Apart from that small photo, the supplied source portrait is not committed; only the compact generated website assets are part of the project. High-resolution generated PNG sources stay local under the ignored `source-assets` directory.
