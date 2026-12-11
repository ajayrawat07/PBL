@echo off
title EduLearn 1-Click Launcher
echo ========================================================
echo   Launching EduLearn (MongoDB + Spring Boot + React 19)
echo ========================================================
start "" "%~dp0start-backend.bat"
timeout /t 5 /nobreak >nul
start "" "%~dp0start-frontend.bat"
timeout /t 3 /nobreak >nul
start http://localhost:5173
echo EduLearn launched! You can close this window.
