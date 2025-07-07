@echo off

REM Install frontend dependencies
echo Installing frontend dependencies...
cd frontend
call npm install

REM Setup Python virtual environment for backend
echo Setting up Python virtual environment...
cd ..\backend

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment and install dependencies
echo Activating virtual environment and installing backend dependencies...
call venv\Scripts\activate.bat
pip install -r requirements.txt

REM Start backend in background
echo Starting backend server in development mode...
start "Backend Server" venv\Scripts\python.exe main.py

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
