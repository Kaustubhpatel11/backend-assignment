# Deployment Guide

## Complete Deployment Strategy

### Architecture
```
Frontend (React)     →  Netlify
Backend (Node.js)    →  Render/Railway/Heroku
Database (MongoDB)   →  MongoDB Atlas
```

## Step 1: Deploy Database (MongoDB Atlas)

### 1.1 Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a new cluster (Free M0 tier)

### 1.2 Configure Database
```bash
# After cluster is created:
1. Click "Connect"
2. Add IP Address: 0.0.0.0/0 (allow from anywhere)
3. Create Database User (username/password)
4. Get connection string:
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/backend_assignment
```

### 1.3 Save Connection String
Keep this for backend deployment (Step 2)

---

## Step 2: Deploy Backend (Render - Recommended)

### Option A: Render (Free, Recommended)

#### 2.1 Create Render Account
1. Go to https://render.com
2. Sign up/login with GitHub

#### 2.2 Deploy Backend
1. New → Web Service
2. Connect your GitHub repository
3. Configure:
   - **Name**: `backend-intern-assignment-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`

#### 2.3 Environment Variables
Add these in Render dashboard:
```
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/backend_assignment
JWT_SECRET=your_super_secret_jwt_key_min_32_chars_change_in_production
JWT_EXPIRE=7d
API_VERSION=v1
CLIENT_URL=https://your-netlify-app.netlify.app
```

#### 2.4 Deploy
- Click "Create Web Service"
- Wait 5-10 minutes for deployment
- Note your backend URL: `https://your-app.onrender.com`

### Option B: Railway (Alternative)

1. Go to https://railway.app
2. Connect GitHub repository
3. Add environment variables (same as above)
4. Deploy automatically

### Option C: Heroku (Paid, but well-known)

```bash
# Install Heroku CLI
heroku login
heroku create backend-intern-assignment

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set JWT_SECRET=your_secret_key
heroku config:set CLIENT_URL=https://your-netlify-app.netlify.app

# Deploy
git push heroku main
```

---

## Step 3: Deploy Frontend (Netlify)

### 3.1 Prepare Frontend for Deployment

Update frontend environment configuration:

**Create `frontend/.env.production`:**
```env
VITE_API_URL=https://your-render-app.onrender.com/api/v1
```

### 3.2 Update Build Settings

**Verify `frontend/package.json` has:**
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### 3.3 Deploy to Netlify

#### Method 1: Netlify UI (Easiest)

1. Go to https://app.netlify.com
2. Sign up/login
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub
5. Select your repository
6. Configure:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`
7. Add environment variable:
   - Key: `VITE_API_URL`
   - Value: `https://your-render-app.onrender.com/api/v1`
8. Click "Deploy site"

#### Method 2: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build frontend
cd frontend
npm run build

# Deploy
netlify deploy --prod

# Follow prompts:
# - Publish directory: dist
```

### 3.4 Get Netlify URL
After deployment: `https://your-app-name.netlify.app`

---

## Step 4: Update Backend CORS

Update your backend environment variable on Render:
```
CLIENT_URL=https://your-netlify-app.netlify.app
```

Redeploy backend if needed.

---

## Step 5: Seed Database (Optional)

### 5.1 Temporarily Allow Your IP
In MongoDB Atlas, add your current IP address

### 5.2 Run Seed Script Locally
```bash
# Update .env with production MongoDB URI
MONGODB_URI=mongodb+srv://...

# Run seed
npm run seed
```

### 5.3 Remove IP Whitelist (Optional)
Keep 0.0.0.0/0 for production access

---

## Verification Checklist

After deployment, verify:

### Backend Checks
- [ ] Health endpoint works: `https://your-api.onrender.com/health`
- [ ] API docs accessible: `https://your-api.onrender.com/api-docs`
- [ ] Can register new user
- [ ] Can login and get JWT token
- [ ] Can create/read/update/delete tasks

### Frontend Checks
- [ ] Website loads: `https://your-app.netlify.app`
- [ ] Can access registration page
- [ ] Can create account
- [ ] Can login
- [ ] Can create tasks
- [ ] Can see tasks in dashboard
- [ ] Admin panel works (for admin users)

### Security Checks
- [ ] HTTPS enabled (both frontend and backend)
- [ ] CORS configured correctly
- [ ] Environment variables not exposed
- [ ] Database credentials secure

---

## Custom Domain (Optional)

### Backend (Render)
1. Go to Settings → Custom Domain
2. Add your domain
3. Update DNS records

### Frontend (Netlify)
1. Go to Domain Settings
2. Add custom domain
3. Netlify provides free SSL

---

## Troubleshooting

### CORS Errors
```javascript
// Backend should have:
app.use(cors({ 
  origin: process.env.CLIENT_URL || '*',
  credentials: true 
}));
```

### API Connection Fails
Check frontend `.env.production`:
```env
VITE_API_URL=https://your-backend-url/api/v1
```

### MongoDB Connection Error
Verify:
- Connection string is correct
- IP whitelist includes 0.0.0.0/0
- Database user has correct permissions

### Build Fails on Netlify
- Ensure `BASE_URL` in Netlify is set to `frontend`
- Check build logs for specific errors
- Verify all dependencies are in `package.json`

---

## Performance Optimization

### Backend (Render)
- Free tier sleeps after 15 min inactivity
- Consider upgrading for always-on service
- Use paid tier for production

### Frontend (Netlify)
- Automatically has CDN
- Gzip compression enabled
- Free SSL certificate

### Database (MongoDB Atlas)
- Free M0 tier has 512MB storage
- Upgrade for more storage/performance

---

## Cost Breakdown

| Service | Free Tier | Paid Tier |
|---------|-----------|-----------|
| **MongoDB Atlas** | 512MB | $9/mo (2GB) |
| **Render** | 750hrs/mo | $7/mo |
| **Netlify** | 100GB bandwidth | $19/mo |
| **Total** | **FREE** | ~$35/mo |

---

## Submission Links Format

Include in your email:

```
📂 GitHub: https://github.com/yourusername/backend-intern-assignment
🌐 Live Demo: https://your-app.netlify.app
🔗 Backend API: https://your-api.onrender.com
📚 API Docs: https://your-api.onrender.com/api-docs

Demo Credentials:
- Admin: admin@example.com / Admin123
- User: user@example.com / User123
```

---

## Alternative: Deploy Everything to Render

Render can host both frontend and backend:

1. Deploy backend as Web Service (as above)
2. Deploy frontend as Static Site:
   - New → Static Site
   - Build command: `cd frontend && npm install && npm run build`
   - Publish directory: `frontend/dist`

This keeps everything in one place!

---

## Quick Commands Summary

```bash
# Build frontend locally
cd frontend
npm run build

# Test production build locally
npm run preview

# Deploy to Netlify
netlify deploy --prod

# Check backend health
curl https://your-api.onrender.com/health

# Test API endpoint
curl https://your-api.onrender.com/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"Test123"}'
```

---

## Need Help?

Common issues:
- **Slow backend**: Render free tier sleeps - first request takes 30s
- **CORS errors**: Update CLIENT_URL in backend env vars
- **Can't connect**: Check all URLs are HTTPS
- **Build fails**: Check Node.js version compatibility

---

**You're now ready to deploy! Start with MongoDB Atlas, then backend, then frontend.** 🚀
