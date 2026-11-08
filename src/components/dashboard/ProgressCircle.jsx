import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const ProgressCircle = ({
  value = 0,
  label,
  colorClass = "text-purple-secondary",
  size = 25,
  trackColor = "#F3F3F3",
}) => {
  const percent = Math.min(100, Math.max(0, value));

  return (
    <div className="flex flex-col items-center gap-6">
      {label && (
        <span className="text-sm font-[DanaNumberBold] text-purple-secondary">
          {label}
        </span>
      )}
      <div
        className={`${colorClass} font-[DanaNumberBold] w-${size} h-${size}`}
      >
        <CircularProgressbar
          value={percent}
          text={`${percent}%`}
          strokeWidth={10}
          background
          backgroundPadding={0}
          styles={buildStyles({
            pathColor: "currentColor",
            backgroundColor: "currentColor",
            trailColor: trackColor,
            textColor: "#fff",
            textSize: "18px",
            strokeLinecap: "butt",
          })}
        />
      </div>
    </div>
  );
};

export default ProgressCircle;
