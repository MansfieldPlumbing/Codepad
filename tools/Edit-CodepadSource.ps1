[CmdletBinding()]
param(
    [Parameter(Mandatory)][ValidateSet('Project', 'Status', 'Diff', 'Collate')][string]$Operation,
    [Parameter(Mandatory)][string]$ProjectionCompiler,
    [Parameter(Mandatory)][string]$TreeDirectory,
    [string]$OutputPath
)

$ErrorActionPreference = 'Stop'
if ($PSVersionTable.PSVersion.ToString() -ne '7.7.0' -or [Environment]::Version.Major -ne 11) {
    throw 'Use PowerShell 7.7.0 on .NET 11 for this projection toolchain.'
}

$compiler = (Resolve-Path -LiteralPath $ProjectionCompiler).ProviderPath
$expectedHash = '5AEAFC3E399429E8A5AD792892A0E267307A8A32D955B05C793314E8DFA2A576'
if ((Get-FileHash -LiteralPath $compiler -Algorithm SHA256).Hash -cne $expectedHash) {
    throw 'Use the qualified PSC projection script from commit 68a3953.'
}

$canonical = Join-Path (Split-Path $PSScriptRoot -Parent) 'Codepad.ps1'
$tree = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($TreeDirectory)
$inputs = @{ SourcePath = $canonical; TreeDirectory = $tree }
switch ($Operation) {
    'Project' { & $compiler -Mode UnCollate @inputs }
    'Status' { & $compiler -Mode Status @inputs }
    'Diff' { & $compiler -Mode Diff @inputs }
    'Collate' {
        if ([string]::IsNullOrWhiteSpace($OutputPath)) {
            throw 'Collate requires -OutputPath for a fresh review candidate.'
        }
        $candidate = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($OutputPath)
        if (Test-Path -LiteralPath $candidate) {
            throw 'Collate needs a fresh candidate path.'
        }
        # PSC Diff verifies that the manifest and base still match the canonical source.
        $null = & $compiler -Mode Diff @inputs
        & $compiler -Mode Collate -TreeDirectory $tree -OutputPath $candidate
    }
}
