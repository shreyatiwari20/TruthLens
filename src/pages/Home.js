import React, { useState } from 'react';
import InputForm from '../components/InputForm';
import ResultCard from '../components/ResultCard';
import BiasMeter from '../components/BiasMeter';
import SentimentBar from '../components/SentimentBar';
import LoadingSpinner from '../components/LoadingSpinner';
import AIAnalysis from '../components/AIAnalysis';

const Home = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (text) => {
    setLoading(true);
    try {
      const analysis = await import('../services/api').then(module => module.analyzeText(text));
      setResult(analysis);
    } catch (error) {
      console.error('Analysis failed:', error);
      setResult({ error: 'Analysis failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      {/* Header */}
      <header className="site-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🔍</span>
            <span className="logo-text">TruthLens</span>
          </div>
          <nav className="nav-links">
            <a href="#features" className="nav-link">Features</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#contact" className="nav-link">Contact</a>
            <a href="/login" className="nav-link login-link">Login</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">AI-Powered Content Analysis</h1>
          <p className="hero-description">
            Detect bias, analyze sentiment, and verify facts with our advanced AI technology.
            Get instant insights into any text content.
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">99%</span>
              <span className="stat-label">Accuracy</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Analyses</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Analysis Section */}
      <section className="analysis-section">
        <div className="analysis-container">
          <div className="analysis-header">
            <h2 className="section-title">Content Analysis Tool</h2>
            <p className="section-description">
              Paste any text content below to analyze it for bias, sentiment, and factual accuracy.
            </p>
          </div>

          <InputForm onAnalyze={handleAnalyze} />

          {loading && (
            <div className="loading-container">
              <LoadingSpinner />
              <p className="loading-text">Analyzing your content...</p>
            </div>
          )}

          {result && !loading && (
            <div className="results-container">
              <ResultCard result={result} />
              <div className="metrics-grid">
                <BiasMeter bias={result.bias} />
                <SentimentBar sentiment={result.sentiment} />
              </div>
            </div>
          )}

          {/* Enhanced AI Analysis Component */}
          <AIAnalysis />
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="features-container">
          <h2 className="section-title">Why Choose TruthLens?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3 className="feature-title">Advanced AI</h3>
              <p className="feature-description">
                Powered by cutting-edge natural language processing and machine learning algorithms.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Instant Results</h3>
              <p className="feature-description">
                Get comprehensive analysis results in seconds, not minutes.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3 className="feature-title">Privacy First</h3>
              <p className="feature-description">
                Your data is processed securely and never stored permanently.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">Detailed Insights</h3>
              <p className="feature-description">
                Receive comprehensive reports with bias scores, sentiment analysis, and fact-checking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-content">
            <h2 className="section-title">About TruthLens</h2>
            <p className="about-description">
              TruthLens is an innovative platform designed to help users navigate the complex landscape 
              of digital content. Our AI-powered tools provide objective analysis to help you make 
              informed decisions about the information you consume and share.
            </p>
            <div className="about-stats">
              <div className="about-stat">
                <span className="about-stat-number">50+</span>
                <span className="about-stat-label">Bias Patterns Detected</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-number">100+</span>
                <span className="about-stat-label">Fact-Checking Sources</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-number">1M+</span>
                <span className="about-stat-label">Words Analyzed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <div className="contact-container">
          <h2 className="section-title">Get in Touch</h2>
          <p className="contact-description">
            Have questions or suggestions? We'd love to hear from you.
          </p>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <span className="contact-text">hello@truthlens.com</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">🌐</span>
              <span className="contact-text">www.truthlens.com</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📱</span>
              <span className="contact-text">+1 (555) 123-4567</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">TruthLens</h3>
            <p className="footer-description">
              Empowering users with AI-driven content analysis and fact-checking tools.
            </p>
          </div>
          <div className="footer-section">
            <h4 className="footer-subtitle">Quick Links</h4>
            <div className="footer-links">
              <a href="#features" className="footer-link">Features</a>
              <a href="#about" className="footer-link">About</a>
              <a href="#contact" className="footer-link">Contact</a>
            </div>
          </div>
          <div className="footer-section">
            <h4 className="footer-subtitle">Legal</h4>
            <div className="footer-links">
              <a href="#privacy" className="footer-link">Privacy Policy</a>
              <a href="#terms" className="footer-link">Terms of Service</a>
              <a href="#cookies" className="footer-link">Cookie Policy</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2024 TruthLens. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;