const Sentiment = require('sentiment');
const natural = require('natural');
const nlp = require('compromise');

// Initialize sentiment analyzer
const sentiment = new Sentiment();

// Enhanced bias detection keywords and patterns
const BIAS_PATTERNS = {
  left: [
    'progressive', 'liberal', 'democratic', 'socialist', 'equality', 'diversity',
    'climate change', 'social justice', 'universal healthcare', 'minimum wage',
    'gun control', 'immigration reform', 'lgbtq+', 'feminism', 'blm', 'systemic racism',
    'wealth inequality', 'environmental protection', 'renewable energy', 'workers rights'
  ],
  right: [
    'conservative', 'republican', 'traditional', 'free market', 'small government',
    'second amendment', 'border security', 'pro-life', 'religious freedom',
    'tax cuts', 'deregulation', 'patriotism', 'family values', 'law and order',
    'individual responsibility', 'free speech', 'constitutional rights', 'national security'
  ],
  center: [
    'bipartisan', 'moderate', 'balanced', 'compromise', 'evidence-based',
    'data-driven', 'objective', 'neutral', 'factual', 'unbiased', 'research-based',
    'peer-reviewed', 'scientific consensus', 'fact-checked', 'verified'
  ]
};

// Enhanced fact-checking patterns
const MISLEADING_PATTERNS = [
  'fake news', 'conspiracy', 'hoax', 'cover-up', 'secret', 'they don\'t want you to know',
  'shocking truth', 'mainstream media lies', 'alternative facts', 'deep state',
  'wake up sheeple', 'do your own research', 'trust the plan', 'qanon',
  'vaccine microchip', '5g coronavirus', 'flat earth', 'moon landing fake'
];

// Emotion detection patterns
const EMOTION_PATTERNS = {
  anger: ['angry', 'furious', 'outraged', 'disgusted', 'hate', 'terrible', 'awful'],
  fear: ['scared', 'afraid', 'terrified', 'worried', 'anxious', 'panic', 'threat'],
  joy: ['happy', 'excited', 'thrilled', 'amazing', 'wonderful', 'fantastic', 'great'],
  sadness: ['sad', 'depressed', 'miserable', 'heartbroken', 'disappointed', 'grief'],
  surprise: ['shocked', 'surprised', 'amazed', 'astonished', 'unbelievable', 'incredible'],
  trust: ['trust', 'believe', 'confident', 'reliable', 'honest', 'truthful', 'credible'],
  disgust: ['disgusting', 'revolting', 'sickening', 'nauseating', 'repulsive'],
  anticipation: ['expect', 'anticipate', 'predict', 'forecast', 'upcoming', 'future']
};

// Source credibility indicators
const CREDIBILITY_INDICATORS = {
  high: [
    'peer-reviewed', 'scientific study', 'research paper', 'academic journal',
    'university', 'government report', 'official data', 'statistics bureau',
    'fact-checked', 'verified source', 'primary source', 'original research'
  ],
  medium: [
    'news article', 'journalist', 'reporter', 'interview', 'expert opinion',
    'analysis', 'investigation', 'documentary', 'official statement'
  ],
  low: [
    'anonymous source', 'unverified', 'rumor', 'gossip', 'social media post',
    'viral video', 'internet comment', 'personal opinion', 'conspiracy theory'
  ]
};

/**
 * Main analysis function that combines all analysis types
 */
async function analyzeText(text) {
  try {
    // Run all analyses in parallel
    const [sentimentResult, biasResult, factCheckResult, emotionResult, credibilityResult] = await Promise.all([
      analyzeSentiment(text),
      analyzeBias(text),
      analyzeFactCheck(text),
      analyzeEmotions(text),
      analyzeCredibility(text)
    ]);

    // Calculate overall confidence score
    const confidence = calculateConfidence(sentimentResult, biasResult, factCheckResult, credibilityResult);

    return {
      factCheck: factCheckResult.status,
      bias: biasResult.detectedBias,
      sentiment: sentimentResult.overall,
      emotions: emotionResult.dominantEmotion,
      credibility: credibilityResult.level,
      confidence: confidence,
      details: {
        sentiment: sentimentResult,
        bias: biasResult,
        factCheck: factCheckResult,
        emotions: emotionResult,
        credibility: credibilityResult
      },
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('Analysis error:', error);
    throw new Error('Failed to analyze text');
  }
}

/**
 * Analyze sentiment of the text
 */
function analyzeSentiment(text) {
  const result = sentiment.analyze(text);
  
  // Convert score to sentiment category
  let overall = 'Neutral';
  if (result.score > 2) overall = 'Positive';
  else if (result.score < -2) overall = 'Negative';

  return {
    score: result.score,
    comparative: result.comparative,
    overall: overall,
    positive: result.positive,
    negative: result.negative,
    tokens: result.tokens.length
  };
}

/**
 * Analyze political bias in the text
 */
function analyzeBias(text) {
  const lowerText = text.toLowerCase();
  const doc = nlp(lowerText);
  
  // Count bias indicators
  const biasScores = {
    left: 0,
    right: 0,
    center: 0
  };

  // Check for bias patterns
  Object.entries(BIAS_PATTERNS).forEach(([bias, keywords]) => {
    keywords.forEach(keyword => {
      const matches = doc.match(keyword).length;
      biasScores[bias] += matches;
    });
  });

  // Determine dominant bias
  let detectedBias = 'Center';
  let maxScore = biasScores.center;
  
  if (biasScores.left > maxScore) {
    detectedBias = 'Left';
    maxScore = biasScores.left;
  }
  if (biasScores.right > maxScore) {
    detectedBias = 'Right';
    maxScore = biasScores.right;
  }

  return {
    detectedBias,
    scores: biasScores,
    confidence: Math.min(maxScore / 3, 1) // Normalize confidence
  };
}

/**
 * Analyze fact-check status with enhanced patterns
 */
function analyzeFactCheck(text) {
  const lowerText = text.toLowerCase();
  const doc = nlp(lowerText);
  
  // Check for misleading patterns
  let misleadingScore = 0;
  MISLEADING_PATTERNS.forEach(pattern => {
    const matches = doc.match(pattern).length;
    misleadingScore += matches;
  });

  // Check for factual indicators
  const factualIndicators = [
    'study shows', 'research indicates', 'according to', 'data from',
    'statistics', 'evidence', 'peer-reviewed', 'scientific', 'verified',
    'fact-checked', 'official report', 'government data', 'academic research'
  ];
  
  let factualScore = 0;
  factualIndicators.forEach(indicator => {
    const matches = doc.match(indicator).length;
    factualScore += matches;
  });

  // Determine fact-check status
  let status = 'Reliable';
  if (misleadingScore > factualScore) {
    status = 'Misleading';
  } else if (misleadingScore > 0) {
    status = 'Questionable';
  }

  return {
    status,
    misleadingScore,
    factualScore,
    confidence: Math.min((factualScore - misleadingScore + 5) / 10, 1)
  };
}

/**
 * Analyze emotional content of the text
 */
function analyzeEmotions(text) {
  const lowerText = text.toLowerCase();
  const doc = nlp(lowerText);
  
  const emotionScores = {};
  
  // Count emotion indicators
  Object.entries(EMOTION_PATTERNS).forEach(([emotion, keywords]) => {
    emotionScores[emotion] = 0;
    keywords.forEach(keyword => {
      const matches = doc.match(keyword).length;
      emotionScores[emotion] += matches;
    });
  });

  // Find dominant emotion
  let dominantEmotion = 'neutral';
  let maxScore = 0;
  
  Object.entries(emotionScores).forEach(([emotion, score]) => {
    if (score > maxScore) {
      dominantEmotion = emotion;
      maxScore = score;
    }
  });

  return {
    dominantEmotion,
    scores: emotionScores,
    confidence: Math.min(maxScore / 5, 1)
  };
}

/**
 * Analyze source credibility
 */
function analyzeCredibility(text) {
  const lowerText = text.toLowerCase();
  const doc = nlp(lowerText);
  
  const credibilityScores = {
    high: 0,
    medium: 0,
    low: 0
  };

  // Check for credibility indicators
  Object.entries(CREDIBILITY_INDICATORS).forEach(([level, keywords]) => {
    keywords.forEach(keyword => {
      const matches = doc.match(keyword).length;
      credibilityScores[level] += matches;
    });
  });

  // Determine credibility level
  let level = 'Medium';
  let maxScore = credibilityScores.medium;
  
  if (credibilityScores.high > maxScore) {
    level = 'High';
    maxScore = credibilityScores.high;
  }
  if (credibilityScores.low > maxScore) {
    level = 'Low';
    maxScore = credibilityScores.low;
  }

  return {
    level,
    scores: credibilityScores,
    confidence: Math.min(maxScore / 3, 1)
  };
}

/**
 * Calculate overall confidence score with enhanced weighting
 */
function calculateConfidence(sentiment, bias, factCheck, credibility) {
  const sentimentConfidence = Math.abs(sentiment.comparative) * 100;
  const biasConfidence = bias.confidence * 100;
  const factCheckConfidence = factCheck.confidence * 100;
  const credibilityConfidence = credibility.confidence * 100;
  
  // Enhanced weighted average with credibility focus
  const confidence = (
    sentimentConfidence * 0.2 +
    biasConfidence * 0.25 +
    factCheckConfidence * 0.35 +
    credibilityConfidence * 0.2
  );
  
  return Math.min(Math.max(confidence, 0), 100);
}

module.exports = {
  analyzeText,
  analyzeSentiment,
  analyzeBias,
  analyzeFactCheck,
  analyzeEmotions,
  analyzeCredibility
}; 