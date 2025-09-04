import React, { useState } from "react";

const InputForm = ({ onAnalyze }) => {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) {
      setError("Please enter some text to analyze.");
      return;
    }

    setError("");
    onAnalyze(text);
    setText("");
  };

  return (
    <div className="input-form-container">
      <h2 className="input-form-title">
        🔍 AI-Powered Content Analysis
      </h2>

      <form onSubmit={handleSubmit}>
        <textarea
          className="input-textarea"
          placeholder="Paste any article, post, or quote here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="analyze-button"
        >
          🔍 Analyze Content
        </button>
      </form>

      <p className="input-description">
        Powered by AI & fact-check APIs to detect bias, misinformation, and emotional manipulation.
      </p>
    </div>
  );
};

export default InputForm;
