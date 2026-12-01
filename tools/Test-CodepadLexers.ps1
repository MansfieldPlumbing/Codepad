param(
    [string]$Source = (Join-Path $PSScriptRoot '../Codepad.ps1'),
    [string]$Emit,
    [switch]$Baseline
)
$ErrorActionPreference = 'Stop'
$tokens = $null
$errors = $null
$ast = [System.Management.Automation.Language.Parser]::ParseFile(
    (Resolve-Path -LiteralPath $Source).Path, [ref]$tokens, [ref]$errors)
if ($errors.Count) { throw ($errors.Message -join [Environment]::NewLine) }
$types = @('CodepadSourceSpan','CodepadLexerWord','CodepadLexerWords','CodepadDelimitedGrammar','CodepadDelimitedLexer',
    'CodepadCLexer','CodepadJsonLexer','CodepadPowerShellLexer','CodepadLexerKind','CodepadLanguage','CodepadLexerProvider')
if (-not $Baseline -and $null -ne $ast.Find({
    param($node)
    $node -is [System.Management.Automation.Language.TypeDefinitionAst] -and $node.Name -eq 'CodepadTokenKind'
}, $false)) {
    $types += 'CodepadTokenKind'
}
$declarations = $ast.FindAll({
    param($node)
    $node -is [System.Management.Automation.Language.TypeDefinitionAst] -and $node.Name -in $types
}, $false)
if ($declarations.Count -ne $(if ($Baseline) { 3 } else { $types.Length })) {
    throw 'Unexpected scanner declarations in source'
}

$runner = @'
class CodepadLexerFixture {
FIXTURE_FIELDS
    static [int] Scan([bool]$PowerShell,[string]$Line,[int]$State,[Collections.Generic.List[CodepadSourceSpan]]$Spans){
        SCAN_BODY
    }

    static [void] Check([bool]$PowerShell,[string]$Line,[int]$Incoming,[int]$Outgoing,[string]$Expected){
        $spans=[Collections.Generic.List[CodepadSourceSpan]]::new()
        $state=[CodepadLexerFixture]::Scan($PowerShell,$Line,$Incoming,$spans)
        if($state -ne $Outgoing -or [CodepadLexerFixture]::Scan($PowerShell,$Line,$Incoming,$null) -ne $state){
            throw 'Outgoing state disagrees with expected state or the state-only path.'
        }
        $actual=[Text.StringBuilder]::new()
        foreach($span in $spans){
            $null=$actual.Append($span.Start).Append(':').Append($span.Length).Append(':').Append($span.Palette).Append(';')
        }
        if($actual.ToString() -cne $Expected){throw ('Span mismatch: '+$actual.ToString()+' for '+$Line)}
    }

    static [void] Measure([bool]$PowerShell,[bool]$Capture,[string[]]$Lines){
        $spans=[Collections.Generic.List[CodepadSourceSpan]]::new(32)
        $sink=$null
        if($Capture){$sink=$spans}
        $bytes=0
        foreach($line in $Lines){$bytes+=[Text.Encoding]::UTF8.GetByteCount($line)}
        for($warm=0;$warm -lt 200;$warm++){
            $state=0
            foreach($line in $Lines){
                $spans.Clear()
                $state=[CodepadLexerFixture]::Scan($PowerShell,$line,$state,$sink)
            }
        }
        $clock=[Diagnostics.Stopwatch]::new()
        $start=[GC]::GetAllocatedBytesForCurrentThread()
        $clock.Start()
        $count=0
        $checksum=0
        $state=0
        for($pass=0;$pass -lt 1000;$pass++){
            $state=0
            foreach($line in $Lines){
                $spans.Clear()
                $state=[CodepadLexerFixture]::Scan($PowerShell,$line,$state,$sink)
                $count+=$spans.Count
                foreach($span in $spans){$checksum+=$span.Start+$span.Length+$span.Palette}
            }
        }
        $clock.Stop()
        $allocated=[GC]::GetAllocatedBytesForCurrentThread()-$start
        [Console]::WriteLine("{0},{1},{2},{3},{4},{5},{6}",$PowerShell,$Capture,($bytes*1000),$clock.Elapsed.TotalMilliseconds,$allocated,$count,$checksum)
    }

    static [void] Run(){
        FAMILY_CHECKS
        [CodepadLexerFixture]::Check($false,'/* open',0,1,'0:7:8;')
        [CodepadLexerFixture]::Check($false,'*/ int IF 3',1,0,'0:2:8;3:3:14;10:1:11;')
        [CodepadLexerFixture]::Check($false,' #define X \',0,2,'1:1:9;2:6:9;9:1:9;11:1:9;')
        [CodepadLexerFixture]::Check($true,'$x = @"',0,2,'0:2:12;5:2:10;')
        [CodepadLexerFixture]::Check($true,'<# text',2,2,'0:7:10;')
        [CodepadLexerFixture]::Check($true,'"@; IF $x -EQ 3',2,0,'0:2:10;4:2:13;7:2:12;10:3:14;14:1:11;')
        [CodepadLexerFixture]::Check($true,'<# open',0,1,'0:7:8;')
        [CodepadLexerFixture]::Check($true,'#> return',1,0,'0:2:8;3:6:13;')
        [Console]::WriteLine('powershell,capture,utf8_bytes,elapsed_ms,allocated_bytes,span_count,span_checksum')
        $c=[string[]]@('  #define VALUE \','  0x1p+2','/* public API','continues */ static const int long_identifier = 42;',
            'if (value > 0) return value; // words in comment','printf("text"); double d = 0.24e-5;')
        $ps=[string[]]@('FUNCTION Test-Value { param($script:value)','  $here = @"','  <# plain here-string data',
            '"@','  IF ($value -EQ 42) { return "done" } # comment','  <# opening','  continued #> throw "no"','}')
        [CodepadLexerFixture]::Measure($false,$false,$c)
        [CodepadLexerFixture]::Measure($false,$true,$c)
        [CodepadLexerFixture]::Measure($true,$false,$ps)
        [CodepadLexerFixture]::Measure($true,$true,$ps)
    }
}

[CodepadLexerFixture]::Run()
'@

$body = if ($Baseline) {
    @'
if($PowerShell){return [CodepadPowerShellLexer]::Scan($Line,$State,$Spans)}
        return [CodepadCLexer]::Scan($Line,$State,$Spans)
'@
} else {
    @'
if($PowerShell){return [CodepadLexerFixture]::PowerShellProvider.Scan($Line,$State,$Spans)}
        return [CodepadLexerFixture]::CProvider.Scan($Line,$State,$Spans)
'@
}
$fields=@'
    hidden static [CodepadLexerProvider]$CProvider = [CodepadLexerProvider]::ForExtension('.c')
    hidden static [CodepadLexerProvider]$PowerShellProvider = [CodepadLexerProvider]::ForExtension('.ps1')
'@
$family=@'
        $cpp=[CodepadLexerProvider]::ForExtension('.cpp')
        $cs=[CodepadLexerProvider]::ForExtension('.cs')
        $js=[CodepadLexerProvider]::ForExtension('.js')
        $ts=[CodepadLexerProvider]::ForExtension('.ts')
        $spans=[Collections.Generic.List[CodepadSourceSpan]]::new()
        if($cpp.DisplayName() -ne 'C++' -or $cs.DisplayName() -ne 'C#' -or $js.DisplayName() -ne 'JavaScript' -or $ts.DisplayName() -ne 'TypeScript'){
            throw 'Extension selects the wrong grammar.'
        }
        $state=$cpp.Scan('/* comment',0,$null)
        $state=$cpp.Scan('*/ constexpr int x = 9;',$state,$spans)
        if($state -ne 0 -or $spans.Count -ne 4 -or $spans[1].Palette -ne 13 -or $spans[2].Palette -ne 14){
            throw 'C++ did not resume after its block comment.'
        }
        $spans.Clear()
        $state=$cs.Scan('@"starting',0,$null)
        if($state -eq 0){throw 'C# lost its verbatim-string state.'}
        $state=$cs.Scan('literal "" // text"; int',$state,$spans)
        if($state -ne 0 -or $spans.Count -ne 2 -or $spans[0].Palette -ne 10 -or $spans[1].Palette -ne 14){
            throw 'C# did not resume after its verbatim string.'
        }
        $spans.Clear()
        $open='const text = '+[char]96+'first'
        $state=$js.Scan($open,0,$null)
        if($state -eq 0){throw 'JavaScript lost its template-string state.'}
        $state=$js.Scan(('second'+[char]96+'; return'),$state,$spans)
        if($state -ne 0 -or $spans.Count -ne 2 -or $spans[0].Palette -ne 10 -or $spans[1].Palette -ne 13){
            throw 'JavaScript did not resume after its template string.'
        }
        $spans.Clear()
        $null=$js.Scan('interface number',0,$spans)
        if($spans.Count -ne 0){throw 'JavaScript colored TypeScript-only words.'}
        $null=$ts.Scan('interface number',0,$spans)
        if($spans.Count -ne 2 -or $spans[0].Palette -ne 13 -or $spans[1].Palette -ne 14){
            throw 'TypeScript did not apply its keyword and type table.'
        }
        [string[]]$extensions=@('.JAVA','.kt','.go','.dart','.hlsli','.frag')
        [string[]]$names=@('Java','Kotlin','Go','Dart','HLSL','GLSL')
        [string[]]$keywords=@('class','fun','func','mixin','cbuffer','layout')
        [string[]]$types=@('int','Int','string','String','float4','vec4')
        for($i=0;$i -lt $extensions.Length;$i++){
            $provider=[CodepadLexerProvider]::ForExtension($extensions[$i])
            if($null -eq $provider -or $provider.DisplayName() -cne $names[$i]){
                throw ('Extension selected the wrong grammar for '+$extensions[$i])
            }
            $spans.Clear()
            $opening='/* '+$keywords[$i]
            $state=$provider.Scan($opening,0,$spans)
            if($state -ne 1 -or $spans.Count -ne 1 -or $spans[0].Palette -ne 8 -or $provider.Scan($opening,0,$null) -ne 1){
                throw ('Block comment state failed for '+$names[$i])
            }
            $spans.Clear()
            $closing='*/ '+$keywords[$i]+' '+$types[$i]+' "text" 42'
            $state=$provider.Scan($closing,$state,$spans)
            if($state -ne 0 -or $spans.Count -ne 5 -or $spans[0].Palette -ne 8 -or $spans[1].Palette -ne 13 -or
                $spans[2].Palette -ne 14 -or $spans[3].Palette -ne 10 -or $spans[4].Palette -ne 11){
                throw ('Token classifications failed for '+$names[$i])
            }
        }
        $html=[CodepadLexerProvider]::ForExtension('.HTM')
        $xml=[CodepadLexerProvider]::ForExtension('.xml')
        $svg=[CodepadLexerProvider]::ForExtension('.svg')
        if($html.DisplayName() -cne 'HTML' -or $xml.DisplayName() -cne 'XML' -or $svg.DisplayName() -cne 'SVG'){
            throw 'Markup extension selected the wrong language.'
        }
        $spans.Clear()
        $state=$html.Scan('<a href="first',0,$spans)
        if($state -ne 34 -or $spans.Count -ne 3 -or $spans[0].Palette -ne 13 -or $spans[1].Palette -ne 14 -or $spans[2].Palette -ne 10){
            throw 'HTML tag, attribute or multiline quoted value classification failed.'
        }
        $spans.Clear()
        $state=$html.Scan('second">&amp;</a>',$state,$spans)
        if($state -ne 0 -or $spans.Count -ne 5 -or $spans[2].Palette -ne 12){
            throw 'HTML quote continuation or entity classification failed.'
        }
        $state=$xml.Scan('<!-- <ignore>',0,$null)
        $spans.Clear()
        if($state -ne 2 -or $xml.Scan(' --> <item/>',$state,$spans) -ne 0 -or
            $spans.Count -ne 3 -or $spans[0].Palette -ne 8 -or $spans[1].Palette -ne 13){
            throw 'XML multiline comment continuation failed.'
        }
'@
$program = ($declarations.Extent.Text -join [Environment]::NewLine) + [Environment]::NewLine + $runner.Replace('FAMILY_CHECKS',$(if($Baseline){''}else{$family})).Replace('SCAN_BODY',$body).Replace('FIXTURE_FIELDS',$(if($Baseline){''}else{$fields}))
if ($Emit) {
    [IO.File]::WriteAllText([IO.Path]::GetFullPath($Emit),$program)
} else {
    & ([scriptblock]::Create($program))
}
