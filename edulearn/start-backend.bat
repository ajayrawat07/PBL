@echo off
title EduLearn Backend (Spring Boot)
set JAVA_HOME=C:\Users\jarau\AppData\Local\Java\jdk-17.0.13+11
set PATH=C:\Users\jarau\AppData\Local\Java\jdk-17.0.13+11\bin;C:\Users\jarau\AppData\Local\Maven\apache-maven-3.9.16\bin;%PATH%
cd /d "%~dp0edulearn-backend"
echo ========================================================
echo   Starting EduLearn Backend on http://localhost:8088
echo ========================================================
mvn spring-boot:run
pause
