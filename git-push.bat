@echo off
echo.
echo ========================================
echo Git Push Automation Script
echo ========================================
echo.

REM Check if git is initialized
if not exist .git (
    echo Initializing git repository...
    git init
    echo.
)

REM Add all changes
echo Adding all changes to git...
git add .
echo.

REM Prompt for commit message
set /p commit_message="Enter commit message: "
echo.

REM Commit changes
echo Committing changes...
git commit -m "%commit_message%"
echo.

REM Check if remote exists
git remote -v | findstr origin >nul
if errorlevel 1 (
    echo No remote repository configured.
    set /p repo_url="Enter your GitHub repository URL: "
    git remote add origin %repo_url%
    echo Remote added successfully!
    echo.
)

REM Get current branch name
for /f "tokens=*" %%i in ('git branch --show-current') do set branch=%%i

REM If no branch exists, create main branch
if "%branch%"=="" (
    echo Creating main branch...
    git branch -M main
    set branch=main
)

REM Push to remote
echo Pushing to GitHub...
git push -u origin %branch%
echo.

if errorlevel 1 (
    echo.
    echo ========================================
    echo Push failed! Common solutions:
    echo 1. Make sure you've created a GitHub repository
    echo 2. Check your internet connection
    echo 3. Verify your GitHub credentials
    echo ========================================
    echo.
) else (
    echo.
    echo ========================================
    echo Successfully pushed to GitHub!
    echo ========================================
    echo.
)

pause
