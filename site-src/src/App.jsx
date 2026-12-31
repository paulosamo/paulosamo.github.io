import { useEffect, useMemo, useState } from 'react'
import {
  audiences,
  drawerItems,
  faqs,
  links,
  marquee,
  navItems,
  profile,
  projects,
  skills,
  socials,
} from './data.js'
import { BlogCards, BlogIndex, BlogPost } from './Blog.jsx'
import { posts, getPost } from './posts.js'
import { blogSlugFromPath, isBlogPath } from './route.js'
import './App.css'

const themes = ['default', 'sunrise', 'forest', 'light']
const domains = ['All', ...new Set(projects.map((project) => project.domain))]

function whatsappUrl(text) {
  return `${links.whatsapp}?text=${encodeURIComponent(text)}`
}

function mailUrl(subject, body) {
  return `${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function readTheme() {
  try {
    return localStorage.getItem('po-theme') || 'default'
  } catch {
    return 'default'
  }
}

function Icon({ name }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'github') {
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    )
  }

  if (name === 'linkedin') {
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M6.94 8.5H4.56V19.5h2.38V8.5ZM5.75 4.5a1.38 1.38 0 1 0 0 2.76 1.38 1.38 0 0 0 0-2.76ZM19.44 19.5h-2.37v-5.6c0-1.34-.03-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95v5.7H10.7V8.5h2.28v1.5h.03c.32-.6 1.1-1.24 2.26-1.24 2.42 0 2.87 1.59 2.87 3.66v7.08Z" />
      </svg>
    )
  }

  if (name === 'x') {
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M14.7 10.54 21.22 3h-1.55l-5.66 6.55L9.5 3H3.75l6.84 9.9L3.75 21h1.55l5.98-6.92L14.97 21h5.75l-6.02-10.46Zm-2.12 2.45-.69-.99-5.51-7.84h2.37l4.45 6.33.69.99 5.78 8.22h-2.37l-4.72-6.71Z" />
      </svg>
    )
  }

  if (name === 'mail') {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 7 9-7" />
      </svg>
    )
  }

  if (name === 'instagram') {
    return (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === 'whatsapp') {
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M12 3.2A8.7 8.7 0 0 0 4.4 16.3L3.2 20.8l4.6-1.2A8.7 8.7 0 1 0 12 3.2Zm0 15.8a7.1 7.1 0 0 1-3.6-1l-.3-.2-2.7.7.7-2.6-.2-.3A7.1 7.1 0 1 1 12 19Zm3.9-5.3c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.1-.3.2-.5.1a5.8 5.8 0 0 1-2.9-2.5c-.1-.2 0-.4.1-.5l.4-.4.1-.3c0-.1 0-.3-.1-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3c.1.2 1.6 2.5 3.9 3.4 1.5.6 1.8.5 2.1.5.4 0 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.4-.3Z" />
      </svg>
    )
  }

  return null
}

const photoAlt = 'Paul Nyariki (Paul Osamo)'

function Photo({ jpg, webp, alt = photoAlt, width, height, className }) {
  return (
    <picture className={className}>
      <source srcSet={webp} type="image/webp" />
      <img src={jpg} alt={alt} width={width} height={height} />
    </picture>
  )
}

function SocialRow({ className = 'socials' }) {
  return (
    <div className={className}>
      {socials.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target={item.href.startsWith('http') ? '_blank' : undefined}
          rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
          aria-label={item.label}
        >
          <Icon name={item.name} />
        </a>
      ))}
    </div>
  )
}

export default function App({ path = '/' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(readTheme)
  const [roleIndex, setRoleIndex] = useState(0)
  const [query, setQuery] = useState('')
  const [domain, setDomain] = useState('All')
  const [skillGroup, setSkillGroup] = useState('All')
  const [openFaq, setOpenFaq] = useState(0)
  const [activeProject, setActiveProject] = useState(null)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [cmdQuery, setCmdQuery] = useState('')
  const [showTop, setShowTop] = useState(false)
  const [toast, setToast] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
    channel: 'whatsapp',
  })

  useEffect(() => {
    if (theme === 'default') {
      delete document.documentElement.dataset.theme
    } else {
      document.documentElement.dataset.theme = theme
    }
    try {
      localStorage.setItem('po-theme', theme)
    } catch {
      /* Theme still applies for this visit. */
    }
  }, [theme])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % profile.roles.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const id = window.location.hash.replace('#', '')
    if (!id || id.startsWith('project/') || isBlogPath(path)) return undefined
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [path])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCmdOpen(true)
      }
      if (event.key === 'Escape') {
        setCmdOpen(false)
        setActiveProject(null)
        setMenuOpen(false)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen || cmdOpen || activeProject ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen, cmdOpen, activeProject])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  const visibleProjects = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return projects.filter((project) => {
      const matchesDomain = domain === 'All' || project.domain === domain
      const haystack = `${project.name} ${project.summary} ${project.stack.join(' ')} ${project.domain}`.toLowerCase()
      return matchesDomain && (!needle || haystack.includes(needle))
    })
  }, [domain, query])

  const featured = visibleProjects.filter((project) => project.featured).slice(0, 3)
  const skillGroups = ['All', ...new Set(skills.map((skill) => skill.group))]
  const visibleSkills = skills.filter((skill) => skillGroup === 'All' || skill.group === skillGroup)

  const commands = [
    ...drawerItems.map((item) => ({ label: item.label, href: item.href })),
    ...projects.map((project) => ({
      label: project.privateRepo ? `${project.name} · Private repo` : project.name,
      action: () => setActiveProject(project),
    })),
    { label: 'WhatsApp', href: links.whatsapp, external: true },
    { label: 'Email', href: links.email },
    { label: 'Instagram', href: links.instagram, external: true },
    { label: 'LinkedIn', href: links.linkedin, external: true },
    { label: 'X', href: links.x, external: true },
    { label: 'Blog', href: '/blog/' },
    { label: 'GitHub', href: links.github, external: true },
  ].filter((item) => item.label.toLowerCase().includes(cmdQuery.trim().toLowerCase()))

  function cycleTheme() {
    const next = themes[(themes.indexOf(theme) + 1) % themes.length]
    setTheme(next)
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setToast('Email copied')
    } catch {
      setToast(profile.email)
    }
  }

  function sendBrief(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setToast('Add your name, email, and a short brief')
      return
    }
    const body = [
      'Hi Paul,',
      '',
      form.message.trim(),
      '',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
    ].join('\n')
    if (form.channel === 'whatsapp' || form.channel === 'all') {
      window.open(whatsappUrl(body), '_blank', 'noopener,noreferrer')
    }
    if (form.channel === 'email' || form.channel === 'all') {
      window.location.href = mailUrl('Project brief', body)
    }
    setToast('Opening your message')
  }

  function jump(href) {
    setCmdOpen(false)
    setMenuOpen(false)
    if (href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView()
    }
  }

  const blogSlug = blogSlugFromPath(path)
  const onBlog = isBlogPath(path)

  if (onBlog) {
    const post = blogSlug ? getPost(blogSlug) : null
    return (
      <>
        <div className="mesh" aria-hidden="true" />
        <div className="orbs" aria-hidden="true">
          <i className="orb a" />
          <i className="orb b" />
          <i className="orb c" />
        </div>
        <div className="grain" aria-hidden="true" />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="site">
          <header className="nav">
            <div className="nav-inner">
              <a className="brand" href="/">
                <span className="mark">
                  <Photo
                    jpg="/images/paul-osamo-headshot.jpg"
                    webp="/images/paul-osamo-headshot.webp"
                    width={42}
                    height={42}
                  />
                </span>
                <span>
                  Paul Osamo
                  <small>Android & web · Kenya</small>
                </span>
              </a>
              <nav className="nav-links" aria-label="Primary">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
                <a className="nav-cta" href="/#contact">
                  Hire me
                </a>
              </nav>
              <button className="icon-btn" type="button" onClick={cycleTheme} aria-label="Cycle colour theme">
                ◐
              </button>
              <button
                className="icon-btn menu-btn"
                type="button"
                aria-expanded={menuOpen}
                aria-label="Open menu"
                onClick={() => setMenuOpen((open) => !open)}
              >
                ☰
              </button>
            </div>
          </header>
          <div className={`backdrop ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />
          <aside className={`drawer ${menuOpen ? 'open' : ''}`} aria-label="Mobile menu">
            {drawerItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href={links.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={links.email}>Email</a>
          </aside>
          <main id="main">{blogSlug ? <BlogPost post={post} /> : <BlogIndex />}</main>
          <footer className="site-foot wrap">
            <span>Paul Osamo Nyariki · Kenya</span>
            <span>
              <a href="/blog/">Writing</a>
              {' · '}
              <a href="/rss.xml">RSS</a>
              {' · '}
              <a href="/#contact">Contact</a>
            </span>
          </footer>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="mesh" aria-hidden="true" />
      <div className="orbs" aria-hidden="true">
        <i className="orb a" />
        <i className="orb b" />
        <i className="orb c" />
      </div>
      <div className="grain" aria-hidden="true" />

      <a className="skip" href="#main">
        Skip to content
      </a>

      <div className="site">
        <header className="nav">
          <div className="nav-inner">
            <a className="brand" href="/#home">
              <span className="mark">
                <Photo
                  jpg="/images/paul-osamo-headshot.jpg"
                  webp="/images/paul-osamo-headshot.webp"
                  width={42}
                  height={42}
                />
              </span>
              <span>
                Paul Osamo
                <small>Android & web · Kenya</small>
              </span>
            </a>
            <nav className="nav-links" aria-label="Primary">
              {navItems.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
              <a className="nav-cta" href="#contact">
                Hire me
              </a>
            </nav>
            <button className="icon-btn" type="button" onClick={cycleTheme} aria-label="Cycle colour theme">
              ◐
            </button>
            <button className="icon-btn" type="button" onClick={() => setCmdOpen(true)} aria-label="Open command palette ⌘K">
              ⌘K
            </button>
            <button
              className="icon-btn menu-btn"
              type="button"
              aria-expanded={menuOpen}
              aria-label="Open menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              ☰
            </button>
          </div>
        </header>

        <div className={`backdrop ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />
        <aside className={`drawer ${menuOpen ? 'open' : ''}`} aria-label="Mobile menu">
          {drawerItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href={links.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={links.email}>Email</a>
        </aside>

        <main id="main">
          <section className="hero wrap" id="home">
            <div>
              <div className="hero-intro">
                <figure className="hero-photo">
                  <Photo
                    jpg="/images/paul-osamo-headshot.jpg"
                    webp="/images/paul-osamo-headshot.webp"
                    width={800}
                    height={800}
                  />
                </figure>
                <div>
                  <div className="kicker">
                    <i className="pulse" />
                    {profile.location}
                  </div>
                  <h1>
                    Paul <span>Nyariki</span>
                  </h1>
                  <p className="aka">also known as Paul Osamo</p>
                  <div className="role-line">{profile.roles[roleIndex]}</div>
                  <p className="lede">{profile.headline}</p>
                </div>
              </div>
              <div className="hero-actions">
                <a className="btn primary" href="#work">
                  See the work
                </a>
                <a className="btn ghost" href="#contact">
                  Start a project
                </a>
                <a className="btn ghost" href="#resume">
                  Open resume
                </a>
              </div>
              <div className="meta-row">
                <a href={links.email}>{profile.email}</a>
                <a href={links.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp {profile.phoneDisplay}
                </a>
                <a href={links.github} target="_blank" rel="noreferrer">
                  github.com/paulosamo
                </a>
                <span>Kenya</span>
              </div>
              <SocialRow />
            </div>

            <div className="hero-card studio">
              <div className="studio-top">
                <span className="kicker">
                  <i className="pulse" />
                  {profile.legalName}
                </span>
                <span>Kenya</span>
              </div>
              <div className="mosaic">
                {projects.slice(0, 4).map((project) => (
                  <button
                    key={project.id}
                    className={`tile art-${project.art}`}
                    type="button"
                    onClick={() => setActiveProject(project)}
                  >
                    {project.name}
                  </button>
                ))}
              </div>
              <div className="glass">
                <strong>Android, web, and security-minded builds.</strong>
                <p>Public projects you can open, plus PAULOSA Technologies for cybersecurity and IT work in Kenya.</p>
              </div>
            </div>
          </section>

          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[...marquee, ...marquee].map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          </div>

          <section className="wrap" id="people">
            <div className="sec-head">
              <div>
                <div className="eyebrow">Who it’s for</div>
                <h2>Built around real projects</h2>
                <p>School, health, local business, and event work from the public repositories.</p>
              </div>
            </div>
            <div className="bento people-grid">
              {audiences.map((item) => (
                <article className="service" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="wrap" id="about">
            <div className="sec-head">
              <div>
                <div className="eyebrow">About</div>
                <h2>Building useful software from Kenya</h2>
              </div>
            </div>
            <div className="about-grid">
              <div className="about-panel">
                <figure className="about-photo">
                  <Photo
                    jpg="/images/paul-osamo-portrait.jpg"
                    webp="/images/paul-osamo-portrait.webp"
                    width={800}
                    height={1000}
                  />
                </figure>
                <div className="flag" aria-hidden="true" />
                <h3>Paul Nyariki, known online as Paul Osamo</h3>
                <p className="lede about-lede">
                  Based in Kenya, between the Rift Valley and Nairobi. Android and web developer, with a focus on AI and cybersecurity.
                </p>
                <div className="tags">
                  <span className="tag">Android</span>
                  <span className="tag">Web</span>
                  <span className="tag">Django</span>
                  <span className="tag">Security</span>
                  <span className="tag">AI</span>
                </div>
              </div>
              <div className="about-copy">
                <p>
                  I am Paul Nyariki, also known as Paul Osamo. I work as an Android and web developer in Kenya, and I spend a lot of time on AI and cybersecurity.
                </p>
                <p>
                  I founded PAULOSA Technologies Ltd, a Kenyan company for cybersecurity, data protection, and IT and digital solutions. The company tagline is “Securing Kenya’s Digital Future.”
                </p>
                <p>
                  I post about cybersecurity awareness, ethical hacking, InfoSec, AI, coding, and innovation, and I like connecting with other developers.
                </p>
              </div>
            </div>
          </section>

          <section className="wrap" id="work">
            <div className="sec-head">
              <div>
                <div className="eyebrow">Selected work</div>
                <h2>Products you can open and judge</h2>
                <p>Filter by type, or search by name and stack. Each project links to the repository or live site.</p>
              </div>
              <input
                className="search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, stack, or type…"
                aria-label="Search projects"
              />
            </div>

            {featured.length > 0 ? (
              <div className="featured">
                {featured.map((project) => (
                  <button
                    key={project.id}
                    className="feature"
                    type="button"
                    onClick={() => setActiveProject(project)}
                  >
                    <div className={`thumb art-${project.art}`} />
                    <div>
                      <div className="eyebrow">{project.domain}</div>
                      <h3>{project.name}</h3>
                      <p>{project.summary}</p>
                      {project.privateRepo ? <span className="private-badge">Private repo</span> : null}
                    </div>
                  </button>
                ))}
              </div>
            ) : null}

            <div className="filters" role="toolbar" aria-label="Filter projects">
              {domains.map((item) => (
                <button
                  key={item}
                  className={`chip ${domain === item ? 'active' : ''}`}
                  type="button"
                  onClick={() => setDomain(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="grid">
              {visibleProjects.map((project) => (
                <article className="card" key={project.id}>
                  <button className={`thumb art-${project.art}`} type="button" onClick={() => setActiveProject(project)} aria-label={`Open ${project.name}`} />
                  <div className="card-body">
                    <div className="eyebrow">{project.kicker}</div>
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>
                    <div className="tags">
                      {project.stack.map((item) => (
                        <span className="tag" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="card-foot">
                      <button className="ask" type="button" onClick={() => setActiveProject(project)}>
                        Details
                      </button>
                      {project.privateRepo ? (
                        <span className="private-badge">Private repo</span>
                      ) : (
                        <span>{project.live ? 'Live demo' : 'Repository'}</span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {visibleProjects.length === 0 ? (
              <p className="empty">No project matches that filter. Clear search or pick another type.</p>
            ) : null}
          </section>

          <section className="wrap" id="blog">
            <div className="sec-head">
              <div>
                <div className="eyebrow">Writing</div>
                <h2>Latest notes</h2>
                <p>Practical writing on Android, GitHub hygiene, and security for small teams in Kenya.</p>
              </div>
              <a className="btn ghost" href="/blog/">
                All articles
              </a>
            </div>
            <BlogCards items={posts} />
          </section>

          <section className="wrap" id="skills">
            <div className="sec-head">
              <div>
                <div className="eyebrow">Stack</div>
                <h2>What I build with</h2>
                <p>Skills drawn from the public repositories and bio. Pick a group to narrow the list.</p>
              </div>
            </div>
            <div className="skills-layout">
              <div className="skill-groups">
                {skillGroups.map((group) => (
                  <button
                    key={group}
                    className={`chip ${skillGroup === group ? 'active' : ''}`}
                    type="button"
                    onClick={() => setSkillGroup(group)}
                  >
                    {group}
                  </button>
                ))}
              </div>
              <div className="skill-list">
                {visibleSkills.map((skill) => (
                  <article className="skill" key={skill.title}>
                    <div>
                      <h3>{skill.title}</h3>
                      <p>{skill.detail}</p>
                      <div className="tags">
                        {skill.tags.map((tag) => (
                          <span className="tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="wrap" id="company">
            <div className="about-panel company-panel">
              <div className="eyebrow">PAULOSA Technologies Ltd</div>
              <h2>Securing Kenya’s Digital Future.</h2>
              <p>
                I founded PAULOSA Technologies Ltd, a Kenyan cybersecurity, data protection, and IT and digital solutions company.
              </p>
              <a className="btn primary" href={links.company} target="_blank" rel="noreferrer">
                Open company site
              </a>
            </div>
          </section>

          <section className="wrap" id="faq">
            <div className="sec-head">
              <div>
                <div className="eyebrow">FAQ</div>
                <h2>Straight answers</h2>
              </div>
            </div>
            <div className="faq">
              {faqs.map((item, index) => (
                <article className={`faq-item about-panel ${openFaq === index ? 'open' : ''}`} key={item.q}>
                  <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                    {item.q}
                    <span>{openFaq === index ? '–' : '+'}</span>
                  </button>
                  <p className="a">{item.a}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="wrap" id="resume">
            <div className="sec-head">
              <div>
                <div className="eyebrow">Resume</div>
                <h2>A short profile</h2>
              </div>
            </div>
            <article className="resume">
              <p className="resume-name">Paul Nyariki</p>
              <p>Also known as Paul Osamo · Kenya · Rift Valley / Nairobi</p>
              <h2>Headline</h2>
              <p>{profile.headline}</p>
              <h2>Work</h2>
              <p>Founder, PAULOSA Technologies Ltd</p>
              <h2>Skills</h2>
              <p>Android and Kotlin, web development, Python and Django, cybersecurity, and AI.</p>
              <h2>Contact</h2>
              <p>
                {profile.email} · {profile.phoneDisplay}
              </p>
              <button className="btn primary print-btn" type="button" onClick={() => window.print()}>
                Print / save PDF
              </button>
            </article>
          </section>

          <section className="wrap" id="contact">
            <div className="sec-head">
              <div>
                <div className="eyebrow">Contact</div>
                <h2>Tell me what you need built</h2>
                <p>Share a short brief and choose WhatsApp, email, or both. Nothing is stored on this site.</p>
              </div>
            </div>
            <div className="contact-grid">
              <aside className="about-panel">
                <h3>Paul Osamo Nyariki</h3>
                <p>Android and web developer · Kenya</p>
                <p className="direct-lines">
                  <a href={links.email}>{profile.email}</a>
                  <br />
                  <a href={links.phone}>{profile.phoneDisplay}</a>
                </p>
                <div className="copy-row">
                  <a className="btn wa" href={links.whatsapp} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                  <a className="btn ghost" href={links.email}>
                    Email
                  </a>
                  <a className="btn ghost" href={links.phone}>
                    Call
                  </a>
                  <button className="btn ghost" type="button" onClick={copyEmail}>
                    Copy email
                  </button>
                  <a className="btn ghost" href={links.instagram} target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                  <a className="btn ghost" href={links.x} target="_blank" rel="noreferrer">
                    X
                  </a>
                  <a className="btn ghost" href={links.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                  <a className="btn ghost" href={links.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </div>
                <SocialRow />
              </aside>
              <form className="form" onSubmit={sendBrief}>
                <label>
                  Name
                  <input
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    autoComplete="name"
                    required
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    autoComplete="email"
                    required
                  />
                </label>
                <label>
                  Brief
                  <textarea
                    rows="5"
                    value={form.message}
                    onChange={(event) => setForm({ ...form, message: event.target.value })}
                    required
                  />
                </label>
                <fieldset className="channels">
                  <legend>Send with</legend>
                  <div className="channel-row">
                    {['whatsapp', 'email', 'all'].map((channel) => (
                      <label className="channel" key={channel}>
                        <input
                          type="radio"
                          name="channel"
                          checked={form.channel === channel}
                          onChange={() => setForm({ ...form, channel })}
                        />
                        {channel === 'all' ? 'Both' : channel === 'whatsapp' ? 'WhatsApp' : 'Email'}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <button className="btn primary" type="submit">
                  Send brief
                </button>
              </form>
            </div>
          </section>
        </main>

        <footer className="site-foot wrap">
          <span>Paul Osamo Nyariki · Kenya</span>
          <span>
            <a href={links.email}>{profile.email}</a>
            {' · '}
            <a href={links.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            {' · '}
            <a href={links.phone}>{profile.phoneDisplay}</a>
            {' · '}
            <a href={links.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            {' · '}
            <a href={links.x} target="_blank" rel="noreferrer">
              X
            </a>
            {' · '}
            <a href={links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            {' · '}
            <a href={links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </span>
          <SocialRow className="socials footer-socials" />
        </footer>
      </div>

      <div className={`reach ${showTop ? 'show' : ''}`}>
        <a className="btn wa" href={links.whatsapp} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
        <a className="btn ghost" href={links.email}>
          Email
        </a>
      </div>

      <button
        className={`top-btn ${showTop ? 'show' : ''}`}
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>

      {activeProject ? (
        <div className="overlay open" role="dialog" aria-modal="true" aria-labelledby="project-title">
          <article className="case">
            <button className="btn ghost case-close" type="button" onClick={() => setActiveProject(null)}>
              Close
            </button>
            <div className={`thumb case-thumb art-${activeProject.art}`} />
            <div className="eyebrow">{activeProject.domain}</div>
            <h2 id="project-title">{activeProject.name}</h2>
            <p>{activeProject.summary}</p>
            <div className="tags">
              {activeProject.stack.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <div className="hero-actions">
              {activeProject.privateRepo ? <span className="private-badge">Private repo</span> : null}
              {activeProject.repo ? (
                <a className="btn ghost" href={activeProject.repo} target="_blank" rel="noreferrer">
                  Repository
                </a>
              ) : null}
              {activeProject.live ? (
                <a className="btn primary" href={activeProject.live} target="_blank" rel="noreferrer">
                  Live demo
                </a>
              ) : null}
            </div>
          </article>
        </div>
      ) : null}

      {cmdOpen ? (
        <div className="cmd open" onClick={() => setCmdOpen(false)}>
          <div className="cmd-box" onClick={(event) => event.stopPropagation()}>
            <input
              autoFocus
              value={cmdQuery}
              onChange={(event) => setCmdQuery(event.target.value)}
              placeholder="Jump to a section or project"
              aria-label="Command palette"
            />
            <div className="cmd-list">
              {commands.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    if (item.action) {
                      setCmdOpen(false)
                      item.action()
                    } else if (item.external) {
                      window.open(item.href, '_blank', 'noopener,noreferrer')
                      setCmdOpen(false)
                    } else if (item.href.startsWith('#')) {
                      jump(item.href)
                    } else {
                      window.location.href = item.href
                    }
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {toast ? (
        <div className="toast" role="status">
          <i>{toast}</i>
        </div>
      ) : null}
    </>
  )
}
