import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const GraphCard = () => {
  const percentage = 60;

  return (
    <div className="bg-white rounded-xl p-4 shadow-md">
      <h2 className="text-base font-semibold mb-4">Graph</h2>
      <div className="w-32 h-32 mx-auto">
        <CircularProgressbar
          value={percentage}
          text={`${percentage}%`}
          styles={buildStyles({
            textColor: "#000",
            pathColor: "#8b5cf6",  // violet-600
            trailColor: "#eee",
          })}
        />
      </div>
      <p className="text-center mt-2 text-sm text-gray-600">Total Progress</p>
    </div>
  );
};

export default GraphCard;
