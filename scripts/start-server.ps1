$ErrorActionPreference = 'Stop'

$RootDir = Split-Path -Parent $PSScriptRoot
$Port = 5173
$BindHost = '127.0.0.1'
$Url = "http://${BindHost}:${Port}/AAU_Web_Sitesi/"
$LogFile = Join-Path $RootDir 'vite-server.log'
$ErrLogFile = Join-Path $RootDir 'vite-server-error.log'

function Test-ServerListening {
  param([string]$TargetHost, [int]$TargetPort)
  try {
    $client = New-Object System.Net.Sockets.TcpClient
    $async = $client.BeginConnect($TargetHost, $TargetPort, $null, $null)
    $connected = $async.AsyncWaitHandle.WaitOne(250, $false)
    if ($connected -and $client.Connected) {
      $client.EndConnect($async)
      $client.Close()
      return $true
    }
    $client.Close()
    return $false
  } catch {
    return $false
  }
}

function Resolve-NodeExe {
  $candidates = @(
    'C:\Program Files\nodejs\node.exe',
    "$env:ProgramW6432\nodejs\node.exe",
    "$env:ProgramFiles\nodejs\node.exe",
    "$env:LOCALAPPDATA\Programs\nodejs\node.exe"
  )
  foreach ($candidate in $candidates) {
    if ($candidate -and (Test-Path $candidate)) {
      return $candidate
    }
  }
  $cmd = Get-Command node -ErrorAction SilentlyContinue
  if ($cmd -and $cmd.Source) {
    return $cmd.Source
  }
  return $null
}

if (Test-ServerListening -TargetHost $BindHost -TargetPort $Port) {
  Start-Process $Url
  exit 0
}

$NodeExe = Resolve-NodeExe
if (-not $NodeExe) {
  Add-Type -AssemblyName System.Windows.Forms | Out-Null
  [System.Windows.Forms.MessageBox]::Show(
    "Node.js bulunamadi. Lutfen https://nodejs.org adresinden Node.js LTS kurun.",
    "AAU Web Sitesi",
    [System.Windows.Forms.MessageBoxButtons]::OK,
    [System.Windows.Forms.MessageBoxIcon]::Error
  ) | Out-Null
  exit 1
}

$NodeDir = Split-Path -Parent $NodeExe
$env:PATH = "$NodeDir;$env:PATH"

$ViteJs = Join-Path $RootDir 'node_modules\vite\bin\vite.js'
if (-not (Test-Path $ViteJs)) {
  $NpmCmd = Join-Path $NodeDir 'npm.cmd'
  if (-not (Test-Path $NpmCmd)) { $NpmCmd = 'npm.cmd' }
  $installProc = Start-Process -FilePath $NpmCmd -ArgumentList 'install' -WorkingDirectory $RootDir -Wait -PassThru -WindowStyle Hidden
  if ($installProc.ExitCode -ne 0 -or -not (Test-Path $ViteJs)) {
    Add-Type -AssemblyName System.Windows.Forms | Out-Null
    [System.Windows.Forms.MessageBox]::Show(
      "Bagimliliklar yuklenemedi (npm install). Lutfen internet baglantinizi kontrol edin.",
      "AAU Web Sitesi",
      [System.Windows.Forms.MessageBoxButtons]::OK,
      [System.Windows.Forms.MessageBoxIcon]::Error
    ) | Out-Null
    exit 1
  }
}

Start-Process `
  -FilePath $NodeExe `
  -ArgumentList @("`"$ViteJs`"", '--host', $BindHost, '--port', "$Port", '--strictPort') `
  -WorkingDirectory $RootDir `
  -WindowStyle Hidden `
  -RedirectStandardOutput $LogFile `
  -RedirectStandardError $ErrLogFile | Out-Null

$ready = $false
for ($i = 0; $i -lt 60; $i++) {
  Start-Sleep -Milliseconds 250
  if (Test-ServerListening -TargetHost $BindHost -TargetPort $Port) {
    $ready = $true
    break
  }
}

if (-not $ready) {
  Add-Type -AssemblyName System.Windows.Forms | Out-Null
  [System.Windows.Forms.MessageBox]::Show(
    "Yerel sunucu baslatilamadi. Ayrintilar icin vite-server-error.log dosyasina bakabilirsiniz.",
    "AAU Web Sitesi",
    [System.Windows.Forms.MessageBoxButtons]::OK,
    [System.Windows.Forms.MessageBoxIcon]::Error
  ) | Out-Null
  exit 1
}

Start-Process $Url
exit 0
