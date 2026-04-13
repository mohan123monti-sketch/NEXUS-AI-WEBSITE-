@echo off
setlocal

cd /d "%~dp0"
set "PORT=8000"

where py >nul 2>nul
if %errorlevel%==0 (
    start "Nexus AI Local Server" py -3 -m http.server %PORT% --bind 127.0.0.1
    timeout /t 2 /nobreak >nul
    start "" "http://localhost:%PORT%/"
    exit /b 0
)

where python >nul 2>nul
if %errorlevel%==0 (
    start "Nexus AI Local Server" python -m http.server %PORT% --bind 127.0.0.1
    timeout /t 2 /nobreak >nul
    start "" "http://localhost:%PORT%/"
    exit /b 0
)

echo Python was not found, so opening the site directly.
start "" "%~dp0index.html"