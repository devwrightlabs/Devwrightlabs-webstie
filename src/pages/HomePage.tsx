import React, { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { CHANGELOG_ENTRIES, FLEET_ROLES, PRODUCTS, STUDIO_LANES } from "../data/siteData";
import { ProductCard } from "../components/ProductCard";

interface HomePageProps {
  navigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [activeLaneId, setActiveLaneId] = useState(STUDIO_LANES[0].id);

  const activeRole = FLEET_ROLES[activeRoleIdx];
  const activeLane = STUDIO_LANES.find((l) => l.id === activeLaneId) ?? STUDIO_LANES[0];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <>
      <section className="hero-section">
        <div className="shell hero-grid">
          <div>
            <p className="kicker">Pi Network Flagship · Crypto &amp; Web3 · Software &amp; AI Studio</p>
            <h1 className="page-title">Built by a fleet. Ready for Web3 &amp; beyond.</h1>
            <p className="lede">
              DevWright Labs is an AI-powered software engineering studio led by a solo founder. We
              build practical hosting, marketplaces, SaaS payment rails, and non-custodial on-chain
              intelligence — with Pi Network as our flagship lineup, and open to broader Crypto/Web3
              and general software &amp; AI projects.
            </p>

            <div className="pillar-strip" aria-label="Core studio capabilities">
              <span className="pillar-chip">Hosting</span>
              <span className="pillar-chip">Marketplaces</span>
              <span className="pillar-chip">SaaS Payment Rails</span>
              <span className="pillar-chip">On-Chain Intelligence</span>
              <span className="pillar-chip">AI &amp; Web Builds</span>
            </div>

            <div className="btn-row">
              <a href="#products" className="btn btn-primary">
                <span>Explore all 5 products</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="/changelog"
                className="btn btn-secondary"
                onClick={(e) => handleLink(e, "/changelog")}
              >
                <span>Changelog &amp; build log</span>
              </a>
            </div>
          </div>

          <aside className="fleet-panel" aria-label="AI Agent Fleet Pipeline">
            <div className="fleet-header">
              <span className="kicker" style={{ marginBottom: 0 }}>
                Fleet Pipeline
              </span>
              <span className="fleet-hint">Tap a role</span>
            </div>
            <p className="fleet-sub">
              One integrated production line from idea vetting to QA verification — founder sets
              direction, AI agents execute every stage.
            </p>

            <div className="fleet-list" role="tablist" aria-label="Agent pipeline stages">
              {FLEET_ROLES.map((role, idx) => (
                <button
                  key={role.num}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeRoleIdx}
                  className={`fleet-step ${idx === activeRoleIdx ? "is-active" : ""}`}
                  onClick={() => setActiveRoleIdx(idx)}
                >
                  <span className="fleet-num">{role.num}</span>
                  <span className="fleet-step-text">
                    <span className="fleet-step-name">{role.name}</span>
                    <span className="fleet-step-role">{role.shortRole}</span>
                  </span>
                </button>
              ))}
            </div>

            <div className="fleet-detail" role="tabpanel">
              <p className="kicker" style={{ marginBottom: "0.35rem" }}>
                {activeRole.num} · {activeRole.shortRole}
              </p>
              <h2 className="fleet-detail-title">{activeRole.name}</h2>
              <p className="fleet-detail-desc">{activeRole.description}</p>
              <div className="fleet-tags">
                {activeRole.outputs.map((out) => (
                  <span key={out} className="fleet-tag">
                    {out}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-block">
        <div className="shell">
          <div className="section-head">
            <p className="kicker">What We Build</p>
            <h2 className="section-title">One studio across three engineering lanes.</h2>
            <p className="lede">
              Pi Network is where we prove our infrastructure first. Everything we build stays
              chain-agnostic and extends naturally into Crypto/Web3 and general software &amp; AI.
            </p>
          </div>

          <div className="lanes-grid" role="tablist" aria-label="Studio lanes">
            {STUDIO_LANES.map((lane) => (
              <button
                key={lane.id}
                type="button"
                role="tab"
                aria-selected={lane.id === activeLane.id}
                className={`lane-tab ${lane.id === activeLane.id ? "is-active" : ""}`}
                onClick={() => setActiveLaneId(lane.id)}
              >
                <span className="lane-badge">{lane.badge}</span>
                <span className="lane-name">{lane.name}</span>
                <span className="lane-sub">{lane.subtitle}</span>
              </button>
            ))}
          </div>

          <div className="lane-panel" role="tabpanel">
            <h3>{activeLane.name}</h3>
            <p>{activeLane.description}</p>
            <ul className="lane-list">
              {activeLane.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="btn-row">
              <a
                href={activeLane.ctaHref}
                className="btn btn-primary"
                onClick={(e) => handleLink(e, activeLane.ctaHref)}
              >
                <span>{activeLane.ctaText}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="section-block section-alt">
        <div className="shell">
          <div className="section-head section-head-row">
            <div>
              <p className="kicker">Flagship Lineup · All 5 Live Previews</p>
              <h2 className="section-title">Five live Pi Network products you can open today.</h2>
              <p className="lede">
                Every product below has a live Cloudflare Pages preview and a dedicated product page
                documenting what is live today and how it is architected.
              </p>
            </div>
            <a
              href="/products"
              className="btn btn-secondary"
              onClick={(e) => handleLink(e, "/products")}
            >
              <span>View product directory</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="products-grid">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} navigate={navigate} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="shell">
          <div className="section-head section-head-row">
            <div>
              <p className="kicker">Build Log</p>
              <h2 className="section-title">Recent engineering milestones.</h2>
              <p className="lede">
                Transparent updates across our infrastructure, marketplaces, and non-custodial
                intelligence suite.
              </p>
            </div>
            <a
              href="/changelog"
              className="btn btn-secondary"
              onClick={(e) => handleLink(e, "/changelog")}
            >
              <span>Full changelog</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="changelog-list">
            {CHANGELOG_ENTRIES.slice(0, 3).map((entry) => (
              <article key={entry.id} className="changelog-card">
                <div className="changelog-meta">
                  <span className="changelog-cat">{entry.category}</span>
                  <span className="changelog-date">{entry.date}</span>
                  <span className="changelog-date">· {entry.product}</span>
                </div>
                <h3>{entry.title}</h3>
                <p>{entry.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-alt">
        <div className="shell">
          <div className="info-card" style={{ padding: "2rem" }}>
            <p className="kicker">Work With DevWright Labs</p>
            <h2 className="section-title">Building on Pi, Web3, or modern web &amp; AI?</h2>
            <p className="lede">
              Whether you need Pi-native payment rails, a full-stack TypeScript web app, hosted
              checkout for a Bahamian business, or post-hack blockchain incident tracing, reach out
              directly.
            </p>
            <div className="btn-row">
              <a
                href="/contact"
                className="btn btn-primary"
                onClick={(e) => handleLink(e, "/contact")}
              >
                <Mail size={16} aria-hidden="true" />
                <span>Start a conversation</span>
              </a>
              <a href="mailto:devwrightlabs@gmail.com" className="btn btn-secondary">
                <span>devwrightlabs@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
