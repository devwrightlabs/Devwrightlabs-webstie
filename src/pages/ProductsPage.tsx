import React, { useState } from "react";
import { PRODUCTS } from "../data/siteData";
import { ProductCard } from "../components/ProductCard";

interface ProductsPageProps {
  navigate: (path: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ navigate }) => {
  const [filter, setFilter] = useState<"all" | "flagship" | "services">("all");
  const visible = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.track === filter);
  const flagshipCount = PRODUCTS.filter((p) => p.track === "flagship").length;

  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="kicker">Product &amp; Service Directory</p>
          <h1 className="page-title">The DevWright Labs lineup.</h1>
          <p className="page-lede">
            Five Pi Network flagship apps live on Cloudflare edge infrastructure, four more Pi apps
            pending and under development, plus custom Bahamian SMB Web &amp; Payments engineering.
          </p>

          <div style={{ marginTop: 24 }}>
            <div className="filter-bar" role="tablist" aria-label="Filter products">
              <button
                type="button"
                role="tab"
                aria-selected={filter === "all"}
                className={`filter-pill ${filter === "all" ? "is-active" : ""}`}
                onClick={() => setFilter("all")}
              >
                All ({PRODUCTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "flagship"}
                className={`filter-pill ${filter === "flagship" ? "is-active" : ""}`}
                onClick={() => setFilter("flagship")}
              >
                Pi Flagship ({flagshipCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "services"}
                className={`filter-pill ${filter === "services" ? "is-active" : ""}`}
                onClick={() => setFilter("services")}
              >
                Studio Services (1)
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="shell">
          <div className="products-grid">
            {visible.map((product) => (
              <ProductCard key={product.slug} product={product} navigate={navigate} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
