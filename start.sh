#!/bin/bash

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd frontend
npm install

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

# Start backend in background
echo "Starting backend server in development mode..."
python main.py &
BACKEND_PID=$!

# Start frontend in development mode
echo "Starting frontend development server..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo "Both servers are running:"
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for user input to stop
trap 'kill $BACKEND_PID $FRONTEND_PID; exit' INT
wait
