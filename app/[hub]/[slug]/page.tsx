import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { Header, Footer, VerdictTable, Sources, FaqList, AuthorBox, PostCard, Callout, Prompt, Figure, JsonLd, HubChip } from "@/components/ui";
import { AdSlot, Ad } from "@/components/AdSlot";
import { Cover } from "@/components/Cover";
import { getAllPosts, getPost, getRelated, formatDate } from "@/lib/content";
import { hubBySlug, formats, site } from "@/site.config";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ hub: p.hub, slug: p.slug }));
}

type Params = { params: Promise<{ hub: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { hub, slug } = await params;
  const post = getPost(hub, slug);
  if (!post) return {};
  const url = `/${post.hub}/${post.slug}/`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [site.author.name],
      images: post.cover ? [{ url: post.cover, width: 1600, height: 900, alt: post.coverAlt ?? post.title }] : undefined,
    },
  };
}

// MDX can only use what is listed here.
const Table = (props: React.ComponentProps<"table">) => (
  <div className="table-scroll">
    <table {...props} />
  </div>
);
const components = { Ad, Callout, Prompt, Figure, table: Table };

export default async function PostPage({ params }: Params) {
  const { hub, slug } = await params;
  const post = getPost(hub, slug);
  if (!post) notFound();
  const h = hubBySlug(post.hub)!;
  const related = getRelated(post);
  const url = `${site.url}/${post.hub}/${post.slug}/`;
  const hasAffiliate = post.verdict?.some((v) => v.url?.includes("ref=") || v.url?.includes("via="));

  return (
    <>
      <Header activeHub={post.hub} />
      <main id="main">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href={`/${h.slug}/`}>{h.short}</Link>
          </nav>
          <header className="article-head">
            <div className="meta">
              <HubChip hub={post.hub} />
              <span className="eyebrow">{formats[post.format]}</span>
            </div>
            <h1>{post.title}</h1>
            <p className="dek">{post.description}</p>
            <div className="byline">
              <span>
                By <Link href={`/author/${site.author.slug}/`}>{site.author.name}</Link>
              </span>
              <span>
                {post.updatedAt ? "Updated" : "Published"}{" "}
                <time dateTime={post.updatedAt ?? post.publishedAt}>{formatDate(post.updatedAt ?? post.publishedAt)}</time>
              </span>
              <span>{post.readingMinutes} min read</span>
            </div>
          </header>
          <div className="article-cover">
            <Cover post={post} priority sizes="(max-width: 1000px) 100vw, 1000px" />
          </div>

          <div className="article-layout">
            <article>
              {hasAffiliate && (
                <p className="disclosure">
                  Some links in this guide are affiliate links. If you buy through them we may earn a commission at no
                  extra cost to you. It never changes which tool we pick. <Link href="/affiliate-disclosure/">How this works</Link>.
                </p>
              )}
              {post.verdict && post.verdict.length > 0 && (
                <VerdictTable rows={post.verdict} intro={post.verdictIntro} checkedOn={post.pricesCheckedOn} />
              )}
              <AdSlot />
              <div className="prose">
                <MDXRemote
                  source={post.body}
                  components={components}
                  options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
                />
              </div>
              {post.faq && post.faq.length > 0 && <FaqList items={post.faq} />}
              <AdSlot />
              {post.sources && post.sources.length > 0 && <Sources items={post.sources} />}
              <AuthorBox />
            </article>
            <aside className="article-aside">
              <div className="sticky">
                {post.headings.length > 2 && (
                  <nav className="toc" aria-label="In this guide">
                    <span className="eyebrow">In this guide</span>
                    <ol>
                      {post.headings.map((hd) => (
                        <li key={hd.id}>
                          <a href={`#${hd.id}`}>{hd.text}</a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                <AdSlot variant="aside" />
              </div>
            </aside>
          </div>
        </div>

        {related.length > 0 && (
          <section className="related">
            <div className="wrap">
              <div className="section-head">
                <h2>More for {h.short.toLowerCase()}</h2>
                <Link href={`/${h.slug}/`}>All {h.short.toLowerCase()} guides</Link>
              </div>
              <div className="card-grid">
                {related.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: post.title,
              description: post.description,
              datePublished: post.publishedAt,
              dateModified: post.updatedAt ?? post.publishedAt,
              mainEntityOfPage: url,
              image: post.cover ? `${site.url}${post.cover}` : undefined,
              author: { "@type": "Person", name: site.author.name, url: `${site.url}/author/${site.author.slug}/` },
              publisher: { "@type": "Organization", name: site.name, url: site.url },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: h.name, item: `${site.url}/${h.slug}/` },
                { "@type": "ListItem", position: 3, name: post.title, item: url },
              ],
            },
            ...(post.faq?.length
              ? [
                  {
                    "@type": "FAQPage",
                    mainEntity: post.faq.map((f) => ({
                      "@type": "Question",
                      name: f.q,
                      acceptedAnswer: { "@type": "Answer", text: f.a },
                    })),
                  },
                ]
              : []),
          ],
        }}
      />
    </>
  );
}
