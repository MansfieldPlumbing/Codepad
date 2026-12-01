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
$executable = Join-Path $Output 'Codepad.exe'
& $Compiler -Mode Compile -Program -Native -Subsystem Windows -Deterministic -RuntimeDirectory $Runtime -SourcePath (Join-Path $root 'Codepad.ps1') -OutputPath $executable -FixedParameters $fixed
$size = (Get-Item -LiteralPath $executable).Length
if ($size -ge 5000000) {
    [IO.File]::Delete($executable)
    throw "Codepad.exe is $size bytes. The executable must be smaller than 5,000,000 bytes."
}
