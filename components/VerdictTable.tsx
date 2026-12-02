"use client";

import { useState } from "react";
import { BadgeCheck } from "lucide-react";
import type { VerdictRow } from "@/lib/content";

// Verdict table with a monthly / yearly price switch.
// The switch only appears when at least one row has both prices.
export function VerdictTable({
  rows,
  intro,
  checkedOn,
  accent,
  ink,
}: {
  rows: VerdictRow[];
  intro?: string;
  checkedOn?: string;
  accent: string;
  ink: string;
}) {
  const hasToggle = rows.some((r) => r.monthly && r.yearly);
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");
  const pick = rows.find((r) => r.pick);
  const priceOf = (r: VerdictRow) => (hasToggle ? (billing === "monthly" ? r.monthly : r.yearly) ?? r.price : r.price);

  return (
    <section className="verdict" aria-labelledby="verdict">
      <div className="verdict-head">
        <h2 id="verdict">The short answer</h2>
        <div className="verdict-tools">
          {checkedOn && <span className="checked">Prices checked {checkedOn}</span>}
          {hasToggle && (
            <div className="billing" role="group" aria-label="Billing period">
              <button type="button" aria-pressed={billing === "monthly"} onClick={() => setBilling("monthly")}>
                Monthly
              </button>
              <button type="button" aria-pressed={billing === "yearly"} onClick={() => setBilling("yearly")}>
                Yearly
              </button>
            </div>
          )}
        </div>
      </div>
      {intro && <p className="verdict-intro">{intro}</p>}

      {pick && (
        <div className="pick-card" style={{ ["--block" as string]: accent, ["--block-ink" as string]: ink }}>
          <div className="pick-badge">
            <BadgeCheck size={16} aria-hidden="true" /> Our pick
          </div>
          <div className="pick-main">
            <div>
              <div className="pick-name">
                {pick.url ? (
                  <a href={pick.url} rel="nofollow noopener" target="_blank">
                    {pick.tool}
                  </a>
                ) : (
                  pick.tool
                )}
              </div>
              <div className="pick-for">{pick.bestFor}</div>
            </div>
            <div className="pick-price">
              <span>{priceOf(pick)}</span>
              {hasToggle && pick.monthly && <small>{billing === "yearly" ? "a month, billed yearly" : "a month, billed monthly"}</small>}
            </div>
          </div>
          {pick.note && <p className="pick-note">{pick.note}</p>}
        </div>
      )}

      <div className="table-scroll">
        <table>
          <colgroup>
            <col className="c-tool" />
            <col className="c-best" />
            <col className="c-price" />
            <col className="c-note" />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">Tool</th>
              <th scope="col">Best for</th>
              <th scope="col">Price{hasToggle ? (billing === "yearly" ? " (yearly)" : " (monthly)") : ""}</th>
              <th scope="col">Worth knowing</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.tool} className={r.pick ? "is-pick" : undefined}>
                <td className="tool">
                  {r.url ? (
                    <a href={r.url} rel="nofollow noopener" target="_blank">
                      {r.tool}
                    </a>
                  ) : (
                    r.tool
                  )}
                </td>
                <td data-label="Best for">{r.bestFor}</td>
                <td data-label="Price" className="price">
                  {priceOf(r)}
                </td>
                <td data-label="Worth knowing">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
