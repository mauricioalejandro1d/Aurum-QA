param([string]$Archivo = 'presentacion_ejecutiva_qa.pptx')
$ErrorActionPreference = 'Stop'
$deckPath = (Resolve-Path -LiteralPath $Archivo).Path
$reviewDir = Join-Path (Get-Location).Path '.presentation-build/powerpoint'
New-Item -ItemType Directory -Path $reviewDir -Force | Out-Null
$powerpoint = New-Object -ComObject PowerPoint.Application
$hadOpenPresentations = $powerpoint.Presentations.Count -gt 0
$deck = $null
try {
    $deck = $powerpoint.Presentations.Open($deckPath, -1, 0, 0)
    $findings = @()
    $slides = @()
    foreach ($slide in $deck.Slides) {
        $texts = @()
        foreach ($shape in $slide.Shapes) {
            if ($shape.HasTable) {
                for ($row = 1; $row -le $shape.Table.Rows.Count; $row++) {
                    for ($col = 1; $col -le $shape.Table.Columns.Count; $col++) {
                        $cellShape = $shape.Table.Cell($row,$col).Shape
                        $bound = $cellShape.TextFrame2.TextRange.BoundHeight
                        $available = $cellShape.Height - $cellShape.TextFrame2.MarginTop - $cellShape.TextFrame2.MarginBottom
                        if ($bound -gt ($available + 3)) {
                            $findings += @{slide=$slide.SlideIndex;shape="table-r${row}c${col}";type='cell_overflow';bound=$bound;available=$available}
                        }
                    }
                }
            }
            if ($shape.HasTextFrame -and $shape.TextFrame.HasText) {
                $texts += $shape.TextFrame.TextRange.Text
                $bound = $shape.TextFrame2.TextRange.BoundHeight
                $available = $shape.Height - $shape.TextFrame2.MarginTop - $shape.TextFrame2.MarginBottom
                if ($bound -gt ($available + 3)) {
                    $findings += @{slide=$slide.SlideIndex;shape=$shape.Name;type='text_overflow';bound=$bound;available=$available}
                }
            }
        }
        $notes = @()
        foreach ($shape in $slide.NotesPage.Shapes) {
            if ($shape.HasTextFrame -and $shape.TextFrame.HasText) { $notes += $shape.TextFrame.TextRange.Text }
        }
        $png = Join-Path $reviewDir ('slide-{0:D2}.png' -f $slide.SlideIndex)
        $slide.Export($png, 'PNG', 1600, 900)
        $slides += @{slide=$slide.SlideIndex;text=$texts;notes=$notes;render=('powerpoint/slide-{0:D2}.png' -f $slide.SlideIndex)}
    }
    # Disposable copy only: verify native cells and a shared layout survive save/reopen.
    $editPath = Join-Path $reviewDir 'editability-copy.pptx'
    Copy-Item -LiteralPath $deckPath -Destination $editPath -Force
    $editable = $powerpoint.Presentations.Open($editPath, 0, 0, 0)
    try {
        $nativeTable = @($editable.Slides.Item(2).Shapes | Where-Object {$_.HasTable})[0].Table
        $nativeTable.Cell(1,1).Shape.TextFrame.TextRange.Text = 'QA-FIRST'
        $nativeTable.Cell($nativeTable.Rows.Count,$nativeTable.Columns.Count).Shape.TextFrame.TextRange.Text = 'QA-LAST'
        $shared = $editable.Slides.Item(2).CustomLayout
        $layoutTitle = @($shared.Shapes | Where-Object {$_.Name -eq 'Title'})[0]
        $layoutTitle.TextFrame.TextRange.Font.Size = 30
        $editable.Save()
    } finally { $editable.Close() }
    $editable = $powerpoint.Presentations.Open($editPath, -1, 0, 0)
    try {
        $nativeTable = @($editable.Slides.Item(2).Shapes | Where-Object {$_.HasTable})[0].Table
        $firstOk = $nativeTable.Cell(1,1).Shape.TextFrame.TextRange.Text -eq 'QA-FIRST'
        $lastOk = $nativeTable.Cell($nativeTable.Rows.Count,$nativeTable.Columns.Count).Shape.TextFrame.TextRange.Text -eq 'QA-LAST'
        $sharedOk = $editable.Slides.Item(2).CustomLayout.Index -eq $editable.Slides.Item(3).CustomLayout.Index
        $sizeOk = @($editable.Slides.Item(3).CustomLayout.Shapes | Where-Object {$_.Name -eq 'Title'})[0].TextFrame.TextRange.Font.Size -eq 30
        $editability = @{first_cell_survived=$firstOk;last_cell_survived=$lastOk;shared_layout_survived=($sharedOk -and $sizeOk);original_modified=$false}
    } finally { $editable.Close() }
    $result = @{application='Microsoft PowerPoint';version=$powerpoint.Version;opened=$true;read_only=$true;slide_count=$deck.Slides.Count;sha256=(Get-FileHash -LiteralPath $deckPath -Algorithm SHA256).Hash.ToLower();findings=$findings;slides=$slides;editability=$editability}
    $result | ConvertTo-Json -Depth 12 | Set-Content -LiteralPath (Join-Path $reviewDir 'verification.json') -Encoding UTF8
    [pscustomobject]@{opened=$true;slides=$deck.Slides.Count;overflow_findings=$findings.Count} | ConvertTo-Json
} finally {
    if ($null -ne $deck) { $deck.Close() }
    if (-not $hadOpenPresentations) { $powerpoint.Quit() }
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($powerpoint) | Out-Null
}
