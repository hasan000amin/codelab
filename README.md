# Codelab Game Studio — Nuxt 3

Nuxt 3 port of the static site at `codelab.my.id` (source repo left
untouched in `../codelab`). Every route is prerendered to static HTML for
hosting on GitHub Pages with the custom domain at the root.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home — hero with live Three.js ringed planet |
| `/about` | About the studio |
| `/games` | Concept games — alien invasion 3D stage |
| `/privacy` | Privacy Policy — black hole 3D stage |
| `/terms` | Terms of Service — starship traffic 3D stage |
| `/privacy-policy` | Privacy Policy: Jeep Rescue (EN + ID, standalone) |
| `/terms-of-service` | Terms of Service: Jeep Rescue (EN + ID, standalone) |

The old `/privacy-policy.html` and `/terms-of-service.html` URLs still work:
they are tiny meta-refresh redirects to the clean routes (kept because the
Google Play listings link to them). The sitemap uses the clean URLs.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build (static)

```bash
npm run generate   # output in .output/public
npx nuxi preview   # serve the generated output locally
```

Deploy the contents of `.output/public` to the `gh-pages` branch / GitHub
Pages. `CNAME`, `robots.txt`, `sitemap.xml` and `app-ads.txt` are copied
from `public/` automatically.

## Notes

- The Three.js scenes (`utils/heroScene.js`, `utils/legalStage.js`) are
  ported almost verbatim from the original single-file site and run
  client-only inside `<ClientOnly>` wrappers. They use `three@0.186.0` —
  the same revision that was inlined in the original `index.html`.
- The original hand-rolled SPA router, the `404.html` SPA-restore script
  and the per-route copies of the app file are gone: Nuxt's file-based
  routing + prerendering produce one real HTML file per route, and
  `error.vue` provides the 404 page.
