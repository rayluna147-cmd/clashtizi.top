@echo off
chcp 65001 >nul
echo [CLASHTIZI.TOP] Running IndexNow submission via PowerShell...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0submit.ps1"
if %ERRORLEVEL% NEQ 0 (
  echo Submission failed with exit code %ERRORLEVEL%.
  exit /b %ERRORLEVEL%
)
echo Done.
