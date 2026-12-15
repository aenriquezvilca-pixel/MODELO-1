@echo off
rem Mueve los 7 videos descargados desde Descargas a la carpeta videos de este proyecto.
set "DEST=%~dp0videos"
set "ORIGEN=%USERPROFILE%\Downloads"
for %%F in (clip-1 clip-2 clip-3 clip-4 solucion-empresas solucion-hogar solucion-negocios) do (
  if exist "%ORIGEN%\%%F.mp4" (
    move /Y "%ORIGEN%\%%F.mp4" "%DEST%\" >nul
    echo OK     %%F.mp4
  ) else (
    echo FALTA  %%F.mp4 ^(descargalo del chat y vuelve a ejecutar^)
  )
)
echo.
echo Listo. Abre index.html y pulsa Ctrl + F5.
pause
