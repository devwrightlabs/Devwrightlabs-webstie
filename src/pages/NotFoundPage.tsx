import React from "react";
import { ArrowLeft } from "lucide-react";

interface NotFoundPageProps {
  navigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ navigate }) => (
  <section className="section-band">
    <div className="shell">
      <p className="kicker">404</p>
      <h1 className="page-title">Page not found.</h1>
      <p className="page-lede" style={{ marginBottom: 24 }}>
        The page you opened does not exist. Head back to the studio homepage or browse our live
        products.
      </p>
      <a
        href="/"
        className="btn btn-primary"
        onClick={(e) => {
          e.preventDefault();
          navigate("/");
        }}
      >
        <ArrowLeft size={16} />
        <span>Return Home</span>
      </a>
    </div>
  </section>
);
