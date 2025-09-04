import React from "react";

/**
 * LoadingSpinner component displays a simple animated spinner
 * to indicate loading state in the UI.
 */
const LoadingSpinner = () => (
  <div className="flex justify-center items-center mt-6">
    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600"></div>
  </div>
);

export default LoadingSpinner;