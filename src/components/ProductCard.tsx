import React from "react";
import {
  ArrowUpRight,
  Briefcase,
  CreditCard,
  Globe,
  Images,
  LifeBuoy,
  Lock,
  Package,
  Server,
  Shield,
  ShoppingBag,
  Crosshair,
} from "lucide-react";
import type { Product } from "../data/siteData";

export const ProductIcon: React.FC<{ iconKey: Product["iconKey"]; size?: number }> = ({ iconKey, size = 20 }) => {
  switch (iconKey) {
    case "server": return <Server size={size} />;
    case "credit-card": return <CreditCard size={size} />;
    case "shopping-bag": return <ShoppingBag size={size} />;
    case "briefcase": return <Briefcase size={size} />;
    case "shield": return <Shield size={size} />;
    case "images": return <Images size={size} />;
    case "crosshair": return <Crosshair size={size} />;
    case "package": return <Package size={size} />;
    case "lock": return <Lock size={size} />;
    case "globe":
    default: return <Globe size={size} />;
  }
};

export function statusClassFor(tone: Product["statusTone"]): string {
  switch (tone) {
    case "live": return "status-live";
    case "preview": return "status-preview";
    case "pending": return "status-pending";
    default: return "status-open";
  }
}

interface ProductCardProps {
  product: Product;
  navigate: (path: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, navigate }) => {
  const statusClass = statusClassFor(product.statusTone);
  const isPending = product.statusTone === "pending";

  return (
    <article className={"product-card " + (product.isDarkCard ? "product-card-dark" : "")}>
      <div className="product-card-top">
        <div className={"icon-badge accent-" + product.accent} aria-hidden="true">
          <ProductIcon iconKey={product.iconKey} size={21} />
        </div>
        <span className={"status-pill " + statusClass}>
          <span className="live-dot" aria-hidden="true" />
          {product.statusLabel}
        </span>
      </div>

      {product.screenshot && (
        <a
          href={product.liveUrl ?? "/products/" + product.slug}
          target={product.liveUrl ? "_blank" : undefined}
          rel={product.liveUrl ? "noopener noreferrer" : undefined}
          className="product-shot-frame"
          aria-label={"Preview of " + product.name}
        >
          <img
            src={product.screenshot}
            alt={product.name + " mobile interface screenshot"}
            loading="eager"
            decoding="sync"
            width={390}
            height={844}
            className={"product-shot-img" + (product.slug === "cherri-hosting" ? " product-shot-img-cherri" : "")}
          />
        </a>
      )}

      <div>
        <div className="product-tag">{product.shortTag}</div>
        <h2 className="product-name">{product.name}</h2>
      </div>

      <p className="product-summary">{product.summary}</p>

      <div className="product-fact">{product.keyFact}</div>

      <div className="product-actions">
        {isPending ? (
          <span className="btn btn-sm btn-pending" aria-disabled="true">
            <span>Pending · Under Development</span>
          </span>
        ) : product.liveUrl ? (
          <a
            href={product.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={"btn btn-sm " + (product.isDarkCard ? "btn-cherri" : "btn-primary")}
          >
            <span>Launch App</span>
            <ArrowUpRight size={15} />
          </a>
        ) : (
          <a
            href="/contact"
            className="btn btn-primary btn-sm"
            onClick={(e) => { e.preventDefault(); navigate("/contact"); }}
          >
            <span>Inquire</span>
            <ArrowUpRight size={15} />
          </a>
        )}
        {product.supportUrl && (
          <a href={product.supportUrl} target="_blank" rel="noopener noreferrer" className="btn btn-quiet btn-sm">
            <LifeBuoy size={14} />
            <span>Support</span>
          </a>
        )}
        <a
          href={"/products/" + product.slug}
          className="btn btn-quiet btn-sm"
          onClick={(e) => { e.preventDefault(); navigate("/products/" + product.slug); }}
        >
          Details
        </a>
      </div>
    </article>
  );
};
