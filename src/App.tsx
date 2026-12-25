import React, { useEffect, useState } from "react";
import { Layout } from "./components/Layout";
import { findProductBySlug } from "./data/siteData";
import { HomePage } from "./pages/HomePage";
import { ProductsPage } from "./pages/ProductsPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ChangelogPage } from "./pages/ChangelogPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { LegalPage } from "./pages/LegalPages";
import { NotFoundPage } from "./pages/NotFoundPage";

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export const App: React.FC = () => {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (nextPath: string) => {
    const clean = normalizePath(nextPath);
    if (clean !== path) {
      window.history.pushState({}, "", clean);
      setPath(clean);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  useEffect(() => {
    const base = "DevWright Labs";
    if (path === "/") {
      document.title = `${base} — AI-Powered Software Studio | Pi Network, Web3 & Bahamian SMB`;
    } else if (path === "/products") {
      document.title = `Products & Services — ${base}`;
    } else if (path.startsWith("/products/")) {
      const slug = path.slice("/products/".length);
      const prod = findProductBySlug(slug);
      document.title = prod ? `${prod.name} — ${base}` : `Not Found — ${base}`;
    } else if (path === "/about") {
      document.title = `About & Craft — ${base}`;
    } else if (path === "/changelog") {
      document.title = `Changelog — ${base}`;
    } else if (path === "/contact") {
      document.title = `Contact — ${base}`;
    } else if (path === "/terms") {
      document.title = `Terms of Service — ${base}`;
    } else if (path === "/privacy") {
      document.title = `Privacy Policy — ${base}`;
    } else if (path === "/refunds") {
      document.title = `Refund Policy — ${base}`;
    } else {
      document.title = `Page Not Found — ${base}`;
    }
  }, [path]);

  const isNotFound = (() => {
    const known = ["/", "/products", "/about", "/changelog", "/contact", "/terms", "/privacy", "/refunds"];
    if (known.includes(path)) return false;
    if (path.startsWith("/products/")) {
      return !findProductBySlug(path.slice("/products/".length));
    }
    return true;
  })();

  // Keep <link rel="canonical"> and og:url in sync with the current route.
  // On not-found routes: noindex, nofollow and no canonical / og:url.
  useEffect(() => {
    const origin = "https://devwright-labs-site.pages.dev";
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    const canonicals = Array.from(document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'));
    const ogUrl = document.head.querySelector<HTMLMetaElement>('meta[property="og:url"]');

    if (isNotFound) {
      robots.setAttribute("content", "noindex, nofollow");
      canonicals.forEach((el) => el.remove());
      if (ogUrl) ogUrl.remove();
      return;
    }

    robots.setAttribute("content", "index, follow");
    const canonicalPath = path === "/" ? "/" : `${path}/`;
    const href = `${origin}${canonicalPath}`;
    let link = canonicals[0];
    canonicals.slice(1).forEach((el) => el.remove());
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
    if (ogUrl) {
      ogUrl.setAttribute("content", href);
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:url");
      meta.setAttribute("content", href);
      document.head.appendChild(meta);
    }
  }, [path, isNotFound]);

  const renderPage = () => {
    if (path === "/") return <HomePage navigate={navigate} />;
    if (path === "/products") return <ProductsPage navigate={navigate} />;
    if (path.startsWith("/products/")) {
      const slug = path.slice("/products/".length);
      const product = findProductBySlug(slug);
      if (product) return <ProductDetailPage product={product} navigate={navigate} />;
      return <NotFoundPage navigate={navigate} />;
    }
    if (path === "/about") return <AboutPage navigate={navigate} />;
    if (path === "/changelog") return <ChangelogPage navigate={navigate} />;
    if (path === "/contact") return <ContactPage />;
    if (path === "/terms") return <LegalPage kind="terms" navigate={navigate} />;
    if (path === "/privacy") return <LegalPage kind="privacy" navigate={navigate} />;
    if (path === "/refunds") return <LegalPage kind="refunds" navigate={navigate} />;
    return <NotFoundPage navigate={navigate} />;
  };

  return (
    <Layout currentPath={path} navigate={navigate}>
      {renderPage()}
    </Layout>
  );
};
