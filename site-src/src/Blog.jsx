import { posts, postPath } from './posts.js'

function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-KE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function BlogCards({ items = posts, headingLevel = 'h3' }) {
  const Heading = headingLevel
  return (
    <div className="blog-grid">
      {items.map((post) => (
        <article className="blog-card" key={post.slug}>
          <div className="eyebrow">{formatDate(post.date)}</div>
          <Heading>
            <a href={postPath(post.slug)}>{post.title}</a>
          </Heading>
          <p>{post.description}</p>
          <div className="tags">
            {post.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <a className="blog-more" href={postPath(post.slug)}>
            Read article
          </a>
        </article>
      ))}
    </div>
  )
}

export function BlogIndex() {
  return (
    <section className="wrap blog-page" id="blog">
      <div className="sec-head">
        <div>
          <div className="eyebrow">Writing</div>
          <h1>Notes on code, Android, and practical security</h1>
          <p>
            Short articles from my own projects and from the security habits I want more Kenyan teams to keep.
            {' '}
            <a href="/rss.xml">RSS feed</a>
          </p>
        </div>
      </div>
      <BlogCards headingLevel="h2" />
    </section>
  )
}

function Inline({ text }) {
  const parts = String(text).split(/(`[^`]+`)/g)
  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return <code key={index}>{part.slice(1, -1)}</code>
    }
    return part
  })
}

function Block({ block }) {
  if (block.type === 'h2') return <h2>{block.text}</h2>
  if (block.type === 'pre') {
    return (
      <pre>
        <code>{block.text}</code>
      </pre>
    )
  }
  if (block.type === 'ul') {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>
            <Inline text={item} />
          </li>
        ))}
      </ul>
    )
  }
  if (block.type === 'ol') {
    return (
      <ol>
        {block.items.map((item) => (
          <li key={item}>
            <Inline text={item} />
          </li>
        ))}
      </ol>
    )
  }
  if (block.type === 'links') {
    return (
      <p className="blog-links">
        {block.items.map((item, index) => (
          <span key={item.href}>
            {index > 0 ? ' · ' : null}
            <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined}>
              {item.label}
            </a>
          </span>
        ))}
      </p>
    )
  }
  return (
    <p>
      <Inline text={block.text} />
    </p>
  )
}

export function BlogPost({ post }) {
  if (!post) {
    return (
      <section className="wrap blog-page">
        <h1>Article not found</h1>
        <p>
          <a href="/blog/">Back to the blog</a>
        </p>
      </section>
    )
  }

  return (
    <article className="wrap blog-page blog-post">
      <p className="blog-kicker">
        <a href="/blog/">Writing</a>
        <span>{formatDate(post.date)}</span>
      </p>
      <h1>{post.title}</h1>
      <p className="lede">{post.description}</p>
      <div className="tags">
        {post.tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <div className="blog-body">
        {post.body.map((block, index) => (
          <Block block={block} key={`${post.slug}-${index}`} />
        ))}
      </div>
      <p className="blog-byline">
        Written by Paul Nyariki, also known as Paul Osamo. Android and web developer in Kenya, founder of PAULOSA Technologies Ltd.
      </p>
    </article>
  )
}
