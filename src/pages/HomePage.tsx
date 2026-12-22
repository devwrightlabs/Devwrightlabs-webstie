import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Mail,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  CRAFT_PRINCIPLES,
  FAQ_ITEMS,
  PRODUCTS,
  STUDIO_LANES,
} from "../data/siteData";
import { ProductCard, ProductIcon } from "../components/ProductCard";

interface HomePageProps {
  navigate: (path: string) => void;
}

const INQUIRY_PRESETS = [
  {
    id: "pi-web3",
    label: "Pi / Web3 App",
    subject: "DevWright Labs — Pi Network or Web3 Project",
    body: "Hi DevWright Labs,\n\nI'd like to discuss a Pi Network or Web3 product build.\n\nWhat I'm building:\nTimeline:",
  },
  {
    id: "bahamas-smb",
    label: "Bahamian SMB Website",
    subject: "DevWright Labs — Bahamian SMB Web & Payments",
    body: "Hi DevWright Labs,\n\nI run a business in the Bahamas and want to talk about a website, booking flow, or payment integration.\n\nBusiness name:\nWhat we need:",
  },
  {
    id: "custom-ai",
    label: "Custom Software & AI",
    subject: "DevWright Labs — Custom Software / AI Inquiry",
    body: "Hi DevWright Labs,\n\nI'd like to discuss a custom SaaS, web app, or AI engineering project.\n\nProject overview:\nGoals:",
  },
];

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const [filter, setFilter] = useState<"all" | "flagship" | "services">("all");
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [presetId, setPresetId] = useState<string>(INQUIRY_PRESETS[0].id);
  const [copied, setCopied] = useState<boolean>(false);

  const flagshipApps = PRODUCTS.filter((p) => p.track === "flagship");
  const visibleProducts =
    filter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.track === filter);

  const activePreset =
    INQUIRY_PRESETS.find((p) => p.id === presetId) ?? INQUIRY_PRESETS[0];

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    activePreset.subject
  )}&body=${encodeURIComponent(activePreset.body)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <>
      {/* Editorial Hero */}
      <section className="hero-band">
        <div className="shell hero-grid">
          <div>
            <span className="hero-pill">
              <span className="hero-pill-dot" aria-hidden="true" />
              Nassau, Bahamas · AI-Powered Software Studio
            </span>

            <h1 className="hero-title">
              Software built to ship — from{" "}
              <span className="hero-title-accent">Pi Network</span> to the open web.
            </h1>

            <p className="hero-lede">
              DevWright Labs is an all-inclusive AI-powered software studio. Our flagship lineup
              delivers five live Pi Network products — hosting, dollar-pegged payments, P2P
              commerce, freelance work, and on-chain security — alongside custom Crypto/Web3, AI,
              and Bahamian SMB Web &amp; Payments.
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
              <a
                href="/contact"
                className="btn btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/contact");
                }}
              >
                Start a Project
              </a>
            </div>

            <div className="hero-trust-strip" aria-label="Studio facts">
              <div className="trust-item">
                <div className="trust-val">5 Live Apps</div>
                <div className="trust-label">Pi Flagship Lineup</div>
              </div>
              <div className="trust-item">
                <div className="trust-val">Pi Auth Only</div>
                <div className="trust-label">Zero password bloat</div>
              </div>
              <div className="trust-item">
                <div className="trust-val">Non-Custodial</div>
                <div className="trust-label">SaaS developer tools</div>
              </div>
              <div className="trust-item">
                <div className="trust-val">Nassau, BS</div>
                <div className="trust-label">Global &amp; Bahamian SMB</div>
              </div>
            </div>
          </div>

          {/* Interactive Live App Launcher */}
          <aside className="launcher-card" aria-label="Live flagship app launcher">
            <div className="launcher-head">
              <span className="launcher-kicker">Flagship App Launcher</span>
              <span className="launcher-badge">
                <span className="live-dot" aria-hidden="true" />
                Open in browser
              </span>
            </div>

            <div className="launcher-list">
              {flagshipApps.map((app) => (
                <a
                  key={app.slug}
                  href={app.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="launcher-row"
                >
                  <div className="launcher-row-left">
                    <div className={`icon-badge icon-badge-sm accent-${app.accent}`}>
                      <ProductIcon iconKey={app.iconKey} size={17} />
                    </div>
                    <div className="launcher-row-text">
                      <div className="launcher-row-name">{app.name}</div>
                      <div className="launcher-row-sub">{app.keyFact}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={17} className="launcher-row-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>

            <div className="launcher-foot">
              <span>Built for 375–430px iPhone &amp; Pi Browser</span>
              <a
                href="/products"
                style={{ color: "var(--teal)", fontWeight: 600 }}
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/products");
                }}
              >
                Full directory →
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Filterable Product & Services Showcase */}
      <section id="products" className="section-band">
        <div className="shell">
          <div className="section-head section-head-split">
            <div>
              <p className="kicker">Products &amp; Studio Services</p>
              <h2 className="section-title">Open any app and test it live.</h2>
              <p className="section-sub" style={{ marginTop: 8 }}>
                Five Pi Network flagship apps deployed on Cloudflare edge infrastructure, plus
                dedicated web and payment engineering for Bahamian businesses.
              </p>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter products and services">
              <button
                type="button"
                role="tab"
                aria-selected={filter === "all"}
                className={`filter-pill ${filter === "all" ? "is-active" : ""}`}
                onClick={() => setFilter("all")}
              >
                All ({PRODUCTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "flagship"}
                className={`filter-pill ${filter === "flagship" ? "is-active" : ""}`}
                onClick={() => setFilter("flagship")}
              >
                Pi Flagship (5)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "services"}
                className={`filter-pill ${filter === "services" ? "is-active" : ""}`}
                onClick={() => setFilter("services")}
              >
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

      {/* All-Inclusive Studio Lanes */}
      <section className="section-band section-band-warm">
        <div className="shell">
          <div className="section-head">
            <p className="kicker">What We Build</p>
            <h2 className="section-title">Pi Network flagship. Open to Web3, AI &amp; local business.</h2>
            <p className="section-sub">
              Whether you are launching a Pioneer app, shipping a custom Web3 or AI tool, or
              modernizing a Bahamian business online, we build production software end-to-end.
            </p>
          </div>

          <div className="lanes-grid">
            {STUDIO_LANES.map((lane) => (
              <article key={lane.id} className="lane-card">
                <div className="lane-num">
                  {lane.num} · {lane.badge}
                </div>
                <h3 className="lane-title">{lane.name}</h3>
                <p className="lane-desc">{lane.description}</p>
                <ul className="check-list">
                  {lane.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={16} className="check-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ paddingTop: 8 }}>
                  <a
                    href={lane.ctaHref}
                    className="btn btn-secondary btn-sm"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(lane.ctaHref);
                    }}
                  >
                    <span>{lane.ctaText}</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Craft Philosophy */}
      <section className="section-band">
        <div className="shell">
          <div className="section-head section-head-split">
            <div>
              <p className="kicker">Studio Craft</p>
              <h2 className="section-title">Built like an everyday iPhone app, not a slide deck.</h2>
            </div>
            <a
              href="/about"
              className="btn btn-quiet btn-sm"
              onClick={(e) => {
                e.preventDefault();
                navigate("/about");
              }}
            >
              <span>About DevWright Labs</span>
              <ArrowRight size={15} />
            </a>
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

      {/* FAQ */}
      <section className="section-band section-band-warm">
        <div className="shell faq-layout">
          <div>
            <p className="kicker">Questions</p>
            <h2 className="section-title" style={{ marginTop: 8 }}>
              Asked plainly.
            </h2>
            <p className="section-sub" style={{ marginTop: 12 }}>
              Straight answers on our Pi Network apps, non-custodial architecture, refunds, and how
              to work with our studio.
            </p>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.question}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="faq-panel">{item.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Composer */}
      <section className="section-band">
        <div className="shell">
          <div className="contact-panel">
            <div>
              <p className="kicker">Start a Project</p>
              <h2 className="section-title" style={{ marginTop: 8 }}>
                Write the studio directly.
              </h2>
              <p className="section-sub" style={{ marginTop: 12 }}>
                Pick a track to pre-fill your email, or copy{" "}
                <strong style={{ color: "var(--ink)" }}>{CONTACT_EMAIL}</strong> and write us
                however you prefer.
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
                    className={`intent-tab ${preset.id === presetId ? "is-active" : ""}`}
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

      {copied && (
        <div className="toast-banner" role="status">
          Copied {CONTACT_EMAIL}
        </div>
      )}
    </>
  );
};
