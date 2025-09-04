const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { analyzeText, analyzeSentiment, analyzeBias, analyzeFactCheck, analyzeEmotions, analyzeCredibility } = require('./services/analysisService');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'TruthLens AI API is running' });
});

// Main analysis endpoint
app.post('/analyze', async (req, res) => {
  try {
    const { text } = req.body;
    
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ 
        error: 'Text content is required' 
      });
    }

    if (text.length > 10000) {
      return res.status(400).json({ 
        error: 'Text too long. Maximum 10,000 characters allowed.' 
      });
    }

    console.log('🤖 AI Analysis started for text:', text.substring(0, 100) + '...');
    
    const analysis = await analyzeText(text);
    
    console.log('✅ Analysis completed:', {
      factCheck: analysis.factCheck,
      bias: analysis.bias,
      sentiment: analysis.sentiment,
      emotions: analysis.emotions,
      credibility: analysis.credibility,
      confidence: analysis.confidence
    });
    
    res.json(analysis);
  } catch (error) {
    console.error('❌ Analysis error:', error);
    res.status(500).json({ 
      error: 'AI Analysis failed', 
      details: error.message 
    });
  }
});

// Real-time analysis endpoint for streaming results
app.post('/analyze/realtime', async (req, res) => {
  try {
    const { text } = req.body;
    
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ 
        error: 'Text content is required' 
      });
    }

    // Set headers for streaming
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    });

    // Send initial status
    res.write(`data: ${JSON.stringify({ type: 'status', message: 'AI Analysis started...' })}\n\n`);

    // Run analyses sequentially for real-time updates
    const analyses = [
      { name: 'Sentiment Analysis', func: analyzeSentiment },
      { name: 'Bias Detection', func: analyzeBias },
      { name: 'Fact-Checking', func: analyzeFactCheck },
      { name: 'Emotion Analysis', func: analyzeEmotions },
      { name: 'Credibility Assessment', func: analyzeCredibility }
    ];

    const results = {};
    
    for (const analysis of analyses) {
      try {
        const result = await analysis.func(text);
        results[analysis.name.toLowerCase().replace(' ', '')] = result;
        
        // Send progress update
        res.write(`data: ${JSON.stringify({ 
          type: 'progress', 
          analysis: analysis.name, 
          result: result 
        })}\n\n`);
        
        // Small delay for real-time effect
        await new Promise(resolve => setTimeout(resolve, 500));
      } catch (error) {
        console.error(`Error in ${analysis.name}:`, error);
      }
    }

    // Calculate final confidence
    const confidence = calculateFinalConfidence(results);
    
    // Send final result
    const finalResult = {
      type: 'complete',
      factCheck: results.factchecking?.status || 'Unknown',
      bias: results.biasdetection?.detectedBias || 'Unknown',
      sentiment: results.sentimentanalysis?.overall || 'Unknown',
      emotions: results.emotionanalysis?.dominantEmotion || 'neutral',
      credibility: results.credibilityassessment?.level || 'Unknown',
      confidence: confidence,
      details: results,
      timestamp: new Date().toISOString()
    };

    res.write(`data: ${JSON.stringify(finalResult)}\n\n`);
    res.end();
    
  } catch (error) {
    console.error('❌ Real-time analysis error:', error);
    res.write(`data: ${JSON.stringify({ 
      type: 'error', 
      error: 'Real-time analysis failed' 
    })}\n\n`);
    res.end();
  }
});

// Individual analysis endpoints
app.post('/analyze/sentiment', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text required' });
    
    const result = await analyzeSentiment(text);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Sentiment analysis failed' });
  }
});

app.post('/analyze/bias', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text required' });
    
    const result = await analyzeBias(text);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Bias analysis failed' });
  }
});

app.post('/analyze/factcheck', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text required' });
    
    const result = await analyzeFactCheck(text);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Fact-checking failed' });
  }
});

app.post('/analyze/emotions', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text required' });
    
    const result = await analyzeEmotions(text);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Emotion analysis failed' });
  }
});

app.post('/analyze/credibility', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text required' });
    
    const result = await analyzeCredibility(text);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Credibility analysis failed' });
  }
});

// Helper function for real-time confidence calculation
function calculateFinalConfidence(results) {
  const sentimentConfidence = Math.abs(results.sentimentanalysis?.comparative || 0) * 100;
  const biasConfidence = (results.biasdetection?.confidence || 0) * 100;
  const factCheckConfidence = (results.factchecking?.confidence || 0) * 100;
  const credibilityConfidence = (results.credibilityassessment?.confidence || 0) * 100;
  
  const confidence = (
    sentimentConfidence * 0.2 +
    biasConfidence * 0.25 +
    factCheckConfidence * 0.35 +
    credibilityConfidence * 0.2
  );
  
  return Math.min(Math.max(confidence, 0), 100);
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!' 
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'AI endpoint not found' 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 TruthLens AI API server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🤖 AI Analysis: http://localhost:${PORT}/analyze`);
  console.log(`⚡ Real-time Analysis: http://localhost:${PORT}/analyze/realtime`);
}); 