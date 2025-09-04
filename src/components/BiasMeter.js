import React from "react";
import PropTypes from "prop-types";

/**
 * BiasMeter component visually represents political bias on a spectrum from Left to Right.
 * It displays a colored bar with an indicator dot based on the bias value.
 *
 * Props:
 *  - bias: one of "Left", "Center", or "Right"
 */
const biasPositions = {
  Left: "left-0",
  Center: "left-1/2 transform -translate-x-1/2",
  Right: "right-0",
};

const biasColors = {
  Left: "bg-blue-500",
  Center: "bg-gray-500",
  Right: "bg-red-500",
};

const BiasMeter = ({ bias }) => {
  const positionClass = biasPositions[bias] || biasPositions.Center;
  const colorClass = biasColors[bias] || biasColors.Center;

  return (
    <div className="w-full max-w-md mx-auto mt-4">
      <p className="text-center text-gray-600 mb-2">Political Bias Spectrum</p>
      <div className="relative h-4 bg-gray-200 rounded-full">
        <div className={`absolute top-0 bottom-0 w-1/3 ${bias === 'Left' ? 'bg-blue-300' : bias === 'Right' ? 'bg-red-300' : 'bg-gray-300'}`}></div>
        <div className={`absolute top-0 bottom-0 right-0 w-1/3 ${bias === 'Right' ? 'bg-red-300' : ''}`}></div>
        <span
          className={`absolute -top-2 ${positionClass} ${colorClass} w-4 h-4 rounded-full border-2 border-white`}
        ></span>
      </div>
      <div className="flex justify-between text-sm text-gray-500 mt-1">
        <span>Left</span>
        <span>Center</span>
        <span>Right</span>
      </div>
    </div>
  );
};

BiasMeter.propTypes = {
  bias: PropTypes.oneOf(["Left", "Center", "Right"]).isRequired,
};

export default BiasMeter;