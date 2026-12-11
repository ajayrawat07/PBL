#!/bin/bash

# EduLearn Backend Setup Script
# This script automates the initial setup of the backend

echo "╔════════════════════════════════════════════════════════════╗"
echo "║         EduLearn Backend Setup Script                      ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
echo "✓ Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi
echo "  Node.js version: $(node -v)"

# Check if npm is installed
echo "✓ Checking npm installation..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi
echo "  npm version: $(npm -v)"

# Check if MySQL is installed
echo "✓ Checking MySQL installation..."
if ! command -v mysql &> /dev/null; then
    echo "⚠️  MySQL is not found in PATH. Please ensure MySQL is installed and running."
    echo "   Download from: https://dev.mysql.com/downloads/mysql/"
fi

echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "✓ Dependencies installed successfully"

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║              Setup Complete!                               ║"
echo "╠════════════════════════════════════════════════════════════╣"
echo "║ Next steps:                                                ║"
echo "║                                                            ║"
echo "║ 1. Configure .env file with your MySQL credentials        ║"
echo "║    - DB_HOST=localhost                                     ║"
echo "║    - DB_USER=root                                          ║"
echo "║    - DB_PASSWORD=your_password                             ║"
echo "║    - DB_NAME=edulearn_db                                   ║"
echo "║                                                            ║"
echo "║ 2. Create MySQL database:                                  ║"
echo "║    mysql -u root -p                                        ║"
echo "║    CREATE DATABASE edulearn_db;                            ║"
echo "║                                                            ║"
echo "║ 3. Run development server:                                 ║"
echo "║    npm run dev                                             ║"
echo "║                                                            ║"
echo "║ 4. Server will start on http://localhost:5000              ║"
echo "║                                                            ║"
echo "║ 📖 API Documentation: See API_DOCUMENTATION.md             ║"
echo "║ 📚 Setup Guide: See README.md                              ║"
echo "║                                                            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
