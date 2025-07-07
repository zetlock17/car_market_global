@echo off

REM Install dependencies
echo Installing frontend dependencies...
cd frontend
call npm install

echo Installing backend dependencies...
cd ..\backend
pip install -r requirements.txt

REM Start backend in background
echo Starting backend server in development mode...
start "Backend Server" python main.py

REM Start frontend in development mode
echo Starting frontend development server...
cd ..\frontend
start "Frontend Server" npm run dev

echo Both servers are starting:
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173
echo.
echo Close the terminal windows to stop the servers

pause
