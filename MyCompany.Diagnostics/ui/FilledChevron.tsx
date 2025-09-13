import React from "react";
import "./FilledChevron.css";

interface FilledChevronProps {
  steps: (string | null)[];
  color?: string; // text color (default: white)
  backgroundColor?: string; // chevron fill color (default: blue)
}

const FilledChevron: React.FC<FilledChevronProps> = ({
  steps,
  color = "#fff",
  backgroundColor = "#007bff",
}) => {
  return (
    <div className="filled-grid">
      {steps.map((step, index) => (
        <span
          className="filled-step"
          key={index}
          style={{ backgroundColor, color }}
        >
          {step}
        </span>
      ))}
    </div>
  );
};

export default FilledChevron;
