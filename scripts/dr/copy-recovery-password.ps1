param(
    [Parameter(Mandatory = $true)][string]$BackupRoot,
    [switch]$CopyToClipboard
)

# Run manually in the owner's Windows session. Never print or persist plaintext.
$ErrorActionPreference = 'Stop'
if (-not $CopyToClipboard) { throw 'Explicit -CopyToClipboard is required.' }
if ([Threading.Thread]::CurrentThread.ApartmentState -ne 'STA') {
    throw 'Start Windows PowerShell with -STA.'
}
$root = (Resolve-Path -LiteralPath $BackupRoot).Path
$null = Add-Type -AssemblyName System.Security
$null = Add-Type -AssemblyName System.Windows.Forms
$hex = [IO.File]::ReadAllText((Join-Path $root 'recovery-password.dpapi')).Trim()
if ($hex.Length % 2 -ne 0 -or $hex -notmatch '\A[0-9a-fA-F]+\z') { throw 'Invalid protected recovery file.' }
[byte[]]$protected = for ($i = 0; $i -lt $hex.Length; $i += 2) {
    [Convert]::ToByte($hex.Substring($i, 2), 16)
}
$plain = $null
$password = $null
try {
    $plain = [Security.Cryptography.ProtectedData]::Unprotect(
        $protected, $null, [Security.Cryptography.DataProtectionScope]::CurrentUser)
    $password = [Text.Encoding]::Unicode.GetString($plain)
    if ([string]::IsNullOrWhiteSpace($password)) { throw 'Empty recovery password.' }
    [Windows.Forms.Clipboard]::SetText($password)
    Write-Host 'Copied to clipboard. Save in your independent password manager, then clear the clipboard. Do not paste into chat, GitHub, Linear or cloud backup archives.'
} finally {
    if ($null -ne $plain) { [Array]::Clear($plain, 0, $plain.Length) }
    [Array]::Clear($protected, 0, $protected.Length)
    $password = $null
    $hex = $null
}
