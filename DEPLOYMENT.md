# 🚀 Vercel Deployment Guide

## Complete Step-by-Step Deployment Instructions

### Prerequisites
- GitHub account with the Movie-app repository pushed
- Vercel account (free at [vercel.com](https://vercel.com))
- TMDB API key (already configured: `f8e38dc29fdbf8f947f523d21431e579`)

---

## Method 1: Vercel Dashboard (Recommended - Easiest)

### Step 1: Connect Repository to Vercel
1. Visit [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click **"New Project"**
3. Click **"Import Git Repository"**
4. Select **`srinivas-gowda31/Movie-app`** from your GitHub repos
5. Click **"Import"**

### Step 2: Configure Environment Variables ⚠️ IMPORTANT
This is the **most common reason for deployment failures**

1. On the import page, scroll down to **"Environment Variables"**
2. Add the following variables:

| Name | Value |
|------|-------|
| `VITE_TMDB_API_KEY` | `f8e38dc29fdbf8f947f523d21431e579` |
| `VITE_TMDB_BASE_URL` | `https://api.themoviedb.org/3` |

3. Click **"Deploy"**

### Step 3: Wait for Deployment
- Vercel will build and deploy your app (usually 2-3 minutes)
- You'll get a live URL like `https://movie-app-xxx.vercel.app`

### Step 4: Verify Deployment
1. Open your Vercel project URL
2. Check that:
   - ✅ Netflix logo loads
   - ✅ Navigation bar appears
   - ✅ Movies start loading (no more "Loading..." message)
   - ✅ Hero banner shows a movie
   - ✅ Movie rows load after a few seconds

---

## Method 2: Vercel CLI (For Advanced Users)

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Deploy
```bash
cd "c:\Users\srini\OneDrive\Desktop\Movies"
vercel --env VITE_TMDB_API_KEY=f8e38dc29fdbf8f947f523d21431e579 --env VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
```

### Step 4: Follow Prompts
- Select "Y" for existing project or create new
- Choose production deployment when asked

---

## 🔧 Troubleshooting Deployment Issues

### Issue: Still Seeing "Loading..." After Deployment

**Solution:**
1. Check Vercel project logs:
   - Go to Vercel dashboard > Your project > Deployments > Latest > Logs
   - Look for API errors

2. Verify environment variables are set:
   - Go to Settings > Environment Variables
   - Confirm both variables are present:
     ```
     VITE_TMDB_API_KEY = f8e38dc29fdbf8f947f523d21431e579
     VITE_TMDB_BASE_URL = https://api.themoviedb.org/3
     ```

3. Rebuild deployment:
   - Go to Deployments tab
   - Click the three-dot menu on latest deployment
   - Select "Redeploy"

### Issue: API Key Error

**Check these:**
- API key is copied exactly (no extra spaces)
- TMDB account is active at [themoviedb.org](https://www.themoviedb.org)
- API key has sufficient request quota

### Issue: Server Side Rendering (SSR) Problem

Vite + React doesn't require SSR configuration. If you see errors:
1. Go to Vercel Project Settings
2. No special settings needed
3. Let Vite handle all rendering

### Issue: CORS or API Block

TMDB API might block requests from certain origins:
1. Verify API key is correct
2. Check TMDB API settings at [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
3. Ensure "Allow requests from public domains" is enabled

---

## 📊 Monitoring Your Deployment

### View Logs
```
Vercel Dashboard > [Your Project] > Deployments > Latest > Logs
```

### Check Performance
```
Vercel Dashboard > [Your Project] > Analytics
```

### Redeploy
```
Vercel Dashboard > [Your Project] > Deployments > [Latest] > Redeploy
```

---

## 🔄 After Deployment

### Setting Up Custom Domain (Optional)
1. Go to Vercel Project > Settings > Domains
2. Add your custom domain
3. Follow DNS configuration instructions

### Setting Up CI/CD
Vercel automatically sets up GitHub integration:
- Auto-deploys on every push to `main` branch
- Creates preview deployments for pull requests

### Environment Variables for Production
After initial deployment, you can update env vars:
1. Settings > Environment Variables
2. Update values
3. Redeploy to apply changes

---

## 🎬 Post-Deployment Checklist

- [ ] Site loads without "Loading..." message
- [ ] Netflix logo visible
- [ ] Trending movies display in hero banner
- [ ] Movie rows load and scroll smoothly
- [ ] Click movie to open modal with trailer
- [ ] Search functionality works
- [ ] Navigation links work
- [ ] Responsive on mobile (test with DevTools)
- [ ] No console errors (F12 > Console tab)
- [ ] Performance is good (load time < 3 seconds)

---

## 💡 Pro Tips

### Faster Deployments
- Keep `.env` with actual values in `.gitignore` ✓ (Already done)
- Remove unnecessary dependencies from package.json
- Optimize images (TMDB CDN already does this)

### Better Error Messages
The code has been updated with better error logging:
- API errors now log to console with details
- Hero banner shows error messages if API fails
- Loading spinner instead of plain "Loading..." text

### Monitor API Usage
1. Go to [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
2. Check "API Read Access Token Settings"
3. Monitor your API request count

### Verify Environment Variables at Runtime
1. Open browser DevTools (F12)
2. Go to Console tab
3. Type: `console.log(import.meta.env)`
4. Check if `VITE_TMDB_API_KEY` is present

---

## 📝 If Deployment Still Fails

### Quick Debug Checklist
```
1. ✅ Environment variables set in Vercel dashboard?
2. ✅ API key is exactly: f8e38dc29fdbf8f947f523d21431e579
3. ✅ Git repository pushed to GitHub with all files?
4. ✅ Vercel can access the GitHub repo (check integration)?
5. ✅ Check Vercel deployment logs for specific errors?
```

### Create an Issue
If nothing works, check:
- Browser console (F12) for error messages
- Vercel deployment logs for API errors
- TMDB API status at [status.themoviedb.org](https://status.themoviedb.org)

---

## 🎉 Success!

Once deployed, your Netflix movie app will:
- ⚡ Auto-scale to handle traffic
- 🌍 Serve from 200+ global CDN locations
- 🔄 Auto-deploy on every GitHub push
- 📊 Show analytics and monitoring
- 🆓 Stay free with generous free tier

**Share your live app URL!** 🚀

