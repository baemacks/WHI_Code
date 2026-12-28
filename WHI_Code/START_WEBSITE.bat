@echo off
cd /d "%~dp0"
echo Starting Wang Home Renovations website...
start "WHI local web server" cmd /k "cd /d "%~dp0" && py -m http.server 8080 --bind 127.0.0.1"
timeout /t 2 /nobreak >nul
start "" http://localhost:8080
echo Website address: http://localhost:8080
echo Keep the WHI local web server window open while using the website.
