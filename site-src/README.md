# Portfolio source

Vite + React source for Paul Nyariki’s (Paul Osamo) portfolio.

The published site at https://paulosamo.vercel.app is the static build at the repository root. Edit files in this folder, then rebuild and copy the output.

## Rebuild and publish

From the repository root:

```bash
cd site-src
npm install
npm run build
cd ..
find . -maxdepth 1 -type f ! -name README.md ! -name .nojekyll ! -name .gitignore -delete
rm -rf assets
cp -a site-src/dist/. .
touch .nojekyll
```

Then commit and push `main`. Vercel serves the repository root from `main`.

## Local preview

```bash
cd site-src
npm install
npm run dev
```

## Search settings

Canonical URL and Search Console token live in `seo.config.js`. After changing that file, rebuild and copy `dist/` to the repository root as above.

`public/robots.txt` and `public/sitemap.xml` must use the same canonical host as `siteUrl`.
