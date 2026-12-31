export function normalizePath(pathname = '/') {
  if (!pathname) return '/'
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

export function blogSlugFromPath(pathname = '/') {
  const path = normalizePath(pathname)
  if (path === '/blog') return null
  const match = path.match(/^\/blog\/([^/]+)$/)
  return match ? match[1] : null
}

export function isBlogPath(pathname = '/') {
  const path = normalizePath(pathname)
  return path === '/blog' || path.startsWith('/blog/')
}
