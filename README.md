# PowerPad

A lightweight text editor with source editing tools.

PowerPad is a native Windows editor authored in PowerShell and compiled with PSC. Its source is hosted in the [PowerPad repository](https://github.com/MansfieldPlumbing/PowerPad).
It embeds no browser, JavaScript runtime, compiled bridge, WPF or Windows Forms. The native executable
is built with [PSC](https://github.com/MansfieldPlumbing/PSC). Native builds have been verified during
development. A verified executable release for this revision is still pending.

## Inline formatting replay

Clear Formatting uses the existing inline Markdown projection in Source and
Formatted views. This removes the separate raw-view marker stripping path.
On the December 3, 2026 Windows replay, the selected-text and table-picker
checks passed after this change. Cross-line style application, replacement
across Markdown lines, and whole-table clipboard copy still failed the same
replay. Model verification passed. PSC's shared-editing campaign can use this
source-to-visible mapping and the document's existing undo journal as donor
evidence.

## How it was made

1. **The simulacrum.** `reference/powerpad.html` is an HTML/CSS/JS imitation of Windows 11 Notepad,
   adapted from MansfieldPlumbing/JS2PS `experiments/notepad.html`. The original upstream input
   was 101,175 bytes with SHA-256 `3f0981401c086bc4eb9d1bb0c8716ac57797c59b1b30e3078c07f820044236e7`.
2. **Extraction.** `-ExtractTypeScript` drives a browser over the DevTools protocol and pulls the page's
   script out as `reference/powerpad.ts`; `-BuildTypeScript` and `-BuildDesign` compile it with `tsc`
   under Node. Git revision `db84f7b` preserves the extracted design contract, including the original
   CSS, generated HTML tree, and SVGs. The current editor uses its retained native presentation code.
3. **The native port.** A direct Win32 window and input loop, Direct2D drawing and DirectWrite text, a
   source-verification native delegate binder, retained application state with stable view IDs and hit
   regions, and a piece-table document. Layout is mapped into explicit drawing routines; there is no CSS
   cascade engine.
4. **Measured against its sources.** `-Compare` runs real Windows Notepad, the reference page and this
   port, and judges each property in a Windows/reference/PowerShell verdict table.
5. **One script.** The port began with six scripts under `src` and two tests. PSC
   (`Invoke-PSC.ps1 -Mode Consolidate`) folded each into `PowerPad.ps1` as a function; the checks the
   tests held are its `-VerifyModel` and `-VerifyGraphics` switches.
6. **Native realization.** PSC lowers typed PowerShell to IL and links a NativeAOT executable.
   Verify the application and native artifact against the corresponding PSC revision.

Nothing here uses WinForms or WPF, so an Android port replaces the window, graphics and services
layers with a JNI canvas rather than rewriting the application.

## Run

Double-click **Start PowerPad.cmd** to launch the Windows x64 NativeAOT build at `build\PowerPad.exe`.
If the executable is absent, the launcher runs the source in PowerShell 7.
Double-click **Start PowerPad from Source.cmd** to use PowerShell 7 even when a build is present.
You can also start that executable directly:

```powershell
.\build\PowerPad.exe
.\build\PowerPad.exe -Path C:\example\notes.txt
```

`-NoSession` neither loads nor writes preferences and session data (normally in
`%LOCALAPPDATA%\MansfieldPlumbing\PowerPad`). `-NoAnimation` skips the entrance animation.
On startup, PowerPad imports compatible preferences and session data from earlier releases
when the corresponding PowerPad files are missing.

When you customize the icon, PowerPad maintains **PowerPad (custom icon).lnk** in its per-user data directory.
The shortcut follows the icon selected in the title bar and can be pinned separately.

### Print preview

Open **File → Print preview** or press **Ctrl+P**. The preview has controls for
portrait or landscape orientation, uniform margins, the document or selection,
and page navigation. Page Up and Page Down also navigate. Use **Print** in
the preview to open Windows printer selection and page ranges.

The preview paginates on Letter paper in paper-space units. Printer output
uses those same rows and page boundaries, fitted to the selected paper without
rewrapping. Match the orientation in Printer Preferences. If the layout
exceeds the printer's printable area, increase the margins or choose paper
with a larger printable area.

Multipage printer and Microsoft Print to PDF output remain release
qualification gates.

### Import PDF text

Launch PowerPad through **Start PowerPad from Source.cmd** and choose **PDF documents** in the Open dialog. PowerPad opens the extracted text in a new, separate tab with page labels. Use Find or Copy as you would in an ordinary text document. Saving the imported text writes a separate text file.

This workflow requires a searchable, unencrypted PDF and the PowerShell source launcher. The native executable currently reports this requirement when opening a PDF. Page rendering, OCR, outlines, and PDF annotation and signing are outside this workflow.

## Edit through a PSC projection

`PowerPad.ps1` is the canonical source. PSC projects its declarations into disposable
worktrees under `build/`. Keep each tree tied to the canonical revision from which it
was created. Review a collated candidate before replacing the canonical file.

Use PowerShell 7.7.0 on .NET 11 with PSC `0167b64`. The native build uses
`tools/Build-PowerPad.ps1 -Compiler <PSC.ps1>` with PSC's pinned NativeAOT
toolchain. Pass `-Runtime` if using a matching PSC runtime directory.

```powershell
$psc = 'C:/Dev/PSC/PSC.ps1'
$tree = './build/powerpad-edit'
./tools/Edit-PowerPadSource.ps1 Project -ProjectionCompiler $psc -TreeDirectory $tree
./tools/Edit-PowerPadSource.ps1 Status -ProjectionCompiler $psc -TreeDirectory $tree
./tools/Edit-PowerPadSource.ps1 Diff -ProjectionCompiler $psc -TreeDirectory $tree
./tools/Edit-PowerPadSource.ps1 Collate -ProjectionCompiler $psc -TreeDirectory $tree -OutputPath ./build/PowerPad.candidate.ps1
```

PSC puts types such as `PowerPadDocument`, `PowerPadGraphics`, and
`PowerPadLexerProvider` in `Source/Types`. Named commands and render functions
are in `Source/Functions`, alongside distinct verification and historical comparison
units such as `Invoke-Model.Verify.ps1` and
`Invoke-PowerPadComparison.ps1`. `Layout` retains ordered fragments between
declarations. `PSC.tree` records unit identity, order, and the base digest.
Keep notes and generated output outside the tree.

For a structural edit, acquire a reference from the projected document itself.
This example inspects the line lookup function.

```powershell
$api = & $psc -Mode Api
$doc = $api.OpenDocument((Join-Path $tree 'Source/Functions/Get-LineIndex.ps1'))
$hit = $doc.Find('Declaration', 'Get-LineIndex', '', 1)[0]
$hit.Target.Extent.Text
# Use $doc.Replace($hit, $replacement) and $doc.Save() to stage an edit.
```

PSC collation validates declaration boundaries and rejects missing or untracked
units. The wrapper checks the tree against the current canonical source and
requires a fresh candidate path. After reviewing and promoting the candidate,
start a fresh projection for the next revision. PSC currently requires explicit
canonical edits for adding, deleting, or renaming declarations.
PSC's revision-bound document API currently parses a unit in isolation. If a
projected class needs sibling types to parse, edit that projected file directly
and use PSC's whole-candidate collation checks to validate the edit.

Use PSC's semantic graph against a directory containing a single canonical
snapshot when investigating dependencies. A projected unit can refer to
declarations in other units or across layout fragments. The graph's reported
edges are advisory and the native build and regression gates remain required.

```powershell
New-Item -ItemType Directory ./build/powerpad-graph
Copy-Item ./PowerPad.ps1 ./build/powerpad-graph/
$graph = & $psc -Mode Graph -ProjectPath ./build/powerpad-graph
```

## Checks

The comparison harness discovers Edge on PATH or in its Windows install locations. TypeScript rebuilds use Node on PATH and look for TypeScript in the checkout, next to `tsc.cmd`, or in Visual Studio. The optional stock-icon labels use an installed Windows SDK header.

Set `POWERPAD_EDGE_EXE`, `POWERPAD_NODE_EXE`, `POWERPAD_TSC_JS`, or `POWERPAD_SHELLAPI_H` to a full file path to override discovery. The TypeScript compiler file needs its companion `typescript.js` in the same directory. Browser comparisons that reuse the generated JavaScript run without Node or TypeScript.

```powershell
pwsh -NoProfile -STA -File '.\Start PowerPad from Source.ps1' -VerifyModel
pwsh -NoProfile -STA -File '.\Start PowerPad from Source.ps1' -VerifyGraphics
pwsh -NoProfile -STA -File '.\Start PowerPad from Source.ps1' -NoSession -RunSeconds 2
pwsh -NoProfile -STA -File '.\Start PowerPad from Source.ps1' -VerifyNativeFeatures
```

`-VerifyWindow` checks caption hit tests, window bounds, and maximize and restore without moving the
pointer or sending keyboard shortcuts. It may still show test windows. Add
`-InteractiveWindowVerification` to exercise physical drag, Snap hover, and keyboard snapping on
a desktop reserved for testing.

`-VerifyModel` checks saving an inactive document, Unicode edits, undo/redo, find/replace,
UTF-8/BOM/CRLF and session restoration. `-VerifyGraphics` checks all 25 icons, native window creation,
Direct2D, DirectWrite, text metrics, caret/hit-test round trips and selection rectangles.
`-VerifyNativeFeatures` writes replay evidence to `UIAutomation-TestData`.

## Implemented

- Text entry, grapheme-aware cursor and deletion, mouse and word selection, clipboard, undo/redo,
  wrapping, scrolling and zoom.
- Right-click or press Shift+F10 in the editor for editing commands, Markdown table insertion and
  Unicode tools. The display options change reading order and mark control characters in the
  editor without changing the file.
- Tabs, menus, settings, theme and font choices, find/replace, Go To, status bar, close prompts, UTF-8
  and BOM-marked UTF-16 LE/BE file opening and saving, and session persistence.
- Drag a tab along its strip to reorder it. Drop it on another PowerPad tab strip to dock it there,
  or release it outside the windows to open it in a new window. A move between windows preserves
  the text, file association, encoding, and selection. Use Ctrl+Tab or Ctrl+Shift+Tab to switch
  tabs, or use the arrows when the tab strip fills up.
- Enable Recent Files in Settings to keep a list of recently opened or saved documents. The Opening Files
  preference applies to File → Open and File → Recent.
- Mica, Acrylic, Reverse Mica and Clear backdrops with curved or straight corners. The four-corner
  gradient has its own strength setting.
- The **</>** toolbar switch toggles between Markdown source and formatted editing. Format view
  renders inline bold, italic, and strikethrough and supports editing cells in pipe-delimited
  tables with a header separator. Use Tab and Shift+Tab to move between cells. The table menu
  adds and removes rows and columns. Tables over 128 source rows and uneven tables remain in
  text form. A cell copies as visible text. A whole table copies as Markdown.
- The copy-document button copies the complete document as text or as a UTF-8 file.
- C and PowerShell source highlighting uses the configurable color palette. Windows spelling
  providers can mark misspellings in text and Markdown when the current UI language is available.
- Saves target each document's own buffer; a cancelled or failed save neither closes a document nor
  marks it saved.
- Click the title-bar powerpad icon to cycle through 21 colors. Right-click to step back. Hold for
  about two-thirds of a second and release over the icon to switch to the Windows icon catalog.
  Repeat the hold to return to the color palette.
- **View → PowerShell** runs commands in a persistent installed `pwsh.exe` session found on PATH.
  The dialog shows recent output from the command session. Close the dialog to return to your
  document, or choose **End session** to stop the process. The session uses redirected streams and
  supports noninteractive commands. Interactive terminal programs need a terminal host.

## Not yet

Parity with Windows Notepad is not established. Still to do: source-accurate blur, shadows and timed
transitions; clipping and overflow; keyboard menu behaviour; caret geometry across fonts and DPI;
IME/TSF composition; UI Automation; spelling suggestions and dictionary commands; printing and page setup; a rich Markdown
preview; encoding selection for new files. Moving a tab between windows starts a new undo history.
Literal replace-all uses .NET ordinal matching, so some
JavaScript Unicode case and replacement-token behaviour differs. Drawing uses a software Direct2D HWND
render target; the final presentation path is not chosen.

## Upstream PSC integration

The [PSC integration roadmap](https://github.com/MansfieldPlumbing/PSC#integration-roadmap) uses PowerPad as an application-level verification target (A1) and identifies reusable presentation and document mechanisms (H2/F4).

- `PowerPadDocument`, `PowerPadPiece` and the grouped edit journal supplied the prior art for PSC's revision-checked document editing. Application-specific selection and view state remain here.
- The current single-replace path can use cached match offsets without checking the active document revision; creating a new tab also changes active identity without refreshing matches. Treat this as an open defect, not a behavior to preserve when acquiring mechanisms.
- Window, graphics, hit testing and input remain concrete application proofs for shared presentation and native interop. Verify current Windows model, graphics and native realization before replacing local implementations.

## Files

- `PowerPad.ps1`: the whole application, its design data and its checks.
- `Start PowerPad.cmd`: starts it.
- `Start PowerPad from Source.cmd` and its PowerShell launcher: start the app from source.
- `reference/powerpad.html`: the original simulacrum.
- `reference/powerpad.design.html`: the corrected reference page `-BuildDesign` generates, loading
  `powerpad.design.js`.
- `reference/powerpad.ts`, `reference/powerpad.design.ts`: the TypeScript extracted from it, with their
  compiled JavaScript, source maps, trace build and `design-intent.clixml`.
- `reference/PORT-STUDY.md`: the initial study of the source.
- `LICENSE`: PowerPad MIT license.
- `THIRD-PARTY-NOTICES.txt`: .NET NativeAOT redistribution notices.
