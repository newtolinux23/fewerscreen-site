# fewerscreen.com

Astro source for the FewerScreen website.

- `src/data/products.js`: the products and their pages
- `src/data/scenes.js`: the "many screens into one" opening
- `src/pages/`: home, pricing, about, contact, privacy, terms
- `public/img/`: product screenshots (sample data only)

`npm run dev` to edit, `npm run build` to write the finished site to `dist/`.
Every push to `main` builds and publishes the site (`.github/workflows/deploy.yml`).
The contact form only sends from fewerscreen.com, never from a preview.

Run `npm run check:site` to build the site and check page links, anchors, image paths, image alt text and primary headings.
