# 🚀 Quick Start Guide

## In 5 Minutes: Get Your Dashboard Running

### ✅ Prerequisites
- Node.js installed ([Download](https://nodejs.org/))
- API keys from at least one platform (optional for testing UI)

---

## 🎯 Step 1: Install Dependencies (2 min)

```bash
npm install
```

✅ This installs Express, CORS, Axios, and other dependencies

---

## 🎯 Step 2: Setup Environment (1 min)

Create `.env` file in the project root:

```env
YOUTUBE_API_KEY=your_key_here
FACEBOOK_ACCESS_TOKEN=your_token_here
INSTAGRAM_ACCESS_TOKEN=your_token_here
TWITTER_BEARER_TOKEN=your_token_here
TIKTOK_ACCESS_TOKEN=your_token_here
PORT=5000
NODE_ENV=development
```

**Don't have API keys yet?** Skip this step and test with the UI only!

---

## 🎯 Step 3: Start Backend Server (1 min)

```bash
npm start
```

You should see:
```
✅ Server running on http://localhost:5000
📊 Health check: http://localhost:5000/api/health
```

---

## 🎯 Step 4: Open Frontend (1 min)

### Option A: Using VS Code Live Server
- Right-click `index.html` → "Open with Live Server"

### Option B: Using Python
```bash
python -m http.server 8000
```
Then open: `http://localhost:8000`

### Option C: Direct File
- Double-click `index.html` in file explorer
- Or drag to browser

---

## ✨ Done! Now What?

### Test Without API Keys
1. Open the dashboard
2. You'll see "No Channels Yet"
3. Try adding a dummy channel to test the UI

### Test With Real API Keys
1. Get API keys from platforms (see [API Keys Guide](#getting-api-keys))
2. Add them to `.env`
3. Restart backend: `npm start`
4. Add channel in dashboard with real credentials

---

## 📲 Getting API Keys (Quick Links)

- **YouTube**: https://console.cloud.google.com/
- **Facebook**: https://developers.facebook.com/
- **Instagram**: https://developers.facebook.com/ (same as Facebook)
- **Twitter**: https://developer.twitter.com/
- **TikTok**: https://developers.tiktok.com/

Each takes about 5-10 minutes to get a key.

---

## 🔧 Troubleshooting

### "Cannot find module" Error
```bash
rm -rf node_modules
npm install
```

### Port 5000 Already in Use
```bash
# Change PORT in .env to 3000 or another port
PORT=3000
# Update script.js line 18:
this.API_BASE_URL = 'http://localhost:3000/api';
```

### CORS Error in Browser
- Make sure backend is running on port 5000
- Check browser console (F12) for full error

### API Connection Failed
- Verify .env file exists with correct keys
- Check API keys are valid and active on platform
- Check internet connection

---

## 📊 Dashboard Features

### Add Channel
1. Click "Add New Channel"
2. Select platform
3. Enter channel name
4. Paste API key
5. Click "Connect Channel"

### View Stats
- See followers, views in real-time
- All data stored locally (no server needed after first load)

### Refresh Data
- Click "Refresh" button to update stats

### Delete Channel
- Click "Delete" to remove

---

## 🎓 Learning Resources

### Backend
- See [BACKEND_README.md](BACKEND_README.md) for API details
- Check `services/` folder for implementation

### Frontend
- See [style-new.css](style-new.css) for UI styling
- See [script.js](script.js) for frontend logic

### API Documentation
- [YouTube Data API](https://developers.google.com/youtube/v3)
- [Facebook Graph API](https://developers.facebook.com/docs/graph-api/)
- [Instagram Graph API](https://developers.instagram.com/docs/instagram-api)
- [Twitter API v2](https://developer.twitter.com/en/docs/twitter-api)
- [TikTok Open API](https://developers.tiktok.com/doc/open-api-overview)

---

## 🚀 Next Steps

1. **Customize UI**: Edit `style-new.css`
2. **Add Features**: Modify `script.js`
3. **Add More Platforms**: Create new service in `services/`
4. **Deploy**: Push to Heroku/Vercel

---

## ❓ Still Have Questions?

### Check Documentation
- [README.md](README.md) - Full documentation
- [BACKEND_README.md](BACKEND_README.md) - Backend API details

### Common Issues
- API keys not working? → Verify on platform dashboard
- Port in use? → Change PORT in .env
- Frontend can't reach backend? → Check both are running

---

**You're all set! 🎉 Happy analyzing!**
