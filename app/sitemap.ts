import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/content";
import { hubs, site } from "@/site.config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts[0]?.updatedAt ?? posts[0]?.publishedAt;
  const pages = ["about", "how-we-pick", "contact", "affiliate-disclosure", "privacy-policy", "terms", `author/${site.author.slug}`];
  return [
    { url: `${site.url}/`, lastModified: latest },
    ...hubs.map((h) => ({ url: `${site.url}/${h.slug}/`, lastModified: latest })),
    ...posts.map((p) => ({ url: `${site.url}/${p.hub}/${p.slug}/`, lastModified: p.updatedAt ?? p.publishedAt })),
    ...pages.map((p) => ({ url: `${site.url}/${p}/` })),
  ];
}
