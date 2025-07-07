#!/bin/bash

# Build frontend
echo "Building frontend..."
cd frontend
npm install
npm run dev

# Start backend
echo "Starting backend server..."
cd ../backend
pip install -r requirements.txt
python main.py
