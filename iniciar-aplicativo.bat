@echo off
setlocal
set "NODE_HOME=%~dp0.tools\node-v26.15.1-win-x64"
set "PATH=%NODE_HOME%;%PATH%"

if not exist "%NODE_HOME%\npm.cmd" (
  echo No se encontro Node.js portable en .tools.
  exit /b 1
)

call "%NODE_HOME%\npm.cmd" run dev -- --host 127.0.0.1
