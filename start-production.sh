#!/bin/bash

# Build frontend for production
echo "Building frontend for production..."
cd frontend
npm install
npm run build

# Start backend server
echo "Starting backend server..."
cd ../backend
pip install -r requirements.txt
python main.py
