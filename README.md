# Classic Fitness

Multi-page marketing site for Classic Fitness in HSR Layout, Bengaluru.

## Run locally

```bash
npm install
npm run dev
```

## Verify and build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The build script uses Next.js Webpack because Turbopack's CSS worker exited in the Windows workspace used for this project.

## Before publishing

- Confirm the primary location in `lib/constants.ts`. The source brief gives two different address descriptions; the contact page surfaces this for review.
- Set `NEXT_PUBLIC_SITE_URL` to the production origin to populate `sitemap.xml`. Canonical metadata is intentionally omitted until the real domain is known.
- Replace the representative Unsplash fitness photos with approved Classic Fitness photos when available. The current imagery is not presented as photographs of this specific gym.
- Confirm plan inclusions and current class schedules with the gym. The site lists supplied prices and offerings without adding unverified benefits or schedules.
