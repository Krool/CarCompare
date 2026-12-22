# CarCompare

Side-by-side car comparison tool. Live at https://krool.github.io/CarCompare/

Next.js static export, deployed to GitHub Pages on every push to `master`.

## Getting Started

```bash
npm install
npm run dev            # dev server
npm run lint           # eslint
npx tsc --noEmit       # typecheck
npm run validate-data  # dataset checks
npm run build          # static export
```

Open [http://localhost:3000/CarCompare](http://localhost:3000/CarCompare) with your browser to see the result.
(`next.config.ts` sets `basePath: "/CarCompare"` for GitHub Pages, and it applies in dev too.)

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to load Outfit (UI) and DM Mono (tabular data), both from Google Fonts.

## Car photos

Photos come from [Wikimedia Commons](https://commons.wikimedia.org/), under free licences that ask
for the photographer's name. They are resized copies in `public/car-photos` (`<key>.webp`, 800
wide, and `<key>.thumb.webp`, 240 x 150), so no visitor's browser contacts another host for them.

`src/data/carPhotos.json` maps car ids to photos and holds each photo's author, licence and source
page. The detail view and the `/credits` page show them; keep both when adding a photo. Look at a
photo before adding it: Commons mixes in rear views, interiors and older generations. A car with no
entry shows a silhouette. `npm run validate-data` fails on an entry whose file or credit is missing.

Until 2026-12-21 the pictures were IMAGIN.studio renders under its demo account, which printed a
watermark across every one.

## Deploying

Statically exported (`output: "export"` in `next.config.ts`) and shipped to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `master` — a merged PR IS the production
deploy. `.github/workflows/pr-checks.yml` runs the same lint / typecheck / data-validation /
build gate on pull requests. See `CLAUDE.md`.
