@echo off
echo Starting StockSeer AI Project...

:: Start the backend
echo Starting FastAPI Backend...
cd backend
start cmd /k ".\venv\Scripts\activate && uvicorn main:app --reload --port 8000"
cd ..

:: Wait 2 seconds
timeout /t 2 /nobreak > nul

:: Start the frontend
echo Starting React Frontend...
cd frontend
start cmd /k "npm run dev"
cd ..

echo Both servers are starting up. Watch the new command prompt windows!
pause
