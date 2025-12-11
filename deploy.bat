@echo off
REM ================================
REM Windows Deploy Script for GitHub Pages
REM Auto-creates gh-pages branch if missing
REM Supports HTTPS/SSH GitHub URLs
REM ================================

echo Building project...
npm run build:client
IF ERRORLEVEL 1 (
    echo ❌ Build failed.
    exit /b 1
)

SET DIST_DIR=dist\spa

IF NOT EXIST %DIST_DIR% (
    echo ❌ dist\spa folder not found.
    exit /b 1
)

REM Get GitHub remote URL
FOR /F "tokens=*" %%i IN ('git config --get remote.origin.url') DO SET REPO_URL=%%i
IF "%REPO_URL%"=="" (
    echo ❌ GitHub remote origin not found.
    exit /b 1
)

echo Detected GitHub repo: %REPO_URL%

REM Strip .git if present
SET REPO_URL_CLEAN=%REPO_URL:.git=%

REM Parse username and repo name
SET USERNAME=
SET REPONAME=

REM HTTPS URL: https://github.com/user/repo
ECHO %REPO_URL_CLEAN% | findstr /B /C:"https://" >nul
IF %ERRORLEVEL%==0 (
    FOR /F "tokens=4,5 delims=/ " %%a IN ("%REPO_URL_CLEAN%") DO (
        SET USERNAME=%%a
        SET REPONAME=%%b
    )
)

REM SSH URL: git@github.com:user/repo
ECHO %REPO_URL_CLEAN% | findstr /B /C:"git@" >nul
IF %ERRORLEVEL%==0 (
    FOR /F "tokens=2,3 delims=:@/" %%a IN ("%REPO_URL_CLEAN%") DO (
        SET USERNAME=%%b
        SET REPONAME=%%c
    )
)

IF "%USERNAME%"=="" (
    echo ❌ Could not parse GitHub username from remote URL.
    exit /b 1
)

REM Build GitHub Pages URL
SET SITE_URL=https://%USERNAME%.github.io/%REPONAME%/

echo Deploying to %SITE_URL%

REM Initialize temporary repo in dist/spa
cd %DIST_DIR%
IF EXIST .git rmdir /s /q .git
git init
git add -f .
git commit -m "Deploy build"

REM Add remote
git remote add origin %REPO_URL%

REM Check if gh-pages branch exists
git ls-remote --exit-code --heads origin gh-pages >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    echo gh-pages branch does not exist, creating...
    git branch -M main
    git push -u origin main:gh-pages
) ELSE (
    REM gh-pages exists, force push
    git branch -M main
    git push -f origin main:gh-pages
)

REM Cleanup
rmdir /s /q .git
cd ..

echo ✅ Deployment complete!
echo Opening GitHub Pages site...
start "" %SITE_URL%
pause