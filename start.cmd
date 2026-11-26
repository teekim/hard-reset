@echo off
cd /d "%~dp0"
echo Starting Hard Reset at http://localhost:5173
npx --yes serve -l 5173 .
