@echo off
cd /d "%~dp0"
powershell -NoProfile -WindowStyle Hidden -Command "$p=Get-NetTCPConnection -LocalPort 4173 -State Listen -ErrorAction SilentlyContinue; if(-not $p){Start-Process python -ArgumentList '-m','http.server','4173','--bind','127.0.0.1' -WorkingDirectory '%~dp0' -WindowStyle Hidden}"
timeout /t 1 /nobreak >nul
start "" "http://127.0.0.1:4173/"
