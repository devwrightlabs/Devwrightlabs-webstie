import React from "react";
import { ArrowRight } from "lucide-react";
import { CRAFT_PRINCIPLES, STUDIO_LANES } from "../data/siteData";

interface AboutPageProps {
  navigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">About DevWright Labs</p>
          <h1 className="page-title">An AI-powered software studio in Nassau, Bahamas.</h1>
          <p className="page-lede">
            Founded by Brenden Shawn Necy, DevWright Labs builds practical, mobile-first software
            across Pi Network, broader Crypto/Web3, AI tools, and Bahamian SMB Web &amp; Payments.
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="shell">
          <div className="section-head">
            <p className="kicker">How We Build</p>
            <h2 className="section-title">Craft principles behind every release.</h2>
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

      <section className="section-band section-band-warm">
        <div className="shell">
          <div className="section-head">
            <p className="kicker">Scope</p>
            <h2 className="section-title">Three focused engineering tracks.</h2>
          </div>
          <div className="lanes-grid">
            {STUDIO_LANES.map((lane) => (
              <article key={lane.id} className="lane-card">
                <div className="lane-num">{lane.num} · {lane.badge}</div>
                <h3 className="lane-title">{lane.name}</h3>
                <p className="lane-desc">{lane.description}</p>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <a
              href="/contact"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                navigate("/contact");
              }}
            >
              <span>Work with DevWright Labs</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
