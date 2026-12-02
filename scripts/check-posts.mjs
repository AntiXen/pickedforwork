// Run before every publish: npm run check:posts
// Catches the mistakes that hurt trust or AdSense approval.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const root = path.join(process.cwd(), "content", "posts");
const required = ["title", "description", "format", "primaryKeyword", "publishedAt", "pricesCheckedOn", "imagePrompt", "sources"];
const banned = [/—/g, /–/g, /\bdelve\b/gi, /\btestament\b/gi, /\btapestry\b/gi, /in today's fast-paced/gi, /\bwe tested\b/gi];
let problems = 0;
const keywords = new Map();

for (const hub of fs.readdirSync(root)) {
  for (const file of fs.readdirSync(path.join(root, hub))) {
    if (!file.endsWith(".mdx")) continue;
    const rel = `${hub}/${file}`;
    const { data, content } = matter(fs.readFileSync(path.join(root, hub, file), "utf8"));
    const slug = file.replace(/\.mdx$/, "");
    const warn = (m) => { problems++; console.log(`✗ ${rel}: ${m}`); };
    for (const k of required) if (!data[k] || (Array.isArray(data[k]) && !data[k].length)) warn(`missing frontmatter "${k}"`);
    if (data.description && data.description.length > 160) warn(`description is ${data.description.length} chars (keep under 160)`);
    if (data.title && data.title.length > 70) warn(`title is ${data.title.length} chars (keep under 70)`);
    const words = content.split(/\s+/).length;
    if (words < 700) warn(`only ${words} words in the body`);
    const ads = (content.match(/<Ad \/>/g) || []).length;
    if (ads > 2) warn(`${ads} <Ad /> markers (max 2)`);
    for (const re of banned) {
      const hits = (JSON.stringify(data) + content).match(re);
      if (hits) warn(`contains "${hits[0]}" ${hits.length}x`);
    }
    const k = (data.primaryKeyword || "").toLowerCase();
    if (keywords.has(k)) warn(`same primary keyword as ${keywords.get(k)}`);
    keywords.set(k, rel);
    if (!fs.existsSync(path.join(process.cwd(), "public", "images", "posts", slug, "cover.webp")))
      console.log(`· ${rel}: no cover image yet (placeholder will show)`);
  }
}
console.log(problems ? `\n${problems} problem(s) found` : "\nAll posts pass.");
process.exit(problems ? 1 : 0);
