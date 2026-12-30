import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')
  const appHtml = render()
  const indexPath = new URL('../dist/index.html', import.meta.url)
  const template = await readFile(indexPath, 'utf8')
  const marker = '<div id="root"></div>'
  if (!template.includes(marker)) {
    throw new Error('dist/index.html is missing an empty #root for prerender')
  }
  if (!appHtml.includes('Paul Nyariki') || !appHtml.includes('also known as Paul Osamo')) {
    throw new Error('Prerendered HTML is missing the name Google needs to read')
  }
  await writeFile(indexPath, template.replace(marker, `<div id="root">${appHtml}</div>`))
} finally {
  await vite.close()
}
