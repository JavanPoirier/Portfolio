# Portfolio

The source of [javanpoirier.com](https://javanpoirier.com), built with SolidJS 2, TypeScript and Vite.

## Run it

Needs Node 22.12 or newer.

```sh
npm install
npm run dev      # development server
npm run build    # type-check, build and prerender to dist/
npm run preview  # serve dist/ locally
```

## Hosting

The site runs on Cloudflare Workers as static files, set up in `wrangler.jsonc`. `npm run deploy` builds and deploys it to javanpoirier.com and www.javanpoirier.com. Response headers are in `public/_headers`.

## Where things are

- `src/content.ts`: all the copy, links, jobs and projects. Most updates only touch this file.
- `src/components/`: one file per section, plus the background, face scan, tiles and counters.
- `src/lib/motion.ts`: the shared animation loop, parallax values and scroll-in effects.
- `src/styles.css`: all styles. Colours are set at the top.
- `scripts/prerender.mjs`: writes the page's HTML into `dist/index.html` after the build.
- `public/service-worker.js`: removes the service worker left behind by the previous React site. Keep it.

All motion is turned off for visitors who ask their device to reduce it.
