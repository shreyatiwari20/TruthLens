import React from "react";

const About = () => (
  <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
    <div className="max-w-3xl bg-white shadow-lg rounded-2xl p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
        About TruthLens
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        TruthLens is an AI-powered rumor and bias detector designed to help users
        identify misinformation, emotional manipulation, and political biases in
        text content. Using advanced natural language processing and sentiment
        analysis, TruthLens provides clear, actionable insights about the
        reliability and objectivity of any piece of writing.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Our mission is to empower readers everywhere with tools to critically
        evaluate the content they consume, fostering a more informed and
        discerning public discourse.
      </p>
      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Advanced Fact-Check Integration</li>
        <li>Political Bias Spectrum Analysis</li>
        <li>Emotional Sentiment Detection</li>
        <li>Chrome Extension for Real-Time Analysis</li>
      </ul>
      <p className="text-center text-gray-600 text-sm">
        ©️ {new Date().getFullYear()} TruthLens. All rights reserved.
      </p>
    </div>
  </div>
);

export default About;