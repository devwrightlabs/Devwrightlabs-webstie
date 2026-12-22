import React from "react";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { Product } from "../data/siteData";
import { ProductIcon } from "../components/ProductCard";

interface ProductDetailPageProps {
  product: Product;
  navigate: (path: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, navigate }) => {
  const statusClass =
    product.statusTone === "live"
      ? "status-live"
      : product.statusTone === "preview"
        ? "status-preview"
        : "status-open";

  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <a
            href="/products"
            className="back-link"
            onClick={(e) => {
              e.preventDefault();
              navigate("/products");
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to all products</span>
          </a>

          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <div className={`icon-badge accent-${product.accent}`}>
              <ProductIcon iconKey={product.iconKey} size={22} />
            </div>
            <span className={`status-pill ${statusClass}`}>
              <span className="live-dot" aria-hidden="true" />
              {product.statusLabel}
            </span>
            <span className="product-tag">{product.shortTag}</span>
          </div>

          <h1 className="page-title">{product.name}</h1>
          <p className="page-lede">{product.tagline}</p>

          <div className="hero-cta-row" style={{ marginTop: 22 }}>
            {product.liveUrl ? (
              <a
                href={product.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>{product.ctaLabel}</span>
                <ArrowUpRight size={17} />
              </a>
            ) : (
              <a
                href="/contact"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/contact");
                }}
              >
                <span>{product.ctaLabel}</span>
                <ArrowUpRight size={17} />
              </a>
            )}
            <span className="product-fact">{product.keyFact}</span>
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="shell" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div className="info-card">
            <h2>Live Status</h2>
            <p style={{ margin: 0, color: "var(--ink-secondary)" }}>{product.liveNowNote}</p>
          </div>

          {product.positioningNote && (
            <div className="notice-box">{product.positioningNote}</div>
          )}

          <div className="detail-grid">
            <div className="info-card">
              <h3>Key Capabilities</h3>
              <ul className="check-list">
                {product.highlights.map((item) => (
                  <li key={item}>
                    <Check size={16} className="check-icon" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="info-card">
              <h3>Engineering &amp; Architecture</h3>
              <ul className="check-list">
                {product.architecture.map((item) => (
                  <li key={item}>
                    <Check size={16} className="check-icon" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
