const express = require('express');
const cors = require('cors');
require('dotenv').config();
const rateLimit = require('express-rate-limit');

// Import route handlers
const youtubeRoutes = require('./routes/youtube');
const facebookRoutes = require('./routes/facebook');
const instagramRoutes = require('./routes/instagram');
const twitterRoutes = require('./routes/twitter');
const tiktokRoutes = require('./routes/tiktok');

const app = express();

// Middleware
app.use(express.json());

// CORS Configuration
const corsOptions = {
  origin: function (origin, callback) {
    const whitelist = [
      'http://localhost:3000',
      'http://localhost:8000',
      'http://localhost:5000',
      'http://127.0.0.1:5500',
      'http://localhost:5500',
      'file://'  // Allow file:// protocol for local HTML files
    ];
    
    if (!origin || whitelist.includes(origin)) {
      callback(null, true);
    } else {
      console.log('⚠️ CORS blocked:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Social Media Analytics Backend is running',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/youtube', youtubeRoutes);
app.use('/api/facebook', facebookRoutes);
app.use('/api/instagram', instagramRoutes);
app.use('/api/twitter', twitterRoutes);
app.use('/api/tiktok', tiktokRoutes);

// Generic Data Fetch Endpoint
app.post('/api/fetch-data', async (req, res) => {
  try {
    const { platform, channelId, apiKey } = req.body;

    if (!platform || !channelId || !apiKey) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: platform, channelId, apiKey'
      });
    }

    let data;

    switch (platform.toLowerCase()) {
      case 'youtube':
        data = await require('./services/youtubeService').getChannelStats(channelId, apiKey);
        break;
      case 'facebook':
        data = await require('./services/facebookService').getPageStats(channelId, apiKey);
        break;
      case 'instagram':
        data = await require('./services/instagramService').getAccountStats(channelId, apiKey);
        break;
      case 'twitter':
        data = await require('./services/twitterService').getUserStats(channelId, apiKey);
        break;
      case 'tiktok':
        data = await require('./services/tiktokService').getUserStats(channelId, apiKey);
        break;
      default:
        return res.status(400).json({
          success: false,
          message: `Platform ${platform} is not supported`
        });
    }

    res.json({
      success: true,
      platform,
      data
    });

  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({
      success: false,
      message: error.message,
      error: process.env.NODE_ENV === 'development' ? error.toString() : 'Server error'
    });
  }
});

// 404 Handler
app.use((req, res) => {
  console.log(`❌ 404 - Endpoint not found: ${req.method} ${req.path}`);
  res.status(404).json({
    success: false,
    message: 'Endpoint not found',
    path: req.path,
    method: req.method,
    availableEndpoints: {
      health: 'GET /api/health',
      fetchData: 'POST /api/fetch-data',
      youtube: 'POST /api/youtube/stats',
      facebook: 'POST /api/facebook/stats',
      instagram: 'POST /api/instagram/stats',
      twitter: 'POST /api/twitter/stats',
      tiktok: 'POST /api/tiktok/stats'
    }
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.toString() : undefined
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔗 Platform: ${process.env.NODE_ENV}`);
});
