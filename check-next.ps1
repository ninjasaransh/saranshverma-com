$procs = Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match 'next' } | Select-Object ProcessId, CommandLine
$procs | Format-List
