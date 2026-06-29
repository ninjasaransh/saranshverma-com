Get-Process -Name 'node' -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -match '3098' } | Stop-Process -Force
Write-Host 'killed'
