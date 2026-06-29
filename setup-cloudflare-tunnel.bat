@echo off
echo ============================================
echo  Cloudflare Tunnel Setup for saranshverma.com
echo ============================================
echo.

REM Step 1: Check if cloudflared is installed
where cloudflared >nul 2>&1
if %errorlevel% neq 0 (
    echo [1/6] Installing cloudflared...
    winget install Cloudflare.cloudflared
    if %errorlevel% neq 0 (
        echo FAILED: Could not install cloudflared
        pause
        exit /b 1
    )
) else (
    echo [1/6] cloudflared is already installed ✓
)

echo.
echo [2/6] Creating named tunnel "saranshverma-home"...
cloudflared tunnel create saranshverma-home
if %errorlevel% neq 0 (
    echo NOTE: Tunnel may already exist. Continuing...
)

echo.
echo [3/6] Configuring tunnel to point to localhost:3005...

REM Get the tunnel token for config
for /f "tokens=*" %%i in ('cloudflared tunnel token saranshverma-home 2^>nul') do set TUNNEL_TOKEN=%%i

REM Create config file
set CONFIG_DIR=%USERPROFILE%\.cloudflared
if not exist "%CONFIG_DIR%" mkdir "%CONFIG_DIR%"

REM Get tunnel ID
for /f "tokens=*" %%i in ('cloudflared tunnel list ^| findstr /i "saranshverma"') do set TUNNEL_ID=%%i

(
echo tunnel: %TUNNEL_ID%
echo credentials-file: %CONFIG_DIR%\%TUNNEL_ID%.json
echo ingress:
echo   - hostname: saranshverma.com
echo     service: http://localhost:3005
echo   - hostname: www.saranshverma.com
echo     service: http://localhost:3005
echo   - service: http_status:404
) > "%CONFIG_DIR%\config.yml"

echo Config written to %CONFIG_DIR%\config.yml

echo.
echo [4/6] Setting up DNS...
cloudflared tunnel route dns saranshverma-home saranshverma.com
cloudflared tunnel route dns saranshverma-home www.saranshverma.com

echo.
echo [5/6] Testing tunnel connection...
cloudflared tunnel info saranshverma-home

echo.
echo [6/6] ============================================
echo  SETUP COMPLETE!
echo ============================================
echo.
echo To start the tunnel, run:
echo   cloudflared tunnel run saranshverma-home
echo.
echo To run as a background service, run this script as Administrator:
echo   cloudflared service install
echo   cloudflared service start
echo.
echo Your website will be available at:
echo   https://saranshverma.com
echo   https://www.saranshverma.com
echo.
echo It may take 2-5 minutes for DNS to propagate.
echo ============================================
pause
