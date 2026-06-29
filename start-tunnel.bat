@echo off
title Cloudflare Tunnel - saranshverma.com
echo Starting Cloudflare Tunnel...
echo Your website will be available at https://saranshverma.com
echo Press Ctrl+C to stop.
echo.
cloudflared tunnel run saranshverma-home
