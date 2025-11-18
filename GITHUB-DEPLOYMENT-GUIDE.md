# 🚀 GitHub Deployment Guide - Syntec Fuel Website

## 📋 **Prerequisites**

Before deploying to GitHub, you need to:

### **1. Install Git**
Git is not currently installed on your system.

**Download Git for Windows:**
- Visit: https://git-scm.com/download/win
- Download the latest version
- Run the installer (use default settings)
- Restart your terminal after installation

**Verify Installation:**
```bash
git --version
```

---

## 🎯 **Deployment Options**

### **Option 1: GitHub Pages (Recommended for Static Sites)**
Deploy your React website as a static site on GitHub Pages.

### **Option 2: GitHub Repository Only**
Just push your code to GitHub without hosting.

### **Option 3: Vercel/Netlify (Alternative Hosting)**
Deploy to modern hosting platforms with automatic builds.

---

## 🚀 **Option 1: Deploy to GitHub Pages**

### **Step 1: Install Git (if not done)**
See prerequisites above.

### **Step 2: Install GitHub Pages Package**
```bash
cd syntec-fuel-react
npm install --save-dev gh-pages
```

### **Step 3: Update package.json**
Add these lines to `syntec-fuel-react/package.json`:

```json
{
  "homepage": "https://YOUR-GITHUB-USERNAME.github.io/syntec-fuel-website",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build",
    "start": "react-scripts start",
    "build": "react-scripts build",
    ...
  }
}
```

**Replace `YOUR-GITHUB-USERNAME` with your actual GitHub username!**

### **Step 4: Initialize Git Repository**
```bash
# In the root directory (Syntax fuels)
git init
git add .
git commit -m "Initial commit: Syntec Fuel website with new images"
```

### **Step 5: Create GitHub Repository**
1. Go to https://github.com
2. Click "New Repository" (+ icon in top right)
3. Name: `syntec-fuel-website`
4. Description: "Syntec Fuel - Silicon-based hydrogen technology website"
5. Choose: **Public** or **Private**
6. **DO NOT** initialize with README (we already have code)
7. Click "Create Repository"

### **Step 6: Connect Local to GitHub**
```bash
# Replace YOUR-USERNAME with your GitHub username
git remote add origin https://github.com/YOUR-USERNAME/syntec-fuel-website.git
git branch -M main
git push -u origin main
```

### **Step 7: Deploy to GitHub Pages**
```bash
cd syntec-fuel-react
npm run deploy
```

### **Step 8: Enable GitHub Pages**
1. Go to your repository on GitHub
2. Click "Settings"
3. Scroll to "Pages" in left sidebar
4. Source: Select `gh-pages` branch
5. Click "Save"

**Your site will be live at:**
`https://YOUR-USERNAME.github.io/syntec-fuel-website`

---

## 🔧 **Option 2: Push to GitHub Repository Only**

### **Step 1: Initialize Git**
```bash
git init
git add .
git commit -m "Initial commit: Syntec Fuel website"
```

### **Step 2: Create GitHub Repository**
(Same as Option 1, Step 5)

### **Step 3: Push to GitHub**
```bash
git remote add origin https://github.com/YOUR-USERNAME/syntec-fuel-website.git
git branch -M main
git push -u origin main
```

---

## 🌐 **Option 3: Deploy to Vercel (Easiest!)**

### **Why Vercel?**
- ✅ Free hosting
- ✅ Automatic builds
- ✅ Custom domains
- ✅ No configuration needed
- ✅ Works with GitHub

### **Steps:**

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Deploy:**
```bash
cd syntec-fuel-react
vercel
```

3. **Follow prompts:**
- Login with GitHub
- Select project settings
- Deploy!

**Your site will be live at:** `https://syntec-fuel-website.vercel.app`

---

## 📝 **Quick Start Commands (After Git is Installed)**

### **For GitHub Pages:**
```bash
# 1. Install gh-pages
cd syntec-fuel-react
npm install --save-dev gh-pages

# 2. Update package.json (manually edit the file)
# Add homepage and deploy scripts

# 3. Initialize Git
cd ..
git init
git add .
git commit -m "Initial commit: Syntec Fuel website with HOME PAGE background"

# 4. Create repo on GitHub (do this in browser)

# 5. Push to GitHub
git remote add origin https://github.com/YOUR-USERNAME/syntec-fuel-website.git
git branch -M main
git push -u origin main

# 6. Deploy
cd syntec-fuel-react
npm run deploy
```

### **For Vercel (Simpler):**
```bash
# 1. Install Vercel
npm install -g vercel

# 2. Deploy
cd syntec-fuel-react
vercel

# 3. Follow prompts - Done!
```

---

## 🔐 **GitHub Authentication**

When pushing to GitHub, you'll need to authenticate:

### **Option A: Personal Access Token (Recommended)**
1. Go to GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Select scopes: `repo`, `workflow`
4. Copy the token
5. Use token as password when pushing

### **Option B: GitHub CLI**
```bash
# Install GitHub CLI
winget install --id GitHub.cli

# Authenticate
gh auth login
```

---

## 📦 **What Will Be Deployed**

### **Files to Deploy:**
```
syntec-fuel-react/
├── public/
│   └── assets/
│       └── images/
│           ├── HOME PAGE.jfif ✅
│           ├── Synfuel_ synthetic fuel for cars and how it works.jfif ✅
│           ├── DOE allocates $750 mn to advance clean hydrogen technology.jfif ✅
│           ├── A Big Step Forward_ New Breakthrough Could Lead to Cleaner Hydrogen Energy.jfif ✅
│           └── Hydrogen manifesto introduced at The smarter E Europe Restart 2021.jfif ✅
├── src/
│   ├── pages/
│   │   ├── Home/ ✅ (with HOME PAGE background)
│   │   ├── AboutUs/ ✅
│   │   ├── Technology/ ✅
│   │   └── Solutions/ ✅
│   └── services/
│       └── imageService.js ✅
└── package.json
```

### **Flask Backend:**
Note: GitHub Pages only hosts static sites. For Flask backend:
- Deploy Flask separately to Heroku, Railway, or Render
- Or use Vercel for both (with serverless functions)

---

## ⚠️ **Important Notes**

### **Before Deploying:**

1. **Update Image Paths:**
   - GitHub Pages uses a subdirectory
   - Update `package.json` homepage field
   - Images should work with relative paths

2. **Environment Variables:**
   - Create `.env` file for API URLs
   - Don't commit sensitive data

3. **Build Test:**
```bash
cd syntec-fuel-react
npm run build
```
Make sure build succeeds before deploying!

4. **Create .gitignore:**
```
node_modules/
build/
.env
.DS_Store
*.log
```

---

## 🎯 **Recommended Approach**

### **For Your Project:**

**Best Option: Vercel**
- ✅ Easiest setup
- ✅ Automatic deployments
- ✅ Free SSL certificate
- ✅ Custom domain support
- ✅ No configuration needed

**Steps:**
1. Install Git (from git-scm.com)
2. Install Vercel CLI: `npm install -g vercel`
3. Run: `cd syntec-fuel-react && vercel`
4. Follow prompts
5. Done! Your site is live

---

## 📚 **Additional Resources**

### **Git Installation:**
- Windows: https://git-scm.com/download/win
- Tutorial: https://www.youtube.com/watch?v=2ReR1YJrNOM

### **GitHub Pages:**
- Docs: https://pages.github.com/
- React deployment: https://create-react-app.dev/docs/deployment/#github-pages

### **Vercel:**
- Website: https://vercel.com
- Docs: https://vercel.com/docs

### **Netlify (Alternative):**
- Website: https://www.netlify.com
- Drag & drop deployment available

---

## 🚀 **Next Steps**

### **After Installing Git:**

1. **Come back and run:**
```bash
git --version
```

2. **Then I can help you:**
   - Initialize the repository
   - Create .gitignore
   - Make initial commit
   - Push to GitHub
   - Deploy to GitHub Pages or Vercel

3. **Or use Vercel directly:**
   - No Git needed for first deployment
   - Vercel can handle everything

---

## 💡 **Quick Deploy with Vercel (No Git Required)**

If you want to deploy **right now** without installing Git:

1. **Install Vercel:**
```bash
npm install -g vercel
```

2. **Deploy:**
```bash
cd syntec-fuel-react
vercel
```

3. **Login with GitHub** (creates account if needed)

4. **Answer prompts:**
   - Project name: `syntec-fuel-website`
   - Directory: `./` (current)
   - Build command: `npm run build`
   - Output directory: `build`

5. **Done!** Your site is live at `https://syntec-fuel-website.vercel.app`

---

## 🎉 **Summary**

### **To Deploy to GitHub:**
1. ⬇️ Install Git from https://git-scm.com/download/win
2. 🔄 Restart terminal
3. ✅ Run deployment commands
4. 🚀 Site goes live!

### **To Deploy to Vercel (Easier):**
1. 📦 `npm install -g vercel`
2. 🚀 `cd syntec-fuel-react && vercel`
3. ✅ Follow prompts
4. 🎉 Done!

---

**Choose your preferred method and let me know when Git is installed, or if you want to use Vercel instead!** 🚀

