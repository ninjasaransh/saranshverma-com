Get-Process -Name 'node' -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -match 'next start' } | Stop-Process -Force
Write-Host 'killed'
