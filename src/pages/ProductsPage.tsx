import React from "react";
import { PRODUCTS } from "../data/siteData";
import { ProductCard } from "../components/ProductCard";

interface ProductsPageProps {
  navigate: (path: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ navigate }) => {
  return (
    <>
      <section className="hero-section">
        <div className="shell">
          <p className="kicker">Product Directory · 5 Live URLs</p>
          <h1 className="page-title">The DevWright Labs product lineup.</h1>
          <p className="lede">
            Infrastructure first, consumer apps on top. Every product below is deployed on
            Cloudflare Pages with a dedicated product page detailing what is live today and how it
            is built.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="shell">
          <div className="products-grid">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} navigate={navigate} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
