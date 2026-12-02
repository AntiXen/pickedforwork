import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Search } from "lucide-react";
import { hubs, hubBySlug, formats, site } from "@/site.config";
import { formatDate, postUrl, type PostMeta, type Source, type Faq } from "@/lib/content";
import { Cover } from "./Cover";
import { Logo } from "./Logo";
import { HubIcon } from "./HubIcon";

export function Header({ activeHub }: { activeHub?: string }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap header-row">
          <Logo />
          <nav className="nav" aria-label="Site">
            <Link href="/#tools">Find a tool</Link>
            <Link href="/how-we-pick/">How we pick</Link>
            <Link href="/about/">About</Link>
          </nav>
        </div>
        <nav className="hub-strip" aria-label="Topics">
          <div className="wrap">
            {hubs.map((h) => (
              <Link
                key={h.slug}
                href={`/${h.slug}/`}
                className="hub-pill"
                style={{ ["--block" as string]: h.accent, ["--block-ink" as string]: h.ink }}
                aria-current={activeHub === h.slug ? "page" : undefined}
              >
                <span className="hub-dot" aria-hidden="true" />
                {h.short}
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Logo inverted />
            <p className="footer-blurb">{site.description}</p>
          </div>
          <Link href="/#tools" className="footer-cta">
            <Search size={18} aria-hidden="true" /> Find the right tool for your job
          </Link>
        </div>
        <div className="footer-grid">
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
            </ul>
          </div>
          <div>
            <h2>Legal</h2>
            <ul>
              <li><Link href="/affiliate-disclosure/">Affiliate disclosure</Link></li>
              <li><Link href="/privacy-policy/">Privacy policy</Link></li>
              <li><Link href="/terms/">Terms of use</Link></li>
            </ul>
          </div>
        </div>
        <p className="fineprint">
          © {year} {site.name}. Prices change often; every price on this site shows the date it was checked. Some links may earn us a commission at no cost to you. That never decides a verdict.
        </p>
      </div>
    </footer>
  );
}

export function HubChip({ hub }: { hub: string }) {
  const h = hubBySlug(hub);
  if (!h) return null;
  return (
    <Link href={`/${h.slug}/`} className="chip" style={{ ["--block" as string]: h.accent, ["--block-ink" as string]: h.ink }}>
      <HubIcon name={h.icon} size={13} strokeWidth={2.2} />
      {h.short}
    </Link>
  );
}

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="card">
      <Link href={postUrl(post)} className="card-link" aria-label={post.title}>
        <Cover post={post} sizes="(max-width: 560px) 100vw, 360px" />
      </Link>
      <div className="card-body">
        <div className="meta">
          <HubChip hub={post.hub} />
          <span className="format">{formats[post.format]}</span>
        </div>
        <Link href={postUrl(post)} className="card-title">
          <h3>{post.title}</h3>
        </Link>
        <p>{post.description}</p>
        <div className="meta meta-quiet">
          <span>{formatDate(post.updatedAt ?? post.publishedAt)}</span>
          <span>{post.readingMinutes} min read</span>
        </div>
      </div>
    </article>
  );
}

export function HubBlock({ slug, count, index }: { slug: string; count: number; index: number }) {
  const h = hubBySlug(slug)!;
  return (
    <Link
      href={`/${h.slug}/`}
      className={`hub-block${index === 0 ? " wide" : ""}`}
      style={{ ["--block" as string]: h.accent, ["--block-ink" as string]: h.ink }}
    >
      <span className="hub-block-icon">
        <HubIcon name={h.icon} size={26} />
      </span>
      <span className="hub-block-name">{h.name}</span>
      <span className="hub-block-aud">{h.audience}</span>
      <span className="hub-block-count">
        {count > 0 ? `${count} guide${count === 1 ? "" : "s"}` : "Coming soon"} <ArrowRight size={16} aria-hidden="true" />
      </span>
    </Link>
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
          <Link href={`/author/${a.slug}/`}>{a.name}</Link> <span>{a.role}</span>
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
