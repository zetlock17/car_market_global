#!/bin/bash

# Build frontend for production
echo "Building frontend for production..."
cd frontend
npm install
npm run build

# Setup Python virtual environment for backend
echo "Setting up Python virtual environment..."
cd ../backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment and install dependencies
echo "Activating virtual environment and installing backend dependencies..."
source venv/bin/activate
pip install -r requirements.txt

# Start backend server
echo "Starting backend server..."
python main.py
