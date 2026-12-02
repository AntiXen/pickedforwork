import { formats, hubBySlug } from "@/site.config";
import type { PostMeta } from "@/lib/content";
import { HubIcon } from "./HubIcon";

// Uses /public/images/posts/<slug>/cover.webp when it exists.
// Until then it draws a colour-block placeholder from the hub colour,
// with a layout picked from the slug so no two placeholders match.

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
        />
      </div>
    );
  }

  const hub = hubBySlug(post.hub);
  const accent = hub?.accent ?? "#C6F432";
  const ink = hub?.ink ?? "#1B1464";
  const h = hash(post.slug);
  const v = h % 3;
  const label = formats[post.format] ?? "Guide";

  return (
    <div className="cover cover-art" role="img" aria-label={post.coverAlt ?? post.title} style={{ background: accent, color: ink }}>
      <svg className="cover-shapes" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {v === 0 && (
          <>
            <circle cx="128" cy="20" r="34" fill="#FFFFFF" fillOpacity="0.28" />
            <circle cx="22" cy="86" r="26" fill={ink} fillOpacity="0.1" />
          </>
        )}
        {v === 1 && (
          <>
            <rect x="96" y="-12" width="70" height="70" rx="18" fill="#FFFFFF" fillOpacity="0.28" transform="rotate(14 131 23)" />
            <circle cx="14" cy="14" r="18" fill={ink} fillOpacity="0.1" />
          </>
        )}
        {v === 2 && (
          <>
            <path d="M100 96 L136 -6 L172 96 Z" fill="#FFFFFF" fillOpacity="0.28" />
            <circle cx="30" cy="84" r="22" fill={ink} fillOpacity="0.1" />
          </>
        )}
      </svg>
      <span className="cover-pill">{label}</span>
      <span className="cover-icon">{hub && <HubIcon name={hub.icon} size={44} strokeWidth={1.8} />}</span>
      <span className="cover-hub">{hub?.short}</span>
    </div>
  );
}
