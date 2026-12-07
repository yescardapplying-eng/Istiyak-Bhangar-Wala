# Istiyak Bhangar Wala — Static Website

A 100% static, multi-page, SEO-optimized website for **Istiyak Bhangar Wala** (Near 2 Taki, Sandhurst Road, Byculla, Mumbai), built with **Astro** (`output: 'static'`, `trailingSlash: 'always'`).

## Commands

- `npm run dev` — Local development server (shows 8 clearly labelled review preview slots in the Google-style carousel)
- `npm run build` — Generates complete crawlable static HTML, CSS, JS, WebP/AVIF optimized images, `robots.txt`, and `sitemap-index.xml` into `dist/`
- `npm run preview` — Preview the static production build locally

## Configuring the Production Domain

Before final deployment, pass your actual domain so canonical URLs, Open Graph URLs, JSON-LD entities, `robots.txt`, and `sitemap-index.xml` use the live domain:

```powershell
$env:SITE_URL="https://your-actual-domain.in"; npm run build
```

## Adding Verified Google Reviews

Genuine Google Business Profile reviews are configured in `src/data/reviews.ts` inside `VERIFIED_REVIEWS`. Keep `VERIFIED_REVIEWS` empty until authentic reviews are supplied—placeholder slots are automatically excluded from production HTML.

## Nano Banana Image Assets

Generated images live in `src/assets/images/` and are automatically converted to responsive WebP/AVIF by Astro Sharp during `npm run build`.
If you generate additional Nano Banana photos after quota reset, save them to `src/assets/images/<imageKey>.jpg` (matching `imageKey` values in `src/data/materials.ts`, `src/data/services.ts`, and `src/data/blogs*.ts`) and rebuild.
