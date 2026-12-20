@echo off
setlocal
title AAU Kurulum Asistani - Yerel Web Sunucusu
cd /d "%~dp0"

echo.
echo [INFO] AAU Web Sitesi yerel sunucusu baslatiliyor...
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\start-server.ps1"
if %errorlevel% neq 0 (
    echo [HATA] Sunucu baslatilamadi. Ayrintilar icin vite-server-error.log dosyasini kontrol edin.
    pause
    exit /b 1
)
echo [OK] Sunucu arka planda calisiyor: http://127.0.0.1:5173/AAU_Web_Sitesi/
exit /b 0
