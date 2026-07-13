import React, { useRef, useState } from "react";
import "./App.css";

import logo from "./assets/images/logo.png";

import heroIllustration from "./assets/images/hero-illustration.png";
import avatar from "./assets/images/avatar.png";

import companyLogo1 from "./assets/images/company-logo-1.png";
import companyLogo2 from "./assets/images/company-logo-2.png";
import companyLogo3 from "./assets/images/company-logo-3.png";
import companyLogo4 from "./assets/images/company-logo-4.png";
import companyLogo5 from "./assets/images/company-logo-5.png";
import companyLogo6 from "./assets/images/company-logo-6.png";

import candidateIcon from "./assets/icons/candidate-icon.png";
import employerIcon from "./assets/icons/employer-icon.png";
import institutionIcon from "./assets/icons/institution-icon.png";
import arrowRightIcon from "./assets/icons/arrow-right.png";

import quoteIcon from "./assets/icons/quote-icon.png";
import testimonialSarah from "./assets/images/testimonial-sarah.png";
import testimonialDavid from "./assets/images/testimonial-david.png";

const Header = () => {
  return (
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
  );
};


const HeroPersonIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" />
  </svg>
);

const HeroAvatarStack = () => (
  <div className="ch-hero-avatar-stack">
    <img src={avatar} alt="" className="ch-hero-avatar-chip ch-hero-avatar-chip-photo" />
    <span className="ch-hero-avatar-chip ch-hero-avatar-chip-accent">
      <HeroPersonIcon className="ch-hero-avatar-chip-icon" />
    </span>
    <span className="ch-hero-avatar-chip ch-hero-avatar-chip-count">+5k</span>
  </div>
);

const Hero = () => {
  return (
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
            <HeroAvatarStack />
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
  );
};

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

const SolutionsCheckIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M8.5 12.3l2.2 2.2 4.8-4.8"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Solutions = () => {
  return (
    <section className="ch-solutions">
      <h2 className="ch-solutions-title">Tailored Solutions for Everyone</h2>
      <p className="ch-solutions-subtitle">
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
                  <SolutionsCheckIcon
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
  );
};

const statsList = [
  { value: "500k+", label: "Jobs Posted Annually" },
  { value: "10k+", label: "Hiring Partners" },
  { value: "95%", label: "Placement Rate" },
];

const Stats = () => {
  return (
    <section className="ch-stats">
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
  );
};


const testimonialsList = [
  {
    name: "Sarah Chen",
    role: "Product Designer @ Aura Systems",
    photo: testimonialSarah,
    quote:
      "ConnectHire transformed my job search. The AI matching felt intuitive, and within two weeks, I was interviewed and hired by my dream company in fintech. The process was seamless.",
  },
  {
    name: "David Miller",
    role: "Talent Director @ Zenith Capital",
    photo: testimonialDavid,
    quote:
      "The quality of candidates on ConnectHire is unmatched. We reduced our time-to-hire by 40% and have found some of our most productive team members through their automated screening.",
  },
];

const TestimonialStarIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5l2.9 6.1 6.6.7-4.9 4.5 1.3 6.6L12 17l-5.9 3.4 1.3-6.6-4.9-4.5 6.6-.7L12 2.5z" />
  </svg>
);

const Testimonials = () => {
  return (
    <section className="ch-testimonials">
      <span className="ch-testimonials-eyebrow">Success Stories</span>
      <h2 className="ch-testimonials-title">Voices from our thriving community</h2>

      <div className="ch-testimonials-grid">
        {testimonialsList.map((testimonial) => (
          <div key={testimonial.name} className="ch-testimonial-card">
            <img
              src={quoteIcon}
              alt=""
              className="ch-testimonial-quote-icon"
              aria-hidden="true"
            />

            <div className="ch-testimonial-header">
              <img
                src={testimonial.photo}
                alt={testimonial.name}
                className="ch-testimonial-avatar"
              />

              <div className="ch-testimonial-identity">
                <div className="ch-testimonial-stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <TestimonialStarIcon key={index} className="ch-testimonial-star" />
                  ))}
                </div>
                <span className="ch-testimonial-name">{testimonial.name}</span>
                <span className="ch-testimonial-role">{testimonial.role}</span>
              </div>
            </div>

            <p className="ch-testimonial-quote">&ldquo;{testimonial.quote}&rdquo;</p>
          </div>
        ))}
      </div>
    </section>
  );
};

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

const App = () => {
  return (
    <div className="ch-app">
      <Header />
      <Hero />
      <TrustedCompanies />
      <Solutions />
      <Stats />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
};

export default App;