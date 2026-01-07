@echo off
echo Installing Backend Dependencies...
cd backend
pip install -r requirements.txt
echo.
echo Starting Backend Server...
python -m uvicorn main:app --reload --port 8000
pause
