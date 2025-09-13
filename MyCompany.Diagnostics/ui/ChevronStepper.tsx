import React from "react";
import "./ChevronStepper.css";

interface ChevronStepperProps {
  steps: string[];
  activeIndex: number;
  activeColor?: string;
  inactiveColor?: string;
  textColor?: string;
}

const ChevronStepper: React.FC<ChevronStepperProps> = ({
  steps,
  activeIndex,
  activeColor = "#28a745",
  inactiveColor = "#fff",
  textColor = "#000",
}) => {
  return (
    <div className="chevron-grid">
      {steps.map((step, index) => {
        const isActive = index === activeIndex;

        return (
          <span
            key={index}
            className={`chevron-step ${isActive ? "filled" : "hollow"}`}
            style={{
              backgroundColor: isActive ? activeColor : "transparent",
              color: isActive ? "#fff" : textColor,
              borderColor: isActive ? activeColor : "#FFD700", // yellow outline for hollow
            }}
          >
            {step}
          </span>
        );
      })}
    </div>
  );
};

export default ChevronStepper;
