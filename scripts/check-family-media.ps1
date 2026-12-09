$ErrorActionPreference = 'Stop'
$repo = Split-Path -Parent $PSScriptRoot
$privatePath = '(^|/)(aurora-family-private|family-user-media|private-media|local-media-import|\.storage)(/|$)'
$tracked = @(& git -C $repo ls-files)
if ($LASTEXITCODE -ne 0) { throw 'Could not read tracked paths.' }
$pending = @(& git -C $repo ls-files --others --exclude-standard)
if ($LASTEXITCODE -ne 0) { throw 'Could not read untracked paths.' }
if (($tracked + $pending) -match $privatePath) { throw 'Private Aurora Family paths are present in Git.' }
$patch = @(& git -C $repo diff --no-ext-diff HEAD --)
if ($LASTEXITCODE -ne 0) { throw 'Could not read the Git diff.' }
$privateContents = '(?i)([?&]authsig=|data:image/[^;,]+;base64,)'
if ($patch -match $privateContents) { throw 'The patch contains signed media URLs or inline images.' }
foreach ($file in $pending | Where-Object { $_ -match '\.(ts|js|py|ya?ml|json|md|ps1)$' }) {
    if (Select-String -Quiet -LiteralPath (Join-Path $repo $file) -Pattern $privateContents) {
        throw 'A new source file contains a signed media URL or inline image.'
    }
}
Write-Output 'Aurora Family Git privacy check passed.'
