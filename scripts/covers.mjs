// Drop generated images into images-incoming/ named after the post slug,
// e.g. images-incoming/best-ai-meeting-assistants.png, then run: npm run covers
// Each becomes public/images/posts/<slug>/cover.webp at 1600x900.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const inDir = path.join(process.cwd(), "images-incoming");
if (!fs.existsSync(inDir)) { fs.mkdirSync(inDir); console.log("Created images-incoming/. Put images there and run again."); process.exit(0); }
for (const f of fs.readdirSync(inDir)) {
  if (!/\.(png|jpe?g|webp)$/i.test(f)) continue;
  const slug = f.replace(/\.[^.]+$/, "");
  const outDir = path.join(process.cwd(), "public", "images", "posts", slug);
  fs.mkdirSync(outDir, { recursive: true });
  await sharp(path.join(inDir, f)).resize(1600, 900, { fit: "cover", position: "attention" }).webp({ quality: 80 }).toFile(path.join(outDir, "cover.webp"));
  console.log(`✓ ${slug}/cover.webp`);
}
