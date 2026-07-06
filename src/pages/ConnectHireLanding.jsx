import React, { useState } from "react";
import "../styles/ConnectHireLanding.css";

import logo from "../assets/images/logo.png";
import heroIllustration from "../assets/images/hero-illustration.png";
import avatar from "../assets/images/avatar.png";
import testimonialSarah from "../assets/images/testimonial-sarah.png";
import testimonialDavid from "../assets/images/testimonial-david.png";
import companyLogo1 from "../assets/images/company-logo-1.png";
import companyLogo2 from "../assets/images/company-logo-2.png";
import companyLogo3 from "../assets/images/company-logo-3.png";
import companyLogo4 from "../assets/images/company-logo-4.png";
import companyLogo5 from "../assets/images/company-logo-5.png";
import companyLogo6 from "../assets/images/company-logo-6.png";

import candidateIcon from "../assets/icons/candidate-icon.png";
import employerIcon from "../assets/icons/employer-icon.png";
import institutionIcon from "../assets/icons/institution-icon.png";
import quoteIcon from "../assets/icons/quote-icon.png";
import newsletterIcon from "../assets/icons/newsletter-icon.png";
import arrowRightIcon from "../assets/icons/arrow-right.png";


const trustedCompanyLogos = [
  { id: "company-1", src: companyLogo1, alt: "Company logo 1" },
  { id: "company-2", src: companyLogo2, alt: "Company logo 2" },
  { id: "company-3", src: companyLogo3, alt: "Company logo 3" },
  { id: "company-4", src: companyLogo4, alt: "Company logo 4" },
  { id: "company-5", src: companyLogo5, alt: "Company logo 5" },
  { id: "company-6", src: companyLogo6, alt: "Company logo 6" },
];

const solutionsList = [
  {
    title: "For Candidates",
    description:
      "Accelerate your career growth with AI-powered job matching and direct access to top-tier hiring managers across the globe.",
    accent: "purple",
    bullets: ["Personalized Job Alerts", "AI Resume Optimization"],
    ctaText: "Get Started",
    icon: candidateIcon,
  },
  {
    title: "For Employers",
    description:
      "Build a sustainable talent pipeline with automated screening and high-precision sourcing tools designed for modern recruitment.",
    accent: "purple",
    bullets: ["Instant Talent Sourcing", "Hiring Analytics Dashboard"],
    ctaText: "Start Hiring",
    icon: employerIcon,
  },
  {
    title: "For Institutions",
    description:
      "Streamline placement tracking and strengthen industry partnerships with a centralized hub for student success and alumni engagement.",
    accent: "pink",
    bullets: ["Placement Success Metrics", "Corporate Network Access"],
    ctaText: "Partner with Us",
    icon: institutionIcon,
  },
];

const statsList = [
  { value: "500k+", label: "Jobs Posted Annually" },
  { value: "10k+", label: "Hiring Partners" },
  { value: "95%", label: "Placement Rate" },
];

const testimonialsList = [
  {
    name: "Sarah Chen",
    role: "Product Designer @ Aura Systems",
    photo: testimonialSarah,
    quote:
      "EduHire transformed my job search. The AI matching felt intuitive, and within two weeks, I was interviewed and hired by my dream company in fintech. The process was seamless.",
  },
  {
    name: "David Miller",
    role: "Talent Director @ Zenith Capital",
    photo: testimonialDavid,
    quote:
      "The quality of candidates on EduHire is unmatched. We reduced our time-to-hire by 40% and have found some of our most productive team members through their automated screening.",
  },
];

const companyLinks = ["About Us", "Success Stories", "Partner Program", "Careers"];
const supportLinks = ["Contact Support", "Privacy Policy", "Terms of Service", "Cookie Policy"];
const legalLinks = ["Status", "Sitemap", "Security"];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ChInlineIcon = ({ name, className }) => {
  switch (name) {
    case "check-circle":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 12.3l2.2 2.2 4.8-4.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "star":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.5l2.9 6.1 6.6.7-4.9 4.5 1.3 6.6L12 17l-5.9 3.4 1.3-6.6-4.9-4.5 6.6-.7L12 2.5z" />
        </svg>
      );
    case "send":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3 11.5L21 3l-6.5 18-3.4-7.1L3 11.5z" />
        </svg>
      );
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
    default:
      return null;
  }
};

const ChAvatarStack = () => (
  <div className="ch-avatar-stack">
    <img src={avatar} alt="" className="ch-avatar-chip ch-avatar-chip-photo" />
    <span className="ch-avatar-chip ch-avatar-chip-count">+5k</span>
  </div>
);


const ConnectHireLanding = () => {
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
    <div className="ch-page-wrapper">
      {/* NAVBAR */}
      <header className="ch-navbar">
        <div className="ch-navbar-inner">
          <img src={logo} alt="EduHire" className="ch-brand-logo-img" />

          <nav className="ch-navbar-actions">
            <a href="#login" className="ch-login-link">
              Log In
            </a>
            <a href="#get-started" className="ch-nav-cta-button">
              Get Started
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="ch-hero">
        <div className="ch-hero-inner">
          <div className="ch-hero-content">
            <span className="ch-hero-badge">
              <span className="ch-hero-badge-dot" />
              Now powered by AI 2.0
            </span>

            <h1 className="ch-hero-title">
              Bridging <span className="ch-hero-title-accent">Ambition</span> with
              Opportunity.
            </h1>

            <p className="ch-hero-description">
              Empowering the next generation of talent by connecting high-performing
              candidates with industry-leading organizations through AI-driven matching.
            </p>

            <div className="ch-hero-social-proof">
              <ChAvatarStack />
              <span className="ch-hero-social-proof-text">
                Join 50k+ professionals hired this month
              </span>
            </div>
          </div>

          <div className="ch-hero-visual">
            <img
              src={heroIllustration}
              alt="Team collaborating around a table"
              className="ch-hero-illustration"
            />
          </div>
        </div>
      </section>

      <section className="ch-trusted">
        <p className="ch-trusted-label">Trusted by industry leaders</p>
        <div className="ch-trusted-logos">
          {trustedCompanyLogos.map((company) => (
            <img
              key={company.id}
              src={company.src}
              alt={company.alt}
              className="ch-trusted-logo-image"
            />
          ))}
        </div>
      </section>

      <section className="ch-solutions">
        <h2 className="ch-section-title">Tailored Solutions for Everyone</h2>
        <p className="ch-section-subtitle">
          Seamlessly connecting talent, growth, and institutional excellence with a
          modern, human-centric approach.
        </p>

        <div className="ch-solutions-grid">
          {solutionsList.map((solution) => (
            <div key={solution.title} className="ch-solution-card">
              <div className={`ch-solution-icon-badge ch-solution-icon-badge-${solution.accent}`}>
                <img src={solution.icon} alt="" className="ch-solution-icon" />
              </div>

              <h3 className="ch-solution-title">{solution.title}</h3>
              <p className="ch-solution-description">{solution.description}</p>

              <ul className="ch-solution-bullets">
                {solution.bullets.map((bullet) => (
                  <li key={bullet} className="ch-solution-bullet-item">
                    <ChInlineIcon
                      name="check-circle"
                      className={`ch-solution-bullet-icon ch-solution-bullet-icon-${solution.accent}`}
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              <a
                href={`#${solution.title.toLowerCase().replace(/\s+/g, "-")}`}
                className={`ch-solution-cta ch-solution-cta-${solution.accent}`}
              >
                {solution.ctaText}
                <img src={arrowRightIcon} alt="" className="ch-solution-cta-icon" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="ch-stats-banner">
        <div className="ch-stats-grid">
          {statsList.map((stat) => (
            <div key={stat.label} className="ch-stat-item">
              <span className="ch-stat-value">{stat.value}</span>
              <span className="ch-stat-label">{stat.label}</span>
              <span className="ch-stat-divider" />
            </div>
          ))}
        </div>
      </section>

      <section className="ch-testimonials">
        <span className="ch-testimonials-eyebrow">Success Stories</span>
        <h2 className="ch-section-title">Voices from our thriving community</h2>

        <div className="ch-testimonials-grid">
          {testimonialsList.map((testimonial) => (
            <div key={testimonial.name} className="ch-testimonial-card">
              <div className="ch-testimonial-header">
                <img src={testimonial.photo} alt={testimonial.name} className="ch-testimonial-avatar" />

                <div className="ch-testimonial-identity">
                  <div className="ch-testimonial-stars">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <ChInlineIcon key={index} name="star" className="ch-testimonial-star" />
                    ))}
                  </div>
                  <span className="ch-testimonial-name">{testimonial.name}</span>
                  <span className="ch-testimonial-role">{testimonial.role}</span>
                </div>

                <img src={quoteIcon} alt="" className="ch-testimonial-quote-icon" />
              </div>

              <p className="ch-testimonial-quote">&ldquo;{testimonial.quote}&rdquo;</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ch-cta-banner">
        <h2 className="ch-cta-title">Ready to build your professional future?</h2>
        <p className="ch-cta-description">
          Join thousands of professionals and companies who have already found their
          perfect match through EduHire.
        </p>

        <div className="ch-cta-actions">
          <a href="#find-role" className="ch-cta-button ch-cta-button-secondary">
            Find Your Next Role
          </a>
          <a href="#hire-talent" className="ch-cta-button ch-cta-button-primary">
            Hire Top Talent
          </a>
        </div>
      </section>

      <footer className="ch-footer">
        <div className="ch-footer-grid">
          <div className="ch-footer-brand">
            <img src={logo} alt="EduHire" className="ch-footer-logo-img" />
            <p className="ch-footer-tagline">
              The leading platform for professional placements and talent acquisition.
              Connecting ambition with industry excellence.
            </p>
            <div className="ch-footer-social">
              <span className="ch-footer-social-icon">
                <ChInlineIcon name="share" className="ch-footer-social-svg" />
              </span>
              <span className="ch-footer-social-icon">
                <ChInlineIcon name="mail" className="ch-footer-social-svg" />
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
            <h4 className="ch-footer-heading">
              <img src={newsletterIcon} alt="" className="ch-footer-newsletter-icon" />
              Newsletter
            </h4>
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
                  <ChInlineIcon name="send" className="ch-newsletter-submit-icon" />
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
            © 2024 EduHire. Empowering professional futures across the globe.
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
    </div>
  );
};

export default ConnectHireLanding;