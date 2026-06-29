Get-Process -Name 'node' -ErrorAction SilentlyContinue | Where-Object {
    (Get-CimInstance Win32_Process -Filter "ProcessId=$($_.Id)").CommandLine -match 'next'
} | ForEach-Object { Stop-Process -Id $_.Id -Force }
Start-Sleep -Seconds 2
Start-Process -FilePath "npx" -ArgumentList "next", "start", "-p", "3005" -WorkingDirectory "C:\Users\Coco\saranshverma-site" -WindowStyle Normal
