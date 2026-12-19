import React, { useEffect, useState } from "react";
import { Layout } from "./components/Layout";
import { PRODUCTS } from "./data/siteData";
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
      document.title = `${base} — AI-Powered Software Studio for Pi Network, Web3 & Beyond`;
    } else if (path === "/products") {
      document.title = `Products | ${base}`;
    } else if (path.startsWith("/products/")) {
      const slug = path.slice("/products/".length);
      const match = PRODUCTS.find((p) => p.slug === slug);
      document.title = match ? `${match.name} | ${base}` : `404 — Page Not Found | ${base}`;
    } else if (path === "/changelog") {
      document.title = `Changelog & Build Log | ${base}`;
    } else if (path === "/about") {
      document.title = `About | ${base}`;
    } else if (path === "/contact") {
      document.title = `Contact | ${base}`;
    } else if (path === "/terms") {
      document.title = `Terms of Service | ${base}`;
    } else if (path === "/privacy") {
      document.title = `Privacy Policy | ${base}`;
    } else if (path === "/refunds") {
      document.title = `Refund Policy | ${base}`;
    } else {
      document.title = `404 — Page Not Found | ${base}`;
    }
  }, [path]);

  let content: React.ReactNode;
  if (path === "/") {
    content = <HomePage navigate={navigate} />;
  } else if (path === "/products") {
    content = <ProductsPage navigate={navigate} />;
  } else if (path.startsWith("/products/")) {
    const slug = path.slice("/products/".length);
    const match = PRODUCTS.find((p) => p.slug === slug);
    content = match ? (
      <ProductDetailPage product={match} navigate={navigate} />
    ) : (
      <NotFoundPage navigate={navigate} />
    );
  } else if (path === "/changelog") {
    content = <ChangelogPage navigate={navigate} />;
  } else if (path === "/about") {
    content = <AboutPage navigate={navigate} />;
  } else if (path === "/contact") {
    content = <ContactPage />;
  } else if (path === "/terms") {
    content = <LegalPage kind="terms" />;
  } else if (path === "/privacy") {
    content = <LegalPage kind="privacy" />;
  } else if (path === "/refunds") {
    content = <LegalPage kind="refunds" />;
  } else {
    content = <NotFoundPage navigate={navigate} />;
  }

  return (
    <Layout currentPath={path} navigate={navigate}>
      {content}
    </Layout>
  );
};
