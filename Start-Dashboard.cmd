@echo off
chcp 65001 >nul
node "%~dp0dashboard\start.js" %*
if errorlevel 1 pause
