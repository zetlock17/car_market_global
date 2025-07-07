@echo off

REM Build frontend
echo Building frontend...
cd frontend
call npm install
call npm run build

REM Start backend
echo Starting backend server...
cd ..\backend
pip install -r requirements.txt
python main.py

pause
