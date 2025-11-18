@echo off
echo Restarting React Development Server...
echo.

REM Kill any existing node processes
taskkill /F /IM node.exe 2>nul

echo Cleaning cache...
if exist node_modules\.cache rmdir /s /q node_modules\.cache

echo.
echo Starting development server...
echo.

npm start

