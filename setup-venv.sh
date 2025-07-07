#!/bin/bash

# Setup Python virtual environment
echo "Setting up Python virtual environment for Car Market Global..."
cd backend

# Create virtual environment
echo "Creating virtual environment..."
python3 -m venv venv

# Activate and install dependencies
echo "Installing dependencies..."
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

echo "✅ Virtual environment setup complete!"
echo "To manually activate: cd backend && source venv/bin/activate"
