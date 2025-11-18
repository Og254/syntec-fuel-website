@echo off
echo ============================================================
echo    SYNTEC FUEL - Starting Flask Backend and React Frontend
echo ============================================================
echo.

REM Start Flask Backend in new window
echo [1/2] Starting Flask Backend on http://localhost:5000...
start "Flask Backend - Syntec Fuel" cmd /k "cd flask-backend && python app.py"

REM Wait 3 seconds for Flask to start
timeout /t 3 /nobreak >nul

REM Start React Frontend in new window
echo [2/2] Starting React Frontend on http://localhost:3000...
start "React Frontend - Syntec Fuel" cmd /k "cd syntec-fuel-react && npm start"

echo.
echo ============================================================
echo    Both servers are starting in separate windows!
echo ============================================================
echo.
echo    Flask Backend:  http://localhost:5000
echo    React Frontend: http://localhost:3000
echo.
echo    Press any key to close this window...
echo ============================================================
pause >nul

