# 🚀 Install Git - Quick Guide

## ⚠️ **Current Issue**
Git is not installed on your system. You need Git to push your code to GitHub.

---

## 📥 **Install Git NOW - 3 Easy Steps**

### **STEP 1: Download Git**

**Browser window is open at:** https://git-scm.com/download/win

**On that page:**
1. Look for the big download button
2. Click **"Click here to download"** or **"64-bit Git for Windows Setup"**
3. The file will download (Git-2.x.x-64-bit.exe, ~50 MB)
4. Wait for download to complete

---

### **STEP 2: Install Git**

**Run the downloaded installer:**

1. **Double-click** the downloaded file (Git-2.x.x-64-bit.exe)

2. **Click through the installer:**
   - ✅ Click "Next" on Welcome screen
   - ✅ Click "Next" for installation location (default is fine)
   - ✅ Click "Next" for components (defaults are fine)
   - ✅ Click "Next" for Start Menu folder
   - ✅ **IMPORTANT:** Choose default editor (Vim or Nano, doesn't matter)
   - ✅ Click "Next" - "Let Git decide" for branch name
   - ✅ Click "Next" - "Git from the command line and also from 3rd-party software"
   - ✅ Click "Next" - "Use bundled OpenSSH"
   - ✅ Click "Next" - "Use the OpenSSL library"
   - ✅ Click "Next" - "Checkout Windows-style, commit Unix-style line endings"
   - ✅ Click "Next" - "Use MinTTY"
   - ✅ Click "Next" - "Default (fast-forward or merge)"
   - ✅ Click "Next" - "Git Credential Manager"
   - ✅ Click "Next" - "Enable file system caching"
   - ✅ Click "Install"

3. **Wait for installation** (~1-2 minutes)

4. **Click "Finish"**

---

### **STEP 3: Restart Terminal**

**IMPORTANT:** You MUST restart your PowerShell/Terminal for Git to work!

1. **Close** your current PowerShell/Terminal window
2. **Open a NEW** PowerShell/Terminal window
3. **Navigate back** to your project:
   ```powershell
   cd "c:\Users\Ian\Downloads\Syntax fuels"
   ```
4. **Verify Git is installed:**
   ```powershell
   git --version
   ```
   Should show: `git version 2.x.x.windows.x`

---

## ✅ **After Git is Installed**

### **Configure Git (One-time setup):**

```powershell
git config --global user.name "Og254"
git config --global user.email "brianyarieks@gmail.com"
```

### **Verify configuration:**

```powershell
git config --global user.name
git config --global user.email
```

---

## 🚀 **Then Push to GitHub**

### **Step 1: Create .gitignore**

```powershell
@"
node_modules/
build/
.env
.DS_Store
*.log
.vercel
"@ | Out-File -FilePath .gitignore -Encoding utf8
```

### **Step 2: Initialize Git**

```powershell
git init
```

### **Step 3: Add all files**

```powershell
git add .
```

### **Step 4: Create first commit**

```powershell
git commit -m "Initial commit: Syntec Fuel website with interactive backgrounds and grey theme"
```

### **Step 5: Add GitHub remote**

**First, make sure you created the repository on GitHub:**
- Go to: https://github.com/new
- Name: `syntec-fuel-website`
- Click "Create repository"

**Then connect:**

```powershell
git remote add origin https://github.com/Og254/syntec-fuel-website.git
git branch -M main
```

### **Step 6: Push to GitHub**

```powershell
git push -u origin main
```

**Authentication:**
- Username: `Og254`
- Password: **Use a Personal Access Token** (NOT your GitHub password)

**To create a Personal Access Token:**
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Name: `Syntec Fuel Deployment`
4. Expiration: 90 days
5. Scopes: Check ✅ **repo** (all sub-options)
6. Click "Generate token"
7. **COPY THE TOKEN** (you won't see it again!)
8. Use this token as your password when pushing

---

## 🎯 **Quick Reference**

### **Installation:**
1. Download from: https://git-scm.com/download/win ✅ (Browser open)
2. Run installer with defaults
3. Restart terminal
4. Verify: `git --version`

### **Configuration:**
```powershell
git config --global user.name "Og254"
git config --global user.email "brianyarieks@gmail.com"
```

### **Push to GitHub:**
```powershell
cd "c:\Users\Ian\Downloads\Syntax fuels"
git init
git add .
git commit -m "Initial commit: Syntec Fuel website"
git remote add origin https://github.com/Og254/syntec-fuel-website.git
git branch -M main
git push -u origin main
```

---

## ⏱️ **Time Estimate**

- Download Git: **2 minutes**
- Install Git: **3 minutes**
- Restart terminal: **30 seconds**
- Configure Git: **1 minute**
- Push to GitHub: **3 minutes**
- **Total: ~10 minutes**

---

## 🆘 **Troubleshooting**

### **"git is not recognized" after installation:**
- ✅ Make sure you **restarted** your terminal
- ✅ Close ALL PowerShell/Terminal windows
- ✅ Open a NEW terminal window
- ✅ Try `git --version` again

### **"Permission denied" when pushing:**
- ✅ Make sure you created the repository on GitHub first
- ✅ Use a Personal Access Token, not your password
- ✅ Check your username is correct: `Og254`

### **"Repository not found":**
- ✅ Make sure the repository exists on GitHub
- ✅ Check the URL is correct: `https://github.com/Og254/syntec-fuel-website.git`
- ✅ Make sure you're logged into GitHub

---

## 📞 **Next Steps**

1. ✅ **Download Git** (browser open at download page)
2. ⏳ **Install Git** (run the installer)
3. ⏳ **Restart terminal** (IMPORTANT!)
4. ⏳ **Verify installation** (`git --version`)
5. ⏳ **Configure Git** (name and email)
6. ⏳ **Create GitHub repository** (if not done yet)
7. ⏳ **Push code** (run the commands above)

---

**Once Git is installed and you've restarted your terminal, come back and I'll help you push your code to GitHub!** 🚀

