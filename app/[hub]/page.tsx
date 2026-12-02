import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header, Footer, HubChip, JsonLd } from "@/components/ui";
import { Cover } from "@/components/Cover";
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
  const posts = getPostsByHub(h.slug).sort((a, b) =>
    a.format === "pillar" ? -1 : b.format === "pillar" ? 1 : a.publishedAt < b.publishedAt ? 1 : -1,
  );

  return (
    <>
      <Header activeHub={h.slug} />
      <main id="main" style={{ ["--chip" as string]: h.accent }}>
        <section className="wrap hub-hero">
          <p className="crumbs" style={{ paddingTop: 0 }}>
            <Link href="/">Home</Link> / {h.short}
          </p>
          <h1>{h.name}</h1>
          <p>{h.intro}</p>
        </section>
        <section className="wrap hub-body" aria-label={`${h.name} guides`}>
          {posts.length === 0 ? (
            <p>Guides for this topic are being checked now.</p>
          ) : (
            <ul className="row-list">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={postUrl(p)}>
                    <Cover post={p} sizes="200px" />
                    <div>
                      <span className="eyebrow">{formats[p.format]}</span>
                      <h2>{p.title}</h2>
                      <p>{p.description}</p>
                      <div className="meta">
                        <span>Updated {formatDate(p.updatedAt ?? p.publishedAt)}</span>
                        <span>{p.readingMinutes} min read</span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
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
