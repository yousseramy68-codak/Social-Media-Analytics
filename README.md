# Social Media Analytics Dashboard

A professional dashboard to connect and analyze multiple social media channels including YouTube, Facebook, Instagram, Twitter, and TikTok.

## 🎯 Features

✨ **Multi-Platform Support:**
- YouTube Channel Analytics
- Facebook Page Insights
- Instagram Account Statistics
- Twitter User Analytics
- TikTok Creator Analytics

📊 **Dashboard Features:**
- Real-time channel statistics
- Engagement metrics
- Video/Post performance
- Follower count tracking
- Beautiful UI with responsive design

🔐 **Security:**
- Encrypted API key storage
- CORS protection
- Rate limiting
- Input validation

## 📁 Project Structure

```
Dashboard/
├── index.html              # Frontend HTML
├── style-new.css          # Frontend CSS
├── script.js              # Frontend JavaScript
├── server.js              # Backend Express server
├── package.json           # Dependencies
├── .env                   # API Keys (create this)
├── BACKEND_README.md      # Backend documentation
├── services/              # API service classes
│   ├── youtubeService.js
│   ├── facebookService.js
│   ├── instagramService.js
│   ├── twitterService.js
│   └── tiktokService.js
├── routes/                # API endpoints
│   ├── youtube.js
│   ├── facebook.js
│   ├── instagram.js
│   ├── twitter.js
│   └── tiktok.js
└── utils/                 # Utility functions
```

## 🚀 Quick Start

### Step 1: Get Your API Keys

Before starting, you need API keys from each platform:

**YouTube:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create project → Enable YouTube Data API v3
3. Create API Key in Credentials

**Facebook & Instagram:**
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create app → Get Instagram Graph API token

**Twitter:**
1. Go to [Twitter Developer Portal](https://developer.twitter.com/)
2. Create app → Get Bearer Token

**TikTok:**
1. Go to [TikTok Developer](https://developers.tiktok.com/)
2. Create app → Get Access Token

### Step 2: Setup Backend

1. **Install dependencies:**
```bash
npm install
```

2. **Create `.env` file** in the project root:
```env
YOUTUBE_API_KEY=your_youtube_key
FACEBOOK_ACCESS_TOKEN=your_facebook_token
INSTAGRAM_ACCESS_TOKEN=your_instagram_token
TWITTER_BEARER_TOKEN=your_twitter_token
TIKTOK_ACCESS_TOKEN=your_tiktok_token
PORT=5000
NODE_ENV=development
```

3. **Start backend server:**
```bash
npm install -g nodemon  # Optional: for auto-reload
npm start               # or: npm run dev
```

✅ Backend will run on `http://localhost:5000`

### Step 3: Open Frontend

1. **Open `index.html` in your browser:**
   - Using VS Code Live Server
   - Or open directly: `file:///path/to/index.html`

2. **Or run with Python:**
```bash
python -m http.server 8000
# Then visit http://localhost:8000
```

## 📚 Usage

1. **Add a Channel:**
   - Click "Add New Channel" button
   - Select platform
   - Enter channel name and ID
   - Paste your API key
   - Click "Connect Channel"

2. **View Analytics:**
   - Dashboard shows real-time stats
   - See followers, views, engagement

3. **Refresh Data:**
   - Click "Refresh" button on any channel
   - Get latest statistics

4. **Delete Channel:**
   - Click "Delete" to remove

## 🔌 API Endpoints

### Health Check
```
GET http://localhost:5000/api/health
```

### Fetch Any Platform Data
```
POST http://localhost:5000/api/fetch-data

Body:
{
  "platform": "youtube|facebook|instagram|twitter|tiktok",
  "channelId": "channel_id_or_username",
  "apiKey": "your_api_key_or_token"
}
```

### Platform-Specific Endpoints

**YouTube:**
- `POST /api/youtube/stats` - Channel statistics
- `POST /api/youtube/videos` - Channel videos
- `POST /api/youtube/search` - Search videos

**Facebook:**
- `POST /api/facebook/stats` - Page statistics
- `POST /api/facebook/posts` - Page posts
- `POST /api/facebook/post-engagement` - Post engagement

**Instagram:**
- `POST /api/instagram/stats` - Account statistics
- `POST /api/instagram/media` - Account media
- `POST /api/instagram/media-insights` - Media insights

**Twitter:**
- `POST /api/twitter/stats` - User statistics
- `POST /api/twitter/tweets` - User tweets
- `POST /api/twitter/search` - Search tweets

**TikTok:**
- `POST /api/tiktok/stats` - User info
- `POST /api/tiktok/videos` - User videos
- `POST /api/tiktok/video-details` - Video details

See [BACKEND_README.md](BACKEND_README.md) for detailed API documentation.

## 🛠️ Development

### Frontend Only (Mock Data)
If you just want to test the UI without backend:
- Open `index.html` directly
- Dashboard will show "No Channels" state
- Add dummy data (channels will be created locally)

### Full Stack (Frontend + Backend)
1. Start backend: `npm start`
2. Open frontend: Open `index.html`
3. Add real API keys
4. Dashboard will fetch real data

### Auto-reload Development
```bash
npm install -g nodemon
npm run dev
```

## 🐛 Troubleshooting

### Backend not responding
```
⚠️ Check if npm dependencies are installed
npm install

⚠️ Check if server is running on port 5000
netstat -an | grep 5000

⚠️ Check .env file has correct API keys
```

### CORS Errors
- Make sure backend is running
- Check browser console for details
- Update CORS origins in `server.js` if needed

### API Connection Failed
- Verify API keys are correct and active
- Check API quotas on respective platforms
- Verify internet connection

### "Cannot find module" error
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

## 📊 Data Structure

Each channel stores:
```json
{
  "id": 1234567890,
  "name": "My Channel",
  "platform": "youtube",
  "channelId": "UCxxxxxx",
  "apiKey": "encrypted_key",
  "createdAt": "4/21/2026",
  "stats": {
    "subscribers": 45000,
    "views": 1200000,
    ...
  }
}
```

## 🔒 Security

- API keys are encrypted with Base64 (use proper encryption for production)
- Never commit `.env` with real keys
- Use environment variables in production
- Implement OAuth for sensitive operations
- Add rate limiting (already implemented)

## 🚀 Deployment

### Deploy Backend (Heroku)
```bash
git init
git add .
git commit -m "Initial commit"
heroku create
git push heroku main
```

### Deploy Frontend (Netlify/Vercel)
1. Push to GitHub
2. Connect repository to Netlify/Vercel
3. Update API_BASE_URL in script.js to production backend

## 📝 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| YOUTUBE_API_KEY | YouTube API Key | AIzaSyD... |
| FACEBOOK_ACCESS_TOKEN | Facebook Access Token | EAABa... |
| INSTAGRAM_ACCESS_TOKEN | Instagram Token | IGQVJf... |
| TWITTER_BEARER_TOKEN | Twitter Bearer Token | AAAAAAAAAAAAAAAAAAAAAxxxx |
| TIKTOK_ACCESS_TOKEN | TikTok Access Token | act_xxxxx |
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development/production |

## 📞 Support

- Check API documentation for each platform
- Review browser console for errors
- Check server logs: `npm start`
- Verify API keys and quotas

## 📄 License

MIT License

## ✨ Coming Soon

- 📈 Advanced analytics charts
- 🔔 Real-time notifications
- 📅 Scheduled reports
- 🎨 Custom themes
- 💾 Data export (CSV, PDF)
- 🌐 Multi-language support

---

**Happy Analyzing! 🚀**
