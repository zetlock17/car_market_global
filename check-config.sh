#!/bin/bash

echo "Car Market Global - Production Configuration Check"
echo "================================================="

# Check if domain resolves
echo "1. Checking DNS resolution..."
nslookup car-market-global.ru
echo ""

# Check if SSL certificates exist
echo "2. Checking SSL certificates..."
if [ -f "/etc/letsencrypt/live/car-market-global.ru/fullchain.pem" ]; then
    echo "✓ Let's Encrypt certificates found"
    openssl x509 -in /etc/letsencrypt/live/car-market-global.ru/fullchain.pem -noout -dates
elif [ -f "ssl/car-market-global.ru.crt" ]; then
    echo "✓ SSL certificates found in ssl/ directory"
    openssl x509 -in ssl/car-market-global.ru.crt -noout -dates
else
    echo "⚠ No SSL certificates found. Please set up SSL certificates."
    echo "See SSL_SETUP.md for instructions."
fi
echo ""

# Check if Docker is running
echo "3. Checking Docker..."
if command -v docker &> /dev/null; then
    echo "✓ Docker is installed"
    if docker info &> /dev/null; then
        echo "✓ Docker daemon is running"
    else
        echo "⚠ Docker daemon is not running"
    fi
else
    echo "⚠ Docker is not installed"
fi
echo ""

# Check if Docker Compose is available
echo "4. Checking Docker Compose..."
if command -v docker-compose &> /dev/null; then
    echo "✓ Docker Compose is available"
else
    echo "⚠ Docker Compose is not installed"
fi
echo ""

# Check environment variables
echo "5. Checking environment variables..."
if [ -f ".env.production" ]; then
    echo "✓ .env.production file exists"
    if grep -q "ADMIN_PASSWORD=your_secure_admin_password_here" .env.production; then
        echo "⚠ Please update ADMIN_PASSWORD in .env.production"
    else
        echo "✓ ADMIN_PASSWORD appears to be set"
    fi
else
    echo "⚠ .env.production file not found"
fi
echo ""

# Check if ports are available
echo "6. Checking port availability..."
if lsof -i :80 &> /dev/null; then
    echo "⚠ Port 80 is already in use"
else
    echo "✓ Port 80 is available"
fi

if lsof -i :443 &> /dev/null; then
    echo "⚠ Port 443 is already in use"
else
    echo "✓ Port 443 is available"
fi

if lsof -i :8000 &> /dev/null; then
    echo "⚠ Port 8000 is already in use"
else
    echo "✓ Port 8000 is available"
fi
echo ""

echo "Configuration check complete!"
echo "If all checks pass, you can run: ./deploy-production.sh"
