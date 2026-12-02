#requires -Version 7.4
$ErrorActionPreference = 'Stop'
Import-Module (Join-Path $PSScriptRoot 'Pdf.psm1')

$content = 'BT /F1 12 Tf 10 10 Td (Hello PDF) Tj ET'
$objects = @(
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 100 100] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>',
    ("<< /Length $($content.Length) >>`nstream`n$content`nendstream"),
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'
)
$pdf = [Text.StringBuilder]::new()
$null = $pdf.Append("%PDF-1.4`n")
$offsets = [Collections.Generic.List[int]]::new()
for ($i = 0; $i -lt $objects.Count; $i++) {
    $offsets.Add($pdf.Length)
    $null = $pdf.Append("$($i+1) 0 obj`n$($objects[$i])`nendobj`n")
}
$xref = $pdf.Length
$null = $pdf.Append("xref`n0 6`n0000000000 65535 f `n")
foreach ($offset in $offsets) { $null = $pdf.Append($offset.ToString('D10')).Append(" 00000 n `n") }
$null = $pdf.Append("trailer`n<< /Size 6 /Root 1 0 R >>`nstartxref`n$xref`n%%EOF`n")

$testPath = [IO.Path]::Combine([IO.Path]::GetTempPath(), [Guid]::NewGuid().ToString('N') + '.pdf')
try {
    [IO.File]::WriteAllText($testPath, $pdf.ToString(), [Text.Encoding]::ASCII)
    if ((Read-CodepadPdfText $testPath) -cne "Page 1`n`nHello PDF") { throw 'PDF text import failed.' }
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
