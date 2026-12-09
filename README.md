# Mind in Progress — landing page

Landing page promoting the **Mind in Progress** [YouTube](https://www.youtube.com/@MindInProgress2523) and [Facebook](https://www.facebook.com/mindinprogress2523/) channels.

Live: https://mind-in-progress.vercel.app

**Stack:** Astro 7 (static output) · Tailwind CSS 4 · Fraunces + Inter (self-hosted via Fontsource) · Vercel.

## Commands

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # -> dist/
npm run sync      # refresh src/data/videos.json from YouTube (needs yt-dlp)
vercel deploy --prod
```

## Updating content

- **Videos / shorts:** run `npm run sync`, then redeploy. The data lives in `src/data/videos.json` (can also be edited by hand).
- **Links, copy, topics:** `src/data/site.ts`.
- **Page sections:** `src/pages/index.astro`. Theme colors/fonts: `src/styles/global.css`.
- **Custom domain:** set `SITE_URL` env var (used for canonical/OG/sitemap) and update `public/robots.txt`.
