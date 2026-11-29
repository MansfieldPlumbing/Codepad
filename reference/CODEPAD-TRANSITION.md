# Codepad transition

The Notepad interaction control is commit `927abdc68df5297cce63e7a432fb49ae867e94b9`. Its NativeAOT executable is 4,429,824 bytes with SHA-256 `7df2e3f86ef10988f6d3a53d537ab60096e514e46af7cca218ef3517939d463b`. The local `build/notepad-interaction-control` directory preserves the source, binary, icon, build driver, host receipt, checksum, replay, gesture, preview and native window evidence. The source replay passed 43 checks and the native window driver passed 13 assertions. Physical touch, Snap hover and tab transfers remain opt-in verification.

Build the current Codepad source using the PSC compiler and admitted Windows runtime for the same revision. The control used PSC `bb28789d2f4ddd6d73bcaeaad59354a597e66c5d`, PowerShell 7.7.0 and .NET 11.0.0-rtm.26529.118.

```powershell
& C:/bin/pwsh/pwsh.exe -NoProfile -File ./tools/Build-Codepad.ps1 -Compiler $pscScript -Runtime $admittedRuntime
```

Codepad imports missing settings, recent files, placement and sessions from the MansfieldPlumbing Notepad directory and then from the older NotepadPS1 directory. It preserves the original files and never overwrites files already in the Codepad store. The existing INI reader accepts the old section name and the previous icon palette indexes retain their colors. Imported binary sessions and placement are checked by the actual readers before installation. Existing portable configuration copied with the checkout remains readable.

## Implementation references

The [Codepad 0.3 specification](https://drive.google.com/open?id=1ETiEenQ-FiWW1piXKBSvDobpCnSvGqX0) defines the ownership and acceptance sequence. The identity commit keeps the existing document and viewport structure in place.

- The archived `SnapManagement.ts` and `InputStateMachine.ts` distinguish candidate geometry, contact centroid, intent acquisition and commit. `Desktop.ps1` pairs transformed, clipped hit regions with rendering. `Start.ps1` separates the spring state from drag reflow. Those mechanisms are candidates for internal pane composition.
- The local Pwsh checkout at `515a49a` separates VT parsing, cell width, style handling, frame differencing and the presentation transport. `CellCanvas.ps1` and `Start-Console.ps1` illustrate presentation and input dispatch. Codepad can retain its own rendering and Windows process ownership.
- Windows Terminal layers supplied settings over inherited values and retains absent fields. The pinned [Profile.cpp](https://github.com/microsoft/terminal/blob/9a8127f201b7ef2c38e32280b9a72bf35db53d00/src/cascadia/TerminalSettingsModel/Profile.cpp) records that contract. Review its scheme and action serialization alongside the tab and pane implementation when introducing profile settings.
- Chromium's [tab strip model](https://chromium.googlesource.com/chromium/src/+/refs/heads/main/chrome/browser/ui/tabs/tab_strip_model.cc) is a reference for ownership transitions. Pin and verify the applicable source and tests before adapting any implementation.

These references add no runtime dependencies.

## Lexer and scheme foundations

The C and PowerShell scanners use the same typed line contract. The caller supplies incoming state and an optional span buffer, and the provider returns outgoing state. A document caches line entry states by content revision, grammar identity and revision, provider revision, and initial state. C and header files share the table-driven delimited grammar. PowerShell retains specialized here-string, quotation, and variable rules. Codepad still selects these implementations by extension and calls existing static scanners through the typed provider.

Code (dark) and Code (light) are tab profiles with named editor schemes. Their data model includes sixteen ANSI colors plus foreground, background, cursor, and selection background, following the pinned [Windows Terminal scheme data model](https://github.com/microsoft/terminal/blob/9a8127f201b7ef2c38e32280b9a72bf35db53d00/src/cascadia/TerminalSettingsModel/ColorScheme.cpp). Scheme interchange and user-defined schemes are later increments.

Run the standalone scanner fixture with `tools/Test-CodepadLexers.ps1`. Its `-Emit` option generates a typed program from the actual scanner declarations for PSC comparison. `-Source` and `-Baseline` select the pre-provider checkpoint for comparison.

## Split view and minimap

Use **View > Split view** or **Ctrl+\** to open or close two views of the current document. Drag the divider to resize the views and use **Ctrl+F6** to move keyboard focus between them. Both views share the document and undo journal. Each has its own caret, selection, zoom, and scroll position. Duplicate Tab copies the split geometry and viewport settings. Session restore opens the last focused view.

Use **View > Minimap** to show the map for the focused viewport when it has enough width. The map samples the whole document line index and fills syntax colors in bounded batches through the shared lexer and line-span cache. Each viewport has its own draggable location box. Two views of one document share the sampled projection. Settings offers map width and text softening. Document edits preserve the lexical prefix before the changed line and rescan the affected suffix on demand. Status labels show the detected grammar when one is available.

The split keeps pointer ownership through a resize and clamps the divider to minimum viewport widths. The clipping and hit-region relationship follows the retained Desktop and Start composition sources and 2.5D input state machine. The divider and focus semantics also draw on [Windows Terminal Pane.cpp](https://github.com/microsoft/terminal/blob/9a8127f201b7ef2c38e32280b9a72bf35db53d00/src/cascadia/TerminalApp/Pane.cpp).

## Grammar families and touch

C++, C#, JavaScript and TypeScript share the delimited scanner. The grammar tables distinguish language keywords and types, C# verbatim strings carry state across lines, and JavaScript and TypeScript template strings carry state across lines. C++ raw strings, JavaScript regular expression literals and lexing inside template interpolation remain open.

The split editor gives touch a pending intent before movement or a hold commits an action. At 500 ms a stationary contact selects a word. At 1.1 seconds it opens the context menu. A pan stays with its originating viewport, and the divider tracks its captured contact. Pwsh at `515a49a` supplied the pending-intent, motion threshold and timed-hold precedent in `scripts/console/Start-Console.ps1`. The packed presenter in `scripts/CellCanvas.ps1` retains stable resources across draws. Codepad applies that principle by retaining scroll-bound measurements and lexical spans across layout changes. QuickPS's Direct2D and window code use a separate runtime interop adapter. PSNES's dirty rectangles depend on knowing the previous presented frame. Kokoroku's retained work concerns audio and execution buffers. Codepad retains its existing Direct2D renderer.

The existing tab transfer serializes the focused viewport and moves that document snapshot between processes. A split-aware transfer will need a versioned workspace payload and a way to retain one document authority across windows. The HWND-to-window callback routing remains the native ownership boundary.

Run `tools/Measure-CodepadNativeLink.ps1` against a qualified executable with its adjacent ILC response file and COFF object. It records the PE sections and the pinned PSC resolver's input roots, archive members, imported symbols, search directories, and default CRT libraries.

Pan uses the line height measured by DirectWrite in the painted viewport. Pinch updates scale the existing DirectWrite layouts around the gesture anchor while the contact is active. Release commits the viewport zoom and reflows around the measured anchor. Configured font size and stepped zoom remain separate controls. The anchor behavior draws on the [Chromium compositor pinch implementation](https://chromium.googlesource.com/chromium/src/+/c052ba992cee6d00e84ee00d434453700fe89731/cc/trees/layer_tree_host_impl.cc).

Settings uses the same touch velocity and coast step with pixel offsets. A moving contact cancels the promoted click, while taps on controls and direct scrollbar and slider interaction retain their handling. Touch-generated mouse messages are distinguished using the [Win32 message signature](https://learn.microsoft.com/en-us/windows/win32/tablet/system-events-and-mouse-messages).
