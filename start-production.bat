@echo off

REM Build frontend for production
echo Building frontend for production...
cd frontend
call npm install
call npm run build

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

REM Start backend server
echo Starting backend server...
venv\Scripts\python.exe main.py

pause
