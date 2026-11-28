@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto use_python
set "BKL_PY=py -3"
goto serve
:use_python
where python >nul 2>nul
if errorlevel 1 goto missing
set "BKL_PY=python"
:serve
echo Beyond the Kelp Line 2.0.78 - local VR server
echo.
echo Open this address in Chrome or Edge^:
echo http://127.0.0.1:8765/Beyond_the_Kelp_Line_2.0.78.html
echo.
echo Press Ctrl+C to stop the server when you are done.
%BKL_PY% -m http.server 8765 --bind 127.0.0.1
if errorlevel 1 pause
exit /b
:missing
echo Python 3 is required to run this optional local launcher.
pause
