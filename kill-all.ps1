Get-Process -Name 'node' -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -match 'next start|next-server|server.js' } | Stop-Process -Force
Get-Process -Name 'node' -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -match 'next' } | Stop-Process -Force
Start-Sleep -Seconds 2
netstat -ano | findstr '3005'
