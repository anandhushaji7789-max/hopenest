@echo off
REM Hopenest - Windows Setup Script (Batch)
REM Run this from Command Prompt

echo ========================================
echo    HOPENEST - Windows Setup Script
echo ========================================
echo.

REM Check if Node.js is installed
echo Checking if Node.js is installed...
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo After installation, restart Command Prompt and run this script again.
    echo.
    pause
    start https://nodejs.org/
    exit /b 1
)

echo [OK] Node.js is installed
node --version

REM Check npm
echo Checking if npm is available...
npm --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm is not available!
    pause
    exit /b 1
)

echo [OK] npm is installed
npm --version
echo.

REM Navigate to backend folder
echo Installing backend dependencies...
cd backend

REM Install dependencies
echo Running: npm install
npm install

if errorlevel 1 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)

echo [OK] Dependencies installed successfully!
echo.

REM Check if .env exists
if not exist .env (
    echo Creating .env file...
    (
        echo PORT=3000
        echo JWT_SECRET=hopenest_secret_key_change_this_in_production
        echo DATABASE_PATH=./hopenest.db
    ) > .env
    echo [OK] .env file created
) else (
    echo [OK] .env file already exists
)

echo.
echo ========================================
echo    SETUP COMPLETE!
echo ========================================
echo.
echo To start the server, run:
echo    cd backend
echo    npm start
echo.
echo Then open hopenest-appp\index.html in your browser
echo.

REM Ask if user wants to start the server
set /p response="Do you want to start the backend server now? (Y/N): "
if /i "%response%"=="Y" (
    echo.
    echo Starting backend server...
    echo Press Ctrl+C to stop the server
    echo.
    npm start
)

pause
