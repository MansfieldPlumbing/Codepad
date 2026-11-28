param(
    [Parameter(Mandatory)][string]$Compiler,
    [Parameter(Mandatory)][string]$Runtime,
    [string]$Output = (Join-Path $PSScriptRoot '../build')
)
$ErrorActionPreference = 'Stop'
if ($PSVersionTable.PSVersion.ToString() -ne '7.7.0' -or [Environment]::Version.Major -ne 11) {
    throw 'Build Codepad with PowerShell 7.7.0 on .NET 11.'
}
$root = Split-Path $PSScriptRoot -Parent
$null = [IO.Directory]::CreateDirectory($Output)
$Output = (Resolve-Path -LiteralPath $Output).Path
$fixed = @{
    Compare=$false; ExtractTypeScript=$false; BuildTypeScript=$false; BuildDesign=$false
    VerifyNativeFeatures=$false; CatalogIcons=$false; VerifyModel=$false; VerifyGraphics=$false
    VerifyWindow=$false; InteractiveWindowVerification=$false; RefreshReal=$false
    SkipBrowser=$false; KeepProbeOpen=$false; DiagnosticPath=''
}
& $Compiler -Mode Compile -Program -Native -Subsystem Windows -Deterministic -RuntimeDirectory $Runtime -SourcePath (Join-Path $root 'Codepad.ps1') -OutputPath (Join-Path $Output 'Codepad.exe') -FixedParameters $fixed
