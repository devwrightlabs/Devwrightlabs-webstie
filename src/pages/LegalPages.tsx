import React from "react";
import { ArrowLeft } from "lucide-react";
import { CONTACT_EMAIL, PI_NON_AFFILIATION_NOTICE } from "../data/siteData";

interface LegalPageProps {
  kind: "terms" | "privacy" | "refunds";
  navigate: (path: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ kind, navigate }) => {
  const title = kind === "terms" ? "Terms of Service" : kind === "privacy" ? "Privacy Policy" : "Refund Policy";

  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <a href="/" className="back-link" onClick={(e) => { e.preventDefault(); navigate("/"); }}>
            <ArrowLeft size={16} />
            <span>Back to home</span>
          </a>
          <p className="kicker">Legal · Updated Dec 24, 2026</p>
          <h1 className="page-title">{title}</h1>
        </div>
      </section>

      <section className="section-band">
        <div className="shell legal-prose">
          {kind === "terms" && (
            <>
              <h2>1. Independent Software &amp; SaaS Provider</h2>
              <p>
                DevWright Labs (Nassau, Bahamas) builds independent software applications and SaaS developer tools, including PegPay, BazaarNet, BazaarWork, PLU-Lumina, Cherri Hosting, and custom Bahamian SMB web solutions. DevWright Labs is not a bank, exchange, money transmitter, custodian, or licensed financial institution.
              </p>
              <p>{PI_NON_AFFILIATION_NOTICE}</p>
              <h2>2. Non-Custodial Tools</h2>
              <p>
                Tools like PegPay and PLU-Lumina are strictly non-custodial (we never hold user wallets, deposits, or merchant funds). Any marketplace or milestone escrow features on BazaarNet or BazaarWork are governed by their product-specific terms and applicable regulatory review. We never guarantee fiat conversion and never ask for your wallet passphrase or seed phrase.
              </p>
              <h2>3. Acceptable Use</h2>
              <p>
                You agree to use DevWright Labs software lawfully and in compliance with applicable Pi ecosystem and local regulations. Questions can be directed to{" "}
                <a href={"mailto:" + CONTACT_EMAIL} style={{ color: "var(--purple)", fontWeight: 600 }}>{CONTACT_EMAIL}</a>.
              </p>
            </>
          )}

          {kind === "privacy" && (
            <>
              <h2>1. Minimal Data Collection</h2>
              <p>
                This company website does not run invasive ad trackers or sell visitor data. Across our Pi ecosystem applications, authentication uses official Pi Auth only (never email, password, or third-party social login).
              </p>
              <h2>2. No Sensitive Financial Credentials</h2>
              <p>
                DevWright Labs never collects or stores wallet passphrases, private keys, or raw payment card numbers.
              </p>
              <h2>3. Contact Inquiries</h2>
              <p>
                Emails sent to{" "}
                <a href={"mailto:" + CONTACT_EMAIL} style={{ color: "var(--purple)", fontWeight: 600 }}>{CONTACT_EMAIL}</a>{" "}
                are used solely to respond to your project or support request.
              </p>
            </>
          )}

          {kind === "refunds" && (
            <>
              <h2>7-Day First-Plan Refund Standard</h2>
              <p>
                DevWright Labs maintains a transparent 7-day refund window on a customer&apos;s first paid subscription plan across our software products, plus clear upfront fee disclosures before any transaction is confirmed.
              </p>
              <h2>How to Request a Refund</h2>
              <p>
                Email{" "}
                <a href={"mailto:" + CONTACT_EMAIL} style={{ color: "var(--purple)", fontWeight: 600 }}>{CONTACT_EMAIL}</a>{" "}
                with your product name, transaction or receipt reference, and date of purchase, or open a ticket in the relevant app&apos;s live /support hub.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
};
