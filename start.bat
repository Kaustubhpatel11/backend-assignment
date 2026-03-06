@echo off
echo ========================================
echo Backend Developer Assignment - Quick Start
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed!
    pause
    exit /b 1
)

echo [OK] npm is installed
npm --version

REM Check if .env file exists
if not exist .env (
    echo.
    echo [INFO] Creating .env file from .env.example...
    copy .env.example .env
    echo [IMPORTANT] Please edit .env file with your configuration!
    echo Press any key after editing .env file...
    pause >nul
)

echo.
echo ========================================
echo Installing Dependencies...
echo ========================================
echo.

REM Install backend dependencies
echo [1/2] Installing backend dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install backend dependencies!
    pause
    exit /b 1
)

REM Install frontend dependencies
echo [2/2] Installing frontend dependencies...
cd frontend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install frontend dependencies!
    pause
    exit /b 1
)
cd ..

echo.
echo [OK] All dependencies installed successfully!

echo.
echo ========================================
echo Starting Services...
echo ========================================
echo.

REM Check if Docker is available
where docker >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [INFO] Docker found. Would you like to use Docker? (Y/N)
    set /p USE_DOCKER=
    if /i "%USE_DOCKER%"=="Y" (
        echo Starting services with Docker...
        docker-compose up -d
        echo.
        echo ========================================
        echo Services Started Successfully!
        echo ========================================
        echo.
        echo Backend API: http://localhost:5000
        echo Frontend: http://localhost:3000
        echo API Docs: http://localhost:5000/api-docs
        echo.
        echo To view logs: docker-compose logs -f
        echo To stop: docker-compose down
        echo.
        pause
        exit /b 0
    )
)

echo.
echo [INFO] Starting services manually...
echo [INFO] Make sure MongoDB is running on port 27017
echo.
echo Press any key to continue...
pause >nul

REM Start backend in new window
echo Starting backend server...
start "Backend Server" cmd /k "npm run dev"

REM Wait a bit for backend to start
timeout /t 5 /nobreak >nul

REM Start frontend in new window
echo Starting frontend...
cd frontend
start "Frontend Server" cmd /k "npm run dev"
cd ..

echo.
echo ========================================
echo Services Started Successfully!
echo ========================================
echo.
echo Backend API: http://localhost:5000
echo Frontend: http://localhost:3000
echo API Docs: http://localhost:5000/api-docs
echo.
echo Two new windows opened for backend and frontend
echo Close this window or press Ctrl+C to exit
echo.
pause
