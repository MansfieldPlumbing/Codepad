param(
    [string]$Source = (Join-Path $PSScriptRoot '../PowerPad.ps1'),
    [string]$Emit,
    [switch]$Baseline
)
$ErrorActionPreference = 'Stop'
$tokens = $null
$errors = $null
$ast = [System.Management.Automation.Language.Parser]::ParseFile(
    (Resolve-Path -LiteralPath $Source).Path, [ref]$tokens, [ref]$errors)
if ($errors.Count) { throw ($errors.Message -join [Environment]::NewLine) }
$types = @('PowerPadSourceSpan','PowerPadLexerWord','PowerPadLexerWords','PowerPadDelimitedGrammar','PowerPadDelimitedLexer',
    'PowerPadCLexer','PowerPadJsonLexer','PowerPadPowerShellLexer','PowerPadLexerKind','PowerPadLanguage','PowerPadLexerProvider')
if (-not $Baseline -and $null -ne $ast.Find({
    param($node)
    $node -is [System.Management.Automation.Language.TypeDefinitionAst] -and $node.Name -eq 'PowerPadTokenKind'
}, $false)) {
    $types += 'PowerPadTokenKind'
}
$typedColors = !$Baseline -and $null -ne $ast.Find({
    param($node)
    $node -is [System.Management.Automation.Language.TypeDefinitionAst] -and $node.Name -eq 'PowerPadSyntaxColors'
}, $false)
$delimiterTokens = $typedColors -and $null -ne $ast.Find({
    param($node)
    $node -is [System.Management.Automation.Language.PropertyMemberAst] -and
        $node.Name -eq 'Delimiter' -and $node.Parent.Name -eq 'PowerPadTokenKind'
}, $false)
if($typedColors){$types += 'PowerPadSyntaxColors'}
$declarations = $ast.FindAll({
    param($node)
    $node -is [System.Management.Automation.Language.TypeDefinitionAst] -and $node.Name -in $types
}, $false)
if ($declarations.Count -ne $(if ($Baseline) { 3 } else { $types.Length })) {
    throw 'Unexpected scanner declarations in source'
}

$runner = @'
class PowerPadLexerFixture {
FIXTURE_FIELDS
    static [int] Scan([bool]$PowerShell,[string]$Line,[int]$State,[Collections.Generic.List[PowerPadSourceSpan]]$Spans){
        SCAN_BODY
    }

    static [int] Role([PowerPadSourceSpan]$Span){
        ROLE_BODY
    }

    static [void] Check([bool]$PowerShell,[string]$Line,[int]$Incoming,[int]$Outgoing,[string]$Expected){
        $spans=[Collections.Generic.List[PowerPadSourceSpan]]::new()
        $state=[PowerPadLexerFixture]::Scan($PowerShell,$Line,$Incoming,$spans)
        if($state -ne $Outgoing -or [PowerPadLexerFixture]::Scan($PowerShell,$Line,$Incoming,$null) -ne $state){
            throw 'Outgoing state disagrees with expected state or the state-only path.'
        }
        $actual=[Text.StringBuilder]::new()
        foreach($span in $spans){
            $null=$actual.Append($span.Start).Append(':').Append($span.Length).Append(':').Append([PowerPadLexerFixture]::Role($span)).Append(';')
        }
        if($actual.ToString() -cne $Expected){throw ('Span mismatch: '+$actual.ToString()+' for '+$Line)}
    }

    static [void] Measure([bool]$PowerShell,[bool]$Capture,[string[]]$Lines){
        $spans=[Collections.Generic.List[PowerPadSourceSpan]]::new(32)
        $sink=$null
        if($Capture){$sink=$spans}
        $bytes=0
        foreach($line in $Lines){$bytes+=[Text.Encoding]::UTF8.GetByteCount($line)}
        for($warm=0;$warm -lt 200;$warm++){
            $state=0
            foreach($line in $Lines){
                $spans.Clear()
                $state=[PowerPadLexerFixture]::Scan($PowerShell,$line,$state,$sink)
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
                $state=[PowerPadLexerFixture]::Scan($PowerShell,$line,$state,$sink)
                $count+=$spans.Count
                foreach($span in $spans){$checksum+=$span.Start+$span.Length+[PowerPadLexerFixture]::Role($span)}
            }
        }
        $clock.Stop()
        $allocated=[GC]::GetAllocatedBytesForCurrentThread()-$start
        [Console]::WriteLine("{0},{1},{2},{3},{4},{5},{6}",$PowerShell,$Capture,($bytes*1000),$clock.Elapsed.TotalMilliseconds,$allocated,$count,$checksum)
    }

    static [void] Run(){
        FAMILY_CHECKS
        [PowerPadLexerFixture]::Check($false,'/* open',0,1,'0:7:8;')
        [PowerPadLexerFixture]::Check($false,'*/ int IF 3',1,0,'0:2:8;3:3:14;10:1:11;')
        [PowerPadLexerFixture]::Check($false,' #define X \',0,2,'1:1:9;2:6:9;9:1:9;11:1:9;')
        [PowerPadLexerFixture]::Check($true,'$x = @"',0,2,'0:2:12;5:2:10;')
        [PowerPadLexerFixture]::Check($true,'<# text',2,2,'0:7:10;')
        [PowerPadLexerFixture]::Check($true,'"@; IF $x -EQ 3',2,0,'0:2:10;4:2:13;7:2:12;10:3:14;14:1:11;')
        [PowerPadLexerFixture]::Check($true,'<# open',0,1,'0:7:8;')
        [PowerPadLexerFixture]::Check($true,'#> return',1,0,'0:2:8;3:6:13;')
        [Console]::WriteLine('powershell,capture,utf8_bytes,elapsed_ms,allocated_bytes,span_count,span_checksum')
        $c=[string[]]@('  #define VALUE \','  0x1p+2','/* public API','continues */ static const int long_identifier = 42;',
            'if (value > 0) return value; // words in comment','printf("text"); double d = 0.24e-5;')
        $ps=[string[]]@('FUNCTION Test-Value { param($script:value)','  $here = @"','  <# plain here-string data',
            '"@','  IF ($value -EQ 42) { return "done" } # comment','  <# opening','  continued #> throw "no"','}')
        [PowerPadLexerFixture]::Measure($false,$false,$c)
        [PowerPadLexerFixture]::Measure($false,$true,$c)
        [PowerPadLexerFixture]::Measure($true,$false,$ps)
        [PowerPadLexerFixture]::Measure($true,$true,$ps)
    }
}

[PowerPadLexerFixture]::Run()
'@

$body = if ($Baseline) {
    @'
if($PowerShell){return [PowerPadPowerShellLexer]::Scan($Line,$State,$Spans)}
        return [PowerPadCLexer]::Scan($Line,$State,$Spans)
'@
} else {
    @'
if($PowerShell){return [PowerPadLexerFixture]::PowerShellProvider.Scan($Line,$State,$Spans)}
        return [PowerPadLexerFixture]::CProvider.Scan($Line,$State,$Spans)
'@
}
$fields=@'
    hidden static [PowerPadLexerProvider]$CProvider = [PowerPadLexerProvider]::ForExtension('.c')
    hidden static [PowerPadLexerProvider]$PowerShellProvider = [PowerPadLexerProvider]::ForExtension('.ps1')
'@
$family=@'
        DELIMITER_CHECK
        $cpp=[PowerPadLexerProvider]::ForExtension('.cpp')
        $cs=[PowerPadLexerProvider]::ForExtension('.cs')
        $js=[PowerPadLexerProvider]::ForExtension('.js')
        $ts=[PowerPadLexerProvider]::ForExtension('.ts')
        $spans=[Collections.Generic.List[PowerPadSourceSpan]]::new()
        if($cpp.DisplayName() -ne 'C++' -or $cs.DisplayName() -ne 'C#' -or $js.DisplayName() -ne 'JavaScript' -or $ts.DisplayName() -ne 'TypeScript'){
            throw 'Extension selects the wrong grammar.'
        }
        $state=$cpp.Scan('/* comment',0,$null)
        $state=$cpp.Scan('*/ constexpr int x = 9;',$state,$spans)
        if($state -ne 0 -or $spans.Count -ne 4 -or [PowerPadLexerFixture]::Role($spans[1]) -ne 13 -or [PowerPadLexerFixture]::Role($spans[2]) -ne 14){
            throw 'C++ did not resume after its block comment.'
        }
        $spans.Clear()
        $state=$cs.Scan('@"starting',0,$null)
        if($state -eq 0){throw 'C# lost its verbatim-string state.'}
        $state=$cs.Scan('literal "" // text"; int',$state,$spans)
        if($state -ne 0 -or $spans.Count -ne 2 -or [PowerPadLexerFixture]::Role($spans[0]) -ne 10 -or [PowerPadLexerFixture]::Role($spans[1]) -ne 14){
            throw 'C# did not resume after its verbatim string.'
        }
        $spans.Clear()
        $open='const text = '+[char]96+'first'
        $state=$js.Scan($open,0,$null)
        if($state -eq 0){throw 'JavaScript lost its template-string state.'}
        $state=$js.Scan(('second'+[char]96+'; return'),$state,$spans)
        if($state -ne 0 -or $spans.Count -ne 2 -or [PowerPadLexerFixture]::Role($spans[0]) -ne 10 -or [PowerPadLexerFixture]::Role($spans[1]) -ne 13){
            throw 'JavaScript did not resume after its template string.'
        }
        $spans.Clear()
        $null=$js.Scan('interface number',0,$spans)
        if($spans.Count -ne 0){throw 'JavaScript colored TypeScript-only words.'}
        $null=$ts.Scan('interface number',0,$spans)
        if($spans.Count -ne 2 -or [PowerPadLexerFixture]::Role($spans[0]) -ne 13 -or [PowerPadLexerFixture]::Role($spans[1]) -ne 14){
            throw 'TypeScript did not apply its keyword and type table.'
        }
        [string[]]$extensions=@('.JAVA','.kt','.go','.dart','.hlsli','.frag')
        [string[]]$names=@('Java','Kotlin','Go','Dart','HLSL','GLSL')
        [string[]]$keywords=@('class','fun','func','mixin','cbuffer','layout')
        [string[]]$types=@('int','Int','string','String','float4','vec4')
        for($i=0;$i -lt $extensions.Length;$i++){
            $provider=[PowerPadLexerProvider]::ForExtension($extensions[$i])
            if($null -eq $provider -or $provider.DisplayName() -cne $names[$i]){
                throw ('Extension selected the wrong grammar for '+$extensions[$i])
            }
            $spans.Clear()
            $opening='/* '+$keywords[$i]
            $state=$provider.Scan($opening,0,$spans)
            if($state -ne 1 -or $spans.Count -ne 1 -or [PowerPadLexerFixture]::Role($spans[0]) -ne 8 -or $provider.Scan($opening,0,$null) -ne 1){
                throw ('Block comment state failed for '+$names[$i])
            }
            $spans.Clear()
            $closing='*/ '+$keywords[$i]+' '+$types[$i]+' "text" 42'
            $state=$provider.Scan($closing,$state,$spans)
            if($state -ne 0 -or $spans.Count -ne 5 -or [PowerPadLexerFixture]::Role($spans[0]) -ne 8 -or [PowerPadLexerFixture]::Role($spans[1]) -ne 13 -or
                [PowerPadLexerFixture]::Role($spans[2]) -ne 14 -or [PowerPadLexerFixture]::Role($spans[3]) -ne 10 -or [PowerPadLexerFixture]::Role($spans[4]) -ne 11){
                throw ('Token classifications failed for '+$names[$i])
            }
        }
        $html=[PowerPadLexerProvider]::ForExtension('.HTM')
        $xml=[PowerPadLexerProvider]::ForExtension('.xml')
        $svg=[PowerPadLexerProvider]::ForExtension('.svg')
        if($html.DisplayName() -cne 'HTML' -or $xml.DisplayName() -cne 'XML' -or $svg.DisplayName() -cne 'SVG'){
            throw 'Markup extension selected the wrong language.'
        }
        $spans.Clear()
        $state=$html.Scan('<a href="first',0,$spans)
        if($state -ne 34 -or $spans.Count -ne 3 -or [PowerPadLexerFixture]::Role($spans[0]) -ne 13 -or [PowerPadLexerFixture]::Role($spans[1]) -ne 14 -or [PowerPadLexerFixture]::Role($spans[2]) -ne 10){
            throw 'HTML tag, attribute or multiline quoted value classification failed.'
        }
        $spans.Clear()
        $state=$html.Scan('second">&amp;</a>',$state,$spans)
        if($state -ne 0 -or $spans.Count -ne 5 -or [PowerPadLexerFixture]::Role($spans[2]) -ne 12){
            throw 'HTML quote continuation or entity classification failed.'
        }
        $state=$xml.Scan('<!-- <ignore>',0,$null)
        $spans.Clear()
        if($state -ne 2 -or $xml.Scan(' --> <item/>',$state,$spans) -ne 0 -or
            $spans.Count -ne 3 -or [PowerPadLexerFixture]::Role($spans[0]) -ne 8 -or [PowerPadLexerFixture]::Role($spans[1]) -ne 13){
            throw 'XML multiline comment continuation failed.'
        }
'@
$role = if($typedColors){
    $index='return [PowerPadSyntaxColors]::Index($Span.Kind)'
    if($delimiterTokens){'if($Span.Kind -eq [PowerPadTokenKind]::Delimiter){return 0}; '+$index}else{$index}
}else{'return $Span.Palette'}
$delimiterCheck=if($delimiterTokens){'[PowerPadLexerFixture]::Check($true,''( `{ )'',0,0,''0:1:0;5:1:0;'')'}else{''}
$program = ($declarations.Extent.Text -join [Environment]::NewLine) + [Environment]::NewLine + $runner.Replace('FAMILY_CHECKS',$(if($Baseline){''}else{$family})).Replace('DELIMITER_CHECK',$delimiterCheck).Replace('ROLE_BODY',$role).Replace('SCAN_BODY',$body).Replace('FIXTURE_FIELDS',$(if($Baseline){''}else{$fields}))
if ($Emit) {
    [IO.File]::WriteAllText([IO.Path]::GetFullPath($Emit),$program)
} else {
    & ([scriptblock]::Create($program))
}
