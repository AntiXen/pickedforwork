import Link from "next/link";
import { Header, Footer, PostCard, HubChip, JsonLd } from "@/components/ui";
import { Cover } from "@/components/Cover";
import { getAllPosts, getPostsByHub, postUrl, formatDate } from "@/lib/content";
import { hubs, site, formats } from "@/site.config";

export default function Home() {
  const posts = getAllPosts();
  const lead = posts.find((p) => p.featured) ?? posts[0];
  const side = posts.filter((p) => p !== lead).slice(0, 4);
  const latest = posts.filter((p) => p !== lead && !side.includes(p)).slice(0, 9);

  return (
    <>
      <Header />
      <main id="main">
        <section className="masthead">
          <div className="wrap">
            <span className="eyebrow">AI tools, one job at a time</span>
            <h1>Which AI tool should someone in your job use for this task?</h1>
            <p>
              {site.name} compares AI tools for realtors, accountants, teachers, developers, small business owners and
              meeting-heavy teams. Each guide ends with a clear pick for a named kind of reader.
            </p>
            <ul className="promise">
              <li>Every price dated and sourced</li>
              <li>A verdict at the top of every guide</li>
              <li>No paid placements in verdicts</li>
            </ul>
          </div>
        </section>

        {lead && (
          <section className="wrap front" aria-label="Featured">
            <article className="lead-story">
              <Link href={postUrl(lead)}>
                <Cover post={lead} priority sizes="(max-width: 900px) 100vw, 680px" />
                <div className="meta" style={{ marginTop: 16 }}>
                  <span className="eyebrow">{formats[lead.format]}</span>
                </div>
                <h2>{lead.title}</h2>
                <p>{lead.description}</p>
              </Link>
              <div className="meta">
                <HubChip hub={lead.hub} />
                <span>Updated {formatDate(lead.updatedAt ?? lead.publishedAt)}</span>
                <span>{lead.readingMinutes} min read</span>
              </div>
            </article>
            <div className="side-list">
              <h2>Just checked</h2>
              <ol>
                {side.map((p) => (
                  <li key={p.slug}>
                    <HubChip hub={p.hub} />
                    <Link href={postUrl(p)} className="side-title">{p.title}</Link>
                    <div className="meta" style={{ marginTop: 6 }}>
                      <span>{formats[p.format]}</span>
                      <span>{formatDate(p.updatedAt ?? p.publishedAt)}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        <section className="wrap hub-index" aria-labelledby="by-job">
          <div className="section-head">
            <h2 id="by-job">Find tools by job</h2>
          </div>
          <div className="hub-grid">
            {hubs.map((h, i) => (
              <Link key={h.slug} href={`/${h.slug}/`} className="hub-tile" style={{ ["--chip" as string]: h.accent }}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{h.name}</h3>
                <p>{h.audience}</p>
                <span className="count">{getPostsByHub(h.slug).length} guides →</span>
              </Link>
            ))}
          </div>
        </section>

        {latest.length > 0 && (
          <section className="wrap latest" aria-labelledby="latest">
            <div className="section-head">
              <h2 id="latest">Latest guides</h2>
            </div>
            <div className="card-grid">
              {latest.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}

        <section className="how" aria-labelledby="how">
          <div className="wrap">
            <div className="section-head">
              <h2 id="how">How every guide is made</h2>
              <Link href="/how-we-pick/">Our full method</Link>
            </div>
            <div className="how-grid">
              <div>
                <h3>Start from a real task</h3>
                <p>We pick one job, like writing an MLS listing or chasing an unpaid invoice, before we pick any tools.</p>
              </div>
              <div>
                <h3>Check the vendor, not a roundup</h3>
                <p>Prices, limits and plan names come from each vendor's own pricing page, with the date we checked.</p>
              </div>
              <div>
                <h3>Say who should buy what</h3>
                <p>Every guide ends with a pick for a named reader, not a list of 20 tools with no conclusion.</p>
              </div>
              <div>
                <h3>Come back and re-check</h3>
                <p>Tools change their plans every few months. We re-check guides and update the date when we do.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: site.url,
          description: site.description,
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
    </>
  );
}
