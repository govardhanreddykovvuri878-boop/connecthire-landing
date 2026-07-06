import React, { useState } from "react";
import "./Footer.css";

const companyLinks = ["About Us", "Success Stories", "Partner Program", "Careers"];
const supportLinks = ["Contact Support", "Privacy Policy", "Terms of Service", "Cookie Policy"];
const legalLinks = ["Status", "Sitemap", "Security"];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ChFooterSocialIcon = ({ name, className }) => {
  switch (name) {
    case "share":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="18" cy="5" r="2.4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="6" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18" cy="19" r="2.4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.2 10.7l7.6-4.4M8.2 13.3l7.6 4.4" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "mail":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3.5 6.5L12 13l8.5-6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "send":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M21 3L11 13M21 3l-6.5 18-3.5-8-8-3.5L21 3z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
};

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterChange = (e) => {
    setNewsletterEmail(e.target.value);
    if (newsletterError) setNewsletterError("");
    if (newsletterSuccess) setNewsletterSuccess(false);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();

    if (!newsletterEmail.trim()) {
      setNewsletterError("Please enter your email address.");
      return;
    }

    if (!EMAIL_REGEX.test(newsletterEmail.trim())) {
      setNewsletterError("Please enter a valid email address.");
      return;
    }

    setNewsletterError("");
    setNewsletterSuccess(true);
    // Example: call your newsletter subscription API here with `newsletterEmail`.
    console.log("Subscribed:", newsletterEmail);
    setNewsletterEmail("");
  };

  return (
    <footer className="ch-footer">
      <div className="ch-footer-grid">
        <div className="ch-footer-brand">
          <span className="ch-footer-logo-text">ConnectHire</span>
          <p className="ch-footer-tagline">
            The leading platform for professional placements and talent acquisition.
            Connecting ambition with industry excellence.
          </p>
          <div className="ch-footer-social">
            <span className="ch-footer-social-icon">
              <ChFooterSocialIcon name="share" className="ch-footer-social-svg" />
            </span>
            <span className="ch-footer-social-icon">
              <ChFooterSocialIcon name="mail" className="ch-footer-social-svg" />
            </span>
          </div>
        </div>

        <div className="ch-footer-column">
          <h4 className="ch-footer-heading">Company</h4>
          {companyLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, "-")}`} className="ch-footer-link">
              {link}
            </a>
          ))}
        </div>

        <div className="ch-footer-column">
          <h4 className="ch-footer-heading">Support</h4>
          {supportLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, "-")}`} className="ch-footer-link">
              {link}
            </a>
          ))}
        </div>

        <div className="ch-footer-column ch-footer-newsletter">
          <h4 className="ch-footer-heading">Newsletter</h4>
          <p className="ch-footer-newsletter-text">
            Get the latest career opportunities delivered to your inbox.
          </p>

          <form className="ch-newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
            <div className="ch-newsletter-field">
              <input
                type="email"
                name="newsletterEmail"
                placeholder="Email"
                value={newsletterEmail}
                onChange={handleNewsletterChange}
                className={newsletterError ? "ch-newsletter-input-error" : ""}
              />
              <button type="submit" className="ch-newsletter-submit" aria-label="Subscribe">
                <ChFooterSocialIcon name="send" className="ch-newsletter-submit-icon" />
              </button>
            </div>
            {newsletterError && <span className="ch-newsletter-error-text">{newsletterError}</span>}
            {newsletterSuccess && (
              <span className="ch-newsletter-success-text">You&apos;re subscribed!</span>
            )}
          </form>
        </div>
      </div>

      <div className="ch-footer-bottom">
        <p className="ch-footer-copyright">
          © 2024 ConnectHire. Empowering professional futures across the globe.
        </p>
        <div className="ch-footer-legal-links">
          {legalLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="ch-footer-legal-link">
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;