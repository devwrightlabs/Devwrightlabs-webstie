import React from "react";

interface NotFoundPageProps {
  navigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ navigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <section className="section-block">
      <div className="shell">
        <div className="prose-card" style={{ marginInline: "auto" }}>
          <p className="kicker">Error 404 · Not Found</p>
          <h1 className="page-title" style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)" }}>
            That page doesn’t exist.
          </h1>
          <p style={{ marginTop: "0.75rem" }}>
            The route you opened isn’t part of DevWright Labs. Return to the homepage, browse all
            five products, or inspect the studio changelog.
          </p>
          <div className="btn-row">
            <a href="/" onClick={(e) => handleLink(e, "/")} className="btn btn-primary">
              Back to Home
            </a>
            <a
              href="/products"
              onClick={(e) => handleLink(e, "/products")}
              className="btn btn-secondary"
            >
              All 5 Products
            </a>
            <a
              href="/changelog"
              onClick={(e) => handleLink(e, "/changelog")}
              className="btn btn-secondary"
            >
              Changelog
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
