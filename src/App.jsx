import React from "react";
import "./App.css";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import TrustedCompanies from "./components/TrustedCompanies/TrustedCompanies";
import Solutions from "./components/Solutions/Solutions";
import Stats from "./components/Stats/Stats";
import Testimonials from "./components/Testimonials/Testimonials";
import CTA from "./components/CTA/CTA";
import Footer from "./components/Footer/Footer";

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