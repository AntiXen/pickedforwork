import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarCheck, Scale, RefreshCw } from "lucide-react";
import { Header, Footer, PostCard, HubChip, HubBlock, JsonLd } from "@/components/ui";
import { Cover } from "@/components/Cover";
import { ToolFinder, type FinderJob } from "@/components/ToolFinder";
import { getAllPosts, getPostsByHub, postUrl, formatDate } from "@/lib/content";
import { hubs, site, formats } from "@/site.config";

export default function Home() {
  const posts = getAllPosts();
  const lead = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== lead);
  const latest = rest.slice(0, rest.length >= 3 ? Math.min(6, rest.length - (rest.length % 3)) : rest.length);
  const lastChecked = posts.map((p) => p.pricesCheckedOn ?? p.publishedAt).sort().at(-1);
  const pick = lead?.verdict?.find((v) => v.pick);
  const leadHub = hubs.find((h) => h.slug === lead?.hub);

  const jobs: FinderJob[] = hubs
    .map((h) => ({
      hub: h.slug,
      job: h.job,
      accent: h.accent,
      ink: h.ink,
      tasks: getPostsByHub(h.slug)
        .filter((p) => p.finder)
        .map((p) => ({ ...p.finder!, href: postUrl(p) })),
    }))
    .filter((j) => j.tasks.length > 0);

  return (
    <>
      <Header />
      <main id="main">
        <section className="hero" id="tools">
          <div className="wrap hero-grid">
            <div>
              <span className="eyebrow eyebrow-pill">
                <BadgeCheck size={14} aria-hidden="true" /> Prices checked {formatDate(lastChecked)}
              </span>
              <h1>
                Tell us your job.
                <br />
                <span className="hl">We'll tell you the tool.</span>
              </h1>
              <p className="hero-sub">
                Dated, sourced comparisons of AI tools for realtors, accountants, teachers, developers, small businesses and
                teams that live on calls. Every guide ends with one clear pick.
              </p>
              <ToolFinder jobs={jobs} />
            </div>

            {lead && (
              <Link href={postUrl(lead)} className="hero-feature" aria-label={lead.title}>
                <Cover post={lead} priority sizes="(max-width: 900px) 100vw, 460px" />
                <div className="hero-feature-body">
                  <div className="meta">
                    <span className="format">{formats[lead.format]}</span>
                  </div>
                  <h2>{lead.title}</h2>
                  {pick && leadHub && (
                    <div className="mini-pick" style={{ ["--block" as string]: leadHub.accent, ["--block-ink" as string]: leadHub.ink }}>
                      <span>Our pick</span>
                      <strong>{pick.tool}</strong>
                      <ArrowRight size={16} aria-hidden="true" />
                    </div>
                  )}
                </div>
              </Link>
            )}
          </div>
        </section>

        <section className="trust">
          <div className="wrap trust-row">
            <div>
              <CalendarCheck size={20} aria-hidden="true" />
              <span>
                <strong>Every price dated</strong> and linked to the vendor's own page
              </span>
            </div>
            <div>
              <Scale size={20} aria-hidden="true" />
              <span>
                <strong>One verdict per guide</strong> for a named kind of reader
              </span>
            </div>
            <div>
              <RefreshCw size={20} aria-hidden="true" />
              <span>
                <strong>Re-checked regularly</strong> because plans change every few months
              </span>
            </div>
          </div>
        </section>

        <section className="wrap section" aria-labelledby="by-job">
          <div className="section-head">
            <h2 id="by-job">Browse by job</h2>
            <span className="section-note">{posts.length} guides so far, more every week</span>
          </div>
          <div className="hub-blocks">
            {hubs.map((h, i) => (
              <HubBlock key={h.slug} slug={h.slug} count={getPostsByHub(h.slug).length} index={i} />
            ))}
          </div>
        </section>

        {latest.length > 0 && (
          <section className="wrap section" aria-labelledby="latest">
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

        <section className="wrap section" aria-labelledby="how">
          <div className="method">
            <div className="method-intro">
              <h2 id="how">How every guide is made</h2>
              <p>No sponsored rankings, no 50-tool lists. Four steps, every time.</p>
              <Link href="/how-we-pick/" className="btn btn-dark">
                Read our method <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <ol className="method-steps">
              <li style={{ ["--block" as string]: "#FFD23F", ["--block-ink" as string]: "#2B2100" }}>
                <strong>Start from a real task</strong>
                <span>One job, like writing a listing or chasing an invoice, before any tools.</span>
              </li>
              <li style={{ ["--block" as string]: "#2F6BFF", ["--block-ink" as string]: "#FFFFFF" }}>
                <strong>Check the vendor</strong>
                <span>Prices and limits come from each vendor's own pricing page, with the date.</span>
              </li>
              <li style={{ ["--block" as string]: "#FF8FB1", ["--block-ink" as string]: "#3A0A1C" }}>
                <strong>Pick for a named reader</strong>
                <span>"If you're a solo agent, choose this." Never a list without a conclusion.</span>
              </li>
              <li style={{ ["--block" as string]: "#C6F432", ["--block-ink" as string]: "#1B1464" }}>
                <strong>Re-check and re-date</strong>
                <span>When a plan changes, the guide and its date change too.</span>
              </li>
            </ol>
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
          publisher: { "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/logo.png` },
        }}
      />
    </>
  );
}
