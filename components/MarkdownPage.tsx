import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { Header, Footer } from "@/components/ui";
import { site } from "@/site.config";

export function loadPage(name: string) {
  const raw = fs.readFileSync(path.join(process.cwd(), "content", "pages", `${name}.md`), "utf8");
  const { data, content } = matter(raw);
  // {{site.name}} style placeholders keep the brand in one place
  const body = content
    .replaceAll("{{site.name}}", site.name)
    .replaceAll("{{site.domain}}", site.domain)
    .replaceAll("{{site.contactEmail}}", site.contactEmail)
    .replaceAll("{{author.name}}", site.author.name);
  return { title: data.title as string, description: data.description as string, updated: data.updated as string, body };
}

export function MarkdownPage({ name }: { name: string }) {
  const p = loadPage(name);
  return (
    <>
      <Header />
      <main id="main" className="wrap page">
        <h1>{p.title}</h1>
        <div className="prose">
          <MDXRemote source={p.body} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
          {p.updated && <p style={{ color: "var(--muted)", fontSize: "0.875rem" }}>Last updated: {p.updated}</p>}
        </div>
      </main>
      <Footer />
    </>
  );
}

export function pageMetadata(name: string, pathname: string) {
  const p = loadPage(name);
  return { title: p.title, description: p.description, alternates: { canonical: pathname } };
}
