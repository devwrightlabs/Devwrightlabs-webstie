import React, { useState } from "react";
import { CHANGELOG_ENTRIES, type ChangelogEntry } from "../data/siteData";

interface ChangelogPageProps {
  navigate: (path: string) => void;
}

const CATEGORIES: Array<"All" | ChangelogEntry["category"]> = [
  "All",
  "Infrastructure",
  "Marketplaces",
  "Intelligence & Shield",
  "Studio",
];

export const ChangelogPage: React.FC<ChangelogPageProps> = ({ navigate }) => {
  const [selected, setSelected] = useState<"All" | ChangelogEntry["category"]>("All");

  const entries =
    selected === "All"
      ? CHANGELOG_ENTRIES
      : CHANGELOG_ENTRIES.filter((entry) => entry.category === selected);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <>
      <section className="hero-section">
        <div className="shell">
          <p className="kicker">Build Log · Verified Milestones</p>
          <h1 className="page-title">Changelog &amp; Build Log.</h1>
          <p className="lede">
            A factual record of engineering releases, live preview deployments, and product
            decisions across DevWright Labs.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="shell">
          <div className="filter-row" role="group" aria-label="Filter changelog by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${selected === cat ? "is-active" : ""}`}
                onClick={() => setSelected(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="changelog-list">
            {entries.map((entry) => (
              <article key={entry.id} className="changelog-card">
                <div className="changelog-meta">
                  <span className="changelog-cat">{entry.category}</span>
                  <span className="changelog-date">{entry.date}</span>
                  <span className="changelog-date">· {entry.product}</span>
                </div>
                <h3>{entry.title}</h3>
                <p>{entry.summary}</p>
                <ul className="info-list">
                  {entry.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                {entry.productSlug && (
                  <div className="btn-row" style={{ marginTop: "1rem" }}>
                    <a
                      href={`/products/${entry.productSlug}`}
                      onClick={(e) => handleLink(e, `/products/${entry.productSlug}`)}
                      className="btn btn-secondary"
                    >
                      View {entry.product} page
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
