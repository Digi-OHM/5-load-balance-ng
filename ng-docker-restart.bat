@echo off
echo ==========================================
echo   Restarting Docker Compose Environment
echo ==========================================

REM Stop and remove containers, networks, volumes
docker compose -f ./docker-compose.yml down -v

echo.
echo ==========================================
echo   Building and starting containers again
echo ==========================================

REM Build and start in detached mode
docker compose -f ./docker-compose.yml up -d --build

echo.
echo ==========================================
echo   Docker containers restarted successfully!
echo ==========================================

pause
