import React from "react";
import PropTypes from "prop-types";

/**
 * SentimentBar component visually represents sentiment on a scale from Negative to Positive.
 * It displays a colored bar segmented into three parts with an indicator dot based on the sentiment value.
 *
 * Props:
 *  - sentiment: one of "Positive", "Neutral", or "Negative"
 */
const sentimentPositions = {
  Negative: "left-0",
  Neutral: "left-1/2 transform -translate-x-1/2",
  Positive: "right-0",
};

const sentimentColors = {
  Negative: "bg-red-500",
  Neutral: "bg-gray-500",
  Positive: "bg-green-500",
};

const SentimentBar = ({ sentiment }) => {
  const positionClass = sentimentPositions[sentiment] || sentimentPositions.Neutral;
  const colorClass = sentimentColors[sentiment] || sentimentColors.Neutral;

  return (
    <div className="w-full max-w-md mx-auto mt-4">
      <p className="text-center text-gray-600 mb-2">Emotional Sentiment Scale</p>
      <div className="relative h-4 bg-gray-200 rounded-full">
        {/* Negative segment */}
        <div className="absolute top-0 bottom-0 left-0 w-1/3 bg-red-300 rounded-l-full"></div>
        {/* Neutral segment */}
        <div className="absolute top-0 bottom-0 left-1/3 w-1/3 bg-gray-300"></div>
        {/* Positive segment */}
        <div className="absolute top-0 bottom-0 right-0 w-1/3 bg-green-300 rounded-r-full"></div>

        {/* Indicator Dot */}
        <span
          className={`absolute -top-2 ${positionClass} ${colorClass} w-4 h-4 rounded-full border-2 border-white`}
        ></span>
      </div>
      <div className="flex justify-between text-sm text-gray-500 mt-1">
        <span>Negative</span>
        <span>Neutral</span>
        <span>Positive</span>
      </div>
    </div>
  );
};

SentimentBar.propTypes = {
  sentiment: PropTypes.oneOf(["Positive", "Neutral", "Negative"]).isRequired,
};

export default SentimentBar;