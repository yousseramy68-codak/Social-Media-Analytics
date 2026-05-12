# 🐛 Debugging Guide

## "Endpoint not found" Error

### الأسباب المحتملة:

1. **Backend ما يشتغل** ❌
   ```bash
   npm start
   ```

2. **CORS Error** ❌
   - تأكد أن localhost في الـ CORS origins
   - Server.js line 17:
   ```javascript
   origin: ['http://localhost:3000', 'http://localhost:8000', 'http://127.0.0.1:5500']
   ```

3. **Wrong endpoint** ❌
   - Frontend يرسل للـ `/api/fetch-data` ✓
   - Backend يستقبل من `/api/fetch-data` ✓

4. **Missing data** ❌
   - تأكد من إرسال: `platform`, `channelId`, `apiKey`

---

## كيفية التشخيص:

### Step 1: Check Backend Health
```bash
curl http://localhost:5000/api/health
```

يجب ترجع:
```json
{
  "status": "ok",
  "message": "Social Media Analytics Backend is running",
  "timestamp": "2026-04-21..."
}
```

### Step 2: Check Browser Console
افتح DevTools (F12) وشوف الـ Console:
```
🔗 Testing connection with: { platform: 'youtube', channelId: '...', apiKey: '***' }
📡 Backend response: { success: true, data: {...} }
```

### Step 3: Check Network Tab
في DevTools:
1. اضغط Network tab
2. جرب Add Channel
3. شوف الـ Request و Response

---

## Common Errors & Fixes

### ❌ "Cannot POST /api/fetch-data"
```
المشكلة: Endpoint ما فيها handler
الحل: تأكد من server.js line 48:
app.post('/api/fetch-data', async (req, res) => { ... });
```

### ❌ "CORS error"
```
المشكلة: Frontend من domain مختلفة
الحل: إضف domain في server.js line 17
origin: ['http://localhost:8000', 'http://localhost:3000']
```

### ❌ "Backend not responding"
```
المشكلة: Backend ما يشتغل
الحل: 
npm install
npm start
```

### ❌ "401 Unauthorized"
```
المشكلة: API Key غلط أو انتهت صلاحيته
الحل: تأكد من الـ API Key valid على الـ platform
```

---

## Enable Debug Mode

في `script.js` في الـ top:
```javascript
const DEBUG = true;  // Set to true for verbose logs
```

---

## Test Endpoints Manually

### Using curl:

```bash
# Health Check
curl http://localhost:5000/api/health

# YouTube Channel Stats
curl -X POST http://localhost:5000/api/fetch-data \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "youtube",
    "channelId": "UCxxxxxx",
    "apiKey": "your_api_key"
  }'

# Facebook Page Stats  
curl -X POST http://localhost:5000/api/fetch-data \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "facebook",
    "channelId": "page_id",
    "apiKey": "access_token"
  }'
```

### Using Postman:

1. افتح Postman
2. اضغط "+" جديد request
3. اختار "POST"
4. أدخل URL: `http://localhost:5000/api/fetch-data`
5. اذهب إلى "Body" → "raw" → "JSON"
6. أضف:
```json
{
  "platform": "youtube",
  "channelId": "UCxxxxxx",
  "apiKey": "your_api_key"
}
```
7. اضغط "Send"

---

## Server Logs

### شوف الـ logs في terminal:

```
✅ Server running on http://localhost:5000
📊 Health check: http://localhost:5000/api/health
🔗 Testing connection with: { platform: 'youtube', channelId: 'UC...', apiKey: '***' }
📡 Backend response: { success: true, data: {...} }
```

---

## Port Already in Use

إذا port 5000 مستخدم:

```bash
# غيّر الـ PORT في .env
PORT=3001

# أو اقتل الـ process:
# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

---

## Complete Setup Checklist

- [ ] `npm install` - dependencies installed
- [ ] `.env` file exists with API keys
- [ ] `npm start` - backend running on :5000
- [ ] `http://localhost:5000/api/health` - returns 200
- [ ] Frontend opened (HTML file)
- [ ] No CORS errors in console
- [ ] No "Endpoint not found" errors

---

## Still Having Issues?

1. **تأكد من الـ port**: هل يشتغل على 5000؟
2. **تأكد من الـ path**: هل يرسل `/api/fetch-data`؟
3. **تأكد من البيانات**: هل يرسل `platform`, `channelId`, `apiKey`؟
4. **تأكد من الـ API Keys**: هل valid؟
5. **شوف الـ logs**: هل فيها error messages؟

---

**For more help, check the console logs and terminal output!**
