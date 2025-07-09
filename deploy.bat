@echo off
echo Building and deploying Car Market Global...

REM Stop existing containers
docker-compose -f docker-compose.production.yml down

REM Build and start containers
docker-compose -f docker-compose.production.yml up --build -d

echo.
echo Deployment completed!
echo Your website should be available at: http://car-market-global.ru
echo.
echo To check logs: docker-compose -f docker-compose.production.yml logs -f
echo To stop: docker-compose -f docker-compose.production.yml down
