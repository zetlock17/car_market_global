@echo off

REM Build frontend for production
echo Building frontend for production...
cd frontend
call npm install
call npm run build

REM Start backend server
echo Starting backend server...
cd ..\backend
pip install -r requirements.txt
python main.py

pause
