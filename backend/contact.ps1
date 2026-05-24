param()

$data = [Console]::In.ReadToEnd() | ConvertFrom-Json

$dir = "$PSScriptRoot\data"
if (!(Test-Path $dir)) {
    New-Item -ItemType Directory -Path $dir | Out-Null
}

$file = "$dir\contacts.json"

if (Test-Path $file) {
    $existingRaw = Get-Content $file -Raw | ConvertFrom-Json
} else {
    $existingRaw = @()
}

if ($null -eq $existingRaw) {
    $existing = @()
} elseif ($existingRaw -is [System.Array]) {
    $existing = $existingRaw
} else {
    $existing = @($existingRaw)
}

$newEntry = @{
    name    = $data.name
    email   = $data.email
    phone   = $data.phone
    message = $data.message
    time    = (Get-Date).ToString("o")
}

$existing += $newEntry

$existing | ConvertTo-Json -Depth 10 | Set-Content $file -Encoding UTF8

Write-Host "Saved successfully"