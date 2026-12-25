@echo off
setlocal
cd /d "%~dp0"

rem build.cmd       : build vao thu muc app\ roi chay luon
rem build.cmd /ci   : chi build, khong tat/chay app (dung cho GitHub Actions)
set "CI_MODE="
if /i "%~1"=="/ci" set "CI_MODE=1"
title Claude Island - build

set "CSC=%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
if not exist "%CSC%" set "CSC=%WINDIR%\Microsoft.NET\Framework\v4.0.30319\csc.exe"
if not exist "%CSC%" (
  echo Khong tim thay csc.exe cua .NET Framework 4.x tren may nay.
  if not defined CI_MODE pause
  exit /b 1
)

rem Tat ban dao cu (neu dang chay) de ghi de file .exe
if not defined CI_MODE (
  taskkill /im ClaudeIsland.exe /f >nul 2>&1
  timeout /t 1 >nul
)

if not exist app mkdir app
copy /y lib\webview2\*.dll app\ >nul || goto :fail
xcopy /e /i /y /q lib\webview2\runtimes app\runtimes >nul || goto :fail
xcopy /e /i /y /q web app\web >nul || goto :fail

echo Dang build app\ClaudeIsland.exe ...
"%CSC%" /nologo /codepage:65001 /target:winexe /optimize+ /out:app\ClaudeIsland.exe ^
  /win32icon:assets\icon.ico /resource:assets\icon.ico,app.ico ^
  /r:System.Windows.Forms.dll /r:System.Drawing.dll /r:System.Web.Extensions.dll /r:System.Security.dll ^
  /r:lib\webview2\Microsoft.Web.WebView2.Core.dll /r:lib\webview2\Microsoft.Web.WebView2.WinForms.dll ^
  /recurse:src\*.cs
if errorlevel 1 goto :fail

if defined CI_MODE (
  echo Build xong: app\ClaudeIsland.exe
  exit /b 0
)

echo Build xong. Dang mo hon dao...
start "" "%~dp0app\ClaudeIsland.exe"
timeout /t 4 >nul
exit /b 0

:fail
echo.
echo Build LOI. Chup man hinh loi o tren gui lai cho Claude nhe.
if not defined CI_MODE pause
exit /b 1
