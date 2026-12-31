<p align="center">
  <img src="docs/banner.svg" alt="Paul Osamo — Portfolio. Android &amp; Web Developer · Cybersecurity &amp; AI." width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Paul%20Osamo-Portfolio-7c5cff?style=for-the-badge" alt="Paul Osamo portfolio">
  <img src="https://img.shields.io/badge/Focus-Android%20%C2%B7%20Web%20%C2%B7%20Security%20%C2%B7%20AI-ff2d95?style=for-the-badge" alt="Android, web, cybersecurity, and AI">
  <img src="https://img.shields.io/badge/Hosted%20on-Vercel-111111?style=for-the-badge&logo=vercel&logoColor=white" alt="Hosted on Vercel">
  <img src="https://img.shields.io/badge/Based%20in-Kenya-00e5ff?style=for-the-badge" alt="Based in Kenya">
</p>

<p align="center">
  <a href="https://paulosamo.vercel.app">
    <img src="https://img.shields.io/badge/Visit%20portfolio-paulosamo.vercel.app-ff2d95?style=for-the-badge&logo=vercel&logoColor=white" alt="Visit portfolio">
  </a>
</p>

<p align="center">
  <a href="https://paulosamo.vercel.app"><strong>paulosamo.vercel.app</strong></a>
  ·
  <a href="https://github.com/paulosamo">GitHub</a>
  ·
  <a href="https://v0-paulosatech.vercel.app/">PAULOSA Technologies</a>
</p>

<p align="center">
  Personal site of Paul Nyariki, also known as Paul Osamo.<br>
  Android and web developer in Kenya, founder of PAULOSA Technologies Ltd.
</p>

<p align="center">
  <img src="docs/screenshots/hero-devices.png" alt="Paul Osamo portfolio homepage on desktop in a browser frame, beside the same page on mobile" width="100%">
</p>

## Overview

This repository publishes the personal portfolio at [https://paulosamo.vercel.app](https://paulosamo.vercel.app). The live site introduces Paul, lists public projects, and opens contact through WhatsApp or email. Nothing from the contact form is stored on the site.

Paul builds Android apps in Kotlin, websites with HTML, CSS, and JavaScript, and Python and Django projects. He also works on cybersecurity awareness and practical AI for education and local businesses.

Vercel is git-linked to `main` and serves the static files at the repository root. The Vite + React source lives in `site-src/`.

## Screenshots

Desktop and mobile captures of the live site.

| Home (desktop) | Home (mobile) |
| --- | --- |
| ![Paul Osamo portfolio home page on desktop](docs/screenshots/home-desktop.png) | ![Paul Osamo portfolio home page on mobile](docs/screenshots/home-mobile.png) |

## Tech used

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,vite,js,html,css,vercel" alt="React, Vite, JavaScript, HTML, CSS, and Vercel">
</p>

The published site is a Vite + React build. Page content lives in `site-src/src/`, search settings live in `site-src/seo.config.js`, and the production files at the repository root are what Vercel serves.

| Area | Choice |
| --- | --- |
| UI | React 19 |
| Build | Vite |
| Type | Manrope and Syne |
| Hosting | Vercel, static files from `main` |
| Canonical host | `https://paulosamo.vercel.app` |

## Project structure

```text
paulosamo.github.io/
├── index.html              Published homepage
├── assets/                 Built CSS and JavaScript
├── images/                 Portfolio photos
├── robots.txt
├── sitemap.xml
├── site-src/               Vite + React source
│   ├── src/                Page content, data, and styles
│   ├── public/             Static files copied into the build
│   └── seo.config.js       Canonical URL and Search Console token
└── docs/
    ├── banner.svg          Profile and README banner
    ├── social-preview.png  Repository social preview
    └── screenshots/        Live-site captures used in this README
```

<details>
<summary><strong>Run locally</strong></summary>

Clone the repository, install the source dependencies, and start the Vite dev server.

```bash
git clone https://github.com/paulosamo/paulosamo.github.io.git
cd paulosamo.github.io/site-src
npm install
npm run dev
```

Then open the local URL printed by Vite.

To preview the production build:

```bash
cd site-src
npm install
npm run build
npm run preview
```

### Rebuild and publish

From the repository root:

```bash
cd site-src
npm install
npm run build
cd ..
find . -maxdepth 1 -type f ! -name README.md ! -name .nojekyll ! -name .gitignore -delete
rm -rf assets blog
cp -a site-src/dist/. .
touch .nojekyll
```

Keep `docs/` in place. Commit the source changes and the rebuilt root files, then push `main`. Vercel redeploys automatically.

### Search settings

Canonical URL and the Search Console token live in `site-src/seo.config.js`. After changing that file, rebuild and copy `site-src/dist/` to the repository root as above.

1. Open [Google Search Console](https://search.google.com/search-console) and add a URL-prefix property for `https://paulosamo.vercel.app/`.
2. Choose the HTML tag method and copy only the token (the `content` value).
3. Set `googleSiteVerification` in `site-src/seo.config.js` to that token.
4. Rebuild, copy the build to the repository root, commit, and push `main`.
5. Return to Search Console and click Verify, then submit `https://paulosamo.vercel.app/sitemap.xml`.

`site-src/public/robots.txt` and `site-src/public/sitemap.xml` must use the same canonical host as `siteUrl`.

</details>

---

<p align="center">
  Built by <a href="https://paulosamo.vercel.app"><strong>Paul Osamo</strong></a><br>
  Paul Nyariki · Android &amp; web developer · Kenya<br>
  <a href="mailto:paulosamo12@gmail.com">
    <img src="https://img.shields.io/badge/Email-paulosamo12%40gmail.com-7C5CFF?style=for-the-badge&logo=gmail&logoColor=white" alt="Email Paul Osamo">
  </a>
  <a href="https://x.com/osamo_paul">
    <img src="https://img.shields.io/badge/X-@osamo__paul-111111?style=for-the-badge&logo=x&logoColor=white" alt="X, @osamo_paul">
  </a>
  <a href="https://www.linkedin.com/in/paul-nyariki-44a94a25b">
    <img src="https://img.shields.io/badge/LinkedIn-Paul%20Nyariki-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn, Paul Nyariki">
  </a>
</p>
