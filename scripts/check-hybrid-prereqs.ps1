$ErrorActionPreference = "Continue"

Write-Host "CASAHIVA Hybrid Studio - local prerequisite check" -ForegroundColor Cyan
Write-Host ""

$checks = @(
  @{ Name = "Git"; Command = "git"; Args = @("--version") },
  @{ Name = "Node.js"; Command = "node"; Args = @("--version") },
  @{ Name = "npm"; Command = "npm"; Args = @("--version") },
  @{ Name = "FFmpeg"; Command = "ffmpeg"; Args = @("-version") },
  @{ Name = "FFprobe"; Command = "ffprobe"; Args = @("-version") },
  @{ Name = "NVIDIA driver"; Command = "nvidia-smi"; Args = @() }
)

foreach ($check in $checks) {
  $cmd = Get-Command $check.Command -ErrorAction SilentlyContinue
  if ($null -eq $cmd) {
    Write-Host ("MISSING: " + $check.Name) -ForegroundColor Yellow
    continue
  }
  Write-Host ("FOUND: " + $check.Name) -ForegroundColor Green
  try {
    & $check.Command @($check.Args) 2>&1 | Select-Object -First 3
  } catch {
    Write-Host ("Could not query " + $check.Name + ": " + $_.Exception.Message) -ForegroundColor Yellow
  }
  Write-Host ""
}

Write-Host "This script only checks installed tools. It does not install software, download models, or spend cloud credits." -ForegroundColor Cyan
