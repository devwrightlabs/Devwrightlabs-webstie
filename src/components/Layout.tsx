import React, { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, Mail } from "lucide-react";
import { CONTACT_EMAIL, PI_NON_AFFILIATION_NOTICE, PRODUCTS } from "../data/siteData";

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
    <rect width="64" height="64" rx="16" fill="#5B21B6" />
    <rect x="4" y="4" width="56" height="56" rx="12" stroke="#F59E0B" strokeOpacity="0.55" strokeWidth="1.5" />
    <path d="M32 14L48 32L32 50L16 32L32 14Z" stroke="#FAF9F6" strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M32 23L40 32L32 41L24 32L32 23Z" fill="#F59E0B" />
  </svg>
);

export const Layout: React.FC<LayoutProps> = ({ currentPath, navigate, children }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const supportProducts = PRODUCTS.filter((p) => p.supportUrl);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuDialogRef = useRef<HTMLDivElement>(null);
  const skipLinkRef = useRef<HTMLAnchorElement>(null);
  const brandLinkRef = useRef<HTMLAnchorElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const headerCtaRef = useRef<HTMLAnchorElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const wasMenuOpen = useRef(false);

  const closeMenu = (restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => menuButtonRef.current?.focus());
    }
  };

  // Focus management, Escape-to-close, Tab trap, and inert background while the mobile menu dialog is open.
  useEffect(() => {
    const background = [
      skipLinkRef.current,
      brandLinkRef.current,
      desktopNavRef.current,
      headerCtaRef.current,
      mainRef.current,
      footerRef.current,
    ].filter((el): el is HTMLElement => Boolean(el));

    if (!menuOpen) {
      background.forEach((el) => el.removeAttribute("inert"));
      if (wasMenuOpen.current) {
        wasMenuOpen.current = false;
      }
      return;
    }

    wasMenuOpen.current = true;
    background.forEach((el) => el.setAttribute("inert", ""));

    const dialog = menuDialogRef.current;
    const focusables = () =>
      dialog
        ? Array.from(
            dialog.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          ).filter((el) => el.getClientRects().length > 0)
        : [];

    const first = focusables()[0];
    (first ?? dialog)?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        // Wait for React to re-render so the header Menu button is visible again before focusing it.
        requestAnimationFrame(() => menuButtonRef.current?.focus());
        return;
      }
      if (e.key !== "Tab" || !dialog) return;
      const items = focusables();
      if (items.length === 0) {
        e.preventDefault();
        dialog.focus();
        return;
      }
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (!active || !dialog.contains(active)) {
        e.preventDefault();
        (e.shiftKey ? lastItem : firstItem).focus();
      } else if (e.shiftKey && active === firstItem) {
        e.preventDefault();
        lastItem.focus();
      } else if (!e.shiftKey && active === lastItem) {
        e.preventDefault();
        firstItem.focus();
      }
    };

    // If the viewport grows to desktop while open, close the menu.
    const mq = window.matchMedia("(min-width: 820px)");
    const onViewport = () => {
      if (mq.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onViewport);

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onViewport);
      background.forEach((el) => el.removeAttribute("inert"));
    };
  }, [menuOpen]);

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
      <a
        ref={skipLinkRef}
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById("main");
          if (main) {
            main.focus({ preventScroll: true });
            main.scrollIntoView({ block: "start" });
          }
        }}
      >
        Skip to content
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <a ref={brandLinkRef} href="/" className="brand-link" onClick={(e) => handleNav(e, "/")} aria-label="DevWright Labs home">
            <BrandMark />
            <span className="brand-text">DevWright <span>Labs</span></span>
          </a>

          <nav ref={desktopNavRef} className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={"nav-link " + (isActive(item.href) ? "is-active" : "")}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={(e) => handleNav(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a ref={headerCtaRef} href="/contact" className="btn btn-primary btn-sm header-cta" onClick={(e) => handleNav(e, "/contact")}>
              Start a Project
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className={"menu-toggle" + (menuOpen ? " is-menu-open" : "")}
              aria-expanded={menuOpen}
              aria-controls="mobile-site-menu"
              aria-haspopup="dialog"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => {
                if (menuOpen) closeMenu(true);
                else setMenuOpen(true);
              }}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
              <span>{menuOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            ref={menuDialogRef}
            id="mobile-site-menu"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            tabIndex={-1}
          >
            <div className="shell">
              <div className="mobile-drawer-head">
                <button
                  type="button"
                  className="mobile-menu-close"
                  aria-label="Close site navigation"
                  onClick={() => closeMenu(true)}
                >
                  <X size={18} aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
              <nav className="mobile-nav-list" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className={"mobile-nav-link " + (isActive(item.href) ? "is-active" : "")}
                    aria-current={isActive(item.href) ? "page" : undefined}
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

      <main ref={mainRef} id="main" className="app-main" tabIndex={-1}>{children}</main>

      <footer ref={footerRef} className="site-footer">
        <div className="shell">
          <div className="footer-grid">
            <div>
              <a href="/" className="brand-link" onClick={(e) => handleNav(e, "/")}>
                <BrandMark />
                <span className="brand-text">DevWright <span>Labs</span></span>
              </a>
              <p className="section-sub" style={{ marginTop: 12, fontSize: 14 }}>
                All-inclusive AI-powered software studio in Nassau, Bahamas. Real-world Pi ecosystem utility, Crypto/Web3 &amp; AI builds, and Bahamian SMB Web &amp; Payments.
              </p>
              <a href={"mailto:" + CONTACT_EMAIL} className="footer-email-link">
                <Mail size={15} />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>

            <div>
              <p className="footer-col-title">Products &amp; Services</p>
              <ul className="footer-links">
                {PRODUCTS.map((p) => (
                  <li key={p.slug}>
                    <a href={"/products/" + p.slug} onClick={(e) => handleNav(e, "/products/" + p.slug)}>{p.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="footer-col-title">Support Hubs</p>
              <ul className="footer-links">
                {supportProducts.map((p) => (
                  <li key={p.slug}>
                    <a href={p.supportUrl} target="_blank" rel="noopener noreferrer">{p.name} Support</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="footer-col-title">Studio &amp; Legal</p>
              <ul className="footer-links">
                <li><a href="/products" onClick={(e) => handleNav(e, "/products")}>All Work</a></li>
                <li><a href="/about" onClick={(e) => handleNav(e, "/about")}>About &amp; Craft</a></li>
                <li><a href="/changelog" onClick={(e) => handleNav(e, "/changelog")}>Changelog</a></li>
                <li><a href="/contact" onClick={(e) => handleNav(e, "/contact")}>Contact</a></li>
                <li><a href="/terms" onClick={(e) => handleNav(e, "/terms")}>Terms of Service</a></li>
                <li><a href="/privacy" onClick={(e) => handleNav(e, "/privacy")}>Privacy Policy</a></li>
                <li><a href="/refunds" onClick={(e) => handleNav(e, "/refunds")}>Refund Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-bottom-row">
              <span>© 2026 DevWright Labs · Nassau, Bahamas.</span>
              <span>Non-custodial software &amp; developer tools only — not a bank, exchange, or money transmitter.</span>
            </div>
            <p className="footer-disclaimer">{PI_NON_AFFILIATION_NOTICE}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
