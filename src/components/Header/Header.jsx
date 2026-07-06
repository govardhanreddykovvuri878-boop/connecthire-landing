import React from "react";
import "./Header.css";

import logo from "../../assets/images/logo.png";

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

export default Header;