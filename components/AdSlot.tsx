"use client";

import { useEffect, useRef } from "react";
import { site } from "@/site.config";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

// One manual ad unit. Renders nothing until site.adsenseClient is set,
// except a dashed placeholder during `next dev` so layout can be checked.
// The reserved min-height stops the page from jumping when the ad loads (CLS).
export function AdSlot({ slot = "", variant = "inline" }: { slot?: string; variant?: "inline" | "aside" }) {
  const ref = useRef<HTMLModElement>(null);
  const client = site.adsenseClient;

  useEffect(() => {
    if (!client || !ref.current || ref.current.dataset.loaded) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      ref.current.dataset.loaded = "1";
    } catch {
      /* ad blockers throw here; the page must keep working */
    }
  }, [client]);

  if (!client) {
    if (process.env.NODE_ENV === "development") {
      return <div className={`ad-slot ${variant} dev`}>Ad slot ({variant})</div>;
    }
    return null;
  }

  return (
    <div className={`ad-slot ${variant}`}>
      <div>
        <div className="ad-label">Advertisement</div>
        <ins
          ref={ref}
          className="adsbygoogle"
          style={{ display: "block", width: "100%" }}
          data-ad-client={client}
          data-ad-slot={slot || undefined}
          data-ad-format={variant === "aside" ? "vertical" : "auto"}
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}

// Shorthand used inside MDX posts: <Ad />
export const Ad = () => <AdSlot />;
