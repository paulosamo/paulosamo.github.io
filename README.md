# Paul Nyariki (Paul Osamo) portfolio

This repository publishes the personal site of Paul Nyariki, also known as Paul Osamo, at [https://paulosamo.vercel.app](https://paulosamo.vercel.app).

Paul is an Android and web developer in Kenya and the founder of PAULOSA Technologies Ltd.

Vercel is git-linked to this repository’s `main` branch and serves the static files at the repository root. The Vite source lives in `site-src/`.

## Update the site

1. Edit the source in `site-src/` (page content is mainly in `site-src/src/`).
2. Rebuild and copy the output to the repository root:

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

3. Commit the source changes and the rebuilt root files, then push `main`. Vercel redeploys automatically.

## Google Search Console verification

1. Open [Google Search Console](https://search.google.com/search-console) and add a URL-prefix property for `https://paulosamo.vercel.app/`.
2. Choose the HTML tag method and copy only the token (the `content` value). Do not paste the full `<meta>` tag.
3. Open `site-src/seo.config.js` and set `googleSiteVerification` to that token. Leave the quotes.
4. Rebuild, copy `site-src/dist/` to the repository root as above, commit, and push `main`.
5. Return to Search Console and click Verify.
6. After verification, submit `https://paulosamo.vercel.app/sitemap.xml`.

`googleSiteVerification` is empty until a token is added. The build inserts the verification meta tag only when that value is set.

The canonical host is `siteUrl` in `site-src/seo.config.js`. `site-src/public/robots.txt` and `site-src/public/sitemap.xml` use the same host.
