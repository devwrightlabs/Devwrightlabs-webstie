import React, { useState } from "react";
import { ArrowUpRight, Copy, LifeBuoy, Mail, MapPin } from "lucide-react";
import { CONTACT_EMAIL, PRODUCTS } from "../data/siteData";

export const ContactPage: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const supportApps = PRODUCTS.filter((p) => p.supportUrl);

  const copy = async () => {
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
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">Contact &amp; Support</p>
          <h1 className="page-title">Start a project or open a product support hub.</h1>
          <p className="page-lede">
            Based in Nassau, Bahamas — building real-world Pi ecosystem utility, custom Crypto/Web3 &amp; AI software, and Bahamian SMB websites &amp; payment integrations.
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="shell" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div className="detail-grid">
            <div className="info-card">
              <h2>Direct Studio Email</h2>
              <p style={{ color: "var(--ink-secondary)", marginBottom: 18 }}>
                Send your project brief, partnership inquiry, or studio question directly to our unified inbox.
              </p>
              <div className="contact-btn-row">
                <a href={"mailto:" + CONTACT_EMAIL} className="btn btn-primary">
                  <Mail size={16} />
                  <span>{CONTACT_EMAIL}</span>
                </a>
                <button type="button" className="btn btn-secondary" onClick={copy}>
                  <Copy size={15} />
                  <span>{copied ? "Copied!" : "Copy"}</span>
                </button>
              </div>
            </div>

            <div className="info-card">
              <h2>Studio Base</h2>
              <p style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, color: "var(--ink)", marginBottom: 10 }}>
                <MapPin size={17} style={{ color: "var(--purple)" }} />
                Nassau, New Providence, The Bahamas
              </p>
              <p style={{ color: "var(--ink-secondary)", margin: 0 }}>
                Serving Pioneers, developers, and founders globally, plus hands-on web, booking, and payment engineering for Bahamian businesses.
              </p>
            </div>
          </div>

          <div className="info-card">
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <LifeBuoy size={19} style={{ color: "var(--purple)" }} />
              <h2 style={{ margin: 0 }}>Product Support Hubs</h2>
            </div>
            <p style={{ color: "var(--ink-secondary)", marginTop: 0, marginBottom: 20 }}>
              Need help with a specific app, want to report a bug, or want to upvote a feature? Jump straight into any live product&apos;s dedicated /support hub:
            </p>
            <div className="support-hub-grid">
              {supportApps.map((app) => (
                <a key={app.slug} href={app.supportUrl} target="_blank" rel="noopener noreferrer" className="support-hub-card">
                  <div>
                    <div className="support-hub-name">{app.name}</div>
                    <div className="support-hub-sub">{app.category}</div>
                  </div>
                  <ArrowUpRight size={17} className="launcher-row-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {copied && <div className="toast-banner" role="status">Copied {CONTACT_EMAIL}</div>}
    </>
  );
};
