@echo off
cd /d "%~dp0"
echo Starting server at http://localhost:8081
echo Open that URL in your browser. Press Ctrl+C to stop.
python -m http.server 8081
pause
