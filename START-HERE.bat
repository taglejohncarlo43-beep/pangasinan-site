@echo off
cd /d "%~dp0"
echo Checking Node.js...
where node >nul 2>nul || (echo Node.js is not installed. Download it from https://nodejs.org then run this again. & pause & exit /b)
if not exist package.json (echo package.json not found. Extract the whole zip first. & pause & exit /b)
echo Installing (first time takes 1-2 minutes)...
call npm install
echo Starting site at http://localhost:3000
start "" http://localhost:3000
call npm run dev
pause
