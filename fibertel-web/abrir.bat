@echo off
title Servidor Fibertel (cierra esta ventana para detenerlo)
cd /d "%~dp0"
echo Abriendo http://localhost:8000/modelo-1-corporativo/ ...
start "" cmd /c "timeout /t 3 >nul && start http://localhost:8000/modelo-1-corporativo/"
python -m http.server 8000 || py -m http.server 8000 || npx --yes serve -l 8000
echo.
echo No se pudo iniciar el servidor. Instala Python o Node.js y vuelve a intentar.
pause
