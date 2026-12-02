param(
 [Parameter(Mandatory)][string]$Compiler,
 [Parameter(Mandatory)][string]$Executable,
 [Parameter(Mandatory)][string]$Output
)
$ErrorActionPreference='Stop'
$Executable=(Resolve-Path -LiteralPath $Executable).Path
$inventoryOutput=[IO.Path]::GetFullPath($Output)
$compilerPath=(Resolve-Path -LiteralPath $Compiler).Path
$objectPath=[IO.Path]::ChangeExtension($Executable,'.obj')
$responsePath=[IO.Path]::ChangeExtension($Executable,'.ilc.rsp')
# Use the same admitted tool roots and COFF resolver as the pinned production compiler.
$api=. $compilerPath -Mode Api
$toolset=Get-NativeToolset
$nativeRoot=Join-Path $toolset.Runtime 'runtimes/win-x64/native'
$sdk=Join-Path $toolset.Sdk 'um/x64'
$roots=@($objectPath)
$roots+=@(
 foreach($name in 'bootstrapper.obj','Runtime.WorkstationGC.lib','eventpipe-disabled.lib','Runtime.VxsortDisabled.lib',
     'standalonegc-disabled.lib','aotminipal.lib','zlibstatic.lib','brotlicommon.lib','brotlienc.lib','brotlidec.lib',
     'zstd_static.lib','System.Globalization.Native.Aot.lib','System.IO.Compression.Native.Aot.lib'){
     Join-Path $nativeRoot $name
 }
 foreach($name in 'advapi32.lib','bcrypt.lib','crypt32.lib','iphlpapi.lib','kernel32.lib','mswsock.lib','ncrypt.lib',
     'normaliz.lib','ntdll.lib','ole32.lib','oleaut32.lib','secur32.lib','Synchronization.lib','user32.lib','version.lib','ws2_32.lib'){
     Join-Path $sdk $name
 }
)
$dirs=@((Join-Path $toolset.Msvc 'lib/x64'),(Join-Path $toolset.Sdk 'ucrt/x64'),$sdk)
$resolution=Resolve-CoffLink -Inputs $roots -LibraryDirectories $dirs -DefaultLibraries @('ucrt.lib') -IgnoredDefaultLibraries @('libucrt.lib') -Entry 'wmainCRTStartup'
if($resolution.Unresolved.Count){throw ($resolution.Unresolved -join [Environment]::NewLine)}
$pe=[IO.File]::ReadAllBytes($Executable)
$header=[BitConverter]::ToInt32($pe,0x3c)
$table=$header+24+[BitConverter]::ToUInt16($pe,$header+20)
$sections=@(for($i=0;$i -lt [BitConverter]::ToUInt16($pe,$header+6);$i++){
    $offset=$table+40*$i
    [ordered]@{
        Name=[Text.Encoding]::ASCII.GetString($pe,$offset,8).TrimEnd([char]0)
        VirtualBytes=[BitConverter]::ToUInt32($pe,$offset+8)
        RawBytes=[BitConverter]::ToUInt32($pe,$offset+16)
        RawOffset=[BitConverter]::ToUInt32($pe,$offset+20)
    }
})
$allRoots=@(($roots+$resolution.Libraries) | Sort-Object -Unique)
[ordered]@{
    Executable=$Executable
    Bytes=$pe.Length
    SHA256=(Get-FileHash -LiteralPath $Executable).Hash
    Compiler=$compilerPath
    CompilerSHA256=(Get-FileHash -LiteralPath $compilerPath).Hash
    ILCResponse=$responsePath
    ILCResponseSHA256=(Get-FileHash -LiteralPath $responsePath).Hash
    ILCArguments=@(Get-Content -LiteralPath $responsePath)
    Sections=$sections
    Entry=$resolution.Entry
    DefaultLibraries=@('ucrt.lib')
    IgnoredDefaultLibraries=@('libucrt.lib')
    SearchDirectories=$dirs
    LinkRoots=$roots
    ResolvedLibraries=@($resolution.Libraries)
    ResolvedObjects=@($resolution.Objects)
    MissingLibraries=@($resolution.MissingLibraries)
    InputFiles=@(foreach($root in $allRoots){
        $file=Get-Item -LiteralPath $root
        [ordered]@{Path=$file.FullName;Bytes=$file.Length;SHA256=(Get-FileHash -LiteralPath $root).Hash}
    })
    LoadedMembers=@(foreach($input in $resolution.Loaded){
        [ordered]@{Kind=$input.GetType().Name;Origin=$input.Origin}
    })
    Imports=@(foreach($import in $resolution.Imports){
        [ordered]@{Dll=$import.Dll;Symbol=$import.Symbol;Name=$import.Name}
    })
} | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $inventoryOutput

