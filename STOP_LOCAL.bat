@echo off
setlocal
title AAU Web Sitesi - Sunucuyu Durdur
powershell.exe -NoProfile -Command "$procs = Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*vite.js*--port 5173*' }; if ($procs) { $procs | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }; Write-Host '[OK] Yerel sunucu durduruldu.' } else { Write-Host '[INFO] Calisan sunucu bulunamadi.' }"
timeout /t 2 >nul
exit /b 0
