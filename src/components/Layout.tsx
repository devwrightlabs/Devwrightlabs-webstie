import React, { useState } from "react";
import { Menu, X, ArrowUpRight, Mail } from "lucide-react";
import { CONTACT_EMAIL, PRODUCTS } from "../data/siteData";

interface LayoutProps {
  currentPath: string;
  navigate: (path: string) => void;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Changelog", href: "/changelog" },
  { label: "Contact", href: "/contact" },
];

export const BrandMark: React.FC = () => (
  <svg className="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <rect width="64" height="64" rx="16" fill="#0D6E6E" />
    <rect x="4" y="4" width="56" height="56" rx="12" stroke="#D99126" strokeOpacity="0.45" strokeWidth="1.5" />
    <path d="M32 14L48 32L32 50L16 32L32 14Z" stroke="#FAF8F4" strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M32 23L40 32L32 41L24 32L32 23Z" fill="#D99126" />
  </svg>
);

export const Layout: React.FC<LayoutProps> = ({ currentPath, navigate, children }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    navigate(href);
  };

  const isActive = (href: string) => {
    if (href === "/") return currentPath === "/";
    return currentPath === href || currentPath.startsWith(href + "/");
  };

  return (
    <div className="app-frame">
      <header className="site-header">
        <div className="shell header-inner">
          <a
            href="/"
            className="brand-link"
            onClick={(e) => handleNav(e, "/")}
            aria-label="DevWright Labs home"
          >
            <BrandMark />
            <span className="brand-text">
              DevWright <span>Labs</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive(item.href) ? "is-active" : ""}`}
                onClick={(e) => handleNav(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href="/contact"
              className="btn btn-primary btn-sm header-cta"
              onClick={(e) => handleNav(e, "/contact")}
            >
              Start a Project
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
              <span>{menuOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-drawer">
            <div className="shell">
              <nav className="mobile-nav-list" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`mobile-nav-link ${isActive(item.href) ? "is-active" : ""}`}
                    onClick={(e) => handleNav(e, item.href)}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </nav>
            </div>
          </div>
        )}
      </header>

      <main className="app-main">{children}</main>

      <footer className="site-footer">
        <div className="shell">
          <div className="footer-grid">
            <div>
              <a href="/" className="brand-link" onClick={(e) => handleNav(e, "/")}>
                <BrandMark />
                <span className="brand-text">
                  DevWright <span>Labs</span>
                </span>
              </a>
              <p className="section-sub" style={{ marginTop: 12, fontSize: 14 }}>
                AI-powered software studio in Nassau, Bahamas. Flagship Pi Network apps, Crypto/Web3 &amp; AI engineering, and Bahamian SMB Web &amp; Payments.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  marginTop: 14,
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--teal)",
                }}
              >
                <Mail size={15} />
                {CONTACT_EMAIL}
              </a>
            </div>

            <div>
              <p className="footer-col-title">Products &amp; Services</p>
              <ul className="footer-links">
                {PRODUCTS.map((p) => (
                  <li key={p.slug}>
                    <a
                      href={`/products/${p.slug}`}
                      onClick={(e) => handleNav(e, `/products/${p.slug}`)}
                    >
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="footer-col-title">Studio</p>
              <ul className="footer-links">
                <li><a href="/products" onClick={(e) => handleNav(e, "/products")}>All Work</a></li>
                <li><a href="/about" onClick={(e) => handleNav(e, "/about")}>About &amp; Craft</a></li>
                <li><a href="/changelog" onClick={(e) => handleNav(e, "/changelog")}>Changelog</a></li>
                <li><a href="/contact" onClick={(e) => handleNav(e, "/contact")}>Contact</a></li>
              </ul>
            </div>

            <div>
              <p className="footer-col-title">Legal</p>
              <ul className="footer-links">
                <li><a href="/terms" onClick={(e) => handleNav(e, "/terms")}>Terms of Service</a></li>
                <li><a href="/privacy" onClick={(e) => handleNav(e, "/privacy")}>Privacy Policy</a></li>
                <li><a href="/refunds" onClick={(e) => handleNav(e, "/refunds")}>Refund Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 DevWright Labs · Nassau, Bahamas.</span>
            <span>
              Software &amp; SaaS developer tools only — not a bank, exchange, or money transmitter.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
