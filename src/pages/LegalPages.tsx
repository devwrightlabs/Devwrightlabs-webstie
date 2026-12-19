import React from "react";

interface LegalPageProps {
  kind: "terms" | "privacy" | "refunds";
}

export const LegalPage: React.FC<LegalPageProps> = ({ kind }) => {
  if (kind === "terms") {
    return (
      <section className="section-block">
        <div className="shell">
          <article className="prose-card">
            <p className="kicker">Legal · Terms of Service</p>
            <h1 className="page-title" style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)" }}>
              Terms of Service
            </h1>
            <p style={{ marginTop: "0.75rem" }}>
              Effective Date: December 2026 · DevWright Labs IBC (Nassau, New Providence, Bahamas)
            </p>

            <h2>1. Scope of Services (SaaS Software Studio)</h2>
            <p>
              DevWright Labs IBC (“DevWright Labs”, “we”, “us”) provides software engineering
              services, web hosting tools, developer APIs, and non-custodial web applications
              (including Cherri Hosting, BazaarWork, Pi Bazaar, Pi Gateway / PiPeg, and PLU-Lumina).
            </p>

            <h2>2. Non-Custodial Software — Not a Financial Institution</h2>
            <p>
              DevWright Labs is strictly a software and SaaS engineering studio. We are not a bank,
              broker-dealer, exchange, custodian, investment advisor, or money transmitter. We do
              not take custody of user cryptocurrency, hold client deposits, or guarantee financial
              returns or yield. Users interact with third-party blockchain networks and wallets
              directly under their own control.
            </p>

            <h2>3. Preview &amp; Beta Software</h2>
            <p>
              Products labeled as Preview, Preview Demo, or Early Preview are under active
              development and provided “as is” without warranty of uninterrupted availability. Do
              not rely on preview environments for irreversible production workloads unless
              explicitly covered by a signed service agreement.
            </p>

            <h2>4. Acceptable Use</h2>
            <ul>
              <li>Do not use our hosting, APIs, or marketplaces for phishing, scams, malware, or unlawful activity.</li>
              <li>Do not attempt to bypass rate limits, authentication, or tenant isolation boundaries.</li>
              <li>Merchants and builders remain responsible for their own regulatory compliance and Pi Network developer rules.</li>
            </ul>

            <h2>5. Contact</h2>
            <p>
              Questions about these Terms can be sent to{" "}
              <a href="mailto:devwrightlabs@gmail.com">devwrightlabs@gmail.com</a>.
            </p>
          </article>
        </div>
      </section>
    );
  }

  if (kind === "privacy") {
    return (
      <section className="section-block">
        <div className="shell">
          <article className="prose-card">
            <p className="kicker">Legal · Privacy Policy</p>
            <h1 className="page-title" style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)" }}>
              Privacy Policy
            </h1>
            <p style={{ marginTop: "0.75rem" }}>
              Effective Date: December 2026 · DevWright Labs IBC (Nassau, New Providence, Bahamas)
            </p>

            <h2>1. Information We Collect</h2>
            <p>
              We collect only the minimum information required to operate our software tools and
              respond to inquiries:
            </p>
            <ul>
              <li>Contact details you voluntarily send us by email (such as name, email address, and project scope).</li>
              <li>Account identifiers required to authenticate inside specific apps (such as Pi SDK user authentication or merchant portal accounts).</li>
              <li>Standard server security and error logs used to protect uptime and prevent abuse.</li>
            </ul>

            <h2>2. Payment &amp; Wallet Data</h2>
            <p>
              DevWright Labs never stores or processes raw credit or debit card numbers. Fiat
              payments for studio services are processed through third-party hosted checkout
              providers. For Pi Network applications, we never ask for, collect, or store wallet
              passphrases, seed phrases, or private keys.
            </p>

            <h2>3. How We Use Information</h2>
            <p>
              We use your information strictly to deliver requested software services, maintain
              security, send transactional or support communications, and meet legal obligations. We
              do not sell personal data to third parties.
            </p>

            <h2>4. Data Requests</h2>
            <p>
              To request access to or deletion of your contact or account data, email{" "}
              <a href="mailto:devwrightlabs@gmail.com">devwrightlabs@gmail.com</a>.
            </p>
          </article>
        </div>
      </section>
    );
  }

  return (
    <section className="section-block">
      <div className="shell">
        <article className="prose-card">
          <p className="kicker">Legal · Refund Policy</p>
          <h1 className="page-title" style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)" }}>
            Refund Policy
          </h1>
          <p style={{ marginTop: "0.75rem" }}>
            Effective Date: December 2026 · DevWright Labs IBC (Nassau, New Providence, Bahamas)
          </p>

          <h2>1. SaaS Subscriptions &amp; Hosting Credits</h2>
          <p>
            For paid SaaS plans or hosting credits on DevWright Labs platforms, you may cancel
            renewal at any time. If a billing error, duplicate charge, or verified platform outage
            prevents you from using a paid plan, contact us within 14 days for a full or prorated
            refund.
          </p>

          <h2>2. Custom Software &amp; Retainer Builds</h2>
          <p>
            Custom web, AI, or Web3 engineering engagements are governed by their written project
            statement of work. Deposits cover allocated engineering capacity; completed milestone
            deliverables are non-refundable once approved, while unused prepaid hours or unstarted
            milestones are refundable upon written cancellation.
          </p>

          <h2>3. Peer-to-Peer Marketplaces &amp; Blockchain Transactions</h2>
          <p>
            Because blockchain transactions settled directly on-chain are irreversible, marketplace
            disputes (such as on BazaarWork or Pi Bazaar) follow the applicable app’s structured
            escrow dispute workflow before release.
          </p>

          <h2>4. Requesting a Refund</h2>
          <p>
            Email <a href="mailto:devwrightlabs@gmail.com">devwrightlabs@gmail.com</a> with your
            account identifier, transaction reference, and reason for the request.
          </p>
        </article>
      </div>
    </section>
  );
};
