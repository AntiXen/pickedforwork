import Link from "next/link";
import type { ReactNode } from "react";
import { hubs, hubBySlug, formats, site } from "@/site.config";
import { formatDate, postUrl, type PostMeta, type VerdictRow, type Source, type Faq } from "@/lib/content";
import { Cover } from "./Cover";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${site.name} home`}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="1" y="1" width="30" height="30" rx="7" fill="#0E5941" />
        <path d="M8.5 16.5l5 5 10-11" fill="none" stroke="#FAF7F1" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="25" cy="7" r="3" fill="#C07A1A" />
      </svg>
      <span>
        Picked<b>For</b>Work
      </span>
    </Link>
  );
}

export function Header({ activeHub }: { activeHub?: string }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap">
          <Logo />
          <nav className="nav" aria-label="Site">
            <Link href="/how-we-pick/">How we pick</Link>
            <Link href="/about/">About</Link>
            <Link href="/contact/">Contact</Link>
          </nav>
        </div>
      </header>
      <nav className="hub-strip" aria-label="Topics">
        <div className="wrap">
          {hubs.map((h) => (
            <Link
              key={h.slug}
              href={`/${h.slug}/`}
              style={{ ["--chip" as string]: h.accent }}
              aria-current={activeHub === h.slug ? "page" : undefined}
            >
              {h.short}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo">
              <span>
                Picked<b>For</b>Work
              </span>
            </Link>
            <p style={{ maxWidth: "38ch", marginTop: 12 }}>{site.description}</p>
          </div>
          <div>
            <h2>Topics</h2>
            <ul>
              {hubs.map((h) => (
                <li key={h.slug}>
                  <Link href={`/${h.slug}/`}>{h.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>The site</h2>
            <ul>
              <li><Link href="/about/">About</Link></li>
              <li><Link href="/how-we-pick/">How we pick tools</Link></li>
              <li><Link href={`/author/${site.author.slug}/`}>Our editor</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
              <li><Link href="/affiliate-disclosure/">Affiliate disclosure</Link></li>
              <li><Link href="/privacy-policy/">Privacy policy</Link></li>
              <li><Link href="/terms/">Terms of use</Link></li>
            </ul>
          </div>
        </div>
        <p className="fineprint">
          © {year} {site.name}. Prices and plans change often; every price on this site carries the date it was checked. Some links may earn us a commission at no cost to you, and that never decides a verdict.
        </p>
      </div>
    </footer>
  );
}

export function HubChip({ hub }: { hub: string }) {
  const h = hubBySlug(hub);
  if (!h) return null;
  return (
    <Link href={`/${h.slug}/`} className="chip" style={{ ["--chip" as string]: h.accent }}>
      {h.short}
    </Link>
  );
}

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="card">
      <Link href={postUrl(post)} aria-label={post.title}>
        <Cover post={post} sizes="(max-width: 560px) 100vw, 360px" />
      </Link>
      <div className="meta">
        <HubChip hub={post.hub} />
        <span>{formats[post.format]}</span>
      </div>
      <Link href={postUrl(post)}>
        <h3>{post.title}</h3>
      </Link>
      <p>{post.description}</p>
      <div className="meta">
        <span>{formatDate(post.updatedAt ?? post.publishedAt)}</span>
        <span>{post.readingMinutes} min read</span>
      </div>
    </article>
  );
}

export function VerdictTable({ rows, intro, checkedOn }: { rows: VerdictRow[]; intro?: string; checkedOn?: string }) {
  return (
    <section className="verdict" aria-labelledby="verdict">
      <div className="verdict-head">
        <h2 id="verdict">The short answer</h2>
        {checkedOn && <span className="checked">Prices checked {formatDate(checkedOn)}</span>}
      </div>
      {intro && <p className="verdict-intro">{intro}</p>}
      <div className="table-scroll">
        <table>
          <colgroup>
            <col className="c-tool" />
            <col className="c-best" />
            <col className="c-price" />
            <col className="c-note" />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">Tool</th>
              <th scope="col">Best for</th>
              <th scope="col">Price</th>
              <th scope="col">Worth knowing</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.tool}>
                <td className="tool">
                  {r.url ? (
                    <a href={r.url} rel="nofollow noopener" target="_blank">
                      {r.tool}
                    </a>
                  ) : (
                    r.tool
                  )}
                  {r.pick && <span className="pick-badge">Our pick</span>}
                </td>
                <td data-label="Best for">{r.bestFor}</td>
                <td data-label="Price" className="price">{r.price}</td>
                <td data-label="Worth knowing">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function Sources({ items }: { items: Source[] }) {
  return (
    <section className="sources" aria-labelledby="sources">
      <h2 id="sources">Sources</h2>
      <ol>
        {items.map((s) => (
          <li key={s.url}>
            <a href={s.url} rel="nofollow noopener" target="_blank">
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <section className="faq" aria-labelledby="faq">
      <h2 id="faq">Questions people ask</h2>
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </section>
  );
}

export function AuthorBox() {
  const a = site.author;
  return (
    <aside className="author-box" aria-label="About the author">
      <div className="avatar" aria-hidden="true">
        {a.name.charAt(0)}
      </div>
      <div>
        <h2>
          <Link href={`/author/${a.slug}/`}>{a.name}</Link>, {a.role.toLowerCase()}
        </h2>
        <p>{a.bio}</p>
      </div>
    </aside>
  );
}

export function Callout({ title, tone, children }: { title?: string; tone?: "warn"; children: ReactNode }) {
  return (
    <div className={`callout${tone === "warn" ? " warn" : ""}`}>
      {title && <strong className="callout-title">{title}</strong>}
      {children}
    </div>
  );
}

export function Prompt({ children }: { children: ReactNode }) {
  return <div className="prompt">{children}</div>;
}

export function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
