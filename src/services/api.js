import axios from "axios";

// Base URL for backend API (configure in .env as REACT_APP_API_URL)
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5001";

/**
 * Sends the given text to the backend for comprehensive AI analysis.
 * @param {string} text - The text content to analyze.
 * @returns {Promise<Object>} - A promise that resolves to the analysis result.
 */
export const analyzeText = async (text) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/analyze`,
      { text }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Error analyzing text:", error);
    throw error;
  }
};

/**
 * Performs real-time streaming analysis with progress updates.
 * @param {string} text - The text content to analyze.
 * @param {Function} onProgress - Callback for progress updates.
 * @param {Function} onComplete - Callback for final result.
 * @param {Function} onError - Callback for errors.
 */
export const analyzeTextRealtime = async (text, onProgress, onComplete, onError) => {
  try {
    const response = await fetch(`${API_BASE_URL}/analyze/realtime`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text })
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const data = JSON.parse(line.slice(6));
            
            switch (data.type) {
              case 'status':
                onProgress && onProgress(data.message);
                break;
              case 'progress':
                onProgress && onProgress(`${data.analysis} completed`);
                break;
              case 'complete':
                onComplete && onComplete(data);
                break;
              case 'error':
                onError && onError(data.error);
                break;
              default:
                console.log('Unknown data type:', data.type);
                break;
            }
          } catch (e) {
            console.error('Error parsing SSE data:', e);
          }
        }
      }
    }
  } catch (error) {
    console.error("❌ Real-time analysis error:", error);
    onError && onError(error.message);
  }
};

/**
 * Analyzes sentiment of the text.
 * @param {string} text - The text content to analyze.
 * @returns {Promise<Object>} - Sentiment analysis result.
 */
export const analyzeSentiment = async (text) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/analyze/sentiment`,
      { text }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Sentiment analysis error:", error);
    throw error;
  }
};

/**
 * Analyzes political bias in the text.
 * @param {string} text - The text content to analyze.
 * @returns {Promise<Object>} - Bias analysis result.
 */
export const analyzeBias = async (text) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/analyze/bias`,
      { text }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Bias analysis error:", error);
    throw error;
  }
};

/**
 * Performs fact-checking analysis on the text.
 * @param {string} text - The text content to analyze.
 * @returns {Promise<Object>} - Fact-checking result.
 */
export const analyzeFactCheck = async (text) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/analyze/factcheck`,
      { text }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Fact-checking error:", error);
    throw error;
  }
};

/**
 * Analyzes emotional content of the text.
 * @param {string} text - The text content to analyze.
 * @returns {Promise<Object>} - Emotion analysis result.
 */
export const analyzeEmotions = async (text) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/analyze/emotions`,
      { text }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Emotion analysis error:", error);
    throw error;
  }
};

/**
 * Analyzes source credibility of the text.
 * @param {string} text - The text content to analyze.
 * @returns {Promise<Object>} - Credibility analysis result.
 */
export const analyzeCredibility = async (text) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/analyze/credibility`,
      { text }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Credibility analysis error:", error);
    throw error;
  }
};

/**
 * Checks the health status of the AI API.
 * @returns {Promise<Object>} - Health check result.
 */
export const checkAPIHealth = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/health`);
    return response.data;
  } catch (error) {
    console.error("❌ API health check failed:", error);
    throw error;
  }
};

// Create the API object for default export
const api = {
  analyzeText,
  analyzeTextRealtime,
  analyzeSentiment,
  analyzeBias,
  analyzeFactCheck,
  analyzeEmotions,
  analyzeCredibility,
  checkAPIHealth
};

export default api;