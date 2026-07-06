import React, { useRef } from "react";
import "./TrustedCompanies.css";

import companyLogo1 from "../../assets/images/company-logo-1.png";
import companyLogo2 from "../../assets/images/company-logo-2.png";
import companyLogo3 from "../../assets/images/company-logo-3.png";
import companyLogo4 from "../../assets/images/company-logo-4.png";
import companyLogo5 from "../../assets/images/company-logo-5.png";
import companyLogo6 from "../../assets/images/company-logo-6.png";

const trustedCompanyLogos = [
  { id: "company-1", src: companyLogo1, alt: "Company logo 1" },
  { id: "company-2", src: companyLogo2, alt: "Company logo 2" },
  { id: "company-3", src: companyLogo3, alt: "Company logo 3" },
  { id: "company-4", src: companyLogo4, alt: "Company logo 4" },
  { id: "company-5", src: companyLogo5, alt: "Company logo 5" },
  { id: "company-6", src: companyLogo6, alt: "Company logo 6" },
];

const TrustedCompaniesArrowIcon = ({ direction, className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    {direction === "left" ? (
      <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    )}
  </svg>
);

const TrustedCompanies = () => {
  const scrollRef = useRef(null);

  const scrollByAmount = (amount) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <section className="ch-trusted-companies">
      <p className="ch-trusted-companies-label">Trusted by industry leaders</p>

      <div className="ch-trusted-companies-row">
        <button
          type="button"
          className="ch-trusted-companies-arrow"
          aria-label="Scroll logos left"
          onClick={() => scrollByAmount(-200)}
        >
          <TrustedCompaniesArrowIcon direction="left" className="ch-trusted-companies-arrow-icon" />
        </button>

        <div className="ch-trusted-companies-logos" ref={scrollRef}>
          {trustedCompanyLogos.map((company) => (
            <img
              key={company.id}
              src={company.src}
              alt={company.alt}
              className="ch-trusted-companies-logo-image"
            />
          ))}
        </div>

        <button
          type="button"
          className="ch-trusted-companies-arrow"
          aria-label="Scroll logos right"
          onClick={() => scrollByAmount(200)}
        >
          <TrustedCompaniesArrowIcon direction="right" className="ch-trusted-companies-arrow-icon" />
        </button>
      </div>
    </section>
  );
};

export default TrustedCompanies;