@echo off
echo ========================================
echo   Syntec Fuel - GitHub Deployment
echo ========================================
echo.

REM Check if Git is installed
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Git is not installed!
    echo.
    echo Please install Git first:
    echo 1. Visit: https://git-scm.com/download/win
    echo 2. Download and install Git
    echo 3. Restart this terminal
    echo 4. Run this script again
    echo.
    pause
    exit /b 1
)

echo [OK] Git is installed
echo.

REM Check if already initialized
if exist ".git" (
    echo [INFO] Git repository already initialized
    echo.
) else (
    echo [STEP 1] Initializing Git repository...
    git init
    echo.
)

REM Ask for GitHub username
set /p GITHUB_USERNAME="Enter your GitHub username: "
echo.

REM Ask for repository name
set /p REPO_NAME="Enter repository name (default: syntec-fuel-website): "
if "%REPO_NAME%"=="" set REPO_NAME=syntec-fuel-website
echo.

echo ========================================
echo   Configuration
echo ========================================
echo GitHub Username: %GITHUB_USERNAME%
echo Repository Name: %REPO_NAME%
echo Repository URL: https://github.com/%GITHUB_USERNAME%/%REPO_NAME%.git
echo.

set /p CONFIRM="Is this correct? (Y/N): "
if /i not "%CONFIRM%"=="Y" (
    echo Deployment cancelled.
    pause
    exit /b 0
)

echo.
echo [STEP 2] Adding files to Git...
git add .
echo.

echo [STEP 3] Creating commit...
git commit -m "Initial commit: Syntec Fuel website with HOME PAGE background and new images"
echo.

echo [STEP 4] Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/%GITHUB_USERNAME%/%REPO_NAME%.git
echo.

echo [STEP 5] Pushing to GitHub...
echo.
echo NOTE: You will be asked for credentials:
echo - Username: %GITHUB_USERNAME%
echo - Password: Use a Personal Access Token (not your GitHub password)
echo.
echo To create a token:
echo 1. Go to GitHub Settings ^> Developer settings ^> Personal access tokens
echo 2. Generate new token (classic)
echo 3. Select 'repo' scope
echo 4. Copy the token and use it as password
echo.
pause

git branch -M main
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo   SUCCESS!
    echo ========================================
    echo.
    echo Your code is now on GitHub!
    echo Repository: https://github.com/%GITHUB_USERNAME%/%REPO_NAME%
    echo.
    echo ========================================
    echo   Next Steps: Deploy to GitHub Pages
    echo ========================================
    echo.
    echo 1. Install gh-pages:
    echo    cd syntec-fuel-react
    echo    npm install --save-dev gh-pages
    echo.
    echo 2. Update package.json:
    echo    Add: "homepage": "https://%GITHUB_USERNAME%.github.io/%REPO_NAME%"
    echo    Add: "predeploy": "npm run build"
    echo    Add: "deploy": "gh-pages -d build"
    echo.
    echo 3. Deploy:
    echo    npm run deploy
    echo.
    echo 4. Enable GitHub Pages:
    echo    - Go to repository Settings ^> Pages
    echo    - Select 'gh-pages' branch
    echo    - Save
    echo.
    echo Your site will be live at:
    echo https://%GITHUB_USERNAME%.github.io/%REPO_NAME%
    echo.
) else (
    echo.
    echo [ERROR] Failed to push to GitHub
    echo.
    echo Common issues:
    echo 1. Repository doesn't exist - Create it on GitHub first
    echo 2. Authentication failed - Use Personal Access Token as password
    echo 3. Network issues - Check your internet connection
    echo.
)

pause

