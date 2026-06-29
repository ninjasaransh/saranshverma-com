@echo off
title Saranshverma.com - Home Server
color 0B
cls
echo ============================================
echo  Saranshverma.com - Home Server Launcher
echo ============================================
echo.

REM Check if port 3005 is already in use
netstat -an | findstr ":3005" | findstr "LISTENING" >nul
if %errorlevel% equ 0 (
    echo [OK] Website server already running on port 3005
) else (
    echo [..] Starting website server on port 3005...
    start "Website Server" node "C:\Users\Coco\saranshverma-site\server.js"
    timeout /t 2 /nobreak >nul
    echo [OK] Website server started
)

echo.
echo [..] Starting Cloudflare Tunnel...
echo.
echo Your website will be available at:
echo   https://saranshverma.com
echo   https://www.saranshverma.com
echo.
echo Press Ctrl+C to stop the tunnel.
echo ============================================

cloudflared tunnel run saranshverma-home
