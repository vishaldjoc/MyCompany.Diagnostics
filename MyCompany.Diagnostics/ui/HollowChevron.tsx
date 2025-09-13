import React from "react";
import "./HollowChevron.css"; // We'll extract styles into a CSS file

interface HollowChevronProps {
  steps: (string | null)[]; // pass null for empty steps
}

const HollowChevron: React.FC<HollowChevronProps> = ({ steps }) => {
  return (
    <div className="hollow-grid">
      {steps.map((step, index) => (
        <span className="hollow-step" key={index}>
          {step}
        </span>
      ))}
    </div>
  );
};

export default HollowChevron;
