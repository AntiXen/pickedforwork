import Link from "next/link";
import { site } from "@/site.config";

// The mark: an ink tile with a lime check, the "verdict" stamp of the site.
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#1B1464" />
      <path d="M8 16.5l5 5L24 10" fill="none" stroke="#C6F432" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className={`logo${inverted ? " inverted" : ""}`} aria-label={`${site.name} home`}>
      <LogoMark />
      <span className="wordmark">
        picked<span className="for">for</span>work
      </span>
    </Link>
  );
}
