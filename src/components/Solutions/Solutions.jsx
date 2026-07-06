import React from "react";
import "./Solutions.css";

import candidateIcon from "../../assets/icons/candidate-icon.png";
import employerIcon from "../../assets/icons/employer-icon.png";
import institutionIcon from "../../assets/icons/institution-icon.png";
import arrowRightIcon from "../../assets/icons/arrow-right.png";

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

export default Solutions;