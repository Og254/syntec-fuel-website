# 🚀 Deploy Syntec Fuel Website to GitHub - Quick Guide

## ⚠️ **Current Status**

**Git is not installed on your system.**

To deploy to GitHub, you need to install Git first.

---

## 📥 **Step 1: Install Git (Required)**

### **Download Git:**
1. Visit: **https://git-scm.com/download/win**
2. Click "Download for Windows"
3. Run the installer
4. Use **default settings** (just click Next)
5. **Restart your terminal** after installation

### **Verify Installation:**
After installing, open a new terminal and run:
```bash
git --version
```

You should see something like: `git version 2.43.0`

---

## 🚀 **Step 2: Deploy to GitHub (After Git is Installed)**

### **Option A: GitHub Pages (Free Hosting)**

#### **1. Create GitHub Account (if you don't have one):**
- Go to https://github.com
- Sign up for free

#### **2. Create New Repository:**
1. Click "+" in top right → "New repository"
2. **Repository name:** `syntec-fuel-website`
3. **Description:** "Syntec Fuel - Silicon-based hydrogen technology"
4. **Public** (or Private if you prefer)
5. **DO NOT** check "Initialize with README"
6. Click "Create repository"

#### **3. Run These Commands:**

Open terminal in `c:\Users\Ian\Downloads\Syntax fuels` and run:

```bash
# Initialize Git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Syntec Fuel website with HOME PAGE background and new images"

# Connect to GitHub (replace YOUR-USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/syntec-fuel-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

#### **4. Install gh-pages for deployment:**
```bash
cd syntec-fuel-react
npm install --save-dev gh-pages
```

#### **5. Update package.json:**

Open `syntec-fuel-react/package.json` and add these lines at the top (replace YOUR-USERNAME):

```json
{
  "name": "syntec-fuel-website",
  "version": "0.1.0",
  "homepage": "https://YOUR-USERNAME.github.io/syntec-fuel-website",
  "private": true,
  "dependencies": {
    ...
  },
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build",
    "start": "react-scripts start",
    "build": "react-scripts build",
    ...
  }
}
```

#### **6. Deploy to GitHub Pages:**
```bash
npm run deploy
```

#### **7. Enable GitHub Pages:**
1. Go to your repository on GitHub
2. Click "Settings"
3. Click "Pages" in left sidebar
4. Under "Source", select `gh-pages` branch
5. Click "Save"

**Your site will be live at:**
`https://YOUR-USERNAME.github.io/syntec-fuel-website`

---

### **Option B: Vercel (Easiest - Recommended!)**

Vercel is easier and faster than GitHub Pages!

#### **1. Install Vercel CLI:**
```bash
npm install -g vercel
```

#### **2. Deploy:**
```bash
cd syntec-fuel-react
vercel
```

#### **3. Follow the prompts:**
- Login with GitHub (or email)
- Project name: `syntec-fuel-website`
- Directory: `./` (press Enter)
- Build settings: Auto-detected (press Enter)

#### **4. Done!**
Your site will be live at: `https://syntec-fuel-website.vercel.app`

**Benefits:**
- ✅ Automatic deployments on every push
- ✅ Free SSL certificate
- ✅ Custom domain support
- ✅ No configuration needed
- ✅ Faster than GitHub Pages

---

### **Option C: Netlify (Drag & Drop - No Git Required!)**

If you don't want to install Git at all:

#### **1. Build your React app:**
```bash
cd syntec-fuel-react
npm run build
```

#### **2. Go to Netlify:**
- Visit: https://app.netlify.com/drop
- Drag the `build` folder to the page
- Done! Your site is live

**Your site will be at:** `https://random-name.netlify.app`

You can change the name in Netlify settings.

---

## 🎯 **Recommended Approach**

### **For Quick Deployment (5 minutes):**
**Use Vercel** - No Git configuration needed, just:
```bash
npm install -g vercel
cd syntec-fuel-react
vercel
```

### **For Full Version Control:**
**Use GitHub + GitHub Pages** - Follow Option A above

### **For Zero Setup:**
**Use Netlify Drag & Drop** - Just build and drag!

---

## 📋 **What Will Be Deployed**

Your website includes:
- ✅ **HOME PAGE.jfif** as homepage hero background
- ✅ **5 new professional images** integrated
- ✅ **7 pages:** Home, About Us, Technology, Solutions, Meet the Team, Knowledge Base, Contact
- ✅ **Framer Motion animations**
- ✅ **Responsive design** (mobile, tablet, desktop)
- ✅ **Professional UI** with gradients and effects
- ✅ **Chemical formulas** and technology explanations
- ✅ **6 industry solutions**

---

## 🔐 **GitHub Authentication**

When pushing to GitHub for the first time, you'll be asked for credentials:

### **Username:** Your GitHub username

### **Password:** Use a Personal Access Token (not your GitHub password)

**To create a token:**
1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Name: `Syntec Fuel Deployment`
4. Select scopes: `repo` (check all repo boxes)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. Use this token as your password when pushing

---

## 🛠️ **Troubleshooting**

### **"git is not recognized"**
- Git is not installed or not in PATH
- Install Git from https://git-scm.com/download/win
- Restart terminal after installation

### **"npm install -g vercel" fails**
- Try: `npm install -g vercel --force`
- Or use Netlify drag & drop instead

### **Build fails**
```bash
cd syntec-fuel-react
npm install
npm run build
```
Fix any errors before deploying

### **Images not showing after deployment**
- Check that images are in `public/assets/images/`
- Verify paths start with `/assets/images/`
- Clear browser cache

---

## 📞 **Need Help?**

### **After installing Git, run:**
```bash
git --version
```

Then let me know, and I can help you:
1. Initialize the repository
2. Create the first commit
3. Push to GitHub
4. Deploy to GitHub Pages or Vercel

---

## 🎉 **Quick Start (Choose One)**

### **Method 1: Vercel (Fastest)**
```bash
npm install -g vercel
cd syntec-fuel-react
vercel
```
**Time:** 5 minutes | **Difficulty:** Easy

### **Method 2: GitHub Pages (Full Control)**
```bash
# Install Git first from git-scm.com
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/syntec-fuel-website.git
git push -u origin main
cd syntec-fuel-react
npm install --save-dev gh-pages
npm run deploy
```
**Time:** 15 minutes | **Difficulty:** Medium

### **Method 3: Netlify (No Git)**
```bash
cd syntec-fuel-react
npm run build
# Then drag 'build' folder to netlify.com/drop
```
**Time:** 3 minutes | **Difficulty:** Very Easy

---

## 📚 **Resources**

- **Git Download:** https://git-scm.com/download/win
- **GitHub:** https://github.com
- **Vercel:** https://vercel.com
- **Netlify:** https://www.netlify.com
- **GitHub Pages Guide:** https://pages.github.com

---

## ✅ **Next Steps**

1. **Install Git** from https://git-scm.com/download/win
2. **Restart your terminal**
3. **Choose deployment method** (Vercel recommended)
4. **Run the commands** for your chosen method
5. **Share your live website!**

---

**Your Syntec Fuel website is ready to deploy! Choose your method and let's get it live!** 🚀

