Get-Process -Name 'node' -ErrorAction SilentlyContinue | Where-Object {
    $cmd = (Get-CimInstance Win32_Process -Filter "ProcessId=$($_.Id)").CommandLine
    $cmd -match 'next'
} | ForEach-Object {
    Write-Host "Killing PID $($_.Id): $((Get-CimInstance Win32_Process -Filter "ProcessId=$($_.Id)").CommandLine)"
    Stop-Process -Id $_.Id -Force
}
Write-Host "Done"
