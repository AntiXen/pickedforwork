import { formats, hubBySlug } from "@/site.config";
import type { PostMeta } from "@/lib/content";

// Uses the post's own cover image when /public/images/posts/<slug>/cover.webp exists.
// Until then it draws a deterministic placeholder from the hub colour and slug,
// so every card looks finished and no two placeholders are the same.

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function Cover({
  post,
  priority = false,
  sizes = "(max-width: 900px) 100vw, 640px",
}: {
  post: Pick<PostMeta, "slug" | "hub" | "title" | "cover" | "coverAlt" | "format">;
  priority?: boolean;
  sizes?: string;
}) {
  if (post.cover) {
    return (
      <div className="cover">
        <img
          src={post.cover}
          alt={post.coverAlt ?? post.title}
          width={1600}
          height={900}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          style={{ aspectRatio: "16 / 9", objectFit: "cover", width: "100%" }}
        />
      </div>
    );
  }

  const hub = hubBySlug(post.hub);
  const accent = hub?.accent ?? "#0E5941";
  const h = hash(post.slug);
  const r = (n: number, min: number, max: number) => min + (((h >>> n) & 255) / 255) * (max - min);
  const variant = h % 3;
  const label = formats[post.format] ?? "Guide";

  return (
    <div className="cover">
      <svg viewBox="0 0 1600 900" role="img" aria-label={post.coverAlt ?? post.title} style={{ width: "100%" }}>
        <rect width="1600" height="900" fill="#F1ECDF" />
        <g opacity="0.9">
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="0" x2="1600" y1={90 + i * 66} y2={90 + i * 66} stroke="#DDD5C3" strokeWidth="2" />
          ))}
        </g>
        {variant === 0 && (
          <>
            <circle cx={r(0, 900, 1250)} cy={r(8, 330, 520)} r={r(16, 220, 300)} fill={accent} opacity="0.92" />
            <circle cx={r(4, 1150, 1400)} cy={r(12, 560, 700)} r={r(20, 90, 140)} fill="#C07A1A" />
          </>
        )}
        {variant === 1 && (
          <>
            <rect x={r(0, 860, 980)} y={r(8, 170, 260)} width={r(16, 420, 520)} height={r(20, 420, 520)} rx="28" fill={accent} opacity="0.92" />
            <rect x={r(4, 1180, 1300)} y={r(12, 520, 620)} width="190" height="190" rx="95" fill="#C07A1A" />
          </>
        )}
        {variant === 2 && (
          <>
            <path d={`M${r(0, 820, 900)} 760 L${r(8, 1120, 1240)} ${r(16, 140, 220)} L${r(4, 1460, 1540)} 760 Z`} fill={accent} opacity="0.92" />
            <circle cx={r(12, 1250, 1380)} cy={r(20, 300, 380)} r="80" fill="#C07A1A" />
          </>
        )}
        <rect x="96" y="96" width={label.length * 21 + 56} height="64" rx="32" fill="#1D2420" />
        <text x="124" y="139" fill="#FAF7F1" fontFamily="Public Sans, system-ui, sans-serif" fontSize="30" fontWeight="700" letterSpacing="2">
          {label.toUpperCase()}
        </text>
        <text x="96" y="792" fill="#1D2420" fontFamily="Source Serif 4, Georgia, serif" fontSize="44" fontWeight="650">
          {hub?.short ?? ""}
        </text>
      </svg>
    </div>
  );
}
