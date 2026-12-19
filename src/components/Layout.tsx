import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { PRODUCTS } from "../data/siteData";

interface LayoutProps {
  currentPath: string;
  navigate: (path: string) => void;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Changelog", href: "/changelog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const Layout: React.FC<LayoutProps> = ({ currentPath, navigate, children }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMenuOpen(false);
    navigate(href);
  };

  const isActive = (href: string) => {
    if (href === "/") return currentPath === "/";
    return currentPath === href || currentPath.startsWith(href + "/");
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a
            href="/"
            className="brand-link"
            onClick={(e) => handleNav(e, "/")}
            aria-label="DevWright Labs Home"
          >
            <img src="/favicon.svg" alt="" className="brand-mark" width={32} height={32} />
            <span>
              DevWright <span className="brand-accent">Labs</span>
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

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-nav-drawer" className="mobile-drawer" aria-label="Mobile navigation">
            <div className="shell mobile-drawer-links">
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
            </div>
          </nav>
        )}
      </header>

      <main id="main">{children}</main>

      <footer className="site-footer">
        <div className="shell">
          <div className="footer-grid">
            <div>
              <a href="/" className="brand-link" onClick={(e) => handleNav(e, "/")}>
                <img src="/favicon.svg" alt="" className="brand-mark" width={32} height={32} />
                <span>
                  DevWright <span className="brand-accent">Labs</span>
                </span>
              </a>
              <p className="lede" style={{ fontSize: "0.9375rem", marginTop: "0.75rem" }}>
                An AI-powered software engineering studio based in Nassau, Bahamas (IBC). Building
                Pi Network flagship infrastructure and consumer apps, plus Crypto/Web3 and general
                software &amp; AI projects.
              </p>
            </div>

            <div>
              <h3 className="footer-heading">Flagship Products</h3>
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
              <h3 className="footer-heading">Studio</h3>
              <ul className="footer-links">
                <li>
                  <a href="/products" onClick={(e) => handleNav(e, "/products")}>
                    All Products
                  </a>
                </li>
                <li>
                  <a href="/changelog" onClick={(e) => handleNav(e, "/changelog")}>
                    Changelog &amp; Build Log
                  </a>
                </li>
                <li>
                  <a href="/about" onClick={(e) => handleNav(e, "/about")}>
                    About the Studio
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleNav(e, "/contact")}>
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Legal</h3>
              <ul className="footer-links">
                <li>
                  <a href="/terms" onClick={(e) => handleNav(e, "/terms")}>
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/privacy" onClick={(e) => handleNav(e, "/privacy")}>
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/refunds" onClick={(e) => handleNav(e, "/refunds")}>
                    Refund Policy
                  </a>
                </li>
                <li>
                  <a href="/sitemap.xml">Sitemap (XML)</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} DevWright Labs IBC · Nassau, Bahamas.</span>
            <span>SaaS software studio — not a bank, exchange, custodian, or money transmitter.</span>
          </div>
        </div>
      </footer>
    </>
  );
};
