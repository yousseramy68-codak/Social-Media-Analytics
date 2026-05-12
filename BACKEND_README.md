# Social Media Analytics Backend

Backend server for Social Media Analytics Dashboard - connects to real APIs for YouTube, Facebook, Instagram, Twitter, and TikTok.

## 📋 Requirements

- Node.js (v14 or higher)
- npm

## 🚀 Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Configure API Keys:**

Edit `.env` file and add your API credentials:

```env
# YouTube API
YOUTUBE_API_KEY=your_youtube_api_key_here

# Facebook API
FACEBOOK_ACCESS_TOKEN=your_facebook_token_here
FACEBOOK_APP_ID=your_facebook_app_id

# Instagram API
INSTAGRAM_ACCESS_TOKEN=your_instagram_token_here

# Twitter API
TWITTER_BEARER_TOKEN=your_twitter_bearer_token_here

# TikTok API
TIKTOK_ACCESS_TOKEN=your_tiktok_token_here

PORT=5000
NODE_ENV=development
```

## 🔑 Getting API Keys

### YouTube
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable YouTube Data API v3
4. Create API key in Credentials
5. Copy the key to `.env`

### Facebook & Instagram
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create an app
3. Get access token from Instagram Graph API
4. Add to `.env`

### Twitter
1. Go to [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard)
2. Create an app
3. Generate Bearer Token
4. Add to `.env`

### TikTok
1. Go to [TikTok Developer](https://developers.tiktok.com/)
2. Create an app
3. Get access token
4. Add to `.env`

## ▶️ Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

Server will run on `http://localhost:5000`

## 📡 API Endpoints

### Health Check
```
GET /api/health
```

### YouTube
- `POST /api/youtube/stats` - Get channel statistics
- `POST /api/youtube/videos` - Get channel videos
- `POST /api/youtube/search` - Search videos
- `POST /api/youtube/video-stats` - Get video statistics

**Request body:**
```json
{
  "channelId": "UCxxxxxx or @username",
  "apiKey": "your_youtube_api_key"
}
```

### Facebook
- `POST /api/facebook/stats` - Get page statistics
- `POST /api/facebook/posts` - Get page posts
- `POST /api/facebook/post-engagement` - Get post engagement

**Request body:**
```json
{
  "pageId": "your_page_id",
  "accessToken": "your_access_token"
}
```

### Instagram
- `POST /api/instagram/stats` - Get account statistics
- `POST /api/instagram/media` - Get account media
- `POST /api/instagram/media-insights` - Get media insights

**Request body:**
```json
{
  "userId": "your_user_id",
  "accessToken": "your_access_token"
}
```

### Twitter
- `POST /api/twitter/stats` - Get user statistics
- `POST /api/twitter/tweets` - Get user tweets
- `POST /api/twitter/tweet-details` - Get tweet details
- `POST /api/twitter/search` - Search tweets

**Request body:**
```json
{
  "username": "your_username",
  "bearerToken": "your_bearer_token"
}
```

### TikTok
- `POST /api/tiktok/stats` - Get user information
- `POST /api/tiktok/videos` - Get user videos
- `POST /api/tiktok/video-details` - Get video details
- `POST /api/tiktok/video-analytics` - Get video analytics

**Request body:**
```json
{
  "userId": "your_user_id",
  "accessToken": "your_access_token"
}
```

### Generic Endpoint
```
POST /api/fetch-data
```

**Request body:**
```json
{
  "platform": "youtube|facebook|instagram|twitter|tiktok",
  "channelId": "channel_id_or_username",
  "apiKey": "api_key_or_token"
}
```

## 🔒 Security Notes

- Never commit `.env` file with real API keys
- Use environment variables for production
- Implement rate limiting (already included)
- Validate all inputs on backend
- Use HTTPS in production

## 📁 Project Structure

```
├── server.js              # Main server file
├── .env                   # Environment variables
├── package.json           # Dependencies
├── services/              # API service classes
│   ├── youtubeService.js
│   ├── facebookService.js
│   ├── instagramService.js
│   ├── twitterService.js
│   └── tiktokService.js
├── routes/                # API routes
│   ├── youtube.js
│   ├── facebook.js
│   ├── instagram.js
│   ├── twitter.js
│   └── tiktok.js
└── utils/                 # Utility functions
```

## 🐛 Troubleshooting

### "Module not found" error
```bash
npm install
```

### CORS errors
Update CORS origins in `server.js` line 13:
```javascript
origin: ['http://localhost:3000', 'your-domain.com']
```

### API authentication errors
- Check API keys in `.env`
- Verify tokens are still valid
- Check API quotas on respective platforms

## 📝 Example Frontend Integration

```javascript
// Fetch YouTube channel data
const response = await fetch('http://localhost:5000/api/fetch-data', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    platform: 'youtube',
    channelId: 'UCxxxxxx',
    apiKey: 'your_api_key'
  })
});

const data = await response.json();
console.log(data.data); // Channel statistics
```

## 📄 License

MIT

## 📞 Support

For issues or questions:
1. Check API documentation for each platform
2. Verify API keys are correct
3. Check network requests in browser DevTools
4. Review server logs
