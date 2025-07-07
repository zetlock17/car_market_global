@echo off

REM Setup Python virtual environment
echo Setting up Python virtual environment for Car Market Global...
cd backend

REM Create virtual environment
echo Creating virtual environment...
python -m venv venv

REM Activate and install dependencies
echo Installing dependencies...
call venv\Scripts\activate.bat
pip install --upgrade pip
pip install -r requirements.txt

echo ✅ Virtual environment setup complete!
echo To manually activate: cd backend ^&^& venv\Scripts\activate.bat

pause
