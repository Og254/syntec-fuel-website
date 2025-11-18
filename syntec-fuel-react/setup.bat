@echo off
echo ========================================
echo Syntec Fuel React Website Setup
echo ========================================
echo.

echo Step 1: Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: npm install failed!
    pause
    exit /b 1
)
echo Dependencies installed successfully!
echo.

echo Step 2: Copying assets from parent directory...
if exist "..\assets" (
    xcopy /E /I /Y "..\assets" "public\assets"
    echo Assets copied successfully!
) else (
    echo WARNING: Assets folder not found in parent directory
    echo Please manually copy the assets folder to public\assets
)
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the development server, run:
echo   npm start
echo.
echo The website will open at http://localhost:3000
echo.
pause

