import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronUp, Copy, Mail } from "lucide-react";
import { CONTACT_EMAIL, CRAFT_PRINCIPLES, FAQ_ITEMS, PRODUCTS, STUDIO_LANES } from "../data/siteData";
import { ProductCard, ProductIcon } from "../components/ProductCard";

interface HomePageProps {
  navigate: (path: string) => void;
}

const INQUIRY_PRESETS = [
  {
    id: "pi-web3",
    label: "Pi / Web3 App",
    subject: "DevWright Labs — Pi Ecosystem or Web3 Project",
    body: "Hi DevWright Labs,\n\nI'd like to discuss a Pi ecosystem or Web3 product build.\n\nWhat I'm building:\nTimeline:",
  },
  {
    id: "custom-ai",
    label: "Custom Software & AI",
    subject: "DevWright Labs — Custom Software / AI Inquiry",
    body: "Hi DevWright Labs,\n\nI'd like to discuss a custom SaaS, web app, or AI engineering project.\n\nProject overview:\nGoals:",
  },
  {
    id: "bahamas-smb",
    label: "Bahamian SMB Website",
    subject: "DevWright Labs — Bahamian SMB Web & Payments",
    body: "Hi DevWright Labs,\n\nI run a business in the Bahamas and want to talk about a website, booking flow, or payment integration.\n\nBusiness name:\nWhat we need:",
  },
];

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const [filter, setFilter] = useState<"all" | "flagship" | "services">("all");
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [presetId, setPresetId] = useState<string>(INQUIRY_PRESETS[0].id);
  const [copied, setCopied] = useState<boolean>(false);

  const flagshipApps = PRODUCTS.filter((p) => p.track === "flagship");
  const liveFlagshipApps = flagshipApps.filter((p) => p.liveUrl && p.statusTone !== "pending");
  const visibleProducts = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.track === filter);
  const activePreset = INQUIRY_PRESETS.find((p) => p.id === presetId) ?? INQUIRY_PRESETS[0];
  const mailtoHref = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(activePreset.subject) + "&body=" + encodeURIComponent(activePreset.body);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = "mailto:" + CONTACT_EMAIL;
    }
  };

  return (
    <>
      <section className="hero-band">
        <div className="shell hero-grid">
          <div>
            <span className="hero-pill">
              <span className="hero-pill-dot" aria-hidden="true" />
              All-Inclusive AI-Powered Software Studio · Nassau, Bahamas
            </span>

            <h1 className="hero-title">
              Real-world software utility — from{" "}
              <span className="hero-title-accent">Pi ecosystem tools</span> to custom AI builds.
            </h1>

            <p className="hero-lede">
              DevWright Labs builds practical software that solves everyday problems beyond
              speculation: non-custodial developer checkout, local P2P commerce, escrow-protected
              freelance work, on-chain safety tools, and permanent IPFS hosting — plus custom
              Crypto/Web3, AI, and Bahamian SMB software.
            </p>

            <div className="hero-cta-row">
              <a
                href="#products"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>Explore Live Products</span>
                <ArrowRight size={17} />
              </a>
              <a href="/contact" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); navigate("/contact"); }}>
                Start a Project
              </a>
            </div>

            <div className="hero-metrics">
              <div className="hero-metric">
                <div className="hero-metric-val">5 Live</div>
                <div className="hero-metric-label">Pi apps +<br className="stat-break" /> support hubs</div>
              </div>
              <div className="hero-metric">
                <div className="hero-metric-val">100%</div>
                <div className="hero-metric-label">Non-custodial software tools</div>
              </div>
              <div className="hero-metric">
                <div className="hero-metric-val">3 Tracks</div>
                <div className="hero-metric-label">Pi · Web3 &amp; AI · Bahamian SMB</div>
              </div>
            </div>
          </div>

          <aside className="launcher-card" aria-label="Live flagship app launcher">
            <div className="launcher-head">
              <div>
                <div className="launcher-kicker">Flagship Lineup</div>
                <div className="launcher-title">Open a live app right now</div>
              </div>
              <span className="status-pill status-live">
                <span className="live-dot" aria-hidden="true" />
                Live
              </span>
            </div>

            <div className="launcher-list">
              {liveFlagshipApps.map((app) => (
                <a key={app.slug} href={app.liveUrl} target="_blank" rel="noopener noreferrer" className="launcher-row">
                  <div className={"icon-badge accent-" + app.accent} aria-hidden="true">
                    <ProductIcon iconKey={app.iconKey} size={18} />
                  </div>
                  <div className="launcher-row-meta">
                    <div className="launcher-row-name">{app.name}</div>
                    <div className="launcher-row-sub">{app.category}</div>
                  </div>
                  <ArrowUpRight size={17} className="launcher-row-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>

            <div className="launcher-foot">
              <span>Every app ships with a live /support hub</span>
              <a href="/contact" onClick={(e) => { e.preventDefault(); navigate("/contact"); }}>
                Support Directory
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section id="products" className="section-band section-band-warm">
        <div className="shell">
          <div className="section-head-row">
            <div>
              <p className="kicker">Shipped &amp; Live</p>
              <h2 className="section-title">Problem-first utility across every product.</h2>
              <p className="section-sub">
                Payments, local commerce, freelance work, on-chain safety, and permanent hosting —
                plus custom software engineering for Web3, AI, and Bahamian businesses.
              </p>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter products">
              <button type="button" role="tab" aria-selected={filter === "all"} className={"filter-chip " + (filter === "all" ? "is-active" : "")} onClick={() => setFilter("all")}>
                All ({PRODUCTS.length})
              </button>
              <button type="button" role="tab" aria-selected={filter === "flagship"} className={"filter-chip " + (filter === "flagship" ? "is-active" : "")} onClick={() => setFilter("flagship")}>
                Pi Utility ({flagshipApps.length})
              </button>
              <button type="button" role="tab" aria-selected={filter === "services"} className={"filter-chip " + (filter === "services" ? "is-active" : "")} onClick={() => setFilter("services")}>
                Studio Services (1)
              </button>
            </div>
          </div>

          <div className="products-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.slug} product={product} navigate={navigate} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="shell">
          <div className="section-head">
            <p className="kicker">What We Build</p>
            <h2 className="section-title">Three tracks. One all-inclusive AI studio.</h2>
            <p className="section-sub">
              Pi ecosystem utility is our flagship lineup, backed by custom Crypto/Web3, AI, and Bahamian SMB software engineering.
            </p>
          </div>

          <div className="lanes-grid">
            {STUDIO_LANES.map((lane) => (
              <article key={lane.id} className="lane-card">
                <div className="lane-num">{lane.num} · {lane.badge}</div>
                <h3 className="lane-title">{lane.name}</h3>
                <p className="lane-desc">{lane.description}</p>
                <ul className="lane-list">
                  {lane.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={15} className="check-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={lane.ctaHref}
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: "auto", alignSelf: "flex-start" }}
                  onClick={(e) => { e.preventDefault(); navigate(lane.ctaHref); }}
                >
                  <span>{lane.ctaText}</span>
                  <ArrowRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band section-band-warm">
        <div className="shell">
          <div className="section-head">
            <p className="kicker">Studio Standards</p>
            <h2 className="section-title">Built with honesty, speed, and mobile discipline.</h2>
          </div>

          <div className="craft-grid">
            {CRAFT_PRINCIPLES.map((item) => (
              <article key={item.num} className="craft-card">
                <span className="craft-num">{item.num}</span>
                <h3 className="craft-title">{item.title}</h3>
                <p className="craft-body">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="shell">
          <div className="section-head">
            <p className="kicker">Common Questions</p>
            <h2 className="section-title">Straight answers before you build or sign in.</h2>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="faq-item">
                  <button type="button" className="faq-trigger" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? -1 : idx)}>
                    <span>{item.question}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="faq-body">{item.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-band section-band-warm">
        <div className="shell">
          <div className="contact-panel">
            <div>
              <p className="kicker">Work With Us</p>
              <h2 className="section-title" style={{ marginTop: 6 }}>Have a product, website, or AI build in mind?</h2>
              <p className="section-sub" style={{ marginTop: 12 }}>
                Pick a track to pre-fill your email, or copy{" "}
                <strong style={{ color: "var(--ink)" }}>{CONTACT_EMAIL}</strong> and write us directly.
              </p>
            </div>

            <div>
              <div className="intent-tabs" role="tablist" aria-label="Project type">
                {INQUIRY_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    role="tab"
                    aria-selected={preset.id === presetId}
                    className={"intent-tab " + (preset.id === presetId ? "is-active" : "")}
                    onClick={() => setPresetId(preset.id)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="email-preview">
                <div className="email-preview-label">Subject</div>
                <div className="email-preview-subject">{activePreset.subject}</div>
                <div className="email-preview-label">Draft Note</div>
                <p className="email-preview-body">{activePreset.body}</p>
              </div>

              <div className="contact-btn-row">
                <a href={mailtoHref} className="btn btn-primary" style={{ flex: 1 }}>
                  <Mail size={16} />
                  <span>Open Email Draft</span>
                </a>
                <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                  <Copy size={15} />
                  <span>{copied ? "Copied!" : "Copy Email"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {copied && <div className="toast-banner" role="status">Copied {CONTACT_EMAIL}</div>}
    </>
  );
};
