import React from "react";
import "./Hero.css";

import heroIllustration from "../../assets/images/hero-illustration.png";
import avatar from "../../assets/images/avatar.png";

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

export default Hero;