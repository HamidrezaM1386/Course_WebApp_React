import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const ProgressCircle = ({
  value = 0,
  label,
  colorClass = "text-purple-secondary",
  sizeClass = "w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28",
  trackColor = "#F3F3F3",
}) => {
  const percent = Math.min(100, Math.max(0, value));

  return (
    <div className="flex flex-col items-center gap-3 md:gap-4">
      {label && (
        <span className="text-xs md:text-sm font-[DanaNumberBold] text-purple-secondary whitespace-nowrap">
          {label}
        </span>
      )}
      <div
        className={`relative ${sizeClass} flex items-center justify-center ${colorClass}`}
      >
        <div className="absolute inset-0 font-[DanaNumberBold]">
          <CircularProgressbar
            value={percent}
            strokeWidth={10}
            styles={buildStyles({
              pathColor: "currentColor",
              trailColor: "var(--gray-gray100)",
              strokeLinecap: "butt",
            })}
          />
        </div>
        <div className="absolute w-[76%] h-[76%] bg-default-light rounded-full z-0"></div>
        <div
          className={`${colorClass} relative z-10 w-[60%] h-[60%] rounded-full flex items-center justify-center`}
          style={{ backgroundColor: "currentColor" }}
        >
          <span className="text-default-light font-[DanaNumberBold] text-[18px]">
            {percent}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProgressCircle;
