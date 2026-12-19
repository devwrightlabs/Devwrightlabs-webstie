import React from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { PRODUCTS, type Product } from "../data/siteData";

interface ProductDetailPageProps {
  product: Product;
  navigate: (path: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, navigate }) => {
  const isCherri = product.theme === "cherri";
  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <>
      <section className={`detail-hero ${isCherri ? "detail-hero--cherri" : ""}`}>
        <div className="shell">
          <a
            href="/products"
            onClick={(e) => handleLink(e, "/products")}
            className={`btn ${isCherri ? "btn-cherri-ghost" : "btn-secondary"}`}
            style={{ marginBottom: "1.5rem" }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>All 5 products</span>
          </a>

          <div className="detail-grid">
            <div>
              <p className="kicker">
                {product.shortTag} · {product.statusLabel}
              </p>
              <h1 className="page-title">{product.name}</h1>
              <p className="lede" style={{ fontWeight: 500 }}>
                {product.tagline}
              </p>
              <p className="lede">{product.summary}</p>

              <div className="btn-row">
                <a
                  href={product.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${isCherri ? "btn-cherri" : "btn-primary"}`}
                >
                  <span>{product.ctaLabel}</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
                <a
                  href="/changelog"
                  onClick={(e) => handleLink(e, "/changelog")}
                  className={`btn ${isCherri ? "btn-cherri-ghost" : "btn-secondary"}`}
                >
                  <span>View build log</span>
                </a>
              </div>
            </div>

            <div className="detail-phone-wrap">
              <div className="detail-phone">
                <img
                  src={product.screenshot}
                  alt={product.screenshotAlt}
                  width={390}
                  height={844}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="shell">
          <div className="info-card" style={{ marginBottom: "1.5rem" }}>
            <p className="kicker">Live Preview Status</p>
            <h2>What you see at {product.liveUrl.replace("https://", "")}</h2>
            <p style={{ color: "var(--slate)", marginTop: "0.5rem" }}>{product.liveNowNote}</p>
            <p style={{ color: "var(--slate)", marginTop: "0.5rem", fontSize: "0.9375rem" }}>
              Repository: <code>{product.repoName}</code>
            </p>
          </div>

          <div className="detail-cards-grid">
            <div className="info-card">
              <h2>Core Capabilities</h2>
              <ul className="info-list">
                {product.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="info-card">
              <h2>Engineering &amp; Stack</h2>
              <ul className="info-list">
                {product.architecture.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {product.positioningNote && (
            <div className="notice-box" role="note">
              <strong>Positioning &amp; Compliance Note:</strong> {product.positioningNote}
            </div>
          )}
        </div>
      </section>

      <section className="section-block section-alt">
        <div className="shell">
          <p className="kicker">More from DevWright Labs</p>
          <h2 className="section-title" style={{ marginBottom: "1.5rem" }}>
            Explore the rest of the lineup
          </h2>
          <div className="detail-cards-grid">
            {otherProducts.map((p) => (
              <div key={p.slug} className="info-card">
                <p className="kicker" style={{ marginBottom: "0.4rem" }}>
                  {p.shortTag}
                </p>
                <h3>{p.name}</h3>
                <p style={{ color: "var(--slate)", margin: "0.5rem 0 1rem" }}>{p.tagline}</p>
                <a
                  href={`/products/${p.slug}`}
                  onClick={(e) => handleLink(e, `/products/${p.slug}`)}
                  className="btn btn-secondary"
                >
                  Open {p.name} page
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
