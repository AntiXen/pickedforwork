# PickedForWork

Static Next.js site for Cloudflare Pages. Content is MDX files in `content/posts/<hub>/<slug>.mdx`. No database, no server.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000 (ad slots show as dashed boxes here)
npm run build      # checks every post, then writes the static site to out/
```

## Go live on Cloudflare Pages (one time)

1. Push this folder to a new GitHub repository.
2. In Cloudflare: Workers & Pages → Create → Pages → Connect to Git → pick the repo.
3. Build settings: Framework preset **Next.js (Static HTML Export)**, build command `npm run build`, output directory `out`. Add environment variable `NODE_VERSION` = `22`.
4. Deploy. Then Custom domains → add `pickedforwork.com` and `www.pickedforwork.com` (redirect www to the bare domain).
5. Google Search Console: add the domain, verify with the DNS record Cloudflare offers, submit `https://pickedforwork.com/sitemap.xml`.

Every push to GitHub rebuilds and publishes the site automatically.

## Publish a new post

1. Add `content/posts/<hub-slug>/<post-slug>.mdx` (copy an existing post for the frontmatter shape).
2. Put the cover image in `images-incoming/<post-slug>.png` (or .jpg) and run `npm run covers`. It becomes `public/images/posts/<post-slug>/cover.webp` at 1600×900.
3. Run `npm run check:posts`. Fix anything marked ✗.
4. Commit and push. Cloudflare publishes in about a minute.

Set `publishedAt` to the day the post goes live. When you re-check a post's prices, change `pricesCheckedOn` and add `updatedAt`.

## Turn on AdSense (after approval)

1. In `site.config.ts` set `adsenseClient: "ca-pub-…"`. This adds the AdSense script, fills `/ads.txt`, and switches on the ad slots (after the verdict table, two inside each post via `<Ad />`, one before sources, one in the sidebar).
2. In AdSense → Privacy & messaging, create the European regulations (GDPR) message. That is the Google-certified consent banner for EEA, UK and Swiss visitors.
3. Optional: set `ga4Id` for Google Analytics.

## Where things live

| What | Where |
|---|---|
| Brand name, author, AdSense and GA IDs, hubs | `site.config.ts` |
| Colours, fonts, layout | `styles/globals.css` |
| Post page layout | `app/[hub]/[slug]/page.tsx` |
| About, privacy, terms and other pages | `content/pages/*.md` |
| 30-post launch plan and status | `content/PLAN.md` |

MDX components you can use inside a post: `<Ad />`, `<Callout title="…">…</Callout>`, `<Callout tone="warn">`, `<Prompt>…</Prompt>`, `<Figure src="…" alt="…" caption="…" />`.
