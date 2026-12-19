import React from "react";

interface AboutPageProps {
  navigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <>
      <section className="hero-section">
        <div className="shell">
          <p className="kicker">About DevWright Labs</p>
          <h1 className="page-title">Infrastructure first. Built to travel across chains.</h1>
          <p className="lede">
            DevWright Labs is a solo-founder, AI-powered software engineering studio registered as
            an International Business Company (IBC) in Nassau, New Providence, Bahamas.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="shell">
          <div className="detail-cards-grid">
            <div className="info-card">
              <h2>How the studio operates</h2>
              <p style={{ color: "var(--slate)", marginBottom: "0.75rem" }}>
                Founder Brenden (@beejayy223) sets architecture, compliance boundaries, and product
                direction. A specialized AI agent fleet handles implementation, QA verification,
                documentation, and marketing drafts under explicit founder approval gates.
              </p>
              <p style={{ color: "var(--slate)" }}>
                Every production deployment, database migration, and branch merge requires direct
                founder sign-off.
              </p>
            </div>

            <div className="info-card">
              <h2>All-inclusive engineering scope</h2>
              <ul className="info-list">
                <li>
                  <strong>Pi Network Flagship:</strong> Cherri Hosting, BazaarWork, Pi Bazaar, Pi
                  Gateway (PiPeg), and PLU-Lumina.
                </li>
                <li>
                  <strong>Crypto &amp; Web3:</strong> Chain-agnostic non-custodial tools, partner
                  compliance orchestration, and post-hack incident tracing.
                </li>
                <li>
                  <strong>General Software &amp; AI:</strong> Strict TypeScript web apps, custom MCP
                  workflows, and hosted-checkout websites for Bahamian small businesses.
                </li>
              </ul>
            </div>
          </div>

          <div className="notice-box" style={{ marginTop: "1.5rem" }}>
            <strong>Regulatory &amp; Legal Clarity:</strong> DevWright Labs builds SaaS developer
            tools, web applications, and non-custodial software. DevWright Labs is not a bank,
            exchange, custodian, investment advisor, or money transmitter.
          </div>

          <div className="btn-row">
            <a
              href="/products"
              onClick={(e) => handleLink(e, "/products")}
              className="btn btn-primary"
            >
              Explore all 5 products
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, "/contact")}
              className="btn btn-secondary"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
