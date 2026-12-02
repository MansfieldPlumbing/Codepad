param(
    [Parameter(Mandatory)][string]$Compiler,
    [string]$Runtime,
    [string]$Output = (Join-Path $PSScriptRoot '../build')
)
$ErrorActionPreference = 'Stop'
if ($PSVersionTable.PSVersion.ToString() -ne '7.7.0' -or [Environment]::Version.Major -ne 11) {
    throw 'Build PowerPad with PowerShell 7.7.0 on .NET 11.'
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
$executable = Join-Path $Output 'PowerPad.exe'
$runtimeArguments = @{}
if ($Runtime) { $runtimeArguments.RuntimeDirectory = $Runtime }
& $Compiler -Mode Compile -Program -Native -Subsystem Windows -Deterministic @runtimeArguments -SourcePath (Join-Path $root 'PowerPad.ps1') -OutputPath $executable -FixedParameters $fixed
$size = (Get-Item -LiteralPath $executable).Length
if ($size -ge 5000000) {
    [IO.File]::Delete($executable)
    throw "PowerPad.exe is $size bytes. The executable must be smaller than 5,000,000 bytes."
}
