#!/bin/bash
set -e

echo "Starting Car Market Global in production mode..."

# Set environment variables
export ADMIN_PASSWORD=${ADMIN_PASSWORD:-"your_secure_admin_password"}

# Build and start services
echo "Building and starting services..."
docker-compose -f docker-compose.production.yml down
docker-compose -f docker-compose.production.yml build
docker-compose -f docker-compose.production.yml up -d

echo "Services started successfully!"
echo "Application will be available at: https://car-market-global.ru"
echo "To check logs: docker-compose -f docker-compose.production.yml logs -f"
echo "To stop: docker-compose -f docker-compose.production.yml down"
