import React from "react";
import "./CTA.css";

const CTA = () => {
  return (
    <section className="ch-cta-banner">
      <h2 className="ch-cta-banner-title">Ready to build your professional future?</h2>

      <p className="ch-cta-banner-description">
        Join thousands of professionals and companies who have already found their
        perfect match through ConnectHire.
      </p>

      <div className="ch-cta-banner-actions">
        <a href="#find-role" className="ch-cta-banner-button ch-cta-banner-button-secondary">
          Find Your Next Role
        </a>
        <a href="#hire-talent" className="ch-cta-banner-button ch-cta-banner-button-primary">
          Hire Top Talent
        </a>
      </div>
    </section>
  );
};

export default CTA;