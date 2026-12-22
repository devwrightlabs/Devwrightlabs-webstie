import React, { useState } from "react";
import { Copy, Mail, MapPin } from "lucide-react";
import { CONTACT_EMAIL } from "../data/siteData";

export const ContactPage: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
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
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">Contact</p>
          <h1 className="page-title">Talk directly with DevWright Labs.</h1>
          <p className="page-lede">
            Based in Nassau, Bahamas — building Pi Network flagship apps, custom Web3/AI software,
            and Bahamian SMB websites &amp; payment integrations.
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="shell detail-grid">
          <div className="info-card">
            <h2>Direct Email</h2>
            <p style={{ color: "var(--ink-secondary)", marginBottom: 18 }}>
              Send your project brief, partnership inquiry, or product support question directly to
              our studio inbox.
            </p>
            <div className="contact-btn-row">
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-primary">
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
            <p
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontWeight: 600,
                color: "var(--ink)",
                marginBottom: 10,
              }}
            >
              <MapPin size={17} style={{ color: "var(--teal)" }} />
              Nassau, New Providence, The Bahamas
            </p>
            <p style={{ color: "var(--ink-secondary)", margin: 0 }}>
              Serving Pioneers and founders globally, plus hands-on web, booking, and payment
              engineering for Bahamian businesses.
            </p>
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
