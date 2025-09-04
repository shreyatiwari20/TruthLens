// client/src/config.js

/**
 * Centralized configuration for the TruthLens frontend.
 * You can add more constants here as your app grows.
 */

const config = {
    // Base URL for your backend API.
    // Override by setting REACT_APP_API_URL in your .env file.
    API_URL: process.env.REACT_APP_API_URL || "http://localhost:5000",
  
    // Timeout (ms) for API calls
    API_TIMEOUT: 10000,
  
    // Default mock delay (ms) when simulating responses
    MOCK_DELAY: 1500,
  };
  
  export default config;