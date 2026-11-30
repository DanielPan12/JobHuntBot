@echo off
chcp 65001 >nul
node "%~dp0start.js" %*
if errorlevel 1 pause
