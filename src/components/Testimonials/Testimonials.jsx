import React from "react";
import "./Testimonials.css";

import quoteIcon from "../../assets/icons/quote-icon.png";
import testimonialSarah from "../../assets/images/testimonial-sarah.png";
import testimonialDavid from "../../assets/images/testimonial-david.png";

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

export default Testimonials;