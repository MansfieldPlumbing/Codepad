# PDF text extraction adapted from the Pdf.psm1 source supplied for Codepad.
class PdfName {
    [string]$Value
    PdfName([string]$v) { $this.Value = $v }
    [string] ToString() { return '/' + $this.Value }
}
class PdfRef {
    [int]$Number
    [int]$Generation
    PdfRef([int]$n, [int]$g) { $this.Number = $n; $this.Generation = $g }
    [string] ToString() { return "$($this.Number) $($this.Generation) R" }
}
class PdfString {
    [byte[]]$Bytes
    [bool]$Hex
    PdfString([byte[]]$b, [bool]$h) { $this.Bytes = $b; $this.Hex = $h }
    # Text strings (7.9.2.2): UTF-16BE with a byte order mark, else PDFDocEncoding (Latin-1 for the printable range).
    [string] Text() {
        if ($this.Bytes.Length -ge 2 -and $this.Bytes[0] -eq 0xFE -and $this.Bytes[1] -eq 0xFF) { return [Text.Encoding]::BigEndianUnicode.GetString($this.Bytes, 2, $this.Bytes.Length - 2) }
        return [Text.Encoding]::Latin1.GetString($this.Bytes)
    }
    [string] ToString() { return $this.Text() }
}
class PdfKeyword {
    [string]$Value
    PdfKeyword([string]$v) { $this.Value = $v }
    [string] ToString() { return $this.Value }
}
class PdfStream {
    [Collections.Specialized.OrderedDictionary]$Dict
    [byte[]]$Raw
    PdfStream($d, [byte[]]$r) { $this.Dict = $d; $this.Raw = $r }
}

class PdfLexer {
    [byte[]]$B
    [int]$Pos
    [int]$End
    [Collections.Generic.List[object]]$Pending = [Collections.Generic.List[object]]::new()
    PdfLexer([byte[]]$bytes, [int]$start) { $this.B = $bytes; $this.Pos = $start; $this.End = $bytes.Length }

    static [bool] IsWhite([int]$c) { return $c -eq 32 -or $c -eq 10 -or $c -eq 13 -or $c -eq 9 -or $c -eq 12 -or $c -eq 0 }
    static [bool] IsDelim([int]$c) { return $c -eq 40 -or $c -eq 41 -or $c -eq 60 -or $c -eq 62 -or $c -eq 91 -or $c -eq 93 -or $c -eq 123 -or $c -eq 125 -or $c -eq 47 -or $c -eq 37 }
    static [int] HexValue([int]$c) {
        if ($c -ge 48 -and $c -le 57) { return $c - 48 }; if ($c -ge 65 -and $c -le 70) { return $c - 55 }; if ($c -ge 97 -and $c -le 102) { return $c - 87 }; return -1
    }

    [void] SkipWhite() {
        while ($this.Pos -lt $this.End) {
            $c = $this.B[$this.Pos]
            if ([PdfLexer]::IsWhite($c)) { $this.Pos++; continue }
            if ($c -eq 37) { while ($this.Pos -lt $this.End -and $this.B[$this.Pos] -ne 10 -and $this.B[$this.Pos] -ne 13) { $this.Pos++ }; continue }
            break
        }
    }

    [string] Regular() {
        $s = $this.Pos
        while ($this.Pos -lt $this.End -and -not [PdfLexer]::IsWhite($this.B[$this.Pos]) -and -not [PdfLexer]::IsDelim($this.B[$this.Pos])) { $this.Pos++ }
        return [Text.Encoding]::Latin1.GetString($this.B, $s, $this.Pos - $s)
    }

    # Next token: numbers (int or double), PdfName, PdfString, PdfKeyword (also << >> [ ] { }), or $null at the end.
    [object] Next() {
        if ($this.Pending.Count) { $t = $this.Pending[0]; $this.Pending.RemoveAt(0); return $t }
        $this.SkipWhite()
        if ($this.Pos -ge $this.End) { return $null }
        $c = $this.B[$this.Pos]
        if ($c -eq 47) {                                                      # /Name with #hh escapes
            $this.Pos++; $raw = $this.Regular()
            if ($raw.IndexOf('#') -lt 0) { return [PdfName]::new($raw) }
            $sb = [Text.StringBuilder]::new()
            for ($i = 0; $i -lt $raw.Length; $i++) {
                if ($raw[$i] -eq '#' -and $i + 2 -lt $raw.Length) {
                    $high = [PdfLexer]::HexValue([int]$raw[$i + 1])
                    $low = [PdfLexer]::HexValue([int]$raw[$i + 2])
                    if ($high -ge 0 -and $low -ge 0) { [void]$sb.Append([char]($high * 16 + $low)); $i += 2; continue }
                }
                [void]$sb.Append($raw[$i])
            }
            return [PdfName]::new($sb.ToString())
        }
        if ($c -eq 40) { return $this.LiteralString() }
        if ($c -eq 60) {
            if ($this.Pos + 1 -lt $this.End -and $this.B[$this.Pos + 1] -eq 60) { $this.Pos += 2; return [PdfKeyword]::new('<<') }
            return $this.HexString()
        }
        if ($c -eq 62) {
            $this.Pos++
            if ($this.Pos -lt $this.End -and $this.B[$this.Pos] -eq 62) { $this.Pos++; return [PdfKeyword]::new('>>') }
            return [PdfKeyword]::new('>')
        }
        if ($c -eq 41 -or $c -eq 91 -or $c -eq 93 -or $c -eq 123 -or $c -eq 125) { $this.Pos++; return [PdfKeyword]::new([string][char]$c) }
        if (($c -ge 48 -and $c -le 57) -or $c -eq 43 -or $c -eq 45 -or $c -eq 46) {
            $r = $this.Regular()
            $iv = 0L; if ([long]::TryParse($r, [Globalization.NumberStyles]::AllowLeadingSign, [Globalization.CultureInfo]::InvariantCulture, [ref]$iv)) { return $iv }
            $dv = 0.0; if ([double]::TryParse($r, [Globalization.NumberStyles]::Float, [Globalization.CultureInfo]::InvariantCulture, [ref]$dv)) { return $dv }
            return 0.0                                                         # malformed numbers such as "--5" read as zero
        }
        $kw = $this.Regular()
        if ($kw.Length -eq 0) { $this.Pos++; return [PdfKeyword]::new([string][char]$c) }
        return [PdfKeyword]::new($kw)
    }

    [PdfString] LiteralString() {
        $this.Pos++; $depth = 1; $out = [Collections.Generic.List[byte]]::new()
        while ($this.Pos -lt $this.End) {
            $c = $this.B[$this.Pos]; $this.Pos++
            if ($c -eq 92) {
                if ($this.Pos -ge $this.End) { break }
                $e = $this.B[$this.Pos]; $this.Pos++
                switch ($e) {
                    110 { $out.Add(10) } 114 { $out.Add(13) } 116 { $out.Add(9) } 98 { $out.Add(8) } 102 { $out.Add(12) }
                    13 { if ($this.Pos -lt $this.End -and $this.B[$this.Pos] -eq 10) { $this.Pos++ } }
                    10 { }
                    default {
                        if ($e -ge 48 -and $e -le 55) {
                            $v = $e - 48; $n = 1
                            while ($n -lt 3 -and $this.Pos -lt $this.End -and $this.B[$this.Pos] -ge 48 -and $this.B[$this.Pos] -le 55) { $v = $v * 8 + $this.B[$this.Pos] - 48; $this.Pos++; $n++ }
                            $out.Add([byte]($v -band 255))
                        } else { $out.Add($e) }
                    }
                }
                continue
            }
            if ($c -eq 40) { $depth++ } elseif ($c -eq 41) { $depth--; if ($depth -eq 0) { break } }
            $out.Add($c)
        }
        return [PdfString]::new($out.ToArray(), $false)
    }

    [PdfString] HexString() {
        $this.Pos++; $out = [Collections.Generic.List[byte]]::new(); $hi = -1
        while ($this.Pos -lt $this.End) {
            $c = $this.B[$this.Pos]; $this.Pos++
            if ($c -eq 62) { break }
            $v = [PdfLexer]::HexValue($c); if ($v -lt 0) { continue }
            if ($hi -lt 0) { $hi = $v } else { $out.Add([byte]($hi * 16 + $v)); $hi = -1 }
        }
        if ($hi -ge 0) { $out.Add([byte]($hi * 16)) }
        return [PdfString]::new($out.ToArray(), $true)
    }

    # One value: a number, "n g R" reference, name, string, keyword, [array] (List) or <<dictionary>> (OrderedDictionary).
    hidden [int]$ValueDepth
    [object] Value() {
        if ($this.ValueDepth -ge 128) { throw 'PDF object nesting exceeds 128 levels.' }
        $this.ValueDepth++
        try { return $this.ReadValue() } finally { $this.ValueDepth-- }
    }

    hidden [object] ReadValue() {
        $t = $this.Next()
        if ($t -is [long]) {
            $a = $this.Next(); $second = $this.Next()
            if ($a -is [long] -and $second -is [PdfKeyword] -and $second.Value -eq 'R') { return [PdfRef]::new([int]$t, [int]$a) }
            if ($null -ne $second) { $this.Pending.Insert(0, $second) }; if ($null -ne $a) { $this.Pending.Insert(0, $a) }
            return $t
        }
        if ($t -is [PdfKeyword]) {
            if ($t.Value -eq '[') {
                $list = [Collections.Generic.List[object]]::new()
                while ($true) { $p = $this.Next(); if ($null -eq $p -or ($p -is [PdfKeyword] -and $p.Value -eq ']')) { break }; $this.Pending.Insert(0, $p); $list.Add($this.Value()) }
                return $list
            }
            if ($t.Value -eq '<<') {
                $d = [Collections.Specialized.OrderedDictionary]::new()
                while ($true) {
                    $k = $this.Next(); if ($null -eq $k -or ($k -is [PdfKeyword] -and $k.Value -eq '>>')) { break }
                    if ($k -isnot [PdfName]) { continue }
                    $d[$k.Value] = $this.Value()
                }
                return $d
            }
        }
        return $t
    }
}

class PdfDocument {
    [byte[]]$B
    [Collections.Generic.Dictionary[int, long]]$Offsets = [Collections.Generic.Dictionary[int, long]]::new()
    [Collections.Generic.Dictionary[int, int[]]]$InStream = [Collections.Generic.Dictionary[int, int[]]]::new()
    [Collections.Generic.Dictionary[int, object]]$Cache = [Collections.Generic.Dictionary[int, object]]::new()
    [Collections.Specialized.OrderedDictionary]$Trailer
    [object[]]$PageList
    [hashtable]$Fonts = @{}

    PdfDocument([string]$file) {
        $this.B = [IO.File]::ReadAllBytes($file)
        $this.ReadXref($this.StartXref())
        if ($null -eq $this.Trailer) { throw 'PDF trailer is missing.' }
        if ($this.Trailer.Contains('Encrypt')) { throw 'Encrypted PDF documents are not supported.' }
    }

    [long] StartXref() {
        $key = [Text.Encoding]::ASCII.GetBytes('startxref')
        for ($i = $this.B.Length - $key.Length; $i -ge [math]::Max(0, $this.B.Length - 4096); $i--) {
            $ok = $true; for ($k = 0; $k -lt $key.Length; $k++) { if ($this.B[$i + $k] -ne $key[$k]) { $ok = $false; break } }
            if ($ok) { $lx = [PdfLexer]::new($this.B, $i + $key.Length); return [long]$lx.Next() }
        }
        throw 'No startxref: not a PDF file or truncated.'
    }

    # Newest section first; an object number keeps the first (newest) entry found.
    [void] ReadXref([long]$offset) {
        $seen = [Collections.Generic.HashSet[long]]::new()
        while ($offset -gt 0 -and $seen.Add($offset)) {
            $lx = [PdfLexer]::new($this.B, [int]$offset)
            $t = $lx.Next()
            if ($t -is [PdfKeyword] -and $t.Value -eq 'xref') {
                while ($true) {
                    $a = $lx.Next()
                    if ($null -eq $a) { throw 'Truncated PDF cross-reference table.' }
                    if ($a -is [PdfKeyword]) { break }                               # 'trailer'
                    $count = [int]$lx.Next()
                    for ($i = 0; $i -lt $count; $i++) {
                        $off = [long]$lx.Next(); $null = $lx.Next(); $kind = $lx.Next()
                        $num = [int]$a + $i
                        if ($kind.Value -eq 'n' -and -not $this.Offsets.ContainsKey($num) -and -not $this.InStream.ContainsKey($num)) { $this.Offsets[$num] = $off }
                    }
                }
                $tr = $lx.Value()
                if ($null -eq $this.Trailer) { $this.Trailer = $tr }
                if ($tr.Contains('XRefStm')) { $this.ReadXrefStream([long]$tr['XRefStm']) }
                $offset = if ($tr.Contains('Prev')) { [long]$tr['Prev'] } else { 0 }
            } else {
                $offset = $this.ReadXrefStream($offset)
            }
        }
    }

    # Cross-reference stream (7.5.8): /W field widths, /Index subsections; type 1 offset, type 2 object stream + index.
    [long] ReadXrefStream([long]$offset) {
        $lx = [PdfLexer]::new($this.B, [int]$offset); $null = $lx.Next(); $null = $lx.Next(); $null = $lx.Next()
        $s = $this.ReadStreamAt($lx)
        if ($null -eq $this.Trailer) { $this.Trailer = $s.Dict }
        $data = $this.Decode($s); $w = @($s.Dict['W'] | ForEach-Object { [int]$_ })
        $index = if ($s.Dict.Contains('Index')) { @($s.Dict['Index'] | ForEach-Object { [int]$_ }) } else { @(0, [int]$s.Dict['Size']) }
        $row = $w[0] + $w[1] + $w[2]; $p = 0
        for ($j = 0; $j -lt $index.Count; $j += 2) {
            for ($i = 0; $i -lt $index[$j + 1]; $i++) {
                $f = [long[]]::new(3)
                for ($k = 0; $k -lt 3; $k++) { $v = 0L; for ($n = 0; $n -lt $w[$k]; $n++) { $v = ($v -shl 8) -bor $data[$p]; $p++ }; $f[$k] = $v }
                if ($w[0] -eq 0) { $f[0] = 1 }
                $num = $index[$j] + $i
                if ($this.Offsets.ContainsKey($num) -or $this.InStream.ContainsKey($num)) { continue }
                if ($f[0] -eq 1) { $this.Offsets[$num] = $f[1] } elseif ($f[0] -eq 2) { $this.InStream[$num] = [int[]]@($f[1], $f[2]) }
            }
        }
        if ($s.Dict.Contains('Prev')) { return [long]$s.Dict['Prev'] }
        return 0
    }

    # After "n g obj": the value, and its stream data when "stream" follows a dictionary.
    [object] ReadStreamAt([PdfLexer]$lx) {
        $v = $lx.Value()
        if ($v -isnot [Collections.Specialized.OrderedDictionary]) { return $v }
        $save = $lx.Pos; $k = $lx.Next()
        if (-not ($k -is [PdfKeyword] -and $k.Value -eq 'stream')) { $lx.Pending.Clear(); $lx.Pos = $save; return $v }
        $p = $lx.Pos; if ($p -lt $this.B.Length -and $this.B[$p] -eq 13) { $p++ }; if ($p -lt $this.B.Length -and $this.B[$p] -eq 10) { $p++ }
        $len = $this.Resolve($v['Length'])
        $n = if ($len -is [long] -and $len -ge 0 -and $len -le $this.B.Length - $p) { [int]$len } else { $this.FindEndStream($p) - $p }
        $raw = [byte[]]::new($n); [Array]::Copy($this.B, $p, $raw, 0, $n)
        return [PdfStream]::new($v, $raw)
    }

    [int] FindEndStream([int]$from) {
        $key = [Text.Encoding]::ASCII.GetBytes('endstream')
        for ($i = $from; $i -le $this.B.Length - $key.Length; $i++) {
            $ok = $true; for ($k = 0; $k -lt $key.Length; $k++) { if ($this.B[$i + $k] -ne $key[$k]) { $ok = $false; break } }
            if ($ok) { $e = $i; if ($e -gt $from -and $this.B[$e - 1] -eq 10) { $e-- }; if ($e -gt $from -and $this.B[$e - 1] -eq 13) { $e-- }; return $e }
        }
        return $this.B.Length
    }

    hidden [Collections.Generic.HashSet[int]]$Reading = [Collections.Generic.HashSet[int]]::new()

    [object] Get([int]$num) {
        if ($this.Reading.Count -ge 128 -or !$this.Reading.Add($num)) { throw 'Cyclic or deeply nested PDF object references.' }
        try { return $this.ReadObject($num) } finally { [void]$this.Reading.Remove($num) }
    }

    hidden [object] ReadObject([int]$num) {
        if ($this.Cache.ContainsKey($num)) { return $this.Cache[$num] }
        $v = $null
        if ($this.Offsets.ContainsKey($num)) {
            $lx = [PdfLexer]::new($this.B, [int]$this.Offsets[$num]); $null = $lx.Next(); $null = $lx.Next(); $null = $lx.Next()
            $v = $this.ReadStreamAt($lx)
        } elseif ($this.InStream.ContainsKey($num)) {
            $loc = $this.InStream[$num]; $os = $this.Get($loc[0])
            $data = $this.Decode($os); $lx = [PdfLexer]::new($data, 0)
            $count = [int]$os.Dict['N']; $first = [int]$os.Dict['First']; $offset = -1
            for ($i = 0; $i -lt $count; $i++) { $n = [int]$lx.Next(); $o = [int]$lx.Next(); if ($i -eq $loc[1] -or $n -eq $num) { $offset = $o; if ($n -eq $num) { break } } }
            if ($offset -ge 0) { $lx = [PdfLexer]::new($data, $first + $offset); $v = $lx.Value() }
        }
        $this.Cache[$num] = $v
        return $v
    }

    [object] Resolve([object]$v) { $n = 0; while ($v -is [PdfRef] -and $n -lt 32) { $v = $this.Get($v.Number); $n++ }; return $v }

    # Stream filters: FlateDecode with PNG/TIFF-2-free predictors (7.4.4.4); other filters are returned undecoded.
    [byte[]] Decode([PdfStream]$s) {
        $filters = @($this.Resolve($s.Dict['Filter'])); $parms = @($this.Resolve($s.Dict['DecodeParms']))
        $data = $s.Raw
        for ($i = 0; $i -lt $filters.Count; $i++) {
            $f = $filters[$i]; if ($null -eq $f) { continue }
            if ($f.Value -ne 'FlateDecode' -and $f.Value -ne 'Fl') { return $data }
            $in = [IO.MemoryStream]::new($data); $z = [IO.Compression.ZLibStream]::new($in, [IO.Compression.CompressionMode]::Decompress); $out = [IO.MemoryStream]::new()
            $buffer = [byte[]]::new(65536)
            try {
                while ($true) {
                    try { $read = $z.Read($buffer, 0, $buffer.Length) }
                    catch [IO.InvalidDataException] { if (!$out.Length) { throw }; break }
                    if ($read -eq 0) { break }
                    if ($out.Length + $read -gt 64MB) { throw 'A decoded PDF stream exceeds 64 MiB.' }
                    $out.Write($buffer, 0, $read)
                }
            } finally { $z.Dispose(); $in.Dispose(); $out.Dispose() }
            $data = $out.ToArray()
            $dp = if ($i -lt $parms.Count) { $this.Resolve($parms[$i]) } else { $null }
            if ($dp -is [Collections.Specialized.OrderedDictionary] -and $dp.Contains('Predictor') -and [int]$dp['Predictor'] -ge 10) {
                $cols = if ($dp.Contains('Columns')) { [int]$dp['Columns'] } else { 1 }; $bpp = if ($dp.Contains('Colors')) { [int]$dp['Colors'] } else { 1 }
                $data = [PdfDocument]::Unpredict($data, $cols * $bpp, $bpp)
            }
        }
        return $data
    }

    static [byte[]] Unpredict([byte[]]$d, [int]$cols, [int]$bpp) {
        $rows = [int][math]::Floor($d.Length / ($cols + 1)); $out = [byte[]]::new($rows * $cols); $prev = [byte[]]::new($cols)
        for ($r = 0; $r -lt $rows; $r++) {
            $t = $d[$r * ($cols + 1)]; $o = $r * $cols; $src = $r * ($cols + 1) + 1
            for ($c = 0; $c -lt $cols; $c++) {
                $x = [int]$d[$src + $c]; $a = if ($c -ge $bpp) { [int]$out[$o + $c - $bpp] } else { 0 }; $up = [int]$prev[$c]; $cc = if ($c -ge $bpp) { [int]$prev[$c - $bpp] } else { 0 }
                switch ($t) {
                    1 { $x += $a } 2 { $x += $up } 3 { $x += [math]::Floor(($a + $up) / 2) }
                    4 { $p = $a + $up - $cc; $pa = [math]::Abs($p - $a); $pb = [math]::Abs($p - $up); $pc = [math]::Abs($p - $cc); $x += $(if ($pa -le $pb -and $pa -le $pc) { $a } elseif ($pb -le $pc) { $up } else { $cc }) }
                }
                $out[$o + $c] = [byte]($x -band 255)
            }
            [Array]::Copy($out, $o, $prev, 0, $cols)
        }
        return $out
    }
}

function Get-PdfPages {
    <# .SYNOPSIS Pages in document order (7.7.3): Number, Ref, Dict and inherited Resources. #>
    param([Parameter(Mandatory)][PdfDocument]$Doc)
    if ($Doc.PageList) { return $Doc.PageList }
    $list = [Collections.Generic.List[object]]::new()
    $stack = [Collections.Generic.Stack[object]]::new()
    $root = $Doc.Resolve($Doc.Trailer['Root'])
    $seen = [Collections.Generic.HashSet[int]]::new()
    $stack.Push(@($root['Pages'], $null))
    while ($stack.Count) {
        $item = $stack.Pop(); $ref = $item[0]
        if ($ref -is [PdfRef] -and !$seen.Add($ref.Number)) { throw 'Repeated PDF page tree reference.' }
        $node = $Doc.Resolve($ref); if ($node -isnot [Collections.Specialized.OrderedDictionary]) { continue }
        $res = if ($node.Contains('Resources')) { $Doc.Resolve($node['Resources']) } else { $item[1] }
        if ($node.Contains('Kids')) { $kids = @($Doc.Resolve($node['Kids'])); for ($i = $kids.Count - 1; $i -ge 0; $i--) { $stack.Push(@($kids[$i], $res)) } }
        else { $list.Add([pscustomobject]@{ Number = $list.Count + 1; Ref = $ref; Dict = $node; Resources = $res }) }
    }
    $Doc.PageList = $list.ToArray()
    $Doc.PageList
}

# Font code -> Unicode text from the font's ToUnicode CMap (9.10.3); code length from its codespace ranges.
function Get-PdfFont([PdfDocument]$Doc, $Ref) {
    $key = "$Ref"; if ($Doc.Fonts.ContainsKey($key)) { return $Doc.Fonts[$key] }
    $f = $Doc.Resolve($Ref); $map = [Collections.Generic.Dictionary[int, string]]::new(); $width = 1
    if ($f -is [Collections.Specialized.OrderedDictionary]) {
        if ("$($f['Subtype'])" -eq '/Type0') { $width = 2 }
        $tu = $Doc.Resolve($f['ToUnicode'])
        if ($tu -is [PdfStream]) {
            $lx = [PdfLexer]::new($Doc.Decode($tu), 0)
            $code = { param([PdfString]$s) $v = 0; foreach ($x in $s.Bytes) { $v = ($v -shl 8) -bor $x }; $v }
            $text = { param($s) if ($s -is [PdfString]) { [Text.Encoding]::BigEndianUnicode.GetString($s.Bytes) } else { '' } }
            while ($null -ne ($t = $lx.Next())) {
                if ($t -isnot [PdfKeyword]) { continue }
                switch ($t.Value) {
                    'begincodespacerange' { while (($a = $lx.Next()) -is [PdfString]) { $null = $lx.Next(); $width = $a.Bytes.Length } }
                    'beginbfchar' { while (($a = $lx.Next()) -is [PdfString]) { $map[(& $code $a)] = & $text ($lx.Next()); $width = [math]::Max($width, $a.Bytes.Length) } }
                    'beginbfrange' {
                        while (($a = $lx.Next()) -is [PdfString]) {
                            $b = $lx.Next(); $lx.Pending.Insert(0, $lx.Next()); $dst = $lx.Value()
                            $lo = & $code $a; $hi = & $code $b
                            if ($dst -is [Collections.Generic.List[object]]) { for ($c = $lo; $c -le $hi -and $c - $lo -lt $dst.Count; $c++) { $map[$c] = & $text $dst[$c - $lo] } }
                            elseif ($dst -is [PdfString] -and $dst.Bytes.Length -ge 2) {
                                for ($c = $lo; $c -le $hi -and $c - $lo -lt 65536; $c++) { $v = [byte[]]$dst.Bytes.Clone(); $carry = $c - $lo; for ($j = $v.Length - 1; $j -ge 0 -and $carry -gt 0; $j--) { $sum = $v[$j] + $carry; $v[$j] = [byte]($sum -band 255); $carry = $sum -shr 8 }; $map[$c] = [Text.Encoding]::BigEndianUnicode.GetString($v) }
                            }
                        }
                    }
                }
            }
        }
    }
    $font = [pscustomobject]@{ Map = $map; Width = [int]$width; Simple = ($map.Count -eq 0) }
    $Doc.Fonts[$key] = $font
    $font
}

function ConvertFrom-PdfShowString($Font, [PdfString]$s) {
    $sb = [Text.StringBuilder]::new(); $b = $s.Bytes
    for ($i = 0; $i -lt $b.Length; $i += $Font.Width) {
        $c = 0; for ($k = 0; $k -lt $Font.Width -and $i + $k -lt $b.Length; $k++) { $c = ($c -shl 8) -bor $b[$i + $k] }
        $u = $null
        if ($Font.Map.TryGetValue($c, [ref]$u)) { [void]$sb.Append($u) } elseif ($Font.Width -eq 1 -and $c -ge 32) { [void]$sb.Append([char]$c) }
    }
    $sb.ToString()
}

function Get-PdfPageText {
    <# .SYNOPSIS Text of one page (1-based) in content-stream order. #>
    param([Parameter(Mandatory)][PdfDocument]$Doc, [Parameter(Mandatory)][int]$Page)
    $p = (Get-PdfPages $Doc)[$Page - 1]; if (-not $p) { throw "No page $Page" }
    $fonts = if ($p.Resources) { $Doc.Resolve($p.Resources['Font']) } else { $null }
    $contents = $Doc.Resolve($p.Dict['Contents'])
    $streams = if ($contents -is [Collections.Generic.List[object]]) { @($contents | ForEach-Object { $Doc.Resolve($_) }) } else { @($contents) }
    $ms = [IO.MemoryStream]::new(); foreach ($s in $streams) { if ($s -is [PdfStream]) { $d = $Doc.Decode($s); if ($ms.Length + $d.Length + 1 -gt 64MB) { throw 'A PDF page exceeds 64 MiB of decoded content.' }; $ms.Write($d, 0, $d.Length); $ms.WriteByte(10) } }
    $lx = [PdfLexer]::new($ms.ToArray(), 0)
    $sb = [Text.StringBuilder]::new(); $ops = [Collections.Generic.List[object]]::new(); $font = $null; $lastY = $null; $lastX = $null
    $show = { param($s) if ($font -and $s -is [PdfString]) { [void]$sb.Append((ConvertFrom-PdfShowString $font $s)) } }
    while ($true) {
        $t = $lx.Next(); if ($null -eq $t) { break }
        if ($t -is [PdfKeyword] -and ($t.Value -eq '[' -or $t.Value -eq '<<')) { $lx.Pending.Insert(0, $t); $ops.Add($lx.Value()); continue }
        if ($t -isnot [PdfKeyword]) { $ops.Add($t); continue }
        switch -CaseSensitive ($t.Value) {
            'BI' {                                                                       # inline image: skip to EI
                while ($null -ne ($k = $lx.Next()) -and -not ($k -is [PdfKeyword] -and $k.Value -eq 'ID')) { }
                $b = $lx.B; $i = $lx.Pos + 1
                while ($i + 2 -lt $b.Length -and -not ($b[$i] -eq 69 -and $b[$i + 1] -eq 73 -and [PdfLexer]::IsWhite($b[$i - 1]) -and [PdfLexer]::IsWhite($b[$i + 2]))) { $i++ }
                $lx.Pos = $i + 2
            }
            'Tf' { if ($ops.Count -ge 2 -and $ops[-2] -is [PdfName] -and $fonts) { $fr = $fonts[$ops[-2].Value]; $font = if ($null -ne $fr) { Get-PdfFont $Doc $fr } else { $null } } }
            'Tj' { & $show $ops[-1] }
            "'" { [void]$sb.Append("`n"); & $show $ops[-1] }
            '"' { [void]$sb.Append("`n"); & $show $ops[-1] }
            'TJ' { foreach ($e in $ops[-1]) { if ($e -is [PdfString]) { & $show $e } elseif ([double]$e -lt -250) { [void]$sb.Append(' ') } } }
            'T*' { [void]$sb.Append("`n") }
            'Td' { if ([math]::Abs([double]$ops[-1]) -gt 0.5) { [void]$sb.Append("`n") } elseif ([double]$ops[-2] -gt 1) { [void]$sb.Append(' ') } }
            'TD' { if ([math]::Abs([double]$ops[-1]) -gt 0.5) { [void]$sb.Append("`n") } elseif ([double]$ops[-2] -gt 1) { [void]$sb.Append(' ') } }
            'Tm' { $y = [double]$ops[-1]; $x = [double]$ops[-2]
                if ($null -ne $lastY -and [math]::Abs($y - $lastY) -gt 0.5) { [void]$sb.Append("`n") } elseif ($null -ne $lastX -and $x -gt $lastX) { [void]$sb.Append(' ') }
                $lastY = $y; $lastX = $x }
        }
        $ops.Clear()
    }
    $lines = $sb.ToString().Split("`n") | ForEach-Object { $_.TrimEnd() }
    ($lines -join "`n").Trim()
}

function Read-CodepadPdfText([string]$Path) {
    $file = [IO.FileInfo]::new($Path)
    if ($file.Length -gt 64MB) { throw 'PDF text import supports files up to 64 MiB.' }
    $doc = [PdfDocument]::new($file.FullName)
    $pages = @(Get-PdfPages $doc)
    $text = [Text.StringBuilder]::new()
    $hasText = $false
    foreach ($page in $pages) {
        $content = Get-PdfPageText $doc $page.Number
        if (![string]::IsNullOrWhiteSpace($content)) { $hasText = $true }
        if ($text.Length + $content.Length -gt 16MB) { throw 'PDF text exceeds the import limit.' }
        if ($text.Length -gt 0) { [void]$text.Append("`n`n") }
        [void]$text.Append("Page $($page.Number)`n`n").Append($content)
    }
    if (!$hasText) { throw 'This PDF has no extractable text.' }
    return $text.ToString()
}
Export-ModuleMember -Function Read-CodepadPdfText
