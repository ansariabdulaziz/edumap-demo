# EduMap - Deployment Guide

This guide will walk you through deploying your EduMap application to various platforms.

---

## 🚀 Quick Deployment Options

1. **Vercel** (Recommended - Easiest)
2. **Netlify** (Great for static sites)
3. **Firebase Hosting** (Good for future Firebase integration)
4. **GitHub Pages** (Free hosting)

---

## 1️⃣ Deploying to Vercel (Recommended)

### Why Vercel?
- ✅ Zero configuration for Vite projects
- ✅ Automatic deployments from Git
- ✅ Free SSL certificates
- ✅ Great performance
- ✅ Easy custom domains

### Steps:

#### Option A: Using Vercel Dashboard (Easiest)

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Push Code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

3. **Import Project in Vercel**
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite
   - Click "Deploy"

4. **Done!** Your site will be live at `your-project.vercel.app`

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts and your site is live!
```

### Custom Domain Setup
1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

---

## 2️⃣ Deploying to Netlify

### Steps:

1. **Build Your Project**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify Dashboard**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder
   - Your site is live!

3. **Deploy via Git (Continuous Deployment)**
   - Connect your GitHub repository
   - Build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Deploy!

### Netlify CLI Method

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build project
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

---

## 3️⃣ Deploying to Firebase Hosting

### Prerequisites
- Firebase account
- Firebase CLI installed

### Steps:

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase in Your Project**
   ```bash
   firebase init hosting
   ```
   
   Configuration:
   - Choose "Use an existing project" or create new
   - **Public directory**: `dist`
   - **Single-page app**: `Yes`
   - **Automatic builds with GitHub**: `No` (or Yes if you want)

4. **Build Your Project**
   ```bash
   npm run build
   ```

5. **Deploy**
   ```bash
   firebase deploy --only hosting
   ```

6. **Done!** Your site is live at `your-project.web.app`

### Update `.firebaserc` (created automatically)
```json
{
  "projects": {
    "default": "your-project-id"
  }
}
```

### Update `firebase.json`
```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

---

## 4️⃣ Deploying to GitHub Pages

### Steps:

1. **Install gh-pages package**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add these scripts:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     },
     "homepage": "https://yourusername.github.io/edumap-demo"
   }
   ```

3. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/edumap-demo/', // Your repo name
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings
   - Navigate to Pages
   - Source: `gh-pages` branch
   - Your site will be live at `https://yourusername.github.io/edumap-demo`

---

## 🔧 Environment Variables

If you add Firebase or other services later:

### Create `.env` file (local development)
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
```

### Add to Vercel
1. Go to Project Settings
2. Navigate to Environment Variables
3. Add your variables

### Add to Netlify
1. Go to Site Settings
2. Navigate to Environment Variables
3. Add your variables

### Access in Code
```javascript
const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
```

---

## 🐛 Common Deployment Issues & Solutions

### Issue: Blank Page After Deployment

**Solution:** Check browser console for errors. Usually a routing issue.

Add to `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/', // or '/your-repo-name/' for GitHub Pages
})
```

### Issue: Map Not Displaying

**Solution:** Ensure Leaflet CSS is properly loaded in `index.html`:
```html
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
```

### Issue: 404 Errors on Routes

**Solution:** Configure your hosting for SPA routing.

**Vercel** - Add `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

**Netlify** - Add `_redirects` file in public folder:
```
/*    /index.html   200
```

### Issue: Build Fails

**Solution:** Clear cache and rebuild
```bash
rm -rf node_modules
rm package-lock.json
npm install
npm run build
```

---

## 📊 Performance Optimization

### Before Deployment Checklist

1. **Optimize Images**
   - Compress images
   - Use WebP format where possible
   - Lazy load images

2. **Code Splitting**
   - Already handled by Vite
   - Dynamic imports for large components if needed

3. **Remove Console Logs**
   ```bash
   # Search for console.log in your code
   grep -r "console.log" src/
   ```

4. **Minification**
   - Automatically done by Vite build
   - Check with: `npm run build`

5. **Analyze Bundle Size**
   ```bash
   npm run build -- --analyze
   ```

---

## 🔒 Security Best Practices

1. **Never commit `.env` files**
   - Already in `.gitignore`

2. **Use environment variables for sensitive data**
   ```javascript
   const apiKey = import.meta.env.VITE_API_KEY;
   ```

3. **Keep dependencies updated**
   ```bash
   npm audit
   npm update
   ```

4. **Enable HTTPS**
   - All recommended platforms provide free SSL

---

## 📈 Monitoring & Analytics

### Add Google Analytics

1. Add to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_GA_ID');
</script>
```

### Vercel Analytics
- Automatically available in Vercel dashboard
- View page views, performance metrics

---

## 🔄 Continuous Deployment

### GitHub Actions (Advanced)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase Hosting

on:
  push:
    branches:
      - main

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          channelId: live
          projectId: your-project-id
```

---

## 📱 Mobile Optimization

### Add PWA Support (Optional)

1. **Install Vite PWA Plugin**
   ```bash
   npm install -D vite-plugin-pwa
   ```

2. **Update vite.config.js**
   ```javascript
   import { VitePWA } from 'vite-plugin-pwa'
   
   export default defineConfig({
     plugins: [
       react(),
       VitePWA({
         registerType: 'autoUpdate',
         manifest: {
           name: 'EduMap',
           short_name: 'EduMap',
           description: 'Educational Resource Mapping Platform',
           theme_color: '#2563eb',
           icons: [
             {
               src: 'icon-192x192.png',
               sizes: '192x192',
               type: 'image/png'
             }
           ]
         }
       })
     ]
   })
   ```

---

## 🎯 Post-Deployment Checklist

- [ ] Test all features on production URL
- [ ] Test on mobile devices
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Verify all API calls work
- [ ] Check loading times
- [ ] Test responsive design breakpoints
- [ ] Verify all links work
- [ ] Test search functionality
- [ ] Test filters
- [ ] Check map interactions
- [ ] Verify modals open/close properly
- [ ] Test on slow network (throttling in DevTools)

---

## 📞 Support & Resources

### Platform-Specific Documentation
- **Vercel**: https://vercel.com/docs
- **Netlify**: https://docs.netlify.com
- **Firebase**: https://firebase.google.com/docs/hosting
- **GitHub Pages**: https://pages.github.com

### Troubleshooting
- Check deployment logs in platform dashboard
- Use browser DevTools console
- Test locally first: `npm run build && npm run preview`

---

## 🎉 Success!

Your EduMap application is now live! Share your deployment URL:
- On your Upwork profile
- In your resume/portfolio
- With potential clients
- On LinkedIn

**Remember to update README.md with your live demo URL!**

---

## 🔄 Updating Your Deployment

### For Git-Connected Deployments (Vercel/Netlify)
```bash
git add .
git commit -m "Update: [description]"
git push origin main
# Automatically deploys!
```

### For Manual Deployments
```bash
npm run build
# Then re-upload dist folder or run deploy command
```

---

**Need help? Check the troubleshooting section or consult platform documentation!**
