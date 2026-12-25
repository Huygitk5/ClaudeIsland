# Trả về 0 nếu web\ được đóng gói từ đúng mã nguồn đang có trong web-src\, 1 nếu đã cũ.
# Cách tính dấu phải giống hệt web-src\Build.mjs.
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$src = Join-Path $root 'web-src'
$mark = Join-Path $root 'web\SourceHash.txt'
if (-not (Test-Path $mark)) { exit 1 }

$latin = [Text.Encoding]::GetEncoding(28591)
$names = @()
foreach ($top in Get-ChildItem $src) {
    if ($top.Name -eq 'node_modules') { continue }
    $found = if ($top.PSIsContainer) { Get-ChildItem $top.FullName -Recurse -File } else { $top }
    foreach ($f in $found) {
        if ('.js', '.css', '.html' -ccontains $f.Extension) { $names += $f.FullName.Substring($src.Length + 1).Replace('\', '/') }
    }
}
[string[]]$names = $names
[Array]::Sort($names, [StringComparer]::Ordinal)

$all = New-Object Text.StringBuilder
foreach ($n in $names) {
    [void]$all.Append($n + "`n")
    [void]$all.Append($latin.GetString([IO.File]::ReadAllBytes((Join-Path $src $n))).Replace("`r", ''))
}
$sha = [Security.Cryptography.SHA256]::Create()
$hex = -join ($sha.ComputeHash($latin.GetBytes($all.ToString())) | ForEach-Object { $_.ToString('x2') })
if ($hex -eq (Get-Content $mark -Raw).Trim()) { exit 0 }
exit 1
