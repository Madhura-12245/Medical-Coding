@echo off
echo Installing Frontend Dependencies...
cd frontend
call npm install
echo.
echo Starting Frontend Server...
call npm run dev
pause
