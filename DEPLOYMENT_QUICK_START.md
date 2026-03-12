# Quick Start Deployment Guide

## 🚀 Fast Track to Deploy on Render

### Prerequisites Checklist
- [ ] GitHub repository created and code pushed
- [ ] Render account created (https://render.com)
- [ ] MongoDB Atlas account (or Render MongoDB)

---

## Step-by-Step (15 minutes)

### 1️⃣ MongoDB Setup (5 min)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster → Create database user → Whitelist IP (0.0.0.0/0)
3. Copy connection string: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`

### 2️⃣ Deploy Backend (5 min)
1. Render Dashboard → **New +** → **Web Service**
2. Connect GitHub repo
3. Settings:
   - **Name**: `rent-car-api`
   - **Root Directory**: `server`
   - **Build**: `npm install`
   - **Start**: `npm start`
4. Environment Variables:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=generate_random_32_char_string
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=your_password
   CLIENT_URL=https://your-frontend.onrender.com (set after step 3)
   ```
5. Deploy → Copy backend URL

### 3️⃣ Deploy Frontend (5 min)
1. Render Dashboard → **New +** → **Static Site**
2. Connect GitHub repo
3. Settings:
   - **Name**: `rent-car-frontend`
   - **Root Directory**: `client`
   - **Build**: `npm install && npm run build`
   - **Publish**: `dist`
4. Environment Variables:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com
   VITE_USE_MOCK=false
   ```
5. Deploy → Copy frontend URL

### 4️⃣ Update Backend CORS
1. Go back to Backend service
2. Update `CLIENT_URL` to your frontend URL
3. Save → Auto-redeploys

### 5️⃣ Test
- Backend: `https://your-backend.onrender.com/api/health`
- Frontend: Visit your frontend URL

---

## 🔑 Generate JWT Secret

```bash
# On Mac/Linux:
openssl rand -base64 32

# Or use online generator:
# https://randomkeygen.com/
```

---

## 📝 Environment Variables Cheat Sheet

### Backend
```
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-32-char-secret
ADMIN_USERNAME=admin
ADMIN_PASSWORD=secure-password
CLIENT_URL=https://frontend-url.onrender.com
```

### Frontend
```
VITE_API_URL=https://backend-url.onrender.com
VITE_USE_MOCK=false
```

---

## ⚠️ Common Issues

**CORS Error?**
- Check `CLIENT_URL` matches frontend URL exactly (no trailing slash)

**Database Connection Failed?**
- Verify MongoDB URI is correct
- Check IP whitelist includes Render IPs

**Build Failed?**
- Check logs in Render dashboard
- Verify all dependencies in package.json

**Slow First Request?**
- Free tier spins down after 15 min inactivity
- First request takes ~30 seconds (cold start)

---

## 📚 Full Guide
See `RENDER_DEPLOYMENT_GUIDE.md` for detailed instructions.

---

## 🎯 URLs After Deployment

- **Frontend**: `https://rent-car-services.onrender.com`
- **Backend**: `https://rent-car-services-api.onrender.com`
- **Health Check**: `https://rent-car-services-api.onrender.com/api/health`

---

**Need Help?** Check Render logs and browser console for errors.



