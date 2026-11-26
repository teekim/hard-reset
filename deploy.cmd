@echo off
setlocal
cd /d "%~dp0"
where git >nul 2>&1 || (echo Git is not installed. Get it from https://git-scm.com/download/win and run this again. & pause & exit /b 1)
where gh  >nul 2>&1 || (echo GitHub CLI is not installed. Run:  winget install GitHub.cli   then run this again. & pause & exit /b 1)
gh auth status >nul 2>&1 || gh auth login --web --git-protocol https
if not exist .git (
  git init -b main
  git add .
  git commit -m "Hard Reset tracker"
  gh repo create hard-reset --public --source=. --push || (echo Could not create the repo. & pause & exit /b 1)
  gh api -X POST "repos/{owner}/hard-reset/pages" -f build_type=legacy -f "source[branch]=main" -f "source[path]=/" >nul
) else (
  git add .
  git commit -m "Update" 
  git push
)
for /f "delims=" %%u in ('gh api user --jq .login') do set GHUSER=%%u
echo.
echo Done. In about a minute your app is live at:
echo   https://%GHUSER%.github.io/hard-reset/
echo Open that in Safari on your iPhone, then Share - Add to Home Screen.
pause
