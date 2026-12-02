#requires -Version 7.4
$ErrorActionPreference = 'Stop'
Import-Module (Join-Path $PSScriptRoot 'Pdf.psm1')

$content = 'BT /F1 12 Tf 10 10 Td (Hello PDF) Tj [-300 (XYAB)] TJ ET'
$expected = "Page 1`n`nHello PDF " + [char]0x00ff + [char]0x0100 + [char]0x03b1 + [char]0x03b2
$cmap = @'
1 begincodespacerange
<00> <FF>
endcodespacerange
2 beginbfrange
<58> <59> <00FF>
<41> <42> [<03B1> <03B2>]
endbfrange
'@
$objects = @(
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 100 100] /Resources << /Font << /F1 5 0 R >> >> /Contents [4 0 R] >>',
    ("<< /Length $($content.Length) >>`nstream`n$content`nendstream"),
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /ToUnicode 6 0 R >>',
    ("<< /Length $($cmap.Length) >>`nstream`n$cmap`nendstream")
)
$pdf = [Text.StringBuilder]::new()
$null = $pdf.Append("%PDF-1.4`n")
$offsets = [Collections.Generic.List[int]]::new()
for ($i = 0; $i -lt $objects.Count; $i++) {
    $offsets.Add($pdf.Length)
    $null = $pdf.Append("$($i+1) 0 obj`n$($objects[$i])`nendobj`n")
}
$xref = $pdf.Length
$null = $pdf.Append("xref`n0 7`n0000000000 65535 f `n")
foreach ($offset in $offsets) { $null = $pdf.Append($offset.ToString('D10')).Append(" 00000 n `n") }
$null = $pdf.Append("trailer`n<< /Size 7 /Root 1 0 R >>`nstartxref`n$xref`n%%EOF`n")

$testPath = [IO.Path]::Combine([IO.Path]::GetTempPath(), [Guid]::NewGuid().ToString('N') + '.pdf')
try {
    [IO.File]::WriteAllText($testPath, $pdf.ToString(), [Text.Encoding]::ASCII)
    if ((Read-PowerPadPdfText $testPath) -cne $expected) { throw 'PDF text import or ToUnicode range mapping failed.' }
    $data = [Collections.Generic.List[byte]]::new()
    $data.AddRange([byte[]]@(0, 0, 0, 0, 0, 255, 255))
    foreach ($offset in ($offsets.ToArray() + $xref)) {
        $data.Add(1)
        foreach ($shift in 24, 16, 8, 0) { $data.Add([byte](($offset -shr $shift) -band 255)) }
        $data.Add(0)
        $data.Add(0)
    }
    $buffer = [IO.MemoryStream]::new()
    try {
        $flate = [IO.Compression.ZLibStream]::new($buffer, [IO.Compression.CompressionMode]::Compress, $true)
        try { $flate.Write($data.ToArray()) } finally { $flate.Dispose() }
        $compressed = $buffer.ToArray()
    } finally { $buffer.Dispose() }
    $stream = $pdf.ToString().Substring(0, $xref) +
        "7 0 obj`n<< /Type /XRef /Size 8 /Root 1 0 R /W [1 4 2] /Filter /FlateDecode /Length $($compressed.Length) >>`nstream`n" +
        [Text.Encoding]::Latin1.GetString($compressed) + "`nendstream`nendobj`nstartxref`n$xref`n%%EOF`n"
    [IO.File]::WriteAllText($testPath, $stream, [Text.Encoding]::Latin1)
    if ((Read-PowerPadPdfText $testPath) -cne $expected) { throw 'PDF cross-reference stream import failed.' }
    $malformed = @(
        @{ Text = $pdf.ToString().Replace('00000 n ', '00000 7 '); Error = 'Invalid PDF cross-reference entry marker.' },
        @{ Text = $pdf.ToString().Replace('<< /Size 7 /Root 1 0 R >>', '(bad trailer)'); Error = 'Expected a PDF dictionary for the cross-reference trailer.' },
        @{ Text = $stream.Replace('/W [1 4 2]', '/W [1 7 2]'); Error = 'Truncated PDF cross-reference stream.' }
    )
    foreach ($case in $malformed) {
        [IO.File]::WriteAllText($testPath, $case.Text, [Text.Encoding]::Latin1)
        try {
            $null = Read-PowerPadPdfText $testPath
            throw 'PDF import accepted an invalid cross-reference structure.'
        } catch {
            if ($_.Exception.Message -ne $case.Error) { throw }
        }
    }
} finally {
    [IO.File]::Delete($testPath)
}

& (Get-Module Pdf) {
    $lexer = [PdfLexer]::new([Text.Encoding]::ASCII.GetBytes('> /bad#zz /good#20name'), 0)
    if ($lexer.Next().Value -cne '>' -or $lexer.Next().Value -cne 'bad#zz' -or $lexer.Next().Value -cne 'good name') {
        throw 'PDF lexer lost synchronization around malformed delimiters or name escapes.'
    }
    $lexer = [PdfLexer]::new([Text.Encoding]::ASCII.GetBytes('[' * 150), 0)
    try {
        $null = $lexer.Value()
        throw 'PDF lexer accepted excessive nesting.'
    } catch {
        if ($_.Exception.Message -notlike 'PDF object nesting exceeds*') { throw }
    }
}
'PASS: PDF text extraction, malformed lexer tokens and nesting limit.'
