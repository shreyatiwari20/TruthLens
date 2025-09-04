import React, { useState } from 'react';
import { analyzeText, analyzeTextRealtime } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import '../styles/components.css';

const AIAnalysis = () => {
  const [text, setText] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState('');
  const [realtimeMode, setRealtimeMode] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError('Please enter some text to analyze');
      return;
    }

    setLoading(true);
    setError('');
    setAnalysis(null);
    setProgress('');

    try {
      if (realtimeMode) {
        // Real-time analysis with progress updates
        await analyzeTextRealtime(
          text,
          (progressMsg) => setProgress(progressMsg),
          (result) => {
            setAnalysis(result);
            setLoading(false);
            setProgress('');
          },
          (errorMsg) => {
            setError(errorMsg);
            setLoading(false);
            setProgress('');
          }
        );
      } else {
        // Standard analysis
        const result = await analyzeText(text);
        setAnalysis(result);
        setLoading(false);
      }
    } catch (err) {
      setError(err.message || 'Analysis failed');
      setLoading(false);
    }
  };

  const getConfidenceColor = (confidence) => {
    if (!confidence) return '#6b7280';
    if (confidence >= 80) return '#10b981';
    if (confidence >= 60) return '#f59e0b';
    if (confidence >= 40) return '#f97316';
    return '#ef4444';
  };

  const getFactCheckColor = (status) => {
    if (!status) return '#6b7280';
    switch (status) {
      case 'Reliable': return '#10b981';
      case 'Questionable': return '#f59e0b';
      case 'Misleading': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getBiasColor = (bias) => {
    if (!bias) return '#6b7280';
    switch (bias) {
      case 'Left': return '#3b82f6';
      case 'Right': return '#ef4444';
      case 'Center': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getEmotionIcon = (emotion) => {
    if (!emotion) return '😐';
    const icons = {
      anger: '😠',
      fear: '😨',
      joy: '😊',
      sadness: '😢',
      surprise: '😲',
      trust: '🤝',
      disgust: '🤢',
      anticipation: '🤔',
      neutral: '😐'
    };
    return icons[emotion] || '😐';
  };

  const getCredibilityIcon = (level) => {
    if (!level) return '❓';
    const icons = {
      'High': '✅',
      'Medium': '⚠️',
      'Low': '❌'
    };
    return icons[level] || '❓';
  };

  return (
    <div className="ai-analysis-container">
      <div className="analysis-header">
        <h2>🤖 AI-Powered Text Analysis</h2>
        <p>Analyze text for bias, sentiment, credibility, and more</p>
      </div>

      <div className="analysis-controls">
        <div className="mode-toggle">
          <label>
            <input
              type="checkbox"
              checked={realtimeMode}
              onChange={(e) => setRealtimeMode(e.target.checked)}
            />
            <span>Real-time Analysis</span>
          </label>
        </div>
      </div>

      <div className="input-section">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text to analyze for bias, sentiment, credibility, and fact-checking..."
          className="analysis-textarea"
          rows="6"
        />
        <button
          onClick={handleAnalyze}
          disabled={loading || !text.trim()}
          className="analyze-button"
        >
          {loading ? 'Analyzing...' : '🔍 Analyze Text'}
        </button>
      </div>

      {progress && (
        <div className="progress-indicator">
          <div className="progress-spinner"></div>
          <span>{progress}</span>
        </div>
      )}

      {error && (
        <div className="error-message">
          ❌ {error}
        </div>
      )}

      {loading && !progress && <LoadingSpinner />}

      {analysis && (
        <div className="analysis-results">
          <h3>📊 Analysis Results</h3>
          
          <div className="results-grid">
            {/* Overall Confidence */}
            <div className="result-card confidence-card">
              <h4>Overall Confidence</h4>
              <div className="confidence-meter">
                <div 
                  className="confidence-bar"
                  style={{
                    width: `${analysis.confidence || 0}%`,
                    backgroundColor: getConfidenceColor(analysis.confidence)
                  }}
                ></div>
              </div>
              <span className="confidence-value">{(analysis.confidence || 0).toFixed(1)}%</span>
            </div>

            {/* Fact Check */}
            <div className="result-card fact-check-card">
              <h4>Fact Check Status</h4>
              <div className="status-indicator" style={{ color: getFactCheckColor(analysis.factCheck) }}>
                <span className="status-icon">
                  {analysis.factCheck === 'Reliable' ? '✅' : 
                   analysis.factCheck === 'Questionable' ? '⚠️' : '❌'}
                </span>
                <span className="status-text">{analysis.factCheck || 'Unknown'}</span>
              </div>
            </div>

            {/* Bias Detection */}
            <div className="result-card bias-card">
              <h4>Political Bias</h4>
              <div className="bias-indicator" style={{ color: getBiasColor(analysis.bias) }}>
                <span className="bias-icon">
                  {analysis.bias === 'Left' ? '⬅️' : 
                   analysis.bias === 'Right' ? '➡️' : '⚖️'}
                </span>
                <span className="bias-text">{analysis.bias || 'Unknown'}</span>
              </div>
            </div>

            {/* Sentiment */}
            <div className="result-card sentiment-card">
              <h4>Sentiment</h4>
              <div className="sentiment-indicator">
                <span className="sentiment-icon">
                  {analysis.sentiment === 'Positive' ? '😊' : 
                   analysis.sentiment === 'Negative' ? '😞' : '😐'}
                </span>
                <span className="sentiment-text">{analysis.sentiment || 'Unknown'}</span>
              </div>
            </div>

            {/* Emotions */}
            <div className="result-card emotions-card">
              <h4>Dominant Emotion</h4>
              <div className="emotion-indicator">
                <span className="emotion-icon">{getEmotionIcon(analysis.emotions)}</span>
                <span className="emotion-text">{analysis.emotions || 'neutral'}</span>
              </div>
            </div>

            {/* Credibility */}
            <div className="result-card credibility-card">
              <h4>Source Credibility</h4>
              <div className="credibility-indicator">
                <span className="credibility-icon">{getCredibilityIcon(analysis.credibility)}</span>
                <span className="credibility-text">{analysis.credibility || 'Unknown'}</span>
              </div>
            </div>
          </div>

          {/* Detailed Analysis */}
          {analysis.details && (
            <div className="detailed-analysis">
              <h4>📋 Detailed Analysis</h4>
              <div className="details-grid">
                {analysis.details.sentiment && (
                  <div className="detail-section">
                    <h5>Sentiment Details</h5>
                    <p>Score: {analysis.details.sentiment.score || 0}</p>
                    <p>Comparative: {(analysis.details.sentiment.comparative || 0).toFixed(3)}</p>
                    <p>Tokens: {analysis.details.sentiment.tokens || 0}</p>
                  </div>
                )}

                {analysis.details.bias && (
                  <div className="detail-section">
                    <h5>Bias Scores</h5>
                    <p>Left: {analysis.details.bias.scores?.left || 0}</p>
                    <p>Center: {analysis.details.bias.scores?.center || 0}</p>
                    <p>Right: {analysis.details.bias.scores?.right || 0}</p>
                  </div>
                )}

                {analysis.details.factCheck && (
                  <div className="detail-section">
                    <h5>Fact Check Details</h5>
                    <p>Factual Score: {analysis.details.factCheck.factualScore || 0}</p>
                    <p>Misleading Score: {analysis.details.factCheck.misleadingScore || 0}</p>
                    <p>Confidence: {((analysis.details.factCheck.confidence || 0) * 100).toFixed(1)}%</p>
                  </div>
                )}

                {analysis.details.emotions && (
                  <div className="detail-section">
                    <h5>Emotion Scores</h5>
                    {Object.entries(analysis.details.emotions.scores || {}).map(([emotion, score]) => (
                      <p key={emotion}>{emotion}: {score}</p>
                    ))}
                  </div>
                )}

                {analysis.details.credibility && (
                  <div className="detail-section">
                    <h5>Credibility Details</h5>
                    <p>High: {analysis.details.credibility.scores?.high || 0}</p>
                    <p>Medium: {analysis.details.credibility.scores?.medium || 0}</p>
                    <p>Low: {analysis.details.credibility.scores?.low || 0}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="analysis-timestamp">
            <small>Analysis completed at: {new Date(analysis.timestamp || Date.now()).toLocaleString()}</small>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAnalysis; 