param(
    [string]$ItemsPath = "build\items.json",
    [string]$OutPath = "build\winget_audit.jsonl"
)
$ErrorActionPreference = "SilentlyContinue"
$all = Get-Content -Raw $ItemsPath | ConvertFrom-Json
$ids = New-Object 'System.Collections.Generic.HashSet[string]'
foreach ($i in $all) {
    if ($i.wingetId) { [void]$ids.Add(([string]$i.wingetId).Trim()) }
    foreach ($w in @($i.wingetIds)) { if ($w) { [void]$ids.Add(([string]$w).Trim()) } }
}
Write-Host ("ids=" + $ids.Count)
Set-Content -Path $OutPath -Value "" -Encoding UTF8
$total = $ids.Count
$n = 0
foreach ($id in $ids) {
    $n++
    $tmpOut = Join-Path $env:TEMP "wg_out.txt"
    $tmpErr = Join-Path $env:TEMP "wg_err.txt"
    Remove-Item $tmpOut, $tmpErr -Force -ErrorAction SilentlyContinue
    $p = Start-Process -FilePath "winget" -ArgumentList @("show", "--id", $id, "--exact", "--accept-source-agreements", "--disable-interactivity") -RedirectStandardOutput $tmpOut -RedirectStandardError $tmpErr -NoNewWindow -PassThru
    $exited = $p.WaitForExit(45000)
    if (-not $exited) { try { $p.Kill() } catch {} }
    $text = ""
    if (Test-Path $tmpOut) { $text = Get-Content $tmpOut -Raw }
    $err = ""
    if (Test-Path $tmpErr) { $err = Get-Content $tmpErr -Raw }
    $ok = $exited -and $p.ExitCode -eq 0
    $name = ""
    if ($text -match "(?m)^\s*Name:\s*(.+?)\s*$") { $name = $Matches[1] }
    $ver = ""
    if ($text -match "(?m)^\s*Version:\s*(.+?)\s*$") { $ver = $Matches[1] }
    $combined = (($err + " " + $text) -replace "\s+", " ").Trim()
    $line = [pscustomobject]@{ id = $id; ok = $ok; name = $name; version = $ver; timeout = (-not $exited); err = $combined.Substring(0, [Math]::Min(160, $combined.Length)) }
    Add-Content -Path $OutPath -Value ($line | ConvertTo-Json -Compress) -Encoding UTF8
    Write-Host ("[{0}/{1}] {2} => {3}" -f $n, $total, $id, $(if ($ok) { "OK " + $name } else { "FAIL" }))
}
Write-Host "DONE"
