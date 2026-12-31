@echo off
if exist "C:\Program Files\nodejs\node.exe" (
  "C:\Program Files\nodejs\node.exe" "%~dp0..\server\scripts\viewMessages.js"
) else (
  node "%~dp0..\server\scripts\viewMessages.js"
)
