import React from "react";
import "./Stats.css";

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

export default Stats;