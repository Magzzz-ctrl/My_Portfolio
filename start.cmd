@echo off
if exist "C:\Program Files\nodejs\node.exe" (
  "C:\Program Files\nodejs\node.exe" "%~dp0dev.js"
) else (
  node "%~dp0dev.js"
)
