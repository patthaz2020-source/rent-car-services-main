# Render Deployment Guide - Rent Car Services

This guide will walk you through deploying your Rent Car Services application to Render.

## Prerequisites

1. A GitHub account
2. A Render account (sign up at https://render.com)
3. A MongoDB database (MongoDB Atlas recommended - free tier available)

---

## Step 1: Prepare Your Code

### 1.1 Push Your Code to GitHub

1. Initialize git repository (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a new repository on GitHub

3. Push your code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

### 1.2 Create Environment Files

Create `.env.example` files to document required environment variables (see Step 3 for details).

---

## Step 2: Set Up MongoDB Database

### Option A: MongoDB Atlas (Recommended)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (Free tier M0)
4. Create a database user:
   - Go to Database Access → Add New Database User
   - Username: `your-username`
   - Password: `your-secure-password` (save this!)
   - Database User Privileges: Read and write to any database
5. Whitelist IP addresses:
   - Go to Network Access → Add IP Address
   - Click "Allow Access from Anywhere" (0.0.0.0/0) for Render deployment
6. Get your connection string:
   - Go to Database → Connect → Connect your application
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority`)
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with your database name (e.g., `rent-car-services`)

### Option B: Render MongoDB (Alternative)

1. In Render dashboard, click "New +" → "MongoDB"
2. Name your database
3. Select Free tier
4. Copy the Internal Database URL (for Render services) or External Connection String

---

## Step 3: Deploy Backend (Web Service)

### 3.1 Create Web Service

1. Go to Render Dashboard → "New +" → "Web Service"
2. Connect your GitHub repository
3. Configure the service:
   - **Name**: `rent-car-services-api` (or your preferred name)
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Root Directory**: `server`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

### 3.2 Set Environment Variables

Click "Environment" tab and add these variables:

```
NODE_ENV=production
PORT=10000
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars
ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_secure_admin_password
CLIENT_URL=https://your-frontend-app-name.onrender.com
```

**Important Notes:**
- `MONGODB_URI`: Your MongoDB Atlas connection string from Step 2
- `JWT_SECRET`: Generate a random string (at least 32 characters). You can use: `openssl rand -base64 32`
- `ADMIN_USERNAME`: Your admin login username
- `ADMIN_PASSWORD`: Your admin login password (use a strong password)
- `CLIENT_URL`: Will be your frontend URL (set this after deploying frontend)

### 3.3 Deploy

1. Click "Create Web Service"
2. Wait for deployment to complete (5-10 minutes)
3. Copy your backend URL (e.g., `https://rent-car-services-api.onrender.com`)

---

## Step 4: Deploy Frontend (Static Site)

### 4.1 Build Configuration

The frontend needs to be built before deployment. Render will handle this automatically.

### 4.2 Create Static Site

1. Go to Render Dashboard → "New +" → "Static Site"
2. Connect your GitHub repository
3. Configure the site:
   - **Name**: `rent-car-services` (or your preferred name)
   - **Branch**: `main`
   - **Root Directory**: `client`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

### 4.3 Set Environment Variables

Click "Environment" tab and add:

```
VITE_API_URL=https://your-backend-url.onrender.com
VITE_USE_MOCK=false
```

**Important:**
- Replace `your-backend-url.onrender.com` with your actual backend URL from Step 3
- Make sure there's NO trailing slash in the URL

### 4.4 Deploy

1. Click "Create Static Site"
2. Wait for deployment to complete
3. Copy your frontend URL (e.g., `https://rent-car-services.onrender.com`)

---

## Step 5: Update Backend CORS Settings

### 5.1 Update CLIENT_URL

1. Go back to your Backend Web Service
2. Click "Environment" tab
3. Update `CLIENT_URL` to your frontend URL:
   ```
   CLIENT_URL=https://your-frontend-app-name.onrender.com
   ```
4. Click "Save Changes" - this will trigger a redeploy

---

## Step 6: Seed Database (Optional)

If you want to populate your database with initial data:

1. Go to your Backend Web Service
2. Click "Shell" tab
3. Run:
   ```bash
   cd server
   npm run seed
   ```

---

## Step 7: Verify Deployment

1. **Test Backend:**
   - Visit: `https://your-backend-url.onrender.com/api/health`
   - Should return: `{"success":true,"message":"Server is running"}`

2. **Test Frontend:**
   - Visit your frontend URL
   - Check if it loads correctly
   - Try logging in as admin
   - Test booking functionality

---

## Troubleshooting

### Backend Issues

**Problem: Database connection fails**
- Check `MONGODB_URI` is correct
- Verify MongoDB Atlas IP whitelist includes Render IPs
- Check MongoDB user credentials

**Problem: CORS errors**
- Verify `CLIENT_URL` matches your frontend URL exactly
- Check for trailing slashes
- Ensure both URLs use HTTPS

**Problem: JWT errors**
- Verify `JWT_SECRET` is set and consistent
- Check token expiration settings

### Frontend Issues

**Problem: API calls fail**
- Verify `VITE_API_URL` is correct
- Check browser console for errors
- Ensure backend is running and accessible

**Problem: Build fails**
- Check build logs in Render dashboard
- Verify all dependencies are in `package.json`
- Check for TypeScript/ESLint errors

### General Issues

**Problem: Service won't start**
- Check logs in Render dashboard
- Verify all environment variables are set
- Check `package.json` scripts are correct

**Problem: Slow cold starts**
- Render free tier spins down after 15 minutes of inactivity
- First request after spin-down takes ~30 seconds
- Consider upgrading to paid tier for always-on service

---

## Environment Variables Reference

### Backend (.env)
```
NODE_ENV=production
PORT=10000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname?retryWrites=true&w=majority
JWT_SECRET=your-secret-key-min-32-chars
ADMIN_USERNAME=admin
ADMIN_PASSWORD=secure-password-here
CLIENT_URL=https://your-frontend.onrender.com
```

### Frontend (.env)
```
VITE_API_URL=https://your-backend.onrender.com
VITE_USE_MOCK=false
```

---

## Security Best Practices

1. **Never commit `.env` files** - They're in `.gitignore`
2. **Use strong passwords** - Especially for admin and MongoDB
3. **Rotate secrets regularly** - Change JWT_SECRET periodically
4. **Use HTTPS only** - Render provides this automatically
5. **Limit MongoDB access** - Use specific IP whitelist if possible
6. **Keep dependencies updated** - Regularly update npm packages

---

## Updating Your Application

1. Make changes to your code
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push
   ```
3. Render will automatically detect changes and redeploy
4. Monitor deployment logs in Render dashboard

---

## Cost Considerations

### Free Tier Limits:
- **Web Services**: 750 hours/month (enough for always-on single service)
- **Static Sites**: Unlimited
- **MongoDB**: Use MongoDB Atlas free tier (512MB storage)

### Paid Tier Benefits:
- Always-on services (no spin-down)
- More resources
- Better performance
- Priority support

---

## Additional Resources

- [Render Documentation](https://render.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Render Status Page](https://status.render.com/)

---

## Support

If you encounter issues:
1. Check Render deployment logs
2. Check browser console for frontend errors
3. Verify all environment variables are set correctly
4. Check MongoDB connection and credentials
5. Review this guide's troubleshooting section

Good luck with your deployment! 🚀



