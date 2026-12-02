import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header, Footer, PostCard, JsonLd } from "@/components/ui";
import { Cover } from "@/components/Cover";
import { HubIcon } from "@/components/HubIcon";
import { getPostsByHub, postUrl, formatDate } from "@/lib/content";
import { hubs, hubBySlug, formats, site } from "@/site.config";

export const dynamicParams = false;

export function generateStaticParams() {
  return hubs.map((h) => ({ hub: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ hub: string }> }): Promise<Metadata> {
  const { hub } = await params;
  const h = hubBySlug(hub);
  if (!h) return {};
  return {
    title: `Best ${h.name} (${new Date().getFullYear()}): compared and priced`,
    description: h.intro,
    alternates: { canonical: `/${h.slug}/` },
    openGraph: { title: h.name, description: h.intro, url: `/${h.slug}/` },
  };
}

export default async function HubPage({ params }: { params: Promise<{ hub: string }> }) {
  const { hub } = await params;
  const h = hubBySlug(hub);
  if (!h) notFound();
  const posts = getPostsByHub(h.slug);
  const pillar = posts.find((p) => p.format === "pillar");
  const rest = posts.filter((p) => p !== pillar);
  const pick = pillar?.verdict?.find((v) => v.pick);

  return (
    <>
      <Header activeHub={h.slug} />
      <main id="main">
        <section className="hub-hero" style={{ ["--block" as string]: h.accent, ["--block-ink" as string]: h.ink }}>
          <div className="wrap hub-hero-grid">
            <div>
              <p className="crumbs">
                <Link href="/">Home</Link> / {h.short}
              </p>
              <span className="hub-hero-icon">
                <HubIcon name={h.icon} size={30} />
              </span>
              <h1>{h.name}</h1>
              <p className="hub-hero-intro">{h.intro}</p>
            </div>
            {pillar && (
              <Link href={postUrl(pillar)} className="hub-hero-card">
                <span className="eyebrow">Start here</span>
                <strong>{pillar.title}</strong>
                {pick && (
                  <span className="hub-hero-pick">
                    Our pick: <b>{pick.tool}</b>
                  </span>
                )}
                <span className="meta meta-quiet">
                  Prices checked {formatDate(pillar.pricesCheckedOn ?? pillar.publishedAt)} · {pillar.readingMinutes} min read
                </span>
              </Link>
            )}
          </div>
        </section>

        <section className="wrap section" aria-label={`${h.name} guides`}>
          {posts.length === 0 ? (
            <div className="empty">
              <h2>Guides for {h.short.toLowerCase()} are on the way</h2>
              <p>We're checking prices and plans now. Meanwhile, browse another job from the menu above.</p>
            </div>
          ) : (
            <>
              <div className="section-head">
                <h2>All {h.short.toLowerCase()} guides</h2>
                <span className="section-note">{posts.length} guides</span>
              </div>
              <div className="card-grid">
                {(pillar ? [pillar, ...rest] : rest).map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </>
          )}
        </section>
      </main>
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: h.name,
          description: h.intro,
          url: `${site.url}/${h.slug}/`,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: site.url },
              { "@type": "ListItem", position: 2, name: h.name, item: `${site.url}/${h.slug}/` },
            ],
          },
        }}
      />
    </>
  );
}
