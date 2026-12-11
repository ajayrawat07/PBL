@echo off
REM EduLearn Backend Setup Script for Windows

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║         EduLearn Backend Setup Script (Windows)             ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ❌ Node.js is not installed. Please install Node.js first.
    echo    Download from: https://nodejs.org/
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node --version') do echo ✓ Node.js version: %%i

REM Check if npm is installed
echo Checking npm installation...
npm --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('npm --version') do echo ✓ npm version: %%i

echo.
echo 📦 Installing dependencies...
call npm install

if errorlevel 1 (
    echo.
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ✓ Dependencies installed successfully

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║              Setup Complete!                               ║
echo ╠════════════════════════════════════════════════════════════╣
echo ║ Next steps:                                                ║
echo ║                                                            ║
echo ║ 1. Configure .env file with your MySQL credentials        ║
echo ║    - DB_HOST=localhost                                     ║
echo ║    - DB_USER=root                                          ║
echo ║    - DB_PASSWORD=your_password                             ║
echo ║    - DB_NAME=edulearn_db                                   ║
echo ║                                                            ║
echo ║ 2. Create MySQL database:                                  ║
echo ║    mysql -u root -p                                        ║
echo ║    CREATE DATABASE edulearn_db;                            ║
echo ║                                                            ║
echo ║ 3. Run development server:                                 ║
echo ║    npm run dev                                             ║
echo ║                                                            ║
echo ║ 4. Server will start on http://localhost:5000              ║
echo ║                                                            ║
echo ║ 📖 API Documentation: See API_DOCUMENTATION.md             ║
echo ║ 📚 Setup Guide: See README.md                              ║
echo ║                                                            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
pause
