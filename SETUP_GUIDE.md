# EduMap - Complete Setup Guide

This guide will help you set up the EduMap project from scratch on your local machine.

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify installation:
     ```bash
     node --version  # Should show v16.x.x or higher
     npm --version   # Should show 8.x.x or higher
     ```

2. **Git** (for version control)
   - Download from: https://git-scm.com/
   - Verify installation:
     ```bash
     git --version  # Should show git version 2.x.x or higher
     ```

3. **Code Editor** (Recommended: VS Code)
   - Download from: https://code.visualstudio.com/

### Recommended VS Code Extensions

- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- ESLint
- Prettier
- Auto Rename Tag
- GitLens

---

## 🚀 Step-by-Step Setup

### Step 1: Get the Project Files

#### Option A: If you have the project folder
```bash
cd path/to/edumap-demo
```

#### Option B: Clone from GitHub (if hosted)
```bash
git clone https://github.com/yourusername/edumap-demo.git
cd edumap-demo
```

### Step 2: Install Dependencies

```bash
# Install all project dependencies
npm install
```

This will install:
- React and React-DOM
- Vite (build tool)
- Leaflet and React-Leaflet (mapping)
- Recharts (data visualization)
- Tailwind CSS (styling)
- Lucide React (icons)
- And other necessary packages

**Installation time:** 2-5 minutes depending on your internet speed

### Step 3: Verify Installation

Check if node_modules folder was created:
```bash
ls -la  # You should see node_modules folder
```

### Step 4: Start Development Server

```bash
npm run dev
```

You should see output like:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
➜  press h to show help
```

### Step 5: Open in Browser

1. Open your browser
2. Navigate to: `http://localhost:3000`
3. You should see the EduMap application!

---

## 🔍 Project Structure Explained

```
edumap-demo/
├── public/                     # Static assets (future use)
├── src/                        # Source code
│   ├── components/            # React components
│   │   ├── Header.jsx         # Top navigation
│   │   ├── Sidebar.jsx        # Filters & institution list
│   │   ├── MapView.jsx        # Interactive map
│   │   ├── InstitutionDetails.jsx  # Details modal
│   │   └── Dashboard.jsx      # Statistics dashboard
│   ├── data/
│   │   └── institutions.js    # Sample data
│   ├── App.jsx                # Main application
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles
├── index.html                 # HTML template
├── package.json               # Dependencies & scripts
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
└── README.md                 # Documentation
```

---

## 📝 Available Scripts

### Development
```bash
npm run dev
```
Starts development server at http://localhost:3000
- Hot reload enabled
- Fast refresh for React components

### Production Build
```bash
npm run build
```
Creates optimized production build in `dist/` folder
- Minified code
- Optimized assets
- Ready for deployment

### Preview Production Build
```bash
npm run preview
```
Serves production build locally for testing

### Lint Code
```bash
npm run lint
```
Checks code for errors and style issues

---

## 🎨 Customization Guide

### 1. Change Application Title

**File:** `index.html`
```html
<title>Your Custom Title</title>
```

**File:** `src/components/Header.jsx`
```javascript
<h1 className="text-xl font-bold text-gray-900">Your App Name</h1>
```

### 2. Update Color Scheme

**File:** `tailwind.config.js`
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#your-color',  // Main brand color
        600: '#your-darker-color',
      },
    },
  },
}
```

### 3. Add More Institutions

**File:** `src/data/institutions.js`

Add new institution object:
```javascript
{
  id: 16,
  name: "Your Institution",
  type: "University",
  level: "Higher Education",
  coordinates: [27.7056, 68.8574],  // [latitude, longitude]
  district: "Your District",
  students: 1000,
  faculty: 50,
  established: 2020,
  facilities: ["Library", "Computer Lab"],
  contact: {
    phone: "+92-XXX-XXXXXXX",
    email: "info@institution.edu.pk"
  },
  description: "Your description here"
}
```

### 4. Change Map Center Location

**File:** `src/components/MapView.jsx`
```javascript
const center = [latitude, longitude];  // Your coordinates
const zoom = 7;  // Adjust zoom level (1-18)
```

### 5. Modify Map Markers

**File:** `src/components/MapView.jsx`
```javascript
const colors = {
  'University': '#2563eb',      // Blue
  'College': '#7c3aed',          // Purple
  'High School': '#059669',      // Green
  'Primary School': '#dc2626',   // Red
};
```

---

## 🔧 Troubleshooting

### Issue: npm install fails

**Solution 1:** Clear npm cache
```bash
npm cache clean --force
npm install
```

**Solution 2:** Delete node_modules and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

**Solution 3:** Use different Node version
```bash
# Install nvm (Node Version Manager) if not installed
nvm install 18
nvm use 18
npm install
```

### Issue: Port 3000 already in use

**Solution:** Use different port
```bash
npm run dev -- --port 3001
```

Or kill process using port 3000:
```bash
# On Mac/Linux
lsof -ti:3000 | xargs kill -9

# On Windows
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F
```

### Issue: Map not displaying

**Solutions:**
1. Check internet connection (needs OpenStreetMap tiles)
2. Clear browser cache
3. Check browser console for errors (F12)
4. Verify Leaflet CSS is loaded in `index.html`

### Issue: White screen

**Solutions:**
1. Check browser console for errors
2. Verify all dependencies installed: `npm install`
3. Try: `npm run build && npm run preview`
4. Check if you have the latest code

### Issue: Styles not applying

**Solution:** Restart dev server
```bash
# Press Ctrl+C to stop server
npm run dev
```

---

## 🧪 Testing Your Setup

### 1. Basic Functionality Tests

- [ ] Map loads and displays
- [ ] All 15 institutions visible on map
- [ ] Click on marker shows popup
- [ ] Search bar works
- [ ] Filters work (type, level, district)
- [ ] Click on institution in sidebar
- [ ] Details modal opens
- [ ] Dashboard button works
- [ ] Dashboard shows charts
- [ ] Responsive on mobile (use DevTools)

### 2. Browser Testing

Test in different browsers:
- [ ] Google Chrome
- [ ] Mozilla Firefox
- [ ] Safari
- [ ] Microsoft Edge

### 3. Responsive Testing

Test on different screen sizes (use Chrome DevTools - F12):
- [ ] Mobile (375px)
- [ ] Tablet (768px)
- [ ] Desktop (1024px)
- [ ] Large Desktop (1440px)

---

## 📚 Learning Resources

### React
- Official Docs: https://react.dev
- React Hooks: https://react.dev/reference/react

### Leaflet
- Official Docs: https://leafletjs.com
- React Leaflet: https://react-leaflet.js.org

### Tailwind CSS
- Official Docs: https://tailwindcss.com
- Cheat Sheet: https://nerdcave.com/tailwind-cheat-sheet

### Vite
- Official Docs: https://vitejs.dev
- Guide: https://vitejs.dev/guide/

---

## 🎯 Next Steps

### For Development
1. Customize the data with your own institutions
2. Modify colors to match your brand
3. Add more features (see README.md for ideas)
4. Integrate with Firebase for real-time data

### For Portfolio
1. Deploy to Vercel/Netlify (see DEPLOYMENT_GUIDE.md)
2. Take screenshots of key features
3. Record a demo video
4. Update UPWORK_PORTFOLIO.md with your info
5. Add to your Upwork profile

### For Learning
1. Study each component's code
2. Experiment with different features
3. Try adding new filters
4. Practice with React hooks
5. Learn more about Leaflet capabilities

---

## 🐛 Common Questions

**Q: Can I use this project commercially?**
A: Yes! This is your portfolio project. Use it freely.

**Q: How do I add real-time data?**
A: Integrate Firebase or create a REST API. See README for enhancement ideas.

**Q: Can I change the map provider?**
A: Yes! You can use Mapbox, Google Maps, or others. Update MapView.jsx.

**Q: How do I add authentication?**
A: Use Firebase Auth or Auth0. Add login component and protect routes.

**Q: The map is slow with many markers**
A: Implement marker clustering. Use react-leaflet-cluster package.

**Q: How do I export to PDF?**
A: Use libraries like jsPDF or html2canvas for reports.

---

## 💡 Pro Tips

1. **Keep Dependencies Updated**
   ```bash
   npm update
   npm audit fix
   ```

2. **Use Git from Start**
   ```bash
   git init
   git add .
   git commit -m "Initial setup"
   ```

3. **Create Branches for Features**
   ```bash
   git checkout -b feature/new-filter
   ```

4. **Document Your Changes**
   - Add comments in code
   - Update README when adding features
   - Keep commit messages clear

5. **Performance Monitoring**
   - Use React DevTools
   - Check Lighthouse scores
   - Monitor bundle size

---

## 🎓 Project Exercises

Try these to learn more:

### Beginner
1. Change the app title and branding
2. Add 5 more institutions to the data
3. Change the primary color scheme
4. Modify the institution card styling

### Intermediate
1. Add a "Favorites" feature
2. Implement institution comparison
3. Add export to CSV functionality
4. Create a print-friendly view

### Advanced
1. Integrate Firebase for real data
2. Add user authentication
3. Implement search with autocomplete
4. Add route planning between institutions
5. Create a heatmap visualization

---

## 📞 Getting Help

If you encounter issues:

1. **Check Documentation**
   - README.md
   - DEPLOYMENT_GUIDE.md
   - This setup guide

2. **Console Logs**
   - Open browser DevTools (F12)
   - Check Console tab for errors

3. **Google the Error**
   - Copy exact error message
   - Add "React" or "Vite" to search

4. **Community Resources**
   - Stack Overflow
   - React Discord
   - Dev.to community

---

## ✅ Setup Complete!

Congratulations! Your EduMap project is now set up and running.

**Next steps:**
1. Explore the application
2. Customize it to your needs
3. Deploy to production
4. Add to your portfolio

**Happy coding! 🚀**
