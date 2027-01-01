import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import { siteUrl } from '../seo.config.js'
import { posts, postPath } from '../src/posts.js'

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
})

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`Prerender could not find ${pattern}`)
  }
  return html.replace(pattern, replacement)
}

function pageHtml(template, { title, description, canonical, ogType, jsonLd, body }) {
  let html = template
  html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
  html = replaceTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  )
  html = replaceTag(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`)
  html = replaceTag(html, /<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${ogType}" />`)
  html = replaceTag(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeHtml(title)}" />`)
  html = replaceTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  )
  html = replaceTag(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
  html = replaceTag(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escapeHtml(title)}" />`)
  html = replaceTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  )
  html = replaceTag(
    html,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n    </script>`,
  )
  const marker = '<div id="root"></div>'
  if (!html.includes(marker)) {
    throw new Error('dist HTML is missing an empty #root for prerender')
  }
  return html.replace(marker, `<div id="root">${body}</div>`)
}

function personGraph() {
  return [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Paul Nyariki',
      alternateName: 'Paul Osamo',
      jobTitle: 'Android and Web Developer',
      url: `${siteUrl}/`,
      image: `${siteUrl}/images/paul-osamo-headshot.jpg`,
      email: 'mailto:paulosamo12@gmail.com',
      telephone: '+254110612124',
      address: { '@type': 'PostalAddress', addressCountry: 'Kenya' },
      knowsAbout: ['Android', 'Web development', 'Cybersecurity', 'AI'],
      worksFor: { '@id': `${siteUrl}/#paulosa` },
      sameAs: [
        'https://x.com/osamo_paul',
        'https://www.linkedin.com/in/paulnyariki',
        'https://github.com/paulosamo',
        'https://www.instagram.com/paul.osamo',
        'https://v0-paulosatech.vercel.app/',
      ],
    },
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#paulosa`,
      name: 'PAULOSA Technologies Ltd',
      url: 'https://v0-paulosatech.vercel.app/',
      founder: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'Paul Nyariki (Paul Osamo)',
      url: `${siteUrl}/`,
      inLanguage: 'en',
      publisher: { '@id': `${siteUrl}/#person` },
    },
  ]
}

function blogPosting(post) {
  const url = `${siteUrl}${postPath(post.slug)}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...personGraph(),
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: 'en',
        url,
        mainEntityOfPage: url,
        image: `${siteUrl}/og.jpg`,
        author: { '@id': `${siteUrl}/#person` },
        publisher: { '@id': `${siteUrl}/#paulosa` },
      },
    ],
  }
}

function rssXml() {
  const items = posts
    .map((post) => {
      const url = `${siteUrl}${postPath(post.slug)}`
      return `    <item>
      <title>${escapeHtml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${post.pubDate || new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeHtml(post.description)}</description>
    </item>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Paul Nyariki (Paul Osamo) writing</title>
    <link>${siteUrl}/blog/</link>
    <description>Notes by Paul Nyariki, also known as Paul Osamo, on Android, web development, and practical cybersecurity.</description>
    <language>en-ke</language>
${items}
  </channel>
</rss>
`
}

function sitemapXml() {
  const urls = [`${siteUrl}/`, `${siteUrl}/blog/`, ...posts.map((post) => `${siteUrl}${postPath(post.slug)}`), `${siteUrl}/rss.xml`]
  const body = urls
    .map(
      (loc) => `  <url>
    <loc>${loc}</loc>
  </url>`,
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`
}

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')
  const dist = new URL('../dist/', import.meta.url)
  const template = await readFile(new URL('index.html', dist), 'utf8')

  const homeHtml = render('/')
  if (!homeHtml.includes('Paul Nyariki') || !homeHtml.includes('also known as Paul Osamo')) {
    throw new Error('Prerendered HTML is missing the name Google needs to read')
  }
  if (!homeHtml.includes('Latest notes')) {
    throw new Error('Homepage prerender is missing the writing section')
  }
  await writeFile(new URL('index.html', dist), template.replace('<div id="root"></div>', `<div id="root">${homeHtml}</div>`))

  const blogHtml = render('/blog/')
  if (!blogHtml.includes('Notes on code')) {
    throw new Error('Blog index prerender is missing the index heading')
  }
  await mkdir(new URL('blog/', dist), { recursive: true })
  await writeFile(
    new URL('blog/index.html', dist),
    pageHtml(template, {
      title: 'Writing | Paul Nyariki (Paul Osamo)',
      description: 'Articles by Paul Nyariki, also known as Paul Osamo, on Android, GitHub hygiene, and practical cybersecurity for Kenyan teams.',
      canonical: `${siteUrl}/blog/`,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ...personGraph(),
          {
            '@type': 'Blog',
            '@id': `${siteUrl}/blog/#blog`,
            name: 'Paul Nyariki (Paul Osamo) writing',
            url: `${siteUrl}/blog/`,
            author: { '@id': `${siteUrl}/#person` },
            publisher: { '@id': `${siteUrl}/#paulosa` },
          },
        ],
      },
      body: blogHtml,
    }),
  )

  for (const post of posts) {
    const body = render(postPath(post.slug))
    if (!body.includes(post.title)) {
      throw new Error(`Prerendered post is missing its title: ${post.slug}`)
    }
    const dir = new URL(`blog/${post.slug}/`, dist)
    await mkdir(dir, { recursive: true })
    await writeFile(
      new URL('index.html', dir),
      pageHtml(template, {
        title: `${post.title} | Paul Nyariki (Paul Osamo)`,
        description: post.description,
        canonical: `${siteUrl}${postPath(post.slug)}`,
        ogType: 'article',
        jsonLd: blogPosting(post),
        body,
      }),
    )
  }

  const sitemap = sitemapXml()
  await writeFile(new URL('sitemap.xml', dist), sitemap)
  await writeFile(new URL('../public/sitemap.xml', import.meta.url), sitemap)
  await writeFile(new URL('rss.xml', dist), rssXml())
} finally {
  await vite.close()
}
