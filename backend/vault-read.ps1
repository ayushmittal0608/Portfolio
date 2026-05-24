Clear-Host

$vaultPath = "./data/contacts.json"

if (!(Test-Path $vaultPath)) {
    [Console]::WriteLine("||DATA_STREAM||ERROR: vault.log.json not found")
    exit
}

try {
    $rawJson = Get-Content $vaultPath -Raw

    $vaultData = $rawJson | ConvertFrom-Json

    $json = $vaultData | ConvertTo-Json -Depth 20

    [Console]::WriteLine("||DATA_STREAM||$json")
}
catch {
    [Console]::WriteLine("||DATA_STREAM||ERROR: Failed to parse vault.log.json")
    [Console]::WriteLine("||DATA_STREAM||$($_.Exception.Message)")
}