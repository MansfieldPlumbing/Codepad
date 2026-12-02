# PDF text extraction adapted from the Pdf.psm1 source supplied for PowerPad.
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

class PdfFont {
    [Collections.Generic.Dictionary[int,string]]$Map
    [int]$Width

    static [int] Code([PdfString]$value) {
        $code = 0
        foreach ($byte in $value.Bytes) { $code = ($code -shl 8) -bor $byte }
        return $code
    }

    static [string] Unicode([object]$value) {
        if ($value -isnot [PdfString]) { return '' }
        return [Text.Encoding]::BigEndianUnicode.GetString(([PdfString]$value).Bytes)
    }

    static [void] Append([Text.StringBuilder]$output, [PdfFont]$font, [object]$value) {
        if ($null -eq $font -or $value -isnot [PdfString]) { return }
        $bytes = ([PdfString]$value).Bytes
        for ($i = 0; $i -lt $bytes.Length; $i += $font.Width) {
            $code = 0
            for ($j = 0; $j -lt $font.Width -and $i + $j -lt $bytes.Length; $j++) { $code = ($code -shl 8) -bor $bytes[$i + $j] }
            [string]$text = $null
            if ($font.Map.TryGetValue($code, [ref]$text)) { [void]$output.Append($text) }
            elseif ($font.Width -eq 1 -and $code -ge 32) { [void]$output.Append([char]$code) }
        }
    }
}

class PdfPageEntry {
    [int]$Number
    [Collections.Specialized.OrderedDictionary]$Dict
    [Collections.Specialized.OrderedDictionary]$Resources
}

class PdfDocument {
    [byte[]]$B
    [Collections.Generic.Dictionary[int, long]]$Offsets = [Collections.Generic.Dictionary[int, long]]::new()
    [Collections.Generic.Dictionary[int, int[]]]$InStream = [Collections.Generic.Dictionary[int, int[]]]::new()
    [Collections.Generic.Dictionary[int, object]]$Cache = [Collections.Generic.Dictionary[int, object]]::new()
    [Collections.Specialized.OrderedDictionary]$Trailer
    hidden [PdfPageEntry[]]$PageList
    [Collections.Generic.Dictionary[string,PdfFont]]$Fonts = [Collections.Generic.Dictionary[string,PdfFont]]::new()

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

    static [Collections.Specialized.OrderedDictionary] RequireDictionary([object]$value, [string]$role) {
        if ($value -isnot [Collections.Specialized.OrderedDictionary]) { throw ('Expected a PDF dictionary for ' + $role + '.') }
        return [Collections.Specialized.OrderedDictionary]$value
    }

    hidden static [PdfStream] RequireStream([object]$value, [string]$role) {
        if ($value -isnot [PdfStream]) { throw ('Expected a PDF stream for ' + $role + '.') }
        return [PdfStream]$value
    }

    hidden static [int[]] XrefIntegers([object]$value, [string]$field) {
        if ($value -isnot [Collections.Generic.List[object]]) { throw ('Expected an integer array for PDF ' + $field + '.') }
        $items = [Collections.Generic.List[object]]$value
        $result = [int[]]::new($items.Count)
        for ($i = 0; $i -lt $items.Count; $i++) {
            if ($items[$i] -isnot [long]) { throw ('Expected an integer in PDF ' + $field + '.') }
            $result[$i] = [int]$items[$i]
            if ($result[$i] -lt 0) { throw ('Negative integer in PDF ' + $field + '.') }
        }
        return $result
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
                    if ($a -is [PdfKeyword] -and $a.Value -ceq 'trailer') { break }
                    if ($a -isnot [long]) { throw 'Invalid PDF cross-reference subsection.' }
                    $count = [int]$lx.Next()
                    for ($i = 0; $i -lt $count; $i++) {
                        $off = [long]$lx.Next(); $null = $lx.Next(); $kind = $lx.Next()
                        $num = [int]$a + $i
                        if ($kind -isnot [PdfKeyword]) { throw 'Invalid PDF cross-reference entry marker.' }
                        [PdfKeyword]$entry = [PdfKeyword]$kind
                        if ($entry.Value -ceq 'n' -and -not $this.Offsets.ContainsKey($num) -and -not $this.InStream.ContainsKey($num)) { $this.Offsets[$num] = $off }
                    }
                }
                $tr = [PdfDocument]::RequireDictionary($lx.Value(), 'the cross-reference trailer')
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
        $s = [PdfDocument]::RequireStream($this.ReadStreamAt($lx), 'the cross-reference section')
        if ($null -eq $this.Trailer) { $this.Trailer = $s.Dict }
        $data = $this.Decode($s)
        $w = [PdfDocument]::XrefIntegers($s.Dict['W'], '/W')
        if ($w.Length -ne 3 -or $w[0] -gt 8 -or $w[1] -gt 8 -or $w[2] -gt 8) { throw 'Invalid PDF cross-reference stream field widths.' }
        [int[]]$index = [int[]]@(0, [int]$s.Dict['Size'])
        if ($s.Dict.Contains('Index')) { $index = [PdfDocument]::XrefIntegers($s.Dict['Index'], '/Index') }
        if ($index.Length % 2 -ne 0) { throw 'Invalid PDF cross-reference stream subsection pairs.' }
        $row = $w[0] + $w[1] + $w[2]
        if ($row -eq 0) { throw 'PDF cross-reference stream entries have no fields.' }
        $p = 0
        for ($j = 0; $j -lt $index.Length; $j += 2) {
            if ($index[$j + 1] -lt 0 -or [long]$index[$j + 1] * $row -gt $data.Length - $p) { throw 'Truncated PDF cross-reference stream.' }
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
        $value = $lx.Value()
        if ($value -isnot [Collections.Specialized.OrderedDictionary]) { return $value }
        [Collections.Specialized.OrderedDictionary]$v = [Collections.Specialized.OrderedDictionary]$value
        $save = $lx.Pos; $k = $lx.Next()
        if (-not ($k -is [PdfKeyword] -and $k.Value -eq 'stream')) { $lx.Pending.Clear(); $lx.Pos = $save; return $v }
        $p = $lx.Pos; if ($p -lt $this.B.Length -and $this.B[$p] -eq 13) { $p++ }; if ($p -lt $this.B.Length -and $this.B[$p] -eq 10) { $p++ }
        $lengthValue = $this.Resolve($v['Length'])
        [long]$length = -1L
        if ($lengthValue -is [long]) { $length = [long]$lengthValue }
        [int]$n = 0
        if ($length -ge 0L -and $length -le [long]($this.B.Length - $p)) { $n = [int]$length }
        else { $n = $this.FindEndStream($p) - $p }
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
            $loc = $this.InStream[$num]
            $os = [PdfDocument]::RequireStream($this.Get($loc[0]), 'the compressed object container')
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
            $filter = $filters[$i]
            if ($null -eq $filter) { continue }
            if ($filter -isnot [PdfName]) { throw 'Invalid PDF stream filter.' }
            $name = [PdfName]$filter
            if ($name.Value -cne 'FlateDecode' -and $name.Value -cne 'Fl') { return $data }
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
            if ($i -ge $parms.Count) { continue }
            $parameters = $this.Resolve($parms[$i])
            if ($parameters -isnot [Collections.Specialized.OrderedDictionary]) { continue }
            $dp = [Collections.Specialized.OrderedDictionary]$parameters
            if ($dp.Contains('Predictor') -and [int]$dp['Predictor'] -ge 10) {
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
    [PdfPageEntry[]] Pages() {
        if ($null -ne $this.PageList) { return $this.PageList }
        $pages = [Collections.Generic.List[PdfPageEntry]]::new()
        $stack = [Collections.Generic.Stack[object[]]]::new()
        $root = [PdfDocument]::RequireDictionary($this.Resolve($this.Trailer['Root']), 'the document catalog')
        $seen = [Collections.Generic.HashSet[int]]::new()
        $stack.Push([object[]]@($root['Pages'], $null))
        while ($stack.Count) {
            $item = $stack.Pop()
            $reference = $item[0]
            if ($reference -is [PdfRef] -and !$seen.Add(([PdfRef]$reference).Number)) { throw 'Repeated PDF page tree reference.' }
            $resolved = $this.Resolve($reference)
            if ($resolved -isnot [Collections.Specialized.OrderedDictionary]) { continue }
            $node = [Collections.Specialized.OrderedDictionary]$resolved
            $resources = $item[1]
            if ($node.Contains('Resources')) { $resources = $this.Resolve($node['Resources']) }
            if ($node.Contains('Kids')) {
                $children = $this.Resolve($node['Kids'])
                if ($children -isnot [Collections.Generic.List[object]]) { throw 'Invalid PDF page tree children.' }
                $kids = [Collections.Generic.List[object]]$children
                for ($i = $kids.Count - 1; $i -ge 0; $i--) { $stack.Push([object[]]@($kids[$i], $resources)) }
            } else {
                $page = [PdfPageEntry]@{ Number = $pages.Count + 1; Dict = $node }
                if ($null -ne $resources) { $page.Resources = [PdfDocument]::RequireDictionary($resources, 'page resources') }
                $pages.Add($page)
            }
        }
        $this.PageList = $pages.ToArray()
        return $this.PageList
    }
}

# Font code -> Unicode text from the font's ToUnicode CMap (9.10.3); code length from its codespace ranges.
function Get-PdfFont {
    [OutputType([PdfFont])]
    param([PdfDocument]$Doc, [object]$Ref)
    $key = "$Ref"; if ($Doc.Fonts.ContainsKey($key)) { return $Doc.Fonts[$key] }
    $resolved = $Doc.Resolve($Ref); $map = [Collections.Generic.Dictionary[int, string]]::new(); $width = 1
    if ($resolved -is [Collections.Specialized.OrderedDictionary]) {
        $f = [Collections.Specialized.OrderedDictionary]$resolved
        if ("$($f['Subtype'])" -eq '/Type0') { $width = 2 }
        $tu = $Doc.Resolve($f['ToUnicode'])
        if ($tu -is [PdfStream]) {
            $lx = [PdfLexer]::new($Doc.Decode([PdfStream]$tu), 0)
            while ($null -ne ($t = $lx.Next())) {
                if ($t -isnot [PdfKeyword]) { continue }
                switch (([PdfKeyword]$t).Value) {
                    'begincodespacerange' { while (($a = $lx.Next()) -is [PdfString]) { $null = $lx.Next(); $width = ([PdfString]$a).Bytes.Length } }
                    'beginbfchar' {
                        while (($a = $lx.Next()) -is [PdfString]) {
                            $source = [PdfString]$a
                            $map[[PdfFont]::Code($source)] = [PdfFont]::Unicode($lx.Next())
                            $width = [math]::Max($width, $source.Bytes.Length)
                        }
                    }
                    'beginbfrange' {
                        while (($a = $lx.Next()) -is [PdfString]) {
                            $b = $lx.Next()
                            if ($b -isnot [PdfString]) { throw 'Invalid PDF ToUnicode range end.' }
                            $dst = $lx.Value()
                            $lo = [PdfFont]::Code([PdfString]$a)
                            $hi = [PdfFont]::Code([PdfString]$b)
                            if ($dst -is [Collections.Generic.List[object]]) {
                                $destinations = [Collections.Generic.List[object]]$dst
                                for ($c = $lo; $c -le $hi -and $c - $lo -lt $destinations.Count; $c++) { $map[$c] = [PdfFont]::Unicode($destinations[$c - $lo]) }
                            } elseif ($dst -is [PdfString]) {
                                $destination = [PdfString]$dst
                                if ($destination.Bytes.Length -lt 2) { continue }
                                for ($c = $lo; $c -le $hi -and $c - $lo -lt 65536; $c++) { $v = [byte[]]$destination.Bytes.Clone(); $carry = $c - $lo; for ($j = $v.Length - 1; $j -ge 0 -and $carry -gt 0; $j--) { $sum = $v[$j] + $carry; $v[$j] = [byte]($sum -band 255); $carry = $sum -shr 8 }; $map[$c] = [Text.Encoding]::BigEndianUnicode.GetString($v) }
                            }
                        }
                    }
                }
            }
        }
    }
    if ($width -lt 1 -or $width -gt 4) { throw 'Invalid PDF ToUnicode code width.' }
    $font = [PdfFont]@{ Map = $map; Width = $width }
    $Doc.Fonts[$key] = $font
    return $font
}

function Get-PdfPageText {
    [OutputType([string])]
    <# .SYNOPSIS Text of one page (1-based) in content-stream order. #>
    param([Parameter(Mandatory)][PdfDocument]$Doc, [Parameter(Mandatory)][int]$Page)
    $pages = $Doc.Pages()
    if ($Page -lt 1 -or $Page -gt $pages.Length) { throw "No page $Page" }
    $p = $pages[$Page - 1]
    [Collections.Specialized.OrderedDictionary]$fonts = $null
    if ($null -ne $p.Resources) {
        $fontResources = $Doc.Resolve($p.Resources['Font'])
        if ($null -ne $fontResources) { $fonts = [PdfDocument]::RequireDictionary($fontResources, 'page fonts') }
    }
    $contents = $Doc.Resolve($p.Dict['Contents'])
    $streams = [Collections.Generic.List[object]]::new()
    if ($contents -is [Collections.Generic.List[object]]) {
        foreach ($entry in ([Collections.Generic.List[object]]$contents)) { $streams.Add($Doc.Resolve($entry)) }
    } else { $streams.Add($contents) }
    $buffer = [IO.MemoryStream]::new()
    try {
        foreach ($stream in $streams) {
            if ($stream -isnot [PdfStream]) { continue }
            $data = $Doc.Decode([PdfStream]$stream)
            if ($buffer.Length + $data.Length + 1 -gt 64MB) { throw 'A PDF page exceeds 64 MiB of decoded content.' }
            $buffer.Write($data, 0, $data.Length)
            $buffer.WriteByte(10)
        }
        $lx = [PdfLexer]::new($buffer.ToArray(), 0)
    } finally { $buffer.Dispose() }
    $sb = [Text.StringBuilder]::new(); $ops = [Collections.Generic.List[object]]::new(); [PdfFont]$font = $null; [double]$lastY = 0.0; [double]$lastX = 0.0; $hasTextMatrix = $false
    while ($true) {
        $t = $lx.Next(); if ($null -eq $t) { break }
        if ($t -is [PdfKeyword] -and ($t.Value -eq '[' -or $t.Value -eq '<<')) { $lx.Pending.Insert(0, $t); $ops.Add($lx.Value()); continue }
        if ($t -isnot [PdfKeyword]) { $ops.Add($t); continue }
        [string]$operator = ([PdfKeyword]$t).Value
        switch -CaseSensitive ($operator) {
            'BI' {                                                                       # inline image: skip to EI
                while ($null -ne ($k = $lx.Next()) -and -not ($k -is [PdfKeyword] -and $k.Value -eq 'ID')) { }
                $b = $lx.B; $i = $lx.Pos + 1
                while ($i + 2 -lt $b.Length -and -not ($b[$i] -eq 69 -and $b[$i + 1] -eq 73 -and [PdfLexer]::IsWhite($b[$i - 1]) -and [PdfLexer]::IsWhite($b[$i + 2]))) { $i++ }
                $lx.Pos = $i + 2
            }
            'Tf' {
                if ($ops.Count -ge 2 -and $ops[-2] -is [PdfName] -and $null -ne $fonts) {
                    $name = [PdfName]$ops[-2]
                    $fr = $fonts[$name.Value]
                    $font = $null
                    if ($null -ne $fr) { $font = Get-PdfFont $Doc $fr }
                }
            }
            'Tj' { if ($ops.Count) { [PdfFont]::Append($sb, $font, $ops[-1]) } }
            "'" { if ($ops.Count) { [void]$sb.Append("`n"); [PdfFont]::Append($sb, $font, $ops[-1]) } }
            '"' { if ($ops.Count) { [void]$sb.Append("`n"); [PdfFont]::Append($sb, $font, $ops[-1]) } }
            'TJ' {
                if ($ops.Count -and $ops[-1] -is [Collections.Generic.List[object]]) {
                    foreach ($e in ([Collections.Generic.List[object]]$ops[-1])) {
                        if ($e -is [PdfString]) { [PdfFont]::Append($sb, $font, $e) }
                        elseif (($e -is [long] -or $e -is [double]) -and [double]$e -lt -250) { [void]$sb.Append(' ') }
                    }
                }
            }
            'T*' { [void]$sb.Append("`n") }
            'Td' { if ([math]::Abs([double]$ops[-1]) -gt 0.5) { [void]$sb.Append("`n") } elseif ([double]$ops[-2] -gt 1) { [void]$sb.Append(' ') } }
            'TD' { if ([math]::Abs([double]$ops[-1]) -gt 0.5) { [void]$sb.Append("`n") } elseif ([double]$ops[-2] -gt 1) { [void]$sb.Append(' ') } }
            'Tm' { $y = [double]$ops[-1]; $x = [double]$ops[-2]
                if ($hasTextMatrix -and [math]::Abs($y - $lastY) -gt 0.5) { [void]$sb.Append("`n") } elseif ($hasTextMatrix -and $x -gt $lastX) { [void]$sb.Append(' ') }
                $lastY = $y; $lastX = $x; $hasTextMatrix = $true }
        }
        $ops.Clear()
    }
    $lines = $sb.ToString().Split([char]10)
    for ($i = 0; $i -lt $lines.Length; $i++) { $lines[$i] = $lines[$i].TrimEnd() }
    return [string]::Join("`n", $lines).Trim()
}

function Read-PowerPadPdfText([string]$Path) {
    $file = [IO.FileInfo]::new($Path)
    if ($file.Length -gt 64MB) { throw 'PDF text import supports files up to 64 MiB.' }
    $doc = [PdfDocument]::new($file.FullName)
    $pages = $doc.Pages()
    $text = [Text.StringBuilder]::new()
    $hasText = $false
    foreach ($page in $pages) {
        [string]$content = Get-PdfPageText $doc $page.Number
        if (![string]::IsNullOrWhiteSpace($content)) { $hasText = $true }
        if ($text.Length + $content.Length -gt 16MB) { throw 'PDF text exceeds the import limit.' }
        if ($text.Length -gt 0) { [void]$text.Append("`n`n") }
        [void]$text.Append("Page $($page.Number)`n`n").Append($content)
    }
    if (!$hasText) { throw 'This PDF has no extractable text.' }
    return $text.ToString()
}
Export-ModuleMember -Function Read-PowerPadPdfText
