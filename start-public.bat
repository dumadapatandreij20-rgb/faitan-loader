@echo off
title FAITAN Loader - Public Host
cd /d "%~dp0"

echo ========================================================
echo   FAITAN Loader - Starting Local Server + Public URL
echo ========================================================
echo.

powershell -NoProfile -Command "if (-not (Test-NetConnection -ComputerName localhost -Port 3000 -WarningAction SilentlyContinue).TcpTestSucceeded) { Start-Process powershell -ArgumentList '-ExecutionPolicy Bypass -File \"%~dp0start-local.ps1\"' -WindowStyle Minimized; Start-Sleep -Seconds 2 }"

set "CF=C:\Program Files (x86)\cloudflared\cloudflared.exe"
if not exist "%CF%" set "CF=C:\Program Files\cloudflared\cloudflared.exe"
if not exist "%CF%" set "CF=cloudflared"

echo Opening public HTTPS link for everyone (look for the https://....trycloudflare.com URL below)...
echo Keep this window open while users are accessing your loader.
echo.
"%CF%" tunnel --url http://localhost:3000 --http-host-header localhost:3000 --no-autoupdate
pause
