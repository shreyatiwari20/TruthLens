import React from "react";
import PropTypes from "prop-types";

const statusColors = {
  True: "bg-green-100 text-green-800",
  False: "bg-red-100 text-red-800",
  Misleading: "bg-yellow-100 text-yellow-800",
};

const biasColors = {
  Left: "bg-blue-100 text-blue-800",
  Center: "bg-gray-100 text-gray-800",
  Right: "bg-red-100 text-red-800",
};

const sentimentColors = {
  Positive: "bg-green-100 text-green-800",
  Neutral: "bg-gray-100 text-gray-800",
  Negative: "bg-red-100 text-red-800",
};

const ResultCard = ({ result }) => {
  const { factCheck, bias, sentiment, confidence } = result;

  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-white shadow-xl rounded-2xl">
      <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
        🔎 Analysis Results
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Fact Check Status */}
        <div className="flex flex-col items-center p-4 border border-gray-200 rounded-lg">
          <span className={`px-3 py-1 rounded-full font-medium ${statusColors[factCheck] || statusColors.Misleading}`}>
            {factCheck}
          </span>
          <p className="mt-2 text-gray-600">Fact-Check Status</p>
        </div>

        {/* Bias Score */}
        <div className="flex flex-col items-center p-4 border border-gray-200 rounded-lg">
          <span className={`px-3 py-1 rounded-full font-medium ${biasColors[bias] || biasColors.Center}`}>
            {bias}
          </span>
          <p className="mt-2 text-gray-600">Political Bias</p>
        </div>

        {/* Sentiment */}
        <div className="flex flex-col items-center p-4 border border-gray-200 rounded-lg">
          <span className={`px-3 py-1 rounded-full font-medium ${sentimentColors[sentiment] || sentimentColors.Neutral}`}>
            {sentiment}
          </span>
          <p className="mt-2 text-gray-600">Sentiment</p>
        </div>

        {/* Confidence */}
        <div className="flex flex-col items-center p-4 border border-gray-200 rounded-lg">
          <span className="text-lg font-semibold text-gray-800">
            {(confidence * 100).toFixed(1)}%
          </span>
          <p className="mt-2 text-gray-600">Confidence</p>
        </div>
      </div>

      <div className="mt-6 text-center">
        <button
          type="button"
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200"
        >
          👍 Provide Feedback
        </button>
      </div>
    </div>
  );
};

ResultCard.propTypes = {
  result: PropTypes.shape({
    factCheck: PropTypes.oneOf(["True", "False", "Misleading"]).isRequired,
    bias: PropTypes.oneOf(["Left", "Center", "Right"]).isRequired,
    sentiment: PropTypes.oneOf(["Positive", "Neutral", "Negative"]).isRequired,
    confidence: PropTypes.number.isRequired,
  }).isRequired,
};

export default ResultCard;