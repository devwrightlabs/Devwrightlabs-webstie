import React from "react";
import { Mail } from "lucide-react";

const INQUIRIES = [
  {
    title: "Pi Network & Web3 Builders",
    desc: "Integrating Pi Gateway (PiPeg), deploying on Cherri Hosting, or collaborating on Pi Browser apps.",
    subject: "Pi & Web3 Builder Inquiry",
  },
  {
    title: "Custom Software, AI & Business Builds",
    desc: "Full-stack TypeScript web apps, AI agent / MCP automation, or hosted-checkout sites for small businesses.",
    subject: "Software & AI Project Inquiry",
  },
  {
    title: "Post-Hack Incident Tracing",
    desc: "Structured blockchain tracing and documentation support after a crypto wallet compromise or hack.",
    subject: "Blockchain Incident Tracing Request",
  },
];

export const ContactPage: React.FC = () => {
  return (
    <>
      <section className="hero-section">
        <div className="shell">
          <p className="kicker">Contact DevWright Labs</p>
          <h1 className="page-title">Start a conversation.</h1>
          <p className="lede">
            Based in Nassau, Bahamas (UTC-5). Email us directly with what you are building and what
            you need shipped.
          </p>
          <div className="btn-row">
            <a href="mailto:devwrightlabs@gmail.com" className="btn btn-primary">
              <Mail size={16} aria-hidden="true" />
              <span>devwrightlabs@gmail.com</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="shell">
          <div className="products-grid">
            {INQUIRIES.map((inq) => (
              <article key={inq.title} className="info-card" style={{ display: "flex", flexDirection: "column" }}>
                <h2 style={{ fontSize: "1.35rem" }}>{inq.title}</h2>
                <p style={{ color: "var(--slate)", margin: "0.5rem 0 1.25rem", flex: 1 }}>
                  {inq.desc}
                </p>
                <a
                  href={`mailto:devwrightlabs@gmail.com?subject=${encodeURIComponent(inq.subject)}`}
                  className="btn btn-secondary"
                >
                  Email about this
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
