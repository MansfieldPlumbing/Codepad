# Appearance settings

Codepad keeps application surface colors, syntax colors, and the terminal palette in separate settings. Syntax presets affect token ink. The existing document profile supplies document foreground, background, cursor, and selection defaults independently of the syntax selection.

## Windows Terminal

The 16 bundled terminal schemes are from Microsoft's [defaults.json](https://github.com/microsoft/terminal/blob/9a8127f201b7ef2c38e32280b9a72bf35db53d00/src/cascadia/TerminalSettingsModel/defaults.json) at revision `9a8127f201b7ef2c38e32280b9a72bf35db53d00`. This revision includes Dimidium, Ottosson, Solarized Dark and Light, Dark+, VSCode Dark and Light Modern, CGA, and IBM 5153 alongside the original Campbell, Vintage, One Half, and Tango palettes.

The model and interface references were the pinned [ColorScheme model](https://github.com/microsoft/terminal/blob/9a8127f201b7ef2c38e32280b9a72bf35db53d00/src/cascadia/TerminalSettingsModel/ColorScheme.cpp), [settings schema](https://github.com/microsoft/terminal/blob/9a8127f201b7ef2c38e32280b9a72bf35db53d00/doc/cascadia/profiles.schema.json), and [scheme editor view model](https://github.com/microsoft/terminal/blob/9a8127f201b7ef2c38e32280b9a72bf35db53d00/src/cascadia/TerminalSettingsEditor/ColorSchemesPageViewModel.cpp). Codepad retains the scheme name, ordered ANSI slots and four common colors. The preview reads the palette directly. The upstream settings design keeps scheme names reusable across profiles and distinguishes inherited defaults, explicit overrides, and light/dark associations.

Codepad keeps a fixed category rail beside the existing scrollable settings cards. Color schemes uses a shared Terminal and Syntax surface. The terminal view pairs normal and bright ANSI swatches, with terminal roles and application gradient corners alongside. The syntax view substitutes lexical classifications for the ANSI palette. Both previews use the application gradient renderer. The layout references are the pinned [navigation shell](https://github.com/microsoft/terminal/blob/9a8127f201b7ef2c38e32280b9a72bf35db53d00/src/cascadia/TerminalSettingsEditor/MainPage.xaml) and [scheme editor](https://github.com/microsoft/terminal/blob/9a8127f201b7ef2c38e32280b9a72bf35db53d00/src/cascadia/TerminalSettingsEditor/EditColorScheme.xaml).

## Syntax mapping

The Visual Studio Dark+ and Light+ color presets map a subset of the [VS Code default definitions](https://github.com/microsoft/vscode/tree/0f8fa0e451656f88bee144eb40e935067f7e71ad/extensions/theme-defaults/themes) at revision `0f8fa0e451656f88bee144eb40e935067f7e71ad`. They use colors from the base and included themes. Codepad resolves the existing lexical classes by slot.

| Existing slot | Settings label | Representative VS Code scope |
| --- | --- | --- |
| 8 | Comments | comment |
| 9 | Directives | meta.preprocessor |
| 10 | Strings | string |
| 11 | Numbers | constant.numeric |
| 12 | Variables and entities | variable |
| 13 | Keywords and tags | keyword.control |
| 14 | Types and attributes | entity.name.type |

The provider determines which distinctions are available. For example, markup names share lexical slots with keywords or types. Unclassified spans use the document foreground. Selecting any syntax theme leaves application surfaces, terminal schemes, and lexical cache identities unchanged.

An old INI with active ANSI overrides is copied into the custom syntax palette once, unless a syntax theme is already selected. The old ANSI entries remain available through the custom terminal palette. Both use the existing INI format.

## Third-party notices

The following licenses cover the upstream color data used in Codepad.

### Windows Terminal

~~~text
Copyright (c) Microsoft Corporation. All rights reserved.

MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED *AS IS*, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
~~~

### Visual Studio Code

~~~text
MIT License

Copyright (c) 2015 - present Microsoft Corporation

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
~~~
