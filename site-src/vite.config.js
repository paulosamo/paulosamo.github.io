import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { googleSiteVerification, siteUrl } from './seo.config.js'

function seoHtml() {
  return {
    name: 'seo-html',
    transformIndexHtml(html) {
      const token = googleSiteVerification.trim()
      const verification = token
        ? `    <meta name="google-site-verification" content="${token.replaceAll('"', '')}" />\n`
        : ''
      return html
        .replace('<!-- google-site-verification -->', verification.trimEnd())
        .replaceAll('%SITE_URL%', siteUrl)
    },
  }
}

export default defineConfig({
  plugins: [react(), seoHtml()],
})
