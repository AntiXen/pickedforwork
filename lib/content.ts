import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import GithubSlugger from "github-slugger";
import { hubs, type FormatKey, type HubSlug } from "@/site.config";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type VerdictRow = {
  tool: string;
  bestFor: string;
  price: string; // shown when the post has no monthly/yearly data
  monthly?: string; // e.g. "$20/user"
  yearly?: string; // e.g. "$16/user" (per month, billed yearly)
  note?: string;
  url?: string;
  pick?: boolean;
};

export type Source = { label: string; url: string };
export type Faq = { q: string; a: string };
export type Finder = { task: string; pick: string; why: string };

export type PostMeta = {
  slug: string;
  hub: HubSlug;
  title: string;
  description: string;
  format: FormatKey;
  primaryKeyword: string;
  publishedAt: string;
  updatedAt?: string;
  pricesCheckedOn?: string;
  cover?: string;
  coverAlt?: string;
  imagePrompt?: string;
  featured?: boolean;
  draft?: boolean;
  verdictIntro?: string;
  verdict?: VerdictRow[];
  sources?: Source[];
  faq?: Faq[];
  finder?: Finder;
  readingMinutes: number;
  headings: { id: string; text: string }[];
};

export type Post = PostMeta & { body: string };

function readPost(hub: string, file: string): Post {
  const raw = fs.readFileSync(path.join(POSTS_DIR, hub, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.mdx?$/, "");
  const slugger = new GithubSlugger();
  const headings = [...content.matchAll(/^##\s+(.+)$/gm)].map((m) => {
    const text = m[1].replace(/[*_`]/g, "").trim();
    return { id: slugger.slug(text), text };
  });
  const coverPath = `/images/posts/${slug}/cover.webp`;
  const hasCover = fs.existsSync(path.join(process.cwd(), "public", coverPath));
  return {
    ...(data as Omit<PostMeta, "slug" | "hub" | "readingMinutes" | "headings">),
    slug,
    hub: hub as HubSlug,
    cover: data.cover ?? (hasCover ? coverPath : undefined),
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
    headings,
    body: content,
  };
}

let cache: Post[] | null = null;

export function getAllPosts(): Post[] {
  if (cache) return cache;
  const posts: Post[] = [];
  for (const hub of hubs) {
    const dir = path.join(POSTS_DIR, hub.slug);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!/\.mdx?$/.test(file)) continue;
      const post = readPost(hub.slug, file);
      if (!post.draft) posts.push(post);
    }
  }
  posts.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
  cache = posts;
  return posts;
}

export const getPostsByHub = (hub: string) => getAllPosts().filter((p) => p.hub === hub);

export const getPost = (hub: string, slug: string) =>
  getAllPosts().find((p) => p.hub === hub && p.slug === slug);

export function getRelated(post: PostMeta, n = 3) {
  return getAllPosts()
    .filter((p) => p.hub === post.hub && p.slug !== post.slug)
    .sort((a, b) => (a.format === "pillar" ? -1 : b.format === "pillar" ? 1 : 0))
    .slice(0, n);
}

export const postUrl = (p: { hub: string; slug: string }) => `/${p.hub}/${p.slug}/`;

export function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}
