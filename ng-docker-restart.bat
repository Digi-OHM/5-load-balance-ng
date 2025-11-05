@echo off
setlocal enabledelayedexpansion

REM =========================================
REM Docker Compose Restart and Test URL Script (2 Angular instances)
REM =========================================

REM Step 1: Stop and remove containers, networks, and volumes
echo ================================
echo Stopping and removing containers, networks, and volumes...
echo ================================
docker compose -f ./docker-compose.yml down -v

REM Step 2: Build and start containers in detached mode
echo ================================
echo Building and starting containers in detached mode...
echo ================================
docker compose -f ./docker-compose.yml up -d --build

REM Step 3: Show running containers
echo ================================
echo Showing running containers...
echo ================================
docker ps

REM Step 4: Detect Wi-Fi IPv4 address from ipconfig
echo ================================
echo Detecting Wi-Fi IPv4 Address...
echo ================================

set "HOST_IP="
set "CAPTURE=0"

for /f "tokens=* delims=" %%A in ('ipconfig') do (
    echo %%A | findstr /C:"Wireless LAN adapter Wi-Fi" >nul && set "CAPTURE=1"
    if !CAPTURE! EQU 1 (
        echo %%A | findstr /C:"IPv4 Address" >nul && (
            for /f "tokens=2 delims=:" %%B in ("%%A") do (
                set "TMP=%%B"
                for /f "tokens=* delims= " %%C in ("!TMP!") do set "HOST_IP=%%C"
            )
            set "CAPTURE=0"
        )
    )
)

if "%HOST_IP%"=="" (
    echo ❌ Could not detect Wi-Fi IPv4 address. Falling back to localhost.
    set "HOST_IP=127.0.0.1"
) else (
    echo ✅ Wi-Fi IPv4 Address detected: %HOST_IP%
)

REM Step 5: Show test URLs for both instances
echo ================================
echo Test URLs for Angular SSR instances:
echo ================================
set HOST_PORT1=4001
set HOST_PORT2=4002
echo http://%HOST_IP%:%HOST_PORT1%
echo http://%HOST_IP%:%HOST_PORT2%
echo http://load-balance-dev.local:8080
echo ================================

echo Docker Compose restart and test URL generation completed!
echo ================================
pause
