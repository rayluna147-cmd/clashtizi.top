param(
  [string]$UrlsFile = "$PSScriptRoot\urls.txt"
)

$ErrorActionPreference = "Stop"
$key = $env:INDEXNOW_KEY

if ([string]::IsNullOrWhiteSpace($key)) {
  Write-Error "环境变量 INDEXNOW_KEY 未设置。请先运行: `$env:INDEXNOW_KEY = '<your-key>'"
  exit 1
}

if (-not (Test-Path $UrlsFile)) {
  Write-Error "找不到 URL 清单文件: $UrlsFile"
  exit 1
}

$urls = Get-Content $UrlsFile -Encoding UTF8 |
  ForEach-Object { $_.Trim() } |
  Where-Object { $_ -and -not $_.StartsWith("#") }

if ($urls.Count -eq 0) {
  Write-Host "urls.txt 中没有需要提交的 URL。"
  exit 0
}

$payload = @{
  host        = "clashtizi.top"
  key         = $key
  keyLocation = "https://clashtizi.top/$key.txt"
  urlList     = $urls
} | ConvertTo-Json -Depth 4

try {
  $resp = Invoke-WebRequest -Uri "https://api.indexnow.org/indexnow" `
    -Method Post `
    -ContentType "application/json; charset=utf-8" `
    -Body $payload `
    -UseBasicParsing
  $line = "[$(Get-Date -Format o)] HTTP $($resp.StatusCode) | submitted=$($urls.Count)"
  Write-Host $line
  Add-Content -Path "$PSScriptRoot\indexnow.log" -Value $line -Encoding UTF8
} catch {
  $line = "[$(Get-Date -Format o)] FAILED | $($_.Exception.Message)"
  Write-Error $line
  Add-Content -Path "$PSScriptRoot\indexnow.log" -Value $line -Encoding UTF8
  exit 2
}
