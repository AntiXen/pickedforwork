import { Header, Footer, PostCard, JsonLd } from "@/components/ui";
import { getAllPosts } from "@/lib/content";
import { site } from "@/site.config";

export const dynamicParams = false;
export const generateStaticParams = () => [{ author: site.author.slug }];
export const metadata = {
  title: `${site.author.name}, ${site.author.role}`,
  description: site.author.bio,
  alternates: { canonical: `/author/${site.author.slug}/` },
};

export default function AuthorPage() {
  const a = site.author;
  const posts = getAllPosts().slice(0, 9);
  return (
    <>
      <Header />
      <main id="main" className="wrap page">
        <div className="author-box" style={{ marginTop: 0, maxWidth: 820 }}>
          <div className="avatar" aria-hidden="true">{a.name.charAt(0)}</div>
          <div>
            <h1 style={{ fontSize: "2rem", margin: 0 }}>{a.name}</h1>
            <p style={{ fontWeight: 600 }}>{a.role}, {site.name}</p>
            <p>{a.bio}</p>
            <p>
              <a href={a.companyUrl}>{a.company}</a> · <a href={a.linkedin}>LinkedIn</a>
            </p>
          </div>
        </div>
        <div className="section-head" style={{ marginTop: 48 }}>
          <h2>Recent guides</h2>
        </div>
        <div className="card-grid">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </main>
      <Footer />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: a.name, jobTitle: a.role, worksFor: { "@type": "Organization", name: a.company, url: a.companyUrl }, sameAs: [a.linkedin, a.companyUrl], url: `${site.url}/author/${a.slug}/` }} />
    </>
  );
}
