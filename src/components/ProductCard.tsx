import React from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Product } from "../data/siteData";

interface ProductCardProps {
  product: Product;
  navigate: (path: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, navigate }) => {
  const isCherri = product.theme === "cherri";

  const handleDetailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(`/products/${product.slug}`);
  };

  return (
    <article className={`product-card ${isCherri ? "product-card--cherri" : ""}`}>
      <div className="product-card-media">
        <div className="phone-frame">
          <img
            src={product.screenshot}
            alt={product.screenshotAlt}
            loading="eager"
            width={390}
            height={844}
          />
        </div>
      </div>

      <div className="product-card-body">
        <div className="product-meta-row">
          <span className="product-tag">{product.shortTag}</span>
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            {product.statusLabel}
          </span>
        </div>

        <h3 className="product-card-title">{product.name}</h3>
        <p className="product-card-summary">{product.summary}</p>

        <div className="product-card-actions">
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
            href={`/products/${product.slug}`}
            onClick={handleDetailClick}
            className={`btn ${isCherri ? "btn-cherri-ghost" : "btn-secondary"}`}
          >
            <span>Product details</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
};
