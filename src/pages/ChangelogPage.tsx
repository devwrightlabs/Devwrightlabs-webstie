import React from "react";
import { Check } from "lucide-react";
import { CHANGELOG_ENTRIES } from "../data/siteData";

interface ChangelogPageProps {
  navigate: (path: string) => void;
}

export const ChangelogPage: React.FC<ChangelogPageProps> = ({ navigate }) => {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">Release Log</p>
          <h1 className="page-title">Studio changelog.</h1>
          <p className="page-lede">
            Verified deployments and product milestones across Cherri Hosting, PegPay, BazaarNet,
            BazaarWork, PLU-Lumina, and DevWright Labs.
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="shell">
          <div className="changelog-list">
            {CHANGELOG_ENTRIES.map((entry) => (
              <article key={entry.id} className="changelog-card">
                <div className="changelog-meta">
                  <span>{entry.date}</span>
                  <span>·</span>
                  <span style={{ color: "var(--brand)", fontWeight: 600 }}>{entry.category}</span>
                  <span>·</span>
                  {entry.productSlug ? (
                    <a
                      href={`/products/${entry.productSlug}`}
                      style={{ color: "var(--ink)", fontWeight: 600 }}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/products/${entry.productSlug}`);
                      }}
                    >
                      {entry.product}
                    </a>
                  ) : (
                    <span>{entry.product}</span>
                  )}
                </div>
                <h2 style={{ margin: "0 0 8px", fontFamily: "var(--font-display)", fontSize: 22 }}>
                  {entry.title}
                </h2>
                <p style={{ margin: "0 0 14px", color: "var(--ink-secondary)" }}>{entry.summary}</p>
                <ul className="check-list">
                  {entry.details.map((d) => (
                    <li key={d}>
                      <Check size={15} className="check-icon" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
