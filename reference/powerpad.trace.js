"use strict";
/**
 * Windows 11 PowerPad - High-Performance Semantic Web Implementation
 * Version: 11.2606.15.0
 * Self-Contained JavaScript Architecture with Integrated Fluent Stylesheet
 * Pure Vanilla JavaScript | Zero Third-Party Dependencies | Zero Bing/AI Integrations
 */
globalThis.__npTrace("276:108253:CallExpression", (function () {
    globalThis.__npTrace("294:306:StringLiteral", 'use strict');
    const window = globalThis.__npTrace("1993:2040:AsExpression", globalThis.__npTrace("1993:2010:PropertyAccessExpression", globalThis.__npTrace("1993:2003:Identifier", globalThis).window));
    const document = globalThis.__npTrace("2062:2131:AsExpression", globalThis.__npTrace("2062:2081:PropertyAccessExpression", globalThis.__npTrace("2062:2072:Identifier", globalThis).document));
    // --- Dynamic Fluent Stylesheet Injection ---
    const DESIGN_TOKENS = globalThis.__npTrace("2667:29246:ObjectLiteralExpression", {
        spacing: globalThis.__npTrace("2683:2887:ObjectLiteralExpression", {
            titlebarHeight: globalThis.__npTrace("2708:2714:StringLiteral", '40px'), menubarHeight: globalThis.__npTrace("2731:2737:StringLiteral", '38px'), statusbarHeight: globalThis.__npTrace("2756:2762:StringLiteral", '28px'),
            editorPadding: globalThis.__npTrace("2786:2797:StringLiteral", '14px 16px'), titlebarInset: globalThis.__npTrace("2814:2820:StringLiteral", '10px'),
            menubarPadding: globalThis.__npTrace("2845:2852:StringLiteral", '0 8px'), statusbarPadding: globalThis.__npTrace("2872:2880:StringLiteral", '0 16px')
        }),
        typeScale: globalThis.__npTrace("2905:3005:ObjectLiteralExpression", {
            ui: globalThis.__npTrace("2918:2924:StringLiteral", '14px'), menu: globalThis.__npTrace("2932:2938:StringLiteral", '13px'), status: globalThis.__npTrace("2948:2954:StringLiteral", '12px'), editor: globalThis.__npTrace("2964:2970:StringLiteral", '11pt'),
            dialogTitle: globalThis.__npTrace("2992:2998:StringLiteral", '18px')
        }),
        colors: globalThis.__npTrace("3020:3786:ObjectLiteralExpression", {
            dark: globalThis.__npTrace("3035:3399:ObjectLiteralExpression", {
                window: globalThis.__npTrace("3054:3063:StringLiteral", '#1f1f1f'), titlebar: globalThis.__npTrace("3075:3084:StringLiteral", '#1f1f1f'), menubar: globalThis.__npTrace("3095:3104:StringLiteral", '#1f1f1f'),
                editor: globalThis.__npTrace("3123:3132:StringLiteral", '#282828'), tabActive: globalThis.__npTrace("3145:3154:StringLiteral", '#2c2c2c'), tabHover: globalThis.__npTrace("3166:3175:StringLiteral", '#262626'),
                card: globalThis.__npTrace("3192:3201:StringLiteral", '#2d2d2d'), flyout: globalThis.__npTrace("3211:3220:StringLiteral", '#2c2c2c'), control: globalThis.__npTrace("3231:3240:StringLiteral", '#323232'),
                statusbar: globalThis.__npTrace("3262:3271:StringLiteral", '#1f1f1f'), dialog: globalThis.__npTrace("3281:3290:StringLiteral", '#2c2c2c'), textPrimary: globalThis.__npTrace("3305:3314:StringLiteral", '#ffffff'),
                textSecondary: globalThis.__npTrace("3340:3349:StringLiteral", '#9d9d9d'), accent: globalThis.__npTrace("3359:3368:StringLiteral", '#0090f1'), selection: globalThis.__npTrace("3381:3390:StringLiteral", '#005fb8')
            }),
            light: globalThis.__npTrace("3415:3779:ObjectLiteralExpression", {
                window: globalThis.__npTrace("3434:3443:StringLiteral", '#f3f3f3'), titlebar: globalThis.__npTrace("3455:3464:StringLiteral", '#f3f3f3'), menubar: globalThis.__npTrace("3475:3484:StringLiteral", '#f3f3f3'),
                editor: globalThis.__npTrace("3503:3512:StringLiteral", '#ffffff'), tabActive: globalThis.__npTrace("3525:3534:StringLiteral", '#ffffff'), tabHover: globalThis.__npTrace("3546:3555:StringLiteral", '#eaeaea'),
                card: globalThis.__npTrace("3572:3581:StringLiteral", '#ffffff'), flyout: globalThis.__npTrace("3591:3600:StringLiteral", '#ffffff'), control: globalThis.__npTrace("3611:3620:StringLiteral", '#fbfbfb'),
                statusbar: globalThis.__npTrace("3642:3651:StringLiteral", '#f3f3f3'), dialog: globalThis.__npTrace("3661:3670:StringLiteral", '#ffffff'), textPrimary: globalThis.__npTrace("3685:3694:StringLiteral", '#1b1b1b'),
                textSecondary: globalThis.__npTrace("3720:3729:StringLiteral", '#616161'), accent: globalThis.__npTrace("3739:3748:StringLiteral", '#005fb8'), selection: globalThis.__npTrace("3761:3770:StringLiteral", '#005fb8')
            })
        }),
        radii: globalThis.__npTrace("3800:3868:ObjectLiteralExpression", { tab: globalThis.__npTrace("3807:3820:StringLiteral", '7px 7px 0 0'), control: globalThis.__npTrace("3831:3836:StringLiteral", '4px'), flyout: globalThis.__npTrace("3846:3851:StringLiteral", '8px'), dialog: globalThis.__npTrace("3861:3866:StringLiteral", '8px') }),
        elevation: globalThis.__npTrace("3886:4096:ObjectLiteralExpression", {
            dark: globalThis.__npTrace("3901:3987:ObjectLiteralExpression", { flyout: globalThis.__npTrace("3911:3943:StringLiteral", '0 8px 24px rgba(0, 0, 0, 0.55)'), modal: globalThis.__npTrace("3952:3985:StringLiteral", '0 16px 36px rgba(0, 0, 0, 0.65)') }),
            light: globalThis.__npTrace("4003:4089:ObjectLiteralExpression", { flyout: globalThis.__npTrace("4013:4045:StringLiteral", '0 8px 24px rgba(0, 0, 0, 0.15)'), modal: globalThis.__npTrace("4054:4087:StringLiteral", '0 16px 36px rgba(0, 0, 0, 0.25)') })
        }),
        motion: globalThis.__npTrace("4111:4254:ObjectLiteralExpression", {
            tabHover: globalThis.__npTrace("4130:4141:StringLiteral", '0.1s ease'), menuHover: globalThis.__npTrace("4154:4165:StringLiteral", '0.1s ease'),
            flyout: globalThis.__npTrace("4182:4197:StringLiteral", '0.1s ease-out'), find: globalThis.__npTrace("4205:4221:StringLiteral", '0.12s ease-out'), dialog: globalThis.__npTrace("4231:4247:StringLiteral", '0.15s ease-out')
        }),
        stylesheet: globalThis.__npTrace("4273:29244:FirstTemplateToken", `/* Windows 11 Modern PowerPad - WinUI 3 Fluent Integrated Stylesheet */

:root {
  /* WinUI 3 Fluent Dark Palette */
  --bg-window: #1f1f1f;
  --bg-titlebar: #1f1f1f;
  --bg-menubar: #1f1f1f;
  --bg-editor: #282828;
  --bg-tab-active: #2c2c2c;
  --bg-tab-hover: #262626;
  --bg-card: #2d2d2d;
  --bg-card-hover: #323232;
  --bg-flyout: #2c2c2c;
  --bg-flyout-item-hover: #383838;
  --bg-control: #323232;
  --bg-control-hover: #3c3c3c;
  --bg-control-active: #2a2a2a;
  --bg-statusbar: #1f1f1f;
  --bg-dialog: #2c2c2c;

  --text-primary: #ffffff;
  --text-secondary: #9d9d9d;
  --text-disabled: #606060;
  --text-link: #60cdff;

  --border-subtle: rgba(255, 255, 255, 0.06);
  --border-control: rgba(255, 255, 255, 0.09);
  --border-active: #60cdff;

  --accent-color: #0090f1;
  --accent-hover: #1aa0ff;
  --accent-active: #0078d4;

  --selection-bg: #005fb8;
  --selection-text: #ffffff;

  --font-ui: 'Segoe UI Variable Text', 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
  --font-editor: 'Consolas', 'Cascadia Code', 'Courier New', monospace;
  --font-size-editor: 11pt;
  --font-weight-editor: 400;
  --font-style-editor: normal;

  --shadow-flyout: 0 8px 24px rgba(0, 0, 0, 0.55);
  --shadow-modal: 0 16px 36px rgba(0, 0, 0, 0.65);
}

[data-theme="light"] {
  --bg-window: #f3f3f3;
  --bg-titlebar: #f3f3f3;
  --bg-menubar: #f3f3f3;
  --bg-editor: #ffffff;
  --bg-tab-active: #ffffff;
  --bg-tab-hover: #eaeaea;
  --bg-card: #ffffff;
  --bg-card-hover: #f9f9f9;
  --bg-flyout: #ffffff;
  --bg-flyout-item-hover: #f0f0f0;
  --bg-control: #fbfbfb;
  --bg-control-hover: #f5f5f5;
  --bg-control-active: #ebebeb;
  --bg-statusbar: #f3f3f3;
  --bg-dialog: #ffffff;

  --text-primary: #1b1b1b;
  --text-secondary: #616161;
  --text-disabled: #a0a0a0;
  --text-link: #005fb8;

  --border-subtle: rgba(0, 0, 0, 0.06);
  --border-control: rgba(0, 0, 0, 0.12);
  --border-active: #005fb8;

  --accent-color: #005fb8;
  --accent-hover: #106ebe;
  --accent-active: #004578;

  --selection-bg: #99c9ff;
  --selection-text: #000000;

  --shadow-flyout: 0 8px 24px rgba(0, 0, 0, 0.15);
  --shadow-modal: 0 16px 36px rgba(0, 0, 0, 0.25);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  user-select: none;
  -webkit-user-select: none;
}

html, body {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: var(--bg-window);
  color: var(--text-primary);
  font-family: var(--font-ui);
  font-size: 14px;
  line-height: 1.4;
  -webkit-font-smoothing: antialiased;
}

/* Base Window Frame */
.powerpad-window {
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
  background-color: var(--bg-window);
  position: relative;
}

/* 1. Title Bar & Tabs Strip */
.powerpad-titlebar {
  display: flex;
  align-items: center;
  height: 40px;
  background-color: var(--bg-titlebar);
  padding: 0 0 0 10px;
  position: relative;
  border-bottom: 1px solid var(--border-subtle);
  flex-shrink: 0;
}

.titlebar-left {
  display: flex;
  align-items: center;
  flex: 1;
  height: 100%;
  overflow: hidden;
}

.powerpad-app-icon {
  width: 18px;
  height: 18px;
  margin-right: 12px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.powerpad-app-icon svg {
  width: 100%;
  height: 100%;
}

.powerpad-tabs-container {
  display: flex;
  align-items: flex-end;
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
}
.powerpad-tabs-container::-webkit-scrollbar {
  display: none;
}

.powerpad-tab {
  display: flex;
  align-items: center;
  height: 34px;
  min-width: 130px;
  max-width: 220px;
  padding: 0 8px 0 12px;
  background-color: transparent;
  color: var(--text-secondary);
  border-radius: 7px 7px 0 0;
  cursor: pointer;
  position: relative;
  transition: background-color 0.1s ease, color 0.1s ease;
  font-size: 12px;
  margin-right: 2px;
}

.powerpad-tab:hover {
  background-color: var(--bg-tab-hover);
  color: var(--text-primary);
}

.powerpad-tab.active {
  background-color: var(--bg-tab-active);
  color: var(--text-primary);
  border-top: 1px solid var(--border-subtle);
  border-left: 1px solid var(--border-subtle);
  border-right: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--bg-tab-active);
  z-index: 2;
}

.tab-title {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-right: 6px;
}

.tab-indicator-container {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.tab-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--text-secondary);
  display: none;
}

.tab-close-btn {
  width: 20px;
  height: 20px;
  border-radius: 4px;
  display: none;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
}

.tab-close-btn:hover {
  background-color: var(--bg-control-hover);
  color: var(--text-primary);
}

.powerpad-tab:hover .tab-close-btn,
.powerpad-tab.active .tab-close-btn {
  display: flex;
}
.powerpad-tab:hover .tab-dot,
.powerpad-tab.active .tab-dot {
  display: none;
}
.powerpad-tab.unsaved .tab-dot {
  display: block;
}
.powerpad-tab.unsaved:hover .tab-dot {
  display: none;
}
.powerpad-tab.unsaved:hover .tab-close-btn {
  display: flex;
}

.add-tab-btn {
  width: 32px;
  height: 32px;
  border-radius: 4px;
  background: transparent;
  border: none;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin-left: 4px;
  margin-bottom: 2px;
}

.add-tab-btn:hover {
  background-color: var(--bg-control-hover);
}

.add-tab-btn svg {
  width: 14px;
  height: 14px;
  fill: currentColor;
}

/* Window Controls */
.window-controls {
  display: flex;
  height: 100%;
}

.win-btn {
  width: 46px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--text-primary);
  cursor: pointer;
  transition: background-color 0.1s ease;
}

.win-btn svg {
  width: 10px;
  height: 10px;
  fill: currentColor;
}

.win-btn:hover {
  background-color: var(--bg-control-hover);
}

.win-btn.win-close:hover {
  background-color: #c42b1c;
  color: #ffffff;
}

.win-btn:active {
  background-color: var(--bg-control-active);
}

/* 2. Menu Bar */
.powerpad-menubar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 38px;
  background-color: var(--bg-menubar);
  padding: 0 8px;
  border-bottom: 1px solid var(--border-subtle);
  position: relative;
  z-index: 100;
  flex-shrink: 0;
}

.menubar-left {
  display: flex;
  align-items: center;
}

.menu-item-btn {
  padding: 5px 10px;
  border-radius: 4px;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-family: var(--font-ui);
  font-size: 13px;
  cursor: pointer;
  margin-right: 2px;
  transition: background-color 0.1s ease;
}

.menu-item-btn:hover,
.menu-item-btn.open {
  background-color: var(--bg-control-hover);
}

.menubar-right {
  display: flex;
  align-items: center;
  gap: 4px;
}

.menu-action-btn {
  width: 32px;
  height: 32px;
  border-radius: 4px;
  background: transparent;
  border: none;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  transition: background-color 0.1s ease;
}

.menu-action-btn:hover {
  background-color: var(--bg-control-hover);
}

.menu-action-btn svg {
  width: 16px;
  height: 16px;
  fill: currentColor;
}

.notification-badge-dot {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #0090f1;
}

/* 3. Flyout Menus - Exact WinUI 3 MenuFlyout Metrics */
.flyout-menu {
  position: absolute;
  top: 36px;
  background-color: var(--bg-flyout);
  border: 1px solid var(--border-control);
  border-radius: 8px;
  box-shadow: var(--shadow-flyout);
  padding: 4px;
  min-width: 240px;
  display: none;
  flex-direction: column;
  z-index: 1000;
  backdrop-filter: blur(20px);
}

.flyout-menu.open {
  display: flex;
  animation: flyoutFadeIn 0.1s ease-out;
}

@keyframes flyoutFadeIn {
  from {
    opacity: 0;
    transform: translateY(-2px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.menu-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 28px;
  padding: 0 10px;
  border-radius: 4px;
  color: var(--text-primary);
  font-size: 13px;
  line-height: 28px;
  cursor: pointer;
  position: relative;
  transition: background-color 0.08s ease;
  white-space: nowrap;
  flex-shrink: 0;
}

.menu-row:hover {
  background-color: var(--bg-flyout-item-hover);
}

.menu-row.disabled {
  color: var(--text-disabled);
  cursor: default;
  pointer-events: none;
}

.menu-row-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.menu-check-icon {
  width: 14px;
  height: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
}

.menu-check-icon svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}

.menu-row-label {
  white-space: nowrap;
}

.menu-row-shortcut {
  color: var(--text-secondary);
  font-size: 12px;
  margin-left: 28px;
  white-space: nowrap;
}

.menu-separator {
  height: 1px;
  background-color: var(--border-subtle);
  margin: 3px 6px;
  flex-shrink: 0;
}

.menu-submenu-arrow {
  color: var(--text-secondary);
  display: flex;
  align-items: center;
}
.menu-submenu-arrow svg {
  width: 10px;
  height: 10px;
  fill: currentColor;
}

.submenu-container {
  position: relative;
}

.submenu-flyout {
  position: absolute;
  left: 100%;
  top: -4px;
  background-color: var(--bg-flyout);
  border: 1px solid var(--border-control);
  border-radius: 8px;
  box-shadow: var(--shadow-flyout);
  padding: 4px;
  min-width: 200px;
  display: none;
  flex-direction: column;
}

.submenu-container:hover .submenu-flyout {
  display: flex;
}

/* 4. Main Body: Editor & Find/Replace */
.powerpad-main-content {
  flex: 1;
  position: relative;
  display: flex;
  background-color: var(--bg-editor);
  overflow: hidden;
}

.editor-view-container {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
}

.editor-textarea {
  width: 100%;
  height: 100%;
  background: transparent;
  border: none;
  outline: none;
  resize: none;
  color: var(--text-primary);
  font-family: var(--font-editor);
  font-size: var(--font-size-editor);
  font-weight: var(--font-weight-editor);
  font-style: var(--font-style-editor);
  line-height: 1.45;
  padding: 14px 16px;
  tab-size: 4;
  caret-color: var(--accent-color);
  user-select: text;
  -webkit-user-select: text;
}

.editor-textarea::selection {
  background-color: var(--selection-bg);
  color: var(--selection-text);
}

.editor-textarea.wrap {
  white-space: pre-wrap;
  word-break: break-word;
  overflow-x: hidden;
  overflow-y: auto;
}

.editor-textarea.nowrap {
  white-space: pre;
  overflow-x: auto;
  overflow-y: auto;
}

/* WinUI Custom Scrollbars */
.editor-textarea::-webkit-scrollbar,
.settings-scroll-area::-webkit-scrollbar {
  width: 12px;
  height: 12px;
}
.editor-textarea::-webkit-scrollbar-thumb,
.settings-scroll-area::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border: 3px solid transparent;
  background-clip: padding-box;
  border-radius: 6px;
}
.editor-textarea::-webkit-scrollbar-thumb:hover,
.settings-scroll-area::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.35);
  border: 3px solid transparent;
  background-clip: padding-box;
}
.editor-textarea::-webkit-scrollbar-track,
.settings-scroll-area::-webkit-scrollbar-track {
  background: transparent;
}

/* Find & Replace Floating Widget */
.find-replace-flyout {
  position: absolute;
  top: 10px;
  right: 24px;
  background-color: var(--bg-flyout);
  border: 1px solid var(--border-control);
  border-radius: 8px;
  box-shadow: var(--shadow-flyout);
  padding: 8px 10px;
  z-index: 200;
  display: none;
  flex-direction: column;
  gap: 6px;
  min-width: 320px;
  max-width: 460px;
}

.find-replace-flyout.open {
  display: flex;
  animation: flyoutFadeIn 0.12s ease-out;
}

.find-row, .replace-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.find-input-wrap {
  display: flex;
  align-items: center;
  background-color: var(--bg-window);
  border: 1px solid var(--border-control);
  border-radius: 4px;
  flex: 1;
  padding: 0 8px;
  position: relative;
}

.find-input-wrap:focus-within {
  border-bottom: 2px solid var(--accent-color);
}

.find-input {
  background: transparent;
  border: none;
  outline: none;
  color: var(--text-primary);
  font-family: var(--font-ui);
  font-size: 13px;
  height: 28px;
  width: 100%;
  user-select: text;
  -webkit-user-select: text;
}

.match-count-badge {
  font-size: 12px;
  color: var(--text-secondary);
  white-space: nowrap;
  padding-left: 6px;
}

.find-btn {
  width: 28px;
  height: 28px;
  border-radius: 4px;
  background: transparent;
  border: none;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.find-btn:hover {
  background-color: var(--bg-control-hover);
}

.find-btn.active {
  background-color: var(--bg-control-active);
  color: var(--accent-color);
}

.find-btn svg {
  width: 14px;
  height: 14px;
  fill: currentColor;
}

.text-action-btn {
  padding: 4px 10px;
  border-radius: 4px;
  background-color: var(--bg-control);
  border: 1px solid var(--border-control);
  color: var(--text-primary);
  font-family: var(--font-ui);
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
}

.text-action-btn:hover {
  background-color: var(--bg-control-hover);
}

/* 5. Status Bar */
.powerpad-statusbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 28px;
  background-color: var(--bg-statusbar);
  border-top: 1px solid var(--border-subtle);
  padding: 0 16px;
  font-size: 12px;
  color: var(--text-secondary);
  z-index: 5;
  flex-shrink: 0;
}

.statusbar-left,
.statusbar-right {
  display: flex;
  align-items: center;
  height: 100%;
}

.statusbar-item {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 10px;
  cursor: default;
  transition: background-color 0.1s ease;
}

.statusbar-item.interactive {
  cursor: pointer;
}

.statusbar-item.interactive:hover {
  background-color: var(--bg-control-hover);
  color: var(--text-primary);
}

.statusbar-divider {
  width: 1px;
  height: 14px;
  background-color: var(--border-subtle);
}

/* 6. Settings View */
.powerpad-settings-view {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: var(--bg-window);
  z-index: 500;
  display: none;
  flex-direction: column;
}

.powerpad-settings-view.open {
  display: flex;
}

.settings-titlebar {
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 0 0 8px;
  border-bottom: 1px solid var(--border-subtle);
  flex-shrink: 0;
}

.settings-back-btn {
  width: 32px;
  height: 32px;
  border-radius: 4px;
  background: transparent;
  border: none;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin-right: 8px;
}

.settings-back-btn:hover {
  background-color: var(--bg-control-hover);
}

.settings-back-btn svg {
  width: 16px;
  height: 16px;
  fill: currentColor;
}

.settings-titlebar-name {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: var(--text-primary);
  flex: 1;
}

.settings-scroll-area {
  flex: 1;
  overflow-y: auto;
  padding: 24px 40px 60px 40px;
  display: flex;
  justify-content: center;
}

.settings-layout-grid {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 40px;
  width: 100%;
  max-width: 1080px;
}

.settings-main-col {
  display: flex;
  flex-direction: column;
}

.settings-page-title {
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 24px;
  color: var(--text-primary);
}

.settings-section-header {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-top: 24px;
  margin-bottom: 8px;
}

.settings-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 8px;
  padding: 14px 16px;
  margin-bottom: 4px;
  display: flex;
  flex-direction: column;
  transition: background-color 0.1s ease;
}

.settings-card.expandable .settings-card-header {
  cursor: pointer;
}

.settings-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.card-info-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.card-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
}

.card-icon svg {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

.card-text-titles {
  display: flex;
  flex-direction: column;
}

.card-primary-title {
  font-size: 14px;
  font-weight: 400;
  color: var(--text-primary);
}

.card-subtitle {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 2px;
}

/* Fluent Dropdown Select */
.fluent-select {
  background-color: var(--bg-control);
  border: 1px solid var(--border-control);
  border-radius: 4px;
  color: var(--text-primary);
  padding: 6px 32px 6px 12px;
  font-family: var(--font-ui);
  font-size: 13px;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%239d9d9d'%3E%3Cpath d='M3.2 5.2a.75.75 0 0 1 1.06 0L8 8.94l3.74-3.74a.75.75 0 1 1 1.06 1.06l-4.27 4.27a.75.75 0 0 1-1.06 0L3.2 6.26a.75.75 0 0 1 0-1.06z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 12px;
}

.fluent-select:hover {
  background-color: var(--bg-control-hover);
}

.fluent-select:focus {
  outline: none;
  border-bottom: 2px solid var(--accent-color);
}

/* Fluent Toggle Switch */
.fluent-toggle-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.toggle-switch {
  width: 40px;
  height: 20px;
  border-radius: 10px;
  background-color: #333333;
  border: 1px solid #777777;
  position: relative;
  transition: all 0.15s ease;
  display: flex;
  align-items: center;
}

[data-theme="light"] .toggle-switch {
  background-color: #e0e0e0;
  border: 1px solid #999999;
}

.toggle-switch .toggle-knob {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: #cecece;
  margin-left: 3px;
  transition: transform 0.15s ease, background-color 0.15s ease;
}

[data-theme="light"] .toggle-switch .toggle-knob {
  background-color: #555555;
}

.fluent-toggle-wrapper.on .toggle-switch {
  background-color: var(--accent-color);
  border-color: var(--accent-color);
}

.fluent-toggle-wrapper.on .toggle-switch .toggle-knob {
  transform: translateX(18px);
  background-color: #ffffff;
  width: 14px;
  height: 14px;
}

.toggle-label {
  font-size: 13px;
  color: var(--text-primary);
  min-width: 24px;
}

/* Accordion Expandables - Default Closed */
.accordion-toggle-btn {
  background: transparent;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}

.accordion-toggle-btn svg {
  width: 14px;
  height: 14px;
  fill: currentColor;
  transition: transform 0.2s ease;
}

.settings-card.expanded .accordion-toggle-btn svg {
  transform: rotate(180deg);
}

.card-expand-content {
  display: none;
  flex-direction: column;
  padding-top: 16px;
  border-top: 1px solid var(--border-subtle);
  margin-top: 14px;
  gap: 14px;
}

.settings-card.expanded .card-expand-content {
  display: flex;
}

/* Font Setting Rows */
.font-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px;
}

.font-row-label {
  font-size: 13px;
  color: var(--text-primary);
}

.font-preview-box {
  background-color: #202020;
  border: 1px solid var(--border-subtle);
  border-radius: 6px;
  padding: 24px 16px;
  text-align: center;
  color: var(--text-primary);
  margin-top: 8px;
  user-select: none;
}

[data-theme="light"] .font-preview-box {
  background-color: #f7f7f7;
}

/* Radio Group */
.fluent-radio-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 4px 8px;
}

.fluent-radio-option {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-size: 13px;
  color: var(--text-primary);
}

.radio-circle {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid #888888;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.15s ease;
}

.fluent-radio-option.selected .radio-circle {
  border: 2px solid var(--accent-color);
}

.radio-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: var(--accent-color);
  display: none;
}

.fluent-radio-option.selected .radio-dot {
  display: block;
}

/* Settings Right Column: About this App */
.settings-side-col {
  display: flex;
  flex-direction: column;
}

.about-header {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.about-app-name {
  font-size: 13px;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.about-copyright {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 16px;
}

.about-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
}

.about-link {
  font-size: 13px;
  color: var(--text-link);
  text-decoration: none;
  cursor: pointer;
}

.about-link:hover {
  text-decoration: underline;
}

.about-buttons {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 180px;
}

.fluent-btn {
  padding: 7px 16px;
  border-radius: 4px;
  background-color: var(--bg-control);
  border: 1px solid var(--border-control);
  color: var(--text-primary);
  font-family: var(--font-ui);
  font-size: 13px;
  cursor: pointer;
  text-align: center;
  transition: background-color 0.1s ease;
}

.fluent-btn:hover {
  background-color: var(--bg-control-hover);
}

.fluent-btn:active {
  background-color: var(--bg-control-active);
}

.fluent-btn.primary {
  background-color: var(--accent-color);
  border-color: var(--accent-color);
  color: #ffffff;
}

.fluent-btn.primary:hover {
  background-color: var(--accent-hover);
}

/* Modals & Dialogs */
.modal-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  z-index: 2000;
  display: none;
  align-items: center;
  justify-content: center;
}

.modal-overlay.open {
  display: flex;
}

.fluent-dialog {
  background-color: var(--bg-dialog);
  border: 1px solid var(--border-control);
  border-radius: 8px;
  box-shadow: var(--shadow-modal);
  width: 90%;
  max-width: 440px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  animation: flyoutFadeIn 0.15s ease-out;
}

.dialog-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.dialog-message {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.dialog-input {
  background-color: var(--bg-window);
  border: 1px solid var(--border-control);
  border-radius: 4px;
  color: var(--text-primary);
  font-family: var(--font-ui);
  font-size: 13px;
  padding: 8px 12px;
  outline: none;
}

.dialog-input:focus {
  border-bottom: 2px solid var(--accent-color);
}

.dialog-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}
`)
    });
    function ensureStylesInjected() {
        if (globalThis.__npTrace("29296:29346:PrefixUnaryExpression", !globalThis.__npTrace("29297:29346:CallExpression", globalThis.__npTrace("29297:29305:Identifier", document).getElementById(globalThis.__npTrace("29321:29345:StringLiteral", 'powerpad-fluent-styles'))))) {
            const styleTag = globalThis.__npTrace("29374:29405:CallExpression", globalThis.__npTrace("29374:29382:Identifier", document).createElement(globalThis.__npTrace("29397:29404:StringLiteral", 'style')));
            globalThis.__npTrace("29414:29452:BinaryExpression", globalThis.__npTrace("29414:29422:Identifier", styleTag).id = globalThis.__npTrace("29428:29452:StringLiteral", 'powerpad-fluent-styles'));
            globalThis.__npTrace("29461:29508:BinaryExpression", globalThis.__npTrace("29461:29469:Identifier", styleTag).textContent = globalThis.__npTrace("29484:29508:PropertyAccessExpression", globalThis.__npTrace("29484:29497:Identifier", DESIGN_TOKENS).stylesheet));
            globalThis.__npTrace("29517:29552:CallExpression", globalThis.__npTrace("29517:29530:PropertyAccessExpression", globalThis.__npTrace("29517:29525:Identifier", document).head).appendChild(globalThis.__npTrace("29543:29551:Identifier", styleTag)));
        }
    }
    // --- SVG Icons Library (WinUI 3 / Segoe Fluent Icons) ---
    const ICONS = globalThis.__npTrace("29648:35056:ObjectLiteralExpression", {
        app: globalThis.__npTrace("29660:29945:FirstTemplateToken", `<svg viewBox="0 0 24 24"><path fill="#0078d4" d="M4 2.5C4 1.67 4.67 1 5.5 1h13c.83 0 1.5.67 1.5 1.5v19c0 .83-.67 1.5-1.5 1.5h-13c-.83 0-1.5-.67-1.5-1.5v-19z"/><path fill="#60cdff" d="M7 6h10v2H7zm0 4h10v2H7zm0 4h6v2H7z"/><path fill="#ffffff" opacity="0.8" d="M7 18h10v1.5H7z"/></svg>`),
        minimize: globalThis.__npTrace("29962:30019:FirstTemplateToken", `<svg viewBox="0 0 10 10"><path d="M0 5h10v1H0z"/></svg>`),
        maximize: globalThis.__npTrace("30036:30107:FirstTemplateToken", `<svg viewBox="0 0 10 10"><path d="M1 1h8v8H1V1zm1 1v6h6V2H2z"/></svg>`),
        restore: globalThis.__npTrace("30123:30212:FirstTemplateToken", `<svg viewBox="0 0 10 10"><path d="M3 1h6v6H8V2H3V1zm-2 2h6v6H1V3zm1 1v4h4V4H2z"/></svg>`),
        close: globalThis.__npTrace("30226:30360:FirstTemplateToken", `<svg viewBox="0 0 10 10"><path d="M1.4 0.7L5 4.3 8.6 0.7 9.3 1.4 5.7 5 9.3 8.6 8.6 9.3 5 5.7 1.4 9.3 0.7 8.6 4.3 5 0.7 1.4z"/></svg>`),
        plus: globalThis.__npTrace("30373:30553:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M8 2a.75.75 0 0 1 .75.75v4.5h4.5a.75.75 0 0 1 0 1.5h-4.5v4.5a.75.75 0 0 1-1.5 0v-4.5h-4.5a.75.75 0 0 1 0-1.5h4.5v-4.5A.75.75 0 0 1 8 2z"/></svg>`),
        back: globalThis.__npTrace("30566:30758:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M13.5 7.25H4.86l3.97-3.97a.75.75 0 0 0-1.06-1.06l-5.25 5.25a.75.75 0 0 0 0 1.06l5.25 5.25a.75.75 0 1 0 1.06-1.06L4.86 8.75H13.5a.75.75 0 0 0 0-1.5z"/></svg>`),
        gear: globalThis.__npTrace("30771:31410:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M7.07 1a1 1 0 0 0-.98.8l-.27 1.34a5.03 5.03 0 0 0-1.28.53l-1.23-.62a1 1 0 0 0-1.24.31L1.13 5.01a1 1 0 0 0 .15 1.27l1.04.88c-.04.28-.07.56-.07.84s.03.56.07.84l-1.04.88a1 1 0 0 0-.15 1.27l1.24 1.65a1 1 0 0 0 1.24.31l1.23-.62c.4.23.83.41 1.28.53l.27 1.34a1 1 0 0 0 .98.8h2.06a1 1 0 0 0 .98-.8l.27-1.34c.45-.12.88-.3 1.28-.53l1.23.62a1 1 0 0 0 1.24-.31l1.24-1.65a1 1 0 0 0-.15-1.27l-1.04-.88c.04-.28.07-.56.07-.84s-.03-.56-.07-.84l1.04-.88a1 1 0 0 0 .15-1.27L13.87 3.36a1 1 0 0 0-1.24-.31l-1.23.62a5.03 5.03 0 0 0-1.28-.53l-.27-1.34a1 1 0 0 0-.98-.8H7.07zM8 5.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z"/></svg>`),
        megaphone: globalThis.__npTrace("31428:31782:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M13 2.5a.75.75 0 0 0-1.06-.68L4.62 5.08A2.75 2.75 0 0 0 2 7.75v.5c0 1.2.78 2.22 1.88 2.58l-.63 2.2a.75.75 0 0 0 .95.93l2.87-.96.48-.16a.75.75 0 0 0 .47-.45l.63-1.89h3.29l.06.01a.75.75 0 0 0 .8-.66l.2-1.39A2.99 2.99 0 0 0 15 5.5v-.5a2.5 2.5 0 0 0-2-2.5zm1 3c0 .83-.67 1.5-1.5 1.5h-.5V4h.5c.83 0 1.5.67 1.5 1.5z"/></svg>`),
        check: globalThis.__npTrace("31796:31975:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 0 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0z"/></svg>`),
        chevronDown: globalThis.__npTrace("31995:32169:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M3.2 5.2a.75.75 0 0 1 1.06 0L8 8.94l3.74-3.74a.75.75 0 1 1 1.06 1.06l-4.27 4.27a.75.75 0 0 1-1.06 0L3.2 6.26a.75.75 0 0 1 0-1.06z"/></svg>`),
        chevronRight: globalThis.__npTrace("32190:32364:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M5.2 3.2a.75.75 0 0 1 1.06 0l4.27 4.27a.75.75 0 0 1 0 1.06l-4.27 4.27a.75.75 0 0 1-1.06-1.06L8.94 8 5.2 4.26a.75.75 0 0 1 0-1.06z"/></svg>`),
        theme: globalThis.__npTrace("32378:32566:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm0 1.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm-.75 2v4c0 .2.08.39.22.53l2.5 2.5 1.06-1.06-2.28-2.28V4.5H7.25z"/></svg>`),
        font: globalThis.__npTrace("32579:32704:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M3.5 13h1.8l1.1-3h3.2l1.1 3h1.8L8.8 2.5H7.2L3.5 13zm3.4-4.5l1.1-3.2 1.1 3.2H6.9z"/></svg>`),
        wordWrap: globalThis.__npTrace("32721:32899:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M2 3.5h12v1.5H2V3.5zm0 4h9a2.5 2.5 0 1 1 0 5H8.5v-1.5H11a1 1 0 1 0 0-2H2V7.5zm0 4h4.5V13H2v-1.5z"/><path d="M8 10.5l-2.5 2L8 14.5v-4z"/></svg>`),
        formatting: globalThis.__npTrace("32918:33122:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M12.8 1.2a1 1 0 0 0-1.4 0L7.5 5.1 10.9 8.5l3.9-3.9a1 1 0 0 0 0-1.4l-2-2zM6.8 5.8L2.2 10.4c-.2.2-.3.5-.3.8v2.3c0 .3.2.5.5.5h2.3c.3 0 .6-.1.8-.3l4.6-4.6-3.2-3.3z"/></svg>`),
        openFiles: globalThis.__npTrace("33140:33364:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M3 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9.5h-1.5V12a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5h2.5V2H3zm7 0v1.5h2.44L6.72 9.22l1.06 1.06L13.5 4.56V7H15V2h-5z"/></svg>`),
        tabsApp: globalThis.__npTrace("33380:33528:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M2 3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H2zm0 1.5h12v1H2v-1zm0 2.5h12v6H2V7z"/></svg>`),
        recentFiles: globalThis.__npTrace("33548:33736:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm0 1.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm-.75 2v4c0 .2.08.39.22.53l2.5 2.5 1.06-1.06-2.28-2.28V4.5H7.25z"/></svg>`),
        spellCheck: globalThis.__npTrace("33755:34111:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M2.5 9h1.1l.6-1.8h2l.6 1.8h1.1L5.6 2.5H4.3L2.5 9zm2-2.7l.7-2.1.7 2.1h-1.4zm6.2 2.7h1.6c1.1 0 1.8-.7 1.8-1.7 0-.6-.3-1.1-.9-1.3.4-.2.7-.6.7-1.2 0-.9-.7-1.6-1.7-1.6h-1.5V9zm1-5.6h.6c.4 0 .7.3.7.7s-.3.7-.7.7h-.6V3.4zm0 2.3h.7c.5 0 .8.3.8.8s-.3.8-.8.8h-.7V5.7zM10.8 11.2l-2.6 2.6-1.1-1.1-.7.7 1.8 1.8 3.3-3.3-.7-.7z"/></svg>`),
        search: globalThis.__npTrace("34126:34292:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M11.74 10.68a6 6 0 1 0-1.06 1.06l3.47 3.47a.75.75 0 0 0 1.06-1.06l-3.47-3.47zM11 6.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0z"/></svg>`),
        arrowUp: globalThis.__npTrace("34308:34439:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M8 3.2l4.27 4.27a.75.75 0 0 1-1.06 1.06L8 5.31 4.79 8.53a.75.75 0 1 1-1.06-1.06L8 3.2z"/></svg>`),
        arrowDown: globalThis.__npTrace("34457:34591:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M8 12.8L3.73 8.53a.75.75 0 0 1 1.06-1.06L8 10.69l3.21-3.22a.75.75 0 1 1 1.06 1.06L8 12.8z"/></svg>`),
        caseSensitive: globalThis.__npTrace("34613:34917:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M3.2 11.5h1.3l.8-2.2h2.4l.8 2.2h1.3L6.8 3.5H5.2L3.2 11.5zm2.5-3.3l.8-2.3.8 2.3H5.7zm6.8 3.3h1.2v-4.5c0-.9-.6-1.5-1.5-1.5s-1.5.6-1.5 1.5v4.5h1.2v-1.1c.2.4.6.6 1 .6.7 0 1.1-.4 1.1-1.1v-2.4h-1.5v2.4c0 .3.2.5.5.5s.5-.2.5-.5V8.5h-1.2V7c0-.3.2-.5.5-.5s.5.2.5.5v4.5z"/></svg>`),
        wrapAround: globalThis.__npTrace("34936:35051:FirstTemplateToken", `<svg viewBox="0 0 16 16"><path d="M2.5 8.5a5.5 5.5 0 1 0 1.6-3.9H2V3h4v4H4.5V5.5a4 4 0 1 1-1.2 2.8H2v.2z"/></svg>`)
    });
    // --- Default State Definition ---
    const DEFAULT_SETTINGS = globalThis.__npTrace("35142:35453:ObjectLiteralExpression", {
        theme: globalThis.__npTrace("35156:35162:StringLiteral", 'dark'),
        fontFamily: globalThis.__npTrace("35181:35191:StringLiteral", 'Consolas'),
        fontStyle: globalThis.__npTrace("35209:35218:StringLiteral", 'Regular'),
        fontSize: globalThis.__npTrace("35235:35239:StringLiteral", '11'),
        wordWrap: globalThis.__npTrace("35256:35260:TrueKeyword", true),
        formatting: globalThis.__npTrace("35279:35283:TrueKeyword", true),
        openingFiles: globalThis.__npTrace("35304:35312:StringLiteral", 'newTab'),
        startupOption: globalThis.__npTrace("35334:35351:StringLiteral", 'continueSession'),
        recentFilesEnabled: globalThis.__npTrace("35378:35383:FalseKeyword", false),
        spellCheck: globalThis.__npTrace("35402:35406:TrueKeyword", true),
        showStatusBar: globalThis.__npTrace("35428:35432:TrueKeyword", true),
        zoom: globalThis.__npTrace("35445:35448:FirstLiteralToken", 100)
    });
    class PowerPadApp {
        container;
        settings;
        tabs;
        activeTabId;
        nextTabId;
        activeMenu;
        findReplaceState;
        dialogResolve;
        dom;
        constructor(container) {
            globalThis.__npTrace("35840:35862:CallExpression", ensureStylesInjected());
            globalThis.__npTrace("35871:35958:BinaryExpression", globalThis.__npTrace("35871:35875:ThisKeyword", this).container = globalThis.__npTrace("35888:35958:BinaryExpression", globalThis.__npTrace("35888:35941:BinaryExpression", globalThis.__npTrace("35888:35897:Identifier", container) || globalThis.__npTrace("35901:35941:CallExpression", globalThis.__npTrace("35901:35909:Identifier", document).getElementById(globalThis.__npTrace("35925:35940:StringLiteral", 'powerpad-root')))) || globalThis.__npTrace("35945:35958:PropertyAccessExpression", globalThis.__npTrace("35945:35953:Identifier", document).body)));
            globalThis.__npTrace("35967:36002:BinaryExpression", globalThis.__npTrace("35967:35971:ThisKeyword", this).settings = globalThis.__npTrace("35983:36002:CallExpression", globalThis.__npTrace("35983:35987:ThisKeyword", this).loadSettings()));
            globalThis.__npTrace("36011:36025:BinaryExpression", globalThis.__npTrace("36011:36015:ThisKeyword", this).tabs = globalThis.__npTrace("36023:36025:ArrayLiteralExpression", []));
            globalThis.__npTrace("36034:36057:BinaryExpression", globalThis.__npTrace("36034:36038:ThisKeyword", this).activeTabId = globalThis.__npTrace("36053:36057:NullKeyword", null));
            globalThis.__npTrace("36066:36084:BinaryExpression", globalThis.__npTrace("36066:36070:ThisKeyword", this).nextTabId = globalThis.__npTrace("36083:36084:FirstLiteralToken", 1));
            globalThis.__npTrace("36093:36115:BinaryExpression", globalThis.__npTrace("36093:36097:ThisKeyword", this).activeMenu = globalThis.__npTrace("36111:36115:NullKeyword", null));
            globalThis.__npTrace("36124:36362:BinaryExpression", globalThis.__npTrace("36124:36128:ThisKeyword", this).findReplaceState = globalThis.__npTrace("36148:36362:ObjectLiteralExpression", {
                isOpen: globalThis.__npTrace("36167:36172:FalseKeyword", false),
                isReplaceOpen: globalThis.__npTrace("36198:36203:FalseKeyword", false),
                query: globalThis.__npTrace("36221:36223:StringLiteral", ''),
                replaceQuery: globalThis.__npTrace("36248:36250:StringLiteral", ''),
                matchCase: globalThis.__npTrace("36272:36277:FalseKeyword", false),
                wrapAround: globalThis.__npTrace("36300:36304:TrueKeyword", true),
                matches: globalThis.__npTrace("36324:36326:ArrayLiteralExpression", []),
                currentIndex: globalThis.__npTrace("36351:36353:PrefixUnaryExpression", -globalThis.__npTrace("36352:36353:FirstLiteralToken", 1))
            }));
            globalThis.__npTrace("36371:36396:BinaryExpression", globalThis.__npTrace("36371:36375:ThisKeyword", this).dialogResolve = globalThis.__npTrace("36392:36396:NullKeyword", null));
            globalThis.__npTrace("36407:36418:CallExpression", globalThis.__npTrace("36407:36411:ThisKeyword", this).init());
        }
        // --- Settings & Persistence ---
        loadSettings() {
            try {
                const saved = globalThis.__npTrace("36526:36573:CallExpression", globalThis.__npTrace("36526:36538:Identifier", localStorage).getItem(globalThis.__npTrace("36547:36572:StringLiteral", 'win11_powerpad_settings')));
                return globalThis.__npTrace("36591:36691:ConditionalExpression", globalThis.__npTrace("36591:36596:Identifier", saved) ? globalThis.__npTrace("36599:36653:CallExpression", globalThis.__npTrace("36599:36605:Identifier", Object).assign(globalThis.__npTrace("36613:36615:ObjectLiteralExpression", {}), globalThis.__npTrace("36617:36633:Identifier", DEFAULT_SETTINGS), globalThis.__npTrace("36635:36652:CallExpression", globalThis.__npTrace("36635:36639:Identifier", JSON).parse(globalThis.__npTrace("36646:36651:Identifier", saved))))) : globalThis.__npTrace("36656:36691:CallExpression", globalThis.__npTrace("36656:36662:Identifier", Object).assign(globalThis.__npTrace("36670:36672:ObjectLiteralExpression", {}), globalThis.__npTrace("36674:36690:Identifier", DEFAULT_SETTINGS))));
            }
            catch (e) {
                return globalThis.__npTrace("36730:36765:CallExpression", globalThis.__npTrace("36730:36736:Identifier", Object).assign(globalThis.__npTrace("36744:36746:ObjectLiteralExpression", {}), globalThis.__npTrace("36748:36764:Identifier", DEFAULT_SETTINGS)));
            }
        }
        saveSettings() {
            try {
                globalThis.__npTrace("36829:36907:CallExpression", globalThis.__npTrace("36829:36841:Identifier", localStorage).setItem(globalThis.__npTrace("36850:36875:StringLiteral", 'win11_powerpad_settings'), globalThis.__npTrace("36877:36906:CallExpression", globalThis.__npTrace("36877:36881:Identifier", JSON).stringify(globalThis.__npTrace("36892:36905:PropertyAccessExpression", globalThis.__npTrace("36892:36896:ThisKeyword", this).settings)))));
            }
            catch (e) { }
        }
        loadSavedSession() {
            if (globalThis.__npTrace("36977:37026:BinaryExpression", globalThis.__npTrace("36977:37004:PropertyAccessExpression", globalThis.__npTrace("36977:36990:PropertyAccessExpression", globalThis.__npTrace("36977:36981:ThisKeyword", this).settings).startupOption) === globalThis.__npTrace("37009:37026:StringLiteral", 'continueSession'))) {
                try {
                    const saved = globalThis.__npTrace("37070:37116:CallExpression", globalThis.__npTrace("37070:37082:Identifier", localStorage).getItem(globalThis.__npTrace("37091:37115:StringLiteral", 'win11_powerpad_session')));
                    if (globalThis.__npTrace("37133:37138:Identifier", saved)) {
                        const data = globalThis.__npTrace("37168:37185:CallExpression", globalThis.__npTrace("37168:37172:Identifier", JSON).parse(globalThis.__npTrace("37179:37184:Identifier", saved)));
                        if (globalThis.__npTrace("37204:37252:BinaryExpression", globalThis.__npTrace("37204:37228:CallExpression", globalThis.__npTrace("37204:37209:Identifier", Array).isArray(globalThis.__npTrace("37218:37227:PropertyAccessExpression", globalThis.__npTrace("37218:37222:Identifier", data).tabs))) && globalThis.__npTrace("37232:37252:BinaryExpression", globalThis.__npTrace("37232:37248:PropertyAccessExpression", globalThis.__npTrace("37232:37241:PropertyAccessExpression", globalThis.__npTrace("37232:37236:Identifier", data).tabs).length) > globalThis.__npTrace("37251:37252:FirstLiteralToken", 0)))) {
                            globalThis.__npTrace("37271:37292:BinaryExpression", globalThis.__npTrace("37271:37275:ThisKeyword", this).tabs = globalThis.__npTrace("37283:37292:PropertyAccessExpression", globalThis.__npTrace("37283:37287:Identifier", data).tabs));
                            globalThis.__npTrace("37309:37366:BinaryExpression", globalThis.__npTrace("37309:37313:ThisKeyword", this).nextTabId = globalThis.__npTrace("37326:37366:BinaryExpression", globalThis.__npTrace("37326:37340:PropertyAccessExpression", globalThis.__npTrace("37326:37330:Identifier", data).nextTabId) || globalThis.__npTrace("37344:37366:ParenthesizedExpression", (globalThis.__npTrace("37345:37365:BinaryExpression", globalThis.__npTrace("37345:37361:PropertyAccessExpression", globalThis.__npTrace("37345:37354:PropertyAccessExpression", globalThis.__npTrace("37345:37349:ThisKeyword", this).tabs).length) + globalThis.__npTrace("37364:37365:FirstLiteralToken", 1))))));
                            globalThis.__npTrace("37383:37437:BinaryExpression", globalThis.__npTrace("37383:37387:ThisKeyword", this).activeTabId = globalThis.__npTrace("37402:37437:BinaryExpression", globalThis.__npTrace("37402:37418:PropertyAccessExpression", globalThis.__npTrace("37402:37406:Identifier", data).activeTabId) || globalThis.__npTrace("37422:37437:PropertyAccessExpression", globalThis.__npTrace("37422:37434:ElementAccessExpression", globalThis.__npTrace("37422:37431:PropertyAccessExpression", globalThis.__npTrace("37422:37426:ThisKeyword", this).tabs)[globalThis.__npTrace("37432:37433:FirstLiteralToken", 0)]).id)));
                            return;
                        }
                    }
                }
                catch (e) { }
            }
            // Default: Clean initial tab named 'Untitled' with empty content
            globalThis.__npTrace("37603:37897:BinaryExpression", globalThis.__npTrace("37603:37607:ThisKeyword", this).tabs = globalThis.__npTrace("37615:37897:ArrayLiteralExpression", [globalThis.__npTrace("37616:37896:ObjectLiteralExpression", {
                    id: globalThis.__npTrace("37631:37647:PostfixUnaryExpression", globalThis.__npTrace("37631:37635:ThisKeyword", this).nextTabId++),
                    title: globalThis.__npTrace("37665:37675:StringLiteral", 'Untitled'),
                    content: globalThis.__npTrace("37695:37697:StringLiteral", ''),
                    isModified: globalThis.__npTrace("37720:37725:FalseKeyword", false),
                    filePath: globalThis.__npTrace("37746:37750:NullKeyword", null),
                    encoding: globalThis.__npTrace("37771:37778:StringLiteral", 'UTF-8'),
                    lineEnding: globalThis.__npTrace("37801:37812:StringLiteral", 'Unix (LF)'),
                    cursorLine: globalThis.__npTrace("37835:37836:FirstLiteralToken", 1),
                    cursorCol: globalThis.__npTrace("37858:37859:FirstLiteralToken", 1),
                    isMarkdown: globalThis.__npTrace("37882:37887:FalseKeyword", false)
                })]));
            globalThis.__npTrace("37906:37940:BinaryExpression", globalThis.__npTrace("37906:37910:ThisKeyword", this).activeTabId = globalThis.__npTrace("37925:37940:PropertyAccessExpression", globalThis.__npTrace("37925:37937:ElementAccessExpression", globalThis.__npTrace("37925:37934:PropertyAccessExpression", globalThis.__npTrace("37925:37929:ThisKeyword", this).tabs)[globalThis.__npTrace("37935:37936:FirstLiteralToken", 0)]).id));
        }
        saveSession() {
            if (globalThis.__npTrace("37983:38032:BinaryExpression", globalThis.__npTrace("37983:38010:PropertyAccessExpression", globalThis.__npTrace("37983:37996:PropertyAccessExpression", globalThis.__npTrace("37983:37987:ThisKeyword", this).settings).startupOption) === globalThis.__npTrace("38015:38032:StringLiteral", 'continueSession'))) {
                try {
                    const data = globalThis.__npTrace("38075:38202:ObjectLiteralExpression", {
                        tabs: globalThis.__npTrace("38096:38105:PropertyAccessExpression", globalThis.__npTrace("38096:38100:ThisKeyword", this).tabs),
                        nextTabId: globalThis.__npTrace("38131:38145:PropertyAccessExpression", globalThis.__npTrace("38131:38135:ThisKeyword", this).nextTabId),
                        activeTabId: globalThis.__npTrace("38173:38189:PropertyAccessExpression", globalThis.__npTrace("38173:38177:ThisKeyword", this).activeTabId)
                    });
                    globalThis.__npTrace("38215:38283:CallExpression", globalThis.__npTrace("38215:38227:Identifier", localStorage).setItem(globalThis.__npTrace("38236:38260:StringLiteral", 'win11_powerpad_session'), globalThis.__npTrace("38262:38282:CallExpression", globalThis.__npTrace("38262:38266:Identifier", JSON).stringify(globalThis.__npTrace("38277:38281:Identifier", data)))));
                }
                catch (e) { }
            }
        }
        // --- DOM Construction ---
        init() {
            globalThis.__npTrace("38381:38404:CallExpression", globalThis.__npTrace("38381:38385:ThisKeyword", this).loadSavedSession());
            globalThis.__npTrace("38413:38430:CallExpression", globalThis.__npTrace("38413:38417:ThisKeyword", this).applyTheme());
            globalThis.__npTrace("38439:38463:CallExpression", globalThis.__npTrace("38439:38443:ThisKeyword", this).renderAppSkeleton());
            globalThis.__npTrace("38472:38497:CallExpression", globalThis.__npTrace("38472:38476:ThisKeyword", this).attachGlobalEvents());
            globalThis.__npTrace("38506:38523:CallExpression", globalThis.__npTrace("38506:38510:ThisKeyword", this).renderTabs());
            globalThis.__npTrace("38532:38561:CallExpression", globalThis.__npTrace("38532:38536:ThisKeyword", this).updateActiveTabContent());
            globalThis.__npTrace("38570:38592:CallExpression", globalThis.__npTrace("38570:38574:ThisKeyword", this).updateStatusBar());
            globalThis.__npTrace("38601:38625:CallExpression", globalThis.__npTrace("38601:38605:ThisKeyword", this).applyEditorStyles());
        }
        applyTheme() {
            let theme = globalThis.__npTrace("38675:38694:PropertyAccessExpression", globalThis.__npTrace("38675:38688:PropertyAccessExpression", globalThis.__npTrace("38675:38679:ThisKeyword", this).settings).theme);
            if (globalThis.__npTrace("38707:38725:BinaryExpression", globalThis.__npTrace("38707:38712:Identifier", theme) === globalThis.__npTrace("38717:38725:StringLiteral", 'system'))) {
                globalThis.__npTrace("38738:38844:BinaryExpression", theme = globalThis.__npTrace("38746:38844:ConditionalExpression", globalThis.__npTrace("38746:38825:BinaryExpression", globalThis.__npTrace("38746:38763:PropertyAccessExpression", globalThis.__npTrace("38746:38752:Identifier", window).matchMedia) && globalThis.__npTrace("38767:38825:PropertyAccessExpression", globalThis.__npTrace("38767:38817:CallExpression", globalThis.__npTrace("38767:38773:Identifier", window).matchMedia(globalThis.__npTrace("38785:38816:StringLiteral", '(prefers-color-scheme: light)'))).matches)) ? globalThis.__npTrace("38828:38835:StringLiteral", 'light') : globalThis.__npTrace("38838:38844:StringLiteral", 'dark')));
            }
            globalThis.__npTrace("38862:38920:CallExpression", globalThis.__npTrace("38862:38886:PropertyAccessExpression", globalThis.__npTrace("38862:38870:Identifier", document).documentElement).setAttribute(globalThis.__npTrace("38900:38912:StringLiteral", 'data-theme'), globalThis.__npTrace("38914:38919:Identifier", theme)));
        }
        renderAppSkeleton() {
            globalThis.__npTrace("38965:64761:BinaryExpression", globalThis.__npTrace("38965:38979:PropertyAccessExpression", globalThis.__npTrace("38965:38969:ThisKeyword", this).container).innerHTML = globalThis.__npTrace("38992:64761:TemplateExpression", `
        <!-- Titlebar with Tabs & Window Controls -->
        <header class="powerpad-titlebar">
          <div class="titlebar-left">
            <div class="powerpad-app-icon" title="PowerPad">${globalThis.__npTrace("39195:39204:PropertyAccessExpression", globalThis.__npTrace("39195:39200:Identifier", ICONS).app)}</div>
            <div class="powerpad-tabs-container" id="tabs-container"></div>
            <button class="add-tab-btn" id="btn-add-tab" title="New tab (Ctrl+N)">${globalThis.__npTrace("39374:39384:PropertyAccessExpression", globalThis.__npTrace("39374:39379:Identifier", ICONS).plus)}</button>
          </div>
          <div class="window-controls">
            <button class="win-btn win-minimize" id="btn-win-min" title="Minimize">${globalThis.__npTrace("39540:39554:PropertyAccessExpression", globalThis.__npTrace("39540:39545:Identifier", ICONS).minimize)}</button>
            <button class="win-btn win-maximize" id="btn-win-max" title="Maximize">${globalThis.__npTrace("39651:39665:PropertyAccessExpression", globalThis.__npTrace("39651:39656:Identifier", ICONS).maximize)}</button>
            <button class="win-btn win-close" id="btn-win-close" title="Close">${globalThis.__npTrace("39758:39769:PropertyAccessExpression", globalThis.__npTrace("39758:39763:Identifier", ICONS).close)}</button>
          </div>
        </header>

        <!-- Menu Bar -->
        <nav class="powerpad-menubar">
          <div class="menubar-left">
            <button class="menu-item-btn" id="menu-btn-file">File</button>
            <button class="menu-item-btn" id="menu-btn-edit">Edit</button>
            <button class="menu-item-btn" id="menu-btn-view">View</button>
          </div>
          <div class="menubar-right">
            <button class="menu-action-btn" id="btn-whats-new" title="What's new">
              ${globalThis.__npTrace("40310:40325:PropertyAccessExpression", globalThis.__npTrace("40310:40315:Identifier", ICONS).megaphone)}
              <span class="notification-badge-dot"></span>
            </button>
            <button class="menu-action-btn" id="btn-settings-toggle" title="Settings">
              ${globalThis.__npTrace("40515:40525:PropertyAccessExpression", globalThis.__npTrace("40515:40520:Identifier", ICONS).gear)}
            </button>
          </div>

          <!-- Dropdown Flyout Menus - Cleanly Positioned with Accurate WinUI Spacing -->
          <div class="flyout-menu" id="flyout-file">
            <div class="menu-row" data-action="newTab">
              <span class="menu-row-label">New tab</span>
              <span class="menu-row-shortcut">Ctrl+N</span>
            </div>
            <div class="menu-row" data-action="newWindow">
              <span class="menu-row-label">New window</span>
              <span class="menu-row-shortcut">Ctrl+Shift+N</span>
            </div>
            <div class="menu-row" data-action="newMarkdownTab">
              <span class="menu-row-label">New Markdown tab</span>
            </div>
            <div class="menu-row" data-action="openFile">
              <span class="menu-row-label">Open</span>
              <span class="menu-row-shortcut">Ctrl+O</span>
            </div>
            <div class="menu-row submenu-container" id="menu-recent-container">
              <span class="menu-row-label">Recent</span>
              <span class="menu-submenu-arrow">${globalThis.__npTrace("41659:41677:PropertyAccessExpression", globalThis.__npTrace("41659:41664:Identifier", ICONS).chevronRight)}</span>
              <div class="submenu-flyout" id="flyout-recent-items">
                <div class="menu-row disabled"><span class="menu-row-label">No recent files</span></div>
              </div>
            </div>
            <div class="menu-row" data-action="save">
              <span class="menu-row-label">Save</span>
              <span class="menu-row-shortcut">Ctrl+S</span>
            </div>
            <div class="menu-row" data-action="saveAs">
              <span class="menu-row-label">Save as</span>
              <span class="menu-row-shortcut">Ctrl+Shift+S</span>
            </div>
            <div class="menu-row" data-action="saveAll">
              <span class="menu-row-label">Save all</span>
              <span class="menu-row-shortcut">Ctrl+Alt+S</span>
            </div>
            <div class="menu-separator"></div>
            <div class="menu-row" data-action="pageSetup">
              <span class="menu-row-label">Page setup</span>
            </div>
            <div class="menu-row" data-action="print">
              <span class="menu-row-label">Print</span>
              <span class="menu-row-shortcut">Ctrl+P</span>
            </div>
            <div class="menu-separator"></div>
            <div class="menu-row" data-action="closeTab">
              <span class="menu-row-label">Close tab</span>
              <span class="menu-row-shortcut">Ctrl+W</span>
            </div>
            <div class="menu-row" data-action="closeWindow">
              <span class="menu-row-label">Close window</span>
              <span class="menu-row-shortcut">Ctrl+Shift+W</span>
            </div>
            <div class="menu-row" data-action="exit">
              <span class="menu-row-label">Exit</span>
            </div>
          </div>

          <div class="flyout-menu" id="flyout-edit">
            <div class="menu-row" data-action="undo">
              <span class="menu-row-label">Undo</span>
              <span class="menu-row-shortcut">Ctrl+Z</span>
            </div>
            <div class="menu-separator"></div>
            <div class="menu-row" data-action="cut">
              <span class="menu-row-label">Cut</span>
              <span class="menu-row-shortcut">Ctrl+X</span>
            </div>
            <div class="menu-row" data-action="copy">
              <span class="menu-row-label">Copy</span>
              <span class="menu-row-shortcut">Ctrl+C</span>
            </div>
            <div class="menu-row" data-action="paste">
              <span class="menu-row-label">Paste</span>
              <span class="menu-row-shortcut">Ctrl+V</span>
            </div>
            <div class="menu-row" data-action="delete">
              <span class="menu-row-label">Delete</span>
              <span class="menu-row-shortcut">Del</span>
            </div>
            <div class="menu-separator"></div>
            <div class="menu-row" data-action="clearFormatting">
              <span class="menu-row-label">Clear formatting</span>
            </div>
            <!-- Excluded Bing/AI integrations per specification -->
            <div class="menu-row" data-action="find">
              <span class="menu-row-label">Find</span>
              <span class="menu-row-shortcut">Ctrl+F</span>
            </div>
            <div class="menu-row" data-action="findNext">
              <span class="menu-row-label">Find next</span>
              <span class="menu-row-shortcut">F3</span>
            </div>
            <div class="menu-row" data-action="findPrevious">
              <span class="menu-row-label">Find previous</span>
              <span class="menu-row-shortcut">Shift+F3</span>
            </div>
            <div class="menu-row" data-action="replace">
              <span class="menu-row-label">Replace</span>
              <span class="menu-row-shortcut">Ctrl+H</span>
            </div>
            <div class="menu-row" data-action="goTo">
              <span class="menu-row-label">Go to</span>
              <span class="menu-row-shortcut">Ctrl+G</span>
            </div>
            <div class="menu-separator"></div>
            <div class="menu-row" data-action="selectAll">
              <span class="menu-row-label">Select all</span>
              <span class="menu-row-shortcut">Ctrl+A</span>
            </div>
            <div class="menu-row" data-action="timeDate">
              <span class="menu-row-label">Time/Date</span>
              <span class="menu-row-shortcut">F5</span>
            </div>
            <div class="menu-separator"></div>
            <div class="menu-row" data-action="openFontSettings">
              <span class="menu-row-label">Font</span>
            </div>
          </div>

          <div class="flyout-menu" id="flyout-view">
            <div class="menu-row submenu-container" id="menu-zoom-container">
              <span class="menu-row-label">Zoom</span>
              <span class="menu-submenu-arrow">${globalThis.__npTrace("46722:46740:PropertyAccessExpression", globalThis.__npTrace("46722:46727:Identifier", ICONS).chevronRight)}</span>
              <div class="submenu-flyout">
                <div class="menu-row" data-action="zoomIn">
                  <span class="menu-row-label">Zoom in</span>
                  <span class="menu-row-shortcut">Ctrl+Plus</span>
                </div>
                <div class="menu-row" data-action="zoomOut">
                  <span class="menu-row-label">Zoom out</span>
                  <span class="menu-row-shortcut">Ctrl+Minus</span>
                </div>
                <div class="menu-row" data-action="zoomReset">
                  <span class="menu-row-label">Restore default zoom</span>
                  <span class="menu-row-shortcut">Ctrl+0</span>
                </div>
              </div>
            </div>
            <div class="menu-row" data-action="toggleStatusBar">
              <div class="menu-row-left">
                <span class="menu-check-icon" id="check-status-bar">${globalThis.__npTrace("47679:47690:PropertyAccessExpression", globalThis.__npTrace("47679:47684:Identifier", ICONS).check)}</span>
                <span class="menu-row-label">Status bar</span>
              </div>
            </div>
            <div class="menu-row" data-action="toggleWordWrap">
              <div class="menu-row-left">
                <span class="menu-check-icon" id="check-word-wrap">${globalThis.__npTrace("47983:47994:PropertyAccessExpression", globalThis.__npTrace("47983:47988:Identifier", ICONS).check)}</span>
                <span class="menu-row-label">Word wrap</span>
              </div>
            </div>
            <div class="menu-row submenu-container">
              <span class="menu-row-label">Markdown</span>
              <span class="menu-submenu-arrow">${globalThis.__npTrace("48272:48290:PropertyAccessExpression", globalThis.__npTrace("48272:48277:Identifier", ICONS).chevronRight)}</span>
              <div class="submenu-flyout">
                <div class="menu-row" data-action="toggleMarkdownPreview">
                  <span class="menu-row-label">Preview Markdown</span>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <!-- Main Workspace Body -->
        <main class="powerpad-main-content">
          <div class="editor-view-container">
            <textarea
              class="editor-textarea ${globalThis.__npTrace("48787:48829:ConditionalExpression", globalThis.__npTrace("48787:48809:PropertyAccessExpression", globalThis.__npTrace("48787:48800:PropertyAccessExpression", globalThis.__npTrace("48787:48791:ThisKeyword", this).settings).wordWrap) ? globalThis.__npTrace("48812:48818:StringLiteral", 'wrap') : globalThis.__npTrace("48821:48829:StringLiteral", 'nowrap'))}"
              id="editor-area"
              spellcheck="${globalThis.__npTrace("48893:48917:PropertyAccessExpression", globalThis.__npTrace("48893:48906:PropertyAccessExpression", globalThis.__npTrace("48893:48897:ThisKeyword", this).settings).spellCheck)}"
              autocapitalize="off"
              autocomplete="off"
              autocorrect="off"
            ></textarea>
          </div>

          <!-- Floating Find & Replace Widget -->
          <div class="find-replace-flyout" id="find-replace-panel">
            <div class="find-row">
              <div class="find-input-wrap">
                <input type="text" class="find-input" id="find-query-input" placeholder="Find">
                <span class="match-count-badge" id="find-match-counter">0 of 0</span>
              </div>
              <button class="find-btn" id="find-btn-prev" title="Previous match (Shift+F3)">${globalThis.__npTrace("49571:49584:PropertyAccessExpression", globalThis.__npTrace("49571:49576:Identifier", ICONS).arrowUp)}</button>
              <button class="find-btn" id="find-btn-next" title="Next match (F3)">${globalThis.__npTrace("49680:49695:PropertyAccessExpression", globalThis.__npTrace("49680:49685:Identifier", ICONS).arrowDown)}</button>
              <button class="find-btn" id="find-btn-case" title="Match case">${globalThis.__npTrace("49786:49805:PropertyAccessExpression", globalThis.__npTrace("49786:49791:Identifier", ICONS).caseSensitive)}</button>
              <button class="find-btn active" id="find-btn-wrap" title="Wrap around">${globalThis.__npTrace("49904:49920:PropertyAccessExpression", globalThis.__npTrace("49904:49909:Identifier", ICONS).wrapAround)}</button>
              <button class="find-btn" id="find-btn-toggle-replace" title="Toggle replace">${globalThis.__npTrace("50025:50042:PropertyAccessExpression", globalThis.__npTrace("50025:50030:Identifier", ICONS).chevronDown)}</button>
              <button class="find-btn" id="find-btn-close" title="Close">${globalThis.__npTrace("50129:50140:PropertyAccessExpression", globalThis.__npTrace("50129:50134:Identifier", ICONS).close)}</button>
            </div>
            <div class="replace-row" id="replace-row-container" style="display: none;">
              <div class="find-input-wrap">
                <input type="text" class="find-input" id="replace-query-input" placeholder="Replace with">
              </div>
              <button class="text-action-btn" id="btn-do-replace">Replace</button>
              <button class="text-action-btn" id="btn-do-replace-all">Replace all</button>
            </div>
          </div>
        </main>

        <!-- Status Bar -->
        <footer class="powerpad-statusbar" id="powerpad-statusbar">
          <div class="statusbar-left">
            <div class="statusbar-item" id="sb-cursor-pos">Ln 1, Col 1</div>
            <div class="statusbar-divider"></div>
            <div class="statusbar-item" id="sb-char-count">0 characters</div>
          </div>
          <div class="statusbar-right">
            <div class="statusbar-item interactive" id="sb-doc-type">Plain text</div>
            <div class="statusbar-divider"></div>
            <div class="statusbar-item interactive" id="sb-zoom-level">100%</div>
            <div class="statusbar-divider"></div>
            <div class="statusbar-item interactive" id="sb-line-ending">Unix (LF)</div>
            <div class="statusbar-divider"></div>
            <div class="statusbar-item interactive" id="sb-encoding">UTF-8</div>
          </div>
        </footer>

        <!-- Settings View (Default Closed Accordions) -->
        <div class="powerpad-settings-view" id="settings-view">
          <header class="settings-titlebar">
            <button class="settings-back-btn" id="settings-btn-back" title="Back">${globalThis.__npTrace("51862:51872:PropertyAccessExpression", globalThis.__npTrace("51862:51867:Identifier", ICONS).back)}</button>
            <div class="settings-titlebar-name">
              <div class="powerpad-app-icon">${globalThis.__npTrace("51981:51990:PropertyAccessExpression", globalThis.__npTrace("51981:51986:Identifier", ICONS).app)}</div>
              <span>PowerPad</span>
            </div>
            <div class="window-controls">
              <button class="win-btn win-minimize">${globalThis.__npTrace("52152:52166:PropertyAccessExpression", globalThis.__npTrace("52152:52157:Identifier", ICONS).minimize)}</button>
              <button class="win-btn win-maximize">${globalThis.__npTrace("52231:52245:PropertyAccessExpression", globalThis.__npTrace("52231:52236:Identifier", ICONS).maximize)}</button>
              <button class="win-btn win-close" id="settings-win-close">${globalThis.__npTrace("52331:52342:PropertyAccessExpression", globalThis.__npTrace("52331:52336:Identifier", ICONS).close)}</button>
            </div>
          </header>

          <div class="settings-scroll-area">
            <div class="settings-layout-grid">
              <div class="settings-main-col">
                <h1 class="settings-page-title">Settings</h1>

                <!-- Appearance -->
                <div class="settings-section-header">Appearance</div>
                <div class="settings-card">
                  <div class="settings-card-header">
                    <div class="card-info-left">
                      <div class="card-icon">${globalThis.__npTrace("52907:52918:PropertyAccessExpression", globalThis.__npTrace("52907:52912:Identifier", ICONS).theme)}</div>
                      <div class="card-text-titles">
                        <div class="card-primary-title">App theme</div>
                        <div class="card-subtitle">Select which app theme to display</div>
                      </div>
                    </div>
                    <select class="fluent-select" id="setting-theme-select">
                      <option value="dark">Dark</option>
                      <option value="light">Light</option>
                      <option value="system">Use system setting</option>
                    </select>
                  </div>
                </div>

                <!-- Text Formatting -->
                <div class="settings-section-header">Text Formatting</div>

                <!-- Font Expandable Card (Default Closed) -->
                <div class="settings-card expandable" id="card-font-setting">
                  <div class="settings-card-header" id="header-font-setting">
                    <div class="card-info-left">
                      <div class="card-icon">${globalThis.__npTrace("53996:54006:PropertyAccessExpression", globalThis.__npTrace("53996:54001:Identifier", ICONS).font)}</div>
                      <div class="card-text-titles">
                        <div class="card-primary-title">Font</div>
                      </div>
                    </div>
                    <button class="accordion-toggle-btn" id="btn-font-accordion">${globalThis.__npTrace("54278:54295:PropertyAccessExpression", globalThis.__npTrace("54278:54283:Identifier", ICONS).chevronDown)}</button>
                  </div>
                  <div class="card-expand-content" id="font-expand-content">
                    <div class="font-row">
                      <span class="font-row-label">Family</span>
                      <select class="fluent-select" id="setting-font-family">
                        <option value="Consolas">Consolas</option>
                        <option value="Cascadia Code">Cascadia Code</option>
                        <option value="Segoe UI">Segoe UI</option>
                        <option value="Courier New">Courier New</option>
                      </select>
                    </div>
                    <div class="font-row">
                      <span class="font-row-label">Style</span>
                      <select class="fluent-select" id="setting-font-style">
                        <option value="Regular">Regular</option>
                        <option value="Bold">Bold</option>
                        <option value="Italic">Italic</option>
                        <option value="Bold Italic">Bold Italic</option>
                      </select>
                    </div>
                    <div class="font-row">
                      <span class="font-row-label">Size</span>
                      <select class="fluent-select" id="setting-font-size">
                        <option value="8">8</option>
                        <option value="9">9</option>
                        <option value="10">10</option>
                        <option value="11">11</option>
                        <option value="12">12</option>
                        <option value="14">14</option>
                        <option value="16">16</option>
                        <option value="18">18</option>
                        <option value="20">20</option>
                        <option value="24">24</option>
                        <option value="28">28</option>
                        <option value="36">36</option>
                      </select>
                    </div>
                    <div class="font-preview-box" id="font-sample-preview">
                      The sound of ocean waves calms my soul.
                    </div>
                  </div>
                </div>

                <!-- Word Wrap Toggle Card -->
                <div class="settings-card">
                  <div class="settings-card-header">
                    <div class="card-info-left">
                      <div class="card-icon">${globalThis.__npTrace("56839:56853:PropertyAccessExpression", globalThis.__npTrace("56839:56844:Identifier", ICONS).wordWrap)}</div>
                      <div class="card-text-titles">
                        <div class="card-primary-title">Word wrap</div>
                        <div class="card-subtitle">Fit text within window by default</div>
                      </div>
                    </div>
                    <div class="fluent-toggle-wrapper ${globalThis.__npTrace("57195:57229:ConditionalExpression", globalThis.__npTrace("57195:57217:PropertyAccessExpression", globalThis.__npTrace("57195:57208:PropertyAccessExpression", globalThis.__npTrace("57195:57199:ThisKeyword", this).settings).wordWrap) ? globalThis.__npTrace("57220:57224:StringLiteral", 'on') : globalThis.__npTrace("57227:57229:StringLiteral", ''))}" id="toggle-setting-wordwrap">
                      <div class="toggle-switch"><div class="toggle-knob"></div></div>
                      <span class="toggle-label">${globalThis.__npTrace("57402:57439:ConditionalExpression", globalThis.__npTrace("57402:57424:PropertyAccessExpression", globalThis.__npTrace("57402:57415:PropertyAccessExpression", globalThis.__npTrace("57402:57406:ThisKeyword", this).settings).wordWrap) ? globalThis.__npTrace("57427:57431:StringLiteral", 'On') : globalThis.__npTrace("57434:57439:StringLiteral", 'Off'))}</span>
                    </div>
                  </div>
                </div>

                <!-- Formatting Toggle Card -->
                <div class="settings-card">
                  <div class="settings-card-header">
                    <div class="card-info-left">
                      <div class="card-icon">${globalThis.__npTrace("57774:57790:PropertyAccessExpression", globalThis.__npTrace("57774:57779:Identifier", ICONS).formatting)}</div>
                      <div class="card-text-titles">
                        <div class="card-primary-title">Formatting</div>
                      </div>
                    </div>
                    <div class="fluent-toggle-wrapper ${globalThis.__npTrace("58041:58077:ConditionalExpression", globalThis.__npTrace("58041:58065:PropertyAccessExpression", globalThis.__npTrace("58041:58054:PropertyAccessExpression", globalThis.__npTrace("58041:58045:ThisKeyword", this).settings).formatting) ? globalThis.__npTrace("58068:58072:StringLiteral", 'on') : globalThis.__npTrace("58075:58077:StringLiteral", ''))}" id="toggle-setting-formatting">
                      <div class="toggle-switch"><div class="toggle-knob"></div></div>
                      <span class="toggle-label">${globalThis.__npTrace("58252:58291:ConditionalExpression", globalThis.__npTrace("58252:58276:PropertyAccessExpression", globalThis.__npTrace("58252:58265:PropertyAccessExpression", globalThis.__npTrace("58252:58256:ThisKeyword", this).settings).formatting) ? globalThis.__npTrace("58279:58283:StringLiteral", 'On') : globalThis.__npTrace("58286:58291:StringLiteral", 'Off'))}</span>
                    </div>
                  </div>
                </div>

                <!-- Opening PowerPad -->
                <div class="settings-section-header">Opening PowerPad</div>

                <!-- Opening Files Dropdown Card -->
                <div class="settings-card">
                  <div class="settings-card-header">
                    <div class="card-info-left">
                      <div class="card-icon">${globalThis.__npTrace("58753:58768:PropertyAccessExpression", globalThis.__npTrace("58753:58758:Identifier", ICONS).openFiles)}</div>
                      <div class="card-text-titles">
                        <div class="card-primary-title">Opening files</div>
                        <div class="card-subtitle">Choose where your files are opened</div>
                      </div>
                    </div>
                    <select class="fluent-select" id="setting-opening-files">
                      <option value="newTab">Open in a new tab</option>
                      <option value="newWindow">Open in a new window</option>
                    </select>
                  </div>
                </div>

                <!-- When PowerPad Starts Accordion Card (Default Closed) -->
                <div class="settings-card expandable" id="card-startup-setting">
                  <div class="settings-card-header" id="header-startup-setting">
                    <div class="card-info-left">
                      <div class="card-icon">${globalThis.__npTrace("59713:59726:PropertyAccessExpression", globalThis.__npTrace("59713:59718:Identifier", ICONS).tabsApp)}</div>
                      <div class="card-text-titles">
                        <div class="card-primary-title">When PowerPad starts</div>
                      </div>
                    </div>
                    <button class="accordion-toggle-btn" id="btn-startup-accordion">${globalThis.__npTrace("60017:60034:PropertyAccessExpression", globalThis.__npTrace("60017:60022:Identifier", ICONS).chevronDown)}</button>
                  </div>
                  <div class="card-expand-content">
                    <div class="fluent-radio-group">
                      <div class="fluent-radio-option ${globalThis.__npTrace("60235:60302:ConditionalExpression", globalThis.__npTrace("60235:60284:BinaryExpression", globalThis.__npTrace("60235:60262:PropertyAccessExpression", globalThis.__npTrace("60235:60248:PropertyAccessExpression", globalThis.__npTrace("60235:60239:ThisKeyword", this).settings).startupOption) === globalThis.__npTrace("60267:60284:StringLiteral", 'continueSession')) ? globalThis.__npTrace("60287:60297:StringLiteral", 'selected') : globalThis.__npTrace("60300:60302:StringLiteral", ''))}" data-value="continueSession" id="radio-startup-continue">
                        <div class="radio-circle"><div class="radio-dot"></div></div>
                        <span>Continue previous session</span>
                      </div>
                      <div class="fluent-radio-option ${globalThis.__npTrace("60601:60663:ConditionalExpression", globalThis.__npTrace("60601:60645:BinaryExpression", globalThis.__npTrace("60601:60628:PropertyAccessExpression", globalThis.__npTrace("60601:60614:PropertyAccessExpression", globalThis.__npTrace("60601:60605:ThisKeyword", this).settings).startupOption) === globalThis.__npTrace("60633:60645:StringLiteral", 'newSession')) ? globalThis.__npTrace("60648:60658:StringLiteral", 'selected') : globalThis.__npTrace("60661:60663:StringLiteral", ''))}" data-value="newSession" id="radio-startup-new">
                        <div class="radio-circle"><div class="radio-dot"></div></div>
                        <span>Start new session and discard unsaved changes</span>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Recent Files Toggle Card -->
                <div class="settings-card">
                  <div class="settings-card-header">
                    <div class="card-info-left">
                      <div class="card-icon">${globalThis.__npTrace("61243:61260:PropertyAccessExpression", globalThis.__npTrace("61243:61248:Identifier", ICONS).recentFiles)}</div>
                      <div class="card-text-titles">
                        <div class="card-primary-title">Recent Files</div>
                      </div>
                    </div>
                    <div class="fluent-toggle-wrapper ${globalThis.__npTrace("61513:61557:ConditionalExpression", globalThis.__npTrace("61513:61545:PropertyAccessExpression", globalThis.__npTrace("61513:61526:PropertyAccessExpression", globalThis.__npTrace("61513:61517:ThisKeyword", this).settings).recentFilesEnabled) ? globalThis.__npTrace("61548:61552:StringLiteral", 'on') : globalThis.__npTrace("61555:61557:StringLiteral", ''))}" id="toggle-setting-recent-files">
                      <div class="toggle-switch"><div class="toggle-knob"></div></div>
                      <span class="toggle-label">${globalThis.__npTrace("61734:61781:ConditionalExpression", globalThis.__npTrace("61734:61766:PropertyAccessExpression", globalThis.__npTrace("61734:61747:PropertyAccessExpression", globalThis.__npTrace("61734:61738:ThisKeyword", this).settings).recentFilesEnabled) ? globalThis.__npTrace("61769:61773:StringLiteral", 'On') : globalThis.__npTrace("61776:61781:StringLiteral", 'Off'))}</span>
                    </div>
                  </div>
                </div>

                <!-- Spelling -->
                <div class="settings-section-header">Spelling</div>
                <div class="settings-card">
                  <div class="settings-card-header">
                    <div class="card-info-left">
                      <div class="card-icon">${globalThis.__npTrace("62171:62187:PropertyAccessExpression", globalThis.__npTrace("62171:62176:Identifier", ICONS).spellCheck)}</div>
                      <div class="card-text-titles">
                        <div class="card-primary-title">Spell check</div>
                      </div>
                    </div>
                    <div class="fluent-toggle-wrapper ${globalThis.__npTrace("62439:62475:ConditionalExpression", globalThis.__npTrace("62439:62463:PropertyAccessExpression", globalThis.__npTrace("62439:62452:PropertyAccessExpression", globalThis.__npTrace("62439:62443:ThisKeyword", this).settings).spellCheck) ? globalThis.__npTrace("62466:62470:StringLiteral", 'on') : globalThis.__npTrace("62473:62475:StringLiteral", ''))}" id="toggle-setting-spellcheck">
                      <div class="toggle-switch"><div class="toggle-knob"></div></div>
                      <span class="toggle-label">${globalThis.__npTrace("62650:62689:ConditionalExpression", globalThis.__npTrace("62650:62674:PropertyAccessExpression", globalThis.__npTrace("62650:62663:PropertyAccessExpression", globalThis.__npTrace("62650:62654:ThisKeyword", this).settings).spellCheck) ? globalThis.__npTrace("62677:62681:StringLiteral", 'On') : globalThis.__npTrace("62684:62689:StringLiteral", 'Off'))}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- About Side Column -->
              <div class="settings-side-col">
                <div class="about-header">About this app</div>
                <div class="about-app-name">Windows PowerPad 11.2606.15.0</div>
                <div class="about-copyright">&copy; 2026 Microsoft. All rights reserved.</div>

                <div class="about-links">
                  <a class="about-link" href="https://www.microsoft.com/useterms" target="_blank" rel="noopener">Microsoft Software License Terms</a>
                  <a class="about-link" href="https://www.microsoft.com/servicesagreement" target="_blank" rel="noopener">Microsoft Services Agreement</a>
                  <a class="about-link" href="https://privacy.microsoft.com" target="_blank" rel="noopener">Microsoft Privacy Statement</a>
                  <a class="about-link" href="#acknowledgments" id="link-third-party">Third-Party Software Acknowledgments</a>
                </div>

                <div class="about-buttons">
                  <button class="fluent-btn" id="btn-send-feedback">Send feedback</button>
                  <button class="fluent-btn" id="btn-help">Help</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Semantic Fluent Modal Dialog Container -->
        <div class="modal-overlay" id="powerpad-modal">
          <div class="fluent-dialog" id="fluent-dialog-box">
            <div class="dialog-title" id="dialog-title-text">PowerPad</div>
            <div class="dialog-message" id="dialog-message-text">Do you want to save changes?</div>
            <div id="dialog-custom-body"></div>
            <div class="dialog-buttons" id="dialog-btn-container"></div>
          </div>
        </div>

        <!-- Hidden File Input for Native File System Compatibility -->
        <input type="file" id="hidden-file-input" style="display: none;" />
      `));
            // Cache elements
            globalThis.__npTrace("64797:67541:BinaryExpression", globalThis.__npTrace("64797:64801:ThisKeyword", this).dom = globalThis.__npTrace("64808:67541:AsExpression", globalThis.__npTrace("64808:67530:ObjectLiteralExpression", {
                editor: globalThis.__npTrace("64827:64888:AsExpression", globalThis.__npTrace("64827:64865:CallExpression", globalThis.__npTrace("64827:64835:Identifier", document).getElementById(globalThis.__npTrace("64851:64864:StringLiteral", 'editor-area')))),
                tabsContainer: globalThis.__npTrace("64914:64955:CallExpression", globalThis.__npTrace("64914:64922:Identifier", document).getElementById(globalThis.__npTrace("64938:64954:StringLiteral", 'tabs-container'))),
                btnAddTab: globalThis.__npTrace("64977:65015:CallExpression", globalThis.__npTrace("64977:64985:Identifier", document).getElementById(globalThis.__npTrace("65001:65014:StringLiteral", 'btn-add-tab'))),
                flyoutFile: globalThis.__npTrace("65038:65076:CallExpression", globalThis.__npTrace("65038:65046:Identifier", document).getElementById(globalThis.__npTrace("65062:65075:StringLiteral", 'flyout-file'))),
                flyoutEdit: globalThis.__npTrace("65099:65137:CallExpression", globalThis.__npTrace("65099:65107:Identifier", document).getElementById(globalThis.__npTrace("65123:65136:StringLiteral", 'flyout-edit'))),
                flyoutView: globalThis.__npTrace("65160:65198:CallExpression", globalThis.__npTrace("65160:65168:Identifier", document).getElementById(globalThis.__npTrace("65184:65197:StringLiteral", 'flyout-view'))),
                menuBtnFile: globalThis.__npTrace("65222:65262:CallExpression", globalThis.__npTrace("65222:65230:Identifier", document).getElementById(globalThis.__npTrace("65246:65261:StringLiteral", 'menu-btn-file'))),
                menuBtnEdit: globalThis.__npTrace("65286:65326:CallExpression", globalThis.__npTrace("65286:65294:Identifier", document).getElementById(globalThis.__npTrace("65310:65325:StringLiteral", 'menu-btn-edit'))),
                menuBtnView: globalThis.__npTrace("65350:65390:CallExpression", globalThis.__npTrace("65350:65358:Identifier", document).getElementById(globalThis.__npTrace("65374:65389:StringLiteral", 'menu-btn-view'))),
                btnSettingsToggle: globalThis.__npTrace("65420:65466:CallExpression", globalThis.__npTrace("65420:65428:Identifier", document).getElementById(globalThis.__npTrace("65444:65465:StringLiteral", 'btn-settings-toggle'))),
                settingsView: globalThis.__npTrace("65491:65531:CallExpression", globalThis.__npTrace("65491:65499:Identifier", document).getElementById(globalThis.__npTrace("65515:65530:StringLiteral", 'settings-view'))),
                settingsBtnBack: globalThis.__npTrace("65559:65603:CallExpression", globalThis.__npTrace("65559:65567:Identifier", document).getElementById(globalThis.__npTrace("65583:65602:StringLiteral", 'settings-btn-back'))),
                statusBar: globalThis.__npTrace("65625:65670:CallExpression", globalThis.__npTrace("65625:65633:Identifier", document).getElementById(globalThis.__npTrace("65649:65669:StringLiteral", 'powerpad-statusbar'))),
                sbCursorPos: globalThis.__npTrace("65694:65734:CallExpression", globalThis.__npTrace("65694:65702:Identifier", document).getElementById(globalThis.__npTrace("65718:65733:StringLiteral", 'sb-cursor-pos'))),
                sbCharCount: globalThis.__npTrace("65758:65798:CallExpression", globalThis.__npTrace("65758:65766:Identifier", document).getElementById(globalThis.__npTrace("65782:65797:StringLiteral", 'sb-char-count'))),
                sbDocType: globalThis.__npTrace("65820:65858:CallExpression", globalThis.__npTrace("65820:65828:Identifier", document).getElementById(globalThis.__npTrace("65844:65857:StringLiteral", 'sb-doc-type'))),
                sbZoomLevel: globalThis.__npTrace("65882:65922:CallExpression", globalThis.__npTrace("65882:65890:Identifier", document).getElementById(globalThis.__npTrace("65906:65921:StringLiteral", 'sb-zoom-level'))),
                sbLineEnding: globalThis.__npTrace("65947:65988:CallExpression", globalThis.__npTrace("65947:65955:Identifier", document).getElementById(globalThis.__npTrace("65971:65987:StringLiteral", 'sb-line-ending'))),
                sbEncoding: globalThis.__npTrace("66011:66049:CallExpression", globalThis.__npTrace("66011:66019:Identifier", document).getElementById(globalThis.__npTrace("66035:66048:StringLiteral", 'sb-encoding'))),
                checkStatusBar: globalThis.__npTrace("66076:66119:CallExpression", globalThis.__npTrace("66076:66084:Identifier", document).getElementById(globalThis.__npTrace("66100:66118:StringLiteral", 'check-status-bar'))),
                checkWordWrap: globalThis.__npTrace("66145:66187:CallExpression", globalThis.__npTrace("66145:66153:Identifier", document).getElementById(globalThis.__npTrace("66169:66186:StringLiteral", 'check-word-wrap'))),
                findReplacePanel: globalThis.__npTrace("66216:66261:CallExpression", globalThis.__npTrace("66216:66224:Identifier", document).getElementById(globalThis.__npTrace("66240:66260:StringLiteral", 'find-replace-panel'))),
                findQueryInput: globalThis.__npTrace("66288:66331:CallExpression", globalThis.__npTrace("66288:66296:Identifier", document).getElementById(globalThis.__npTrace("66312:66330:StringLiteral", 'find-query-input'))),
                replaceQueryInput: globalThis.__npTrace("66361:66407:CallExpression", globalThis.__npTrace("66361:66369:Identifier", document).getElementById(globalThis.__npTrace("66385:66406:StringLiteral", 'replace-query-input'))),
                replaceRow: globalThis.__npTrace("66430:66478:CallExpression", globalThis.__npTrace("66430:66438:Identifier", document).getElementById(globalThis.__npTrace("66454:66477:StringLiteral", 'replace-row-container'))),
                findMatchCounter: globalThis.__npTrace("66507:66552:CallExpression", globalThis.__npTrace("66507:66515:Identifier", document).getElementById(globalThis.__npTrace("66531:66551:StringLiteral", 'find-match-counter'))),
                findBtnPrev: globalThis.__npTrace("66576:66616:CallExpression", globalThis.__npTrace("66576:66584:Identifier", document).getElementById(globalThis.__npTrace("66600:66615:StringLiteral", 'find-btn-prev'))),
                findBtnNext: globalThis.__npTrace("66640:66680:CallExpression", globalThis.__npTrace("66640:66648:Identifier", document).getElementById(globalThis.__npTrace("66664:66679:StringLiteral", 'find-btn-next'))),
                findBtnCase: globalThis.__npTrace("66704:66744:CallExpression", globalThis.__npTrace("66704:66712:Identifier", document).getElementById(globalThis.__npTrace("66728:66743:StringLiteral", 'find-btn-case'))),
                findBtnWrap: globalThis.__npTrace("66768:66808:CallExpression", globalThis.__npTrace("66768:66776:Identifier", document).getElementById(globalThis.__npTrace("66792:66807:StringLiteral", 'find-btn-wrap'))),
                findBtnToggleReplace: globalThis.__npTrace("66841:66891:CallExpression", globalThis.__npTrace("66841:66849:Identifier", document).getElementById(globalThis.__npTrace("66865:66890:StringLiteral", 'find-btn-toggle-replace'))),
                findBtnClose: globalThis.__npTrace("66916:66957:CallExpression", globalThis.__npTrace("66916:66924:Identifier", document).getElementById(globalThis.__npTrace("66940:66956:StringLiteral", 'find-btn-close'))),
                btnDoReplace: globalThis.__npTrace("66982:67023:CallExpression", globalThis.__npTrace("66982:66990:Identifier", document).getElementById(globalThis.__npTrace("67006:67022:StringLiteral", 'btn-do-replace'))),
                btnDoReplaceAll: globalThis.__npTrace("67051:67096:CallExpression", globalThis.__npTrace("67051:67059:Identifier", document).getElementById(globalThis.__npTrace("67075:67095:StringLiteral", 'btn-do-replace-all'))),
                modalOverlay: globalThis.__npTrace("67121:67162:CallExpression", globalThis.__npTrace("67121:67129:Identifier", document).getElementById(globalThis.__npTrace("67145:67161:StringLiteral", 'powerpad-modal'))),
                dialogTitle: globalThis.__npTrace("67186:67230:CallExpression", globalThis.__npTrace("67186:67194:Identifier", document).getElementById(globalThis.__npTrace("67210:67229:StringLiteral", 'dialog-title-text'))),
                dialogMessage: globalThis.__npTrace("67256:67302:CallExpression", globalThis.__npTrace("67256:67264:Identifier", document).getElementById(globalThis.__npTrace("67280:67301:StringLiteral", 'dialog-message-text'))),
                dialogCustomBody: globalThis.__npTrace("67331:67376:CallExpression", globalThis.__npTrace("67331:67339:Identifier", document).getElementById(globalThis.__npTrace("67355:67375:StringLiteral", 'dialog-custom-body'))),
                dialogButtons: globalThis.__npTrace("67402:67449:CallExpression", globalThis.__npTrace("67402:67410:Identifier", document).getElementById(globalThis.__npTrace("67426:67448:StringLiteral", 'dialog-btn-container'))),
                hiddenFileInput: globalThis.__npTrace("67477:67521:CallExpression", globalThis.__npTrace("67477:67485:Identifier", document).getElementById(globalThis.__npTrace("67501:67520:StringLiteral", 'hidden-file-input')))
            })));
            globalThis.__npTrace("67552:67573:CallExpression", globalThis.__npTrace("67552:67556:ThisKeyword", this).syncSettingsUI());
        }
        // --- Tab Management ---
        getActiveTab() {
            return globalThis.__npTrace("67651:67705:BinaryExpression", globalThis.__npTrace("67651:67697:CallExpression", globalThis.__npTrace("67651:67660:PropertyAccessExpression", globalThis.__npTrace("67651:67655:ThisKeyword", this).tabs).find(t => globalThis.__npTrace("67671:67696:BinaryExpression", globalThis.__npTrace("67671:67675:PropertyAccessExpression", globalThis.__npTrace("67671:67672:Identifier", t).id) === globalThis.__npTrace("67680:67696:PropertyAccessExpression", globalThis.__npTrace("67680:67684:ThisKeyword", this).activeTabId)))) || globalThis.__npTrace("67701:67705:NullKeyword", null));
        }
        renderTabs() {
            globalThis.__npTrace("67743:67780:BinaryExpression", globalThis.__npTrace("67743:67765:PropertyAccessExpression", globalThis.__npTrace("67743:67751:PropertyAccessExpression", globalThis.__npTrace("67743:67747:ThisKeyword", this).dom).tabsContainer).innerHTML = globalThis.__npTrace("67778:67780:StringLiteral", ''));
            globalThis.__npTrace("67789:68775:CallExpression", globalThis.__npTrace("67789:67798:PropertyAccessExpression", globalThis.__npTrace("67789:67793:ThisKeyword", this).tabs).forEach(tab => {
                const tabEl = globalThis.__npTrace("67839:67868:CallExpression", globalThis.__npTrace("67839:67847:Identifier", document).createElement(globalThis.__npTrace("67862:67867:StringLiteral", 'div')));
                globalThis.__npTrace("67879:67993:BinaryExpression", globalThis.__npTrace("67879:67884:Identifier", tabEl).className = globalThis.__npTrace("67897:67993:TemplateExpression", `powerpad-tab ${globalThis.__npTrace("67913:67956:ConditionalExpression", globalThis.__npTrace("67913:67940:BinaryExpression", globalThis.__npTrace("67913:67919:PropertyAccessExpression", globalThis.__npTrace("67913:67916:Identifier", tab).id) === globalThis.__npTrace("67924:67940:PropertyAccessExpression", globalThis.__npTrace("67924:67928:ThisKeyword", this).activeTabId)) ? globalThis.__npTrace("67943:67951:StringLiteral", 'active') : globalThis.__npTrace("67954:67956:StringLiteral", ''))} ${globalThis.__npTrace("67960:67991:ConditionalExpression", globalThis.__npTrace("67960:67974:PropertyAccessExpression", globalThis.__npTrace("67960:67963:Identifier", tab).isModified) ? globalThis.__npTrace("67977:67986:StringLiteral", 'unsaved') : globalThis.__npTrace("67989:67991:StringLiteral", ''))}`));
                globalThis.__npTrace("68004:68040:BinaryExpression", globalThis.__npTrace("68004:68017:PropertyAccessExpression", globalThis.__npTrace("68004:68009:Identifier", tabEl).dataset).tabId = globalThis.__npTrace("68026:68040:CallExpression", String(globalThis.__npTrace("68033:68039:PropertyAccessExpression", globalThis.__npTrace("68033:68036:Identifier", tab).id))));
                globalThis.__npTrace("68051:68090:BinaryExpression", globalThis.__npTrace("68051:68056:Identifier", tabEl).title = globalThis.__npTrace("68065:68090:BinaryExpression", globalThis.__npTrace("68065:68077:PropertyAccessExpression", globalThis.__npTrace("68065:68068:Identifier", tab).filePath) || globalThis.__npTrace("68081:68090:PropertyAccessExpression", globalThis.__npTrace("68081:68084:Identifier", tab).title)));
                globalThis.__npTrace("68103:68433:BinaryExpression", globalThis.__npTrace("68103:68108:Identifier", tabEl).innerHTML = globalThis.__npTrace("68121:68433:TemplateExpression", `
          <span class="tab-title">${globalThis.__npTrace("68160:68186:CallExpression", globalThis.__npTrace("68160:68164:ThisKeyword", this).escapeHTML(globalThis.__npTrace("68176:68185:PropertyAccessExpression", globalThis.__npTrace("68176:68179:Identifier", tab).title)))}</span>
          <div class="tab-indicator-container">
            <span class="tab-dot" title="Unsaved changes"></span>
            <button class="tab-close-btn" title="Close tab (Ctrl+W)">${globalThis.__npTrace("68383:68394:PropertyAccessExpression", globalThis.__npTrace("68383:68388:Identifier", ICONS).close)}</button>
          </div>
        `));
                globalThis.__npTrace("68446:68710:CallExpression", globalThis.__npTrace("68446:68451:Identifier", tabEl).addEventListener(globalThis.__npTrace("68469:68476:StringLiteral", 'click'), (e) => {
                    if (globalThis.__npTrace("68502:68549:CallExpression", globalThis.__npTrace("68502:68523:ParenthesizedExpression", (globalThis.__npTrace("68503:68522:AsExpression", globalThis.__npTrace("68503:68511:PropertyAccessExpression", globalThis.__npTrace("68503:68504:Identifier", e).target)))).closest(globalThis.__npTrace("68532:68548:StringLiteral", '.tab-close-btn')))) {
                        globalThis.__npTrace("68566:68585:CallExpression", globalThis.__npTrace("68566:68567:Identifier", e).stopPropagation());
                        globalThis.__npTrace("68600:68627:CallExpression", globalThis.__npTrace("68600:68604:ThisKeyword", this).promptCloseTab(globalThis.__npTrace("68620:68626:PropertyAccessExpression", globalThis.__npTrace("68620:68623:Identifier", tab).id)));
                    }
                    else {
                        globalThis.__npTrace("68662:68684:CallExpression", globalThis.__npTrace("68662:68666:ThisKeyword", this).switchTab(globalThis.__npTrace("68677:68683:PropertyAccessExpression", globalThis.__npTrace("68677:68680:Identifier", tab).id)));
                    }
                }));
                globalThis.__npTrace("68723:68764:CallExpression", globalThis.__npTrace("68723:68745:PropertyAccessExpression", globalThis.__npTrace("68723:68731:PropertyAccessExpression", globalThis.__npTrace("68723:68727:ThisKeyword", this).dom).tabsContainer).appendChild(globalThis.__npTrace("68758:68763:Identifier", tabEl)));
            }));
        }
        createNewTab(title = globalThis.__npTrace("68820:68830:StringLiteral", 'Untitled'), content = globalThis.__npTrace("68850:68852:StringLiteral", ''), filePath = globalThis.__npTrace("68880:68884:NullKeyword", null), isMarkdown = globalThis.__npTrace("68899:68904:FalseKeyword", false)) {
            const newTab = globalThis.__npTrace("68930:69265:ObjectLiteralExpression", {
                id: globalThis.__npTrace("68945:68961:PostfixUnaryExpression", globalThis.__npTrace("68945:68949:ThisKeyword", this).nextTabId++),
                title: globalThis.__npTrace("68979:68984:Identifier", title),
                content: globalThis.__npTrace("69004:69011:Identifier", content),
                isModified: globalThis.__npTrace("69034:69039:FalseKeyword", false),
                filePath: globalThis.__npTrace("69060:69068:Identifier", filePath),
                encoding: globalThis.__npTrace("69089:69096:StringLiteral", 'UTF-8'),
                lineEnding: globalThis.__npTrace("69119:69176:ConditionalExpression", globalThis.__npTrace("69119:69143:CallExpression", globalThis.__npTrace("69119:69126:Identifier", content).includes(globalThis.__npTrace("69136:69142:StringLiteral", '\r\n'))) ? globalThis.__npTrace("69146:69162:StringLiteral", 'Windows (CRLF)') : globalThis.__npTrace("69165:69176:StringLiteral", 'Unix (LF)')),
                cursorLine: globalThis.__npTrace("69199:69200:FirstLiteralToken", 1),
                cursorCol: globalThis.__npTrace("69222:69223:FirstLiteralToken", 1),
                isMarkdown: globalThis.__npTrace("69246:69256:Identifier", isMarkdown)
            });
            globalThis.__npTrace("69274:69296:CallExpression", globalThis.__npTrace("69274:69283:PropertyAccessExpression", globalThis.__npTrace("69274:69278:ThisKeyword", this).tabs).push(globalThis.__npTrace("69289:69295:Identifier", newTab)));
            globalThis.__npTrace("69305:69330:CallExpression", globalThis.__npTrace("69305:69309:ThisKeyword", this).switchTab(globalThis.__npTrace("69320:69329:PropertyAccessExpression", globalThis.__npTrace("69320:69326:Identifier", newTab).id)));
            globalThis.__npTrace("69339:69357:CallExpression", globalThis.__npTrace("69339:69343:ThisKeyword", this).saveSession());
        }
        switchTab(tabId) {
            if (globalThis.__npTrace("69411:69427:PropertyAccessExpression", globalThis.__npTrace("69411:69415:ThisKeyword", this).activeTabId)) {
                const prevTab = globalThis.__npTrace("69456:69475:CallExpression", globalThis.__npTrace("69456:69460:ThisKeyword", this).getActiveTab());
                if (globalThis.__npTrace("69490:69497:Identifier", prevTab)) {
                    globalThis.__npTrace("69512:69551:BinaryExpression", globalThis.__npTrace("69512:69519:Identifier", prevTab).content = globalThis.__npTrace("69530:69551:PropertyAccessExpression", globalThis.__npTrace("69530:69545:PropertyAccessExpression", globalThis.__npTrace("69530:69538:PropertyAccessExpression", globalThis.__npTrace("69530:69534:ThisKeyword", this).dom).editor).value));
                    globalThis.__npTrace("69564:69619:BinaryExpression", globalThis.__npTrace("69564:69571:Identifier", prevTab).cursorLine = globalThis.__npTrace("69585:69619:PropertyAccessExpression", globalThis.__npTrace("69585:69614:CallExpression", globalThis.__npTrace("69585:69589:ThisKeyword", this).calculateCursorLineCol()).line));
                    globalThis.__npTrace("69632:69685:BinaryExpression", globalThis.__npTrace("69632:69639:Identifier", prevTab).cursorCol = globalThis.__npTrace("69652:69685:PropertyAccessExpression", globalThis.__npTrace("69652:69681:CallExpression", globalThis.__npTrace("69652:69656:ThisKeyword", this).calculateCursorLineCol()).col));
                }
            }
            globalThis.__npTrace("69716:69740:BinaryExpression", globalThis.__npTrace("69716:69720:ThisKeyword", this).activeTabId = globalThis.__npTrace("69735:69740:Identifier", tabId));
            const curTab = globalThis.__npTrace("69764:69783:CallExpression", globalThis.__npTrace("69764:69768:ThisKeyword", this).getActiveTab());
            if (globalThis.__npTrace("69796:69802:Identifier", curTab)) {
                globalThis.__npTrace("69815:69853:BinaryExpression", globalThis.__npTrace("69815:69830:PropertyAccessExpression", globalThis.__npTrace("69815:69823:PropertyAccessExpression", globalThis.__npTrace("69815:69819:ThisKeyword", this).dom).editor).value = globalThis.__npTrace("69839:69853:PropertyAccessExpression", globalThis.__npTrace("69839:69845:Identifier", curTab).content));
            }
            globalThis.__npTrace("69871:69888:CallExpression", globalThis.__npTrace("69871:69875:ThisKeyword", this).renderTabs());
            globalThis.__npTrace("69897:69919:CallExpression", globalThis.__npTrace("69897:69901:ThisKeyword", this).updateStatusBar());
            globalThis.__npTrace("69928:69951:CallExpression", globalThis.__npTrace("69928:69943:PropertyAccessExpression", globalThis.__npTrace("69928:69936:PropertyAccessExpression", globalThis.__npTrace("69928:69932:ThisKeyword", this).dom).editor).focus());
            globalThis.__npTrace("69960:69978:CallExpression", globalThis.__npTrace("69960:69964:ThisKeyword", this).saveSession());
        }
        promptCloseTab(tabId) {
            const tab = globalThis.__npTrace("70045:70080:CallExpression", globalThis.__npTrace("70045:70054:PropertyAccessExpression", globalThis.__npTrace("70045:70049:ThisKeyword", this).tabs).find(t => globalThis.__npTrace("70065:70079:BinaryExpression", globalThis.__npTrace("70065:70069:PropertyAccessExpression", globalThis.__npTrace("70065:70066:Identifier", t).id) === globalThis.__npTrace("70074:70079:Identifier", tabId))));
            if (globalThis.__npTrace("70093:70097:PrefixUnaryExpression", !globalThis.__npTrace("70094:70097:Identifier", tab)))
                return;
            if (globalThis.__npTrace("70120:70134:PropertyAccessExpression", globalThis.__npTrace("70120:70123:Identifier", tab).isModified)) {
                globalThis.__npTrace("70147:70611:CallExpression", globalThis.__npTrace("70147:70151:ThisKeyword", this).showModal(globalThis.__npTrace("70162:70610:ObjectLiteralExpression", {
                    title: globalThis.__npTrace("70182:70192:StringLiteral", 'PowerPad'),
                    message: globalThis.__npTrace("70214:70260:TemplateExpression", `Do you want to save changes to ${globalThis.__npTrace("70248:70257:PropertyAccessExpression", globalThis.__npTrace("70248:70251:Identifier", tab).title)}?`),
                    buttons: globalThis.__npTrace("70282:70599:ArrayLiteralExpression", [
                        globalThis.__npTrace("70297:70462:ObjectLiteralExpression", { text: globalThis.__npTrace("70305:70311:StringLiteral", 'Save'), primary: globalThis.__npTrace("70322:70326:TrueKeyword", true), action: async () => {
                                await globalThis.__npTrace("70373:70390:CallExpression", globalThis.__npTrace("70373:70377:ThisKeyword", this).saveTab(globalThis.__npTrace("70386:70389:Identifier", tab)));
                                globalThis.__npTrace("70409:70429:CallExpression", globalThis.__npTrace("70409:70413:ThisKeyword", this).closeTab(globalThis.__npTrace("70423:70428:Identifier", tabId)));
                            }
                        }),
                        globalThis.__npTrace("70477:70535:ObjectLiteralExpression", { text: globalThis.__npTrace("70485:70497:StringLiteral", "Don't Save"), action: () => globalThis.__npTrace("70513:70533:CallExpression", globalThis.__npTrace("70513:70517:ThisKeyword", this).closeTab(globalThis.__npTrace("70527:70532:Identifier", tabId))) }),
                        globalThis.__npTrace("70550:70586:ObjectLiteralExpression", { text: globalThis.__npTrace("70558:70566:StringLiteral", 'Cancel'), action: () => { } })
                    ])
                })));
            }
            else {
                globalThis.__npTrace("70638:70658:CallExpression", globalThis.__npTrace("70638:70642:ThisKeyword", this).closeTab(globalThis.__npTrace("70652:70657:Identifier", tabId)));
            }
        }
        closeTab(tabId) {
            const idx = globalThis.__npTrace("70728:70768:CallExpression", globalThis.__npTrace("70728:70737:PropertyAccessExpression", globalThis.__npTrace("70728:70732:ThisKeyword", this).tabs).findIndex(t => globalThis.__npTrace("70753:70767:BinaryExpression", globalThis.__npTrace("70753:70757:PropertyAccessExpression", globalThis.__npTrace("70753:70754:Identifier", t).id) === globalThis.__npTrace("70762:70767:Identifier", tabId))));
            if (globalThis.__npTrace("70781:70791:BinaryExpression", globalThis.__npTrace("70781:70784:Identifier", idx) === globalThis.__npTrace("70789:70791:PrefixUnaryExpression", -globalThis.__npTrace("70790:70791:FirstLiteralToken", 1))))
                return;
            globalThis.__npTrace("70810:70834:CallExpression", globalThis.__npTrace("70810:70819:PropertyAccessExpression", globalThis.__npTrace("70810:70814:ThisKeyword", this).tabs).splice(globalThis.__npTrace("70827:70830:Identifier", idx), globalThis.__npTrace("70832:70833:FirstLiteralToken", 1)));
            if (globalThis.__npTrace("70847:70869:BinaryExpression", globalThis.__npTrace("70847:70863:PropertyAccessExpression", globalThis.__npTrace("70847:70856:PropertyAccessExpression", globalThis.__npTrace("70847:70851:ThisKeyword", this).tabs).length) === globalThis.__npTrace("70868:70869:FirstLiteralToken", 0))) {
                globalThis.__npTrace("70882:70915:CallExpression", globalThis.__npTrace("70882:70886:ThisKeyword", this).createNewTab(globalThis.__npTrace("70900:70910:StringLiteral", 'Untitled'), globalThis.__npTrace("70912:70914:StringLiteral", '')));
            }
            else if (globalThis.__npTrace("70935:70961:BinaryExpression", globalThis.__npTrace("70935:70951:PropertyAccessExpression", globalThis.__npTrace("70935:70939:ThisKeyword", this).activeTabId) === globalThis.__npTrace("70956:70961:Identifier", tabId))) {
                const newIdx = globalThis.__npTrace("70989:71009:CallExpression", globalThis.__npTrace("70989:70993:Identifier", Math).max(globalThis.__npTrace("70998:70999:FirstLiteralToken", 0), globalThis.__npTrace("71001:71008:BinaryExpression", globalThis.__npTrace("71001:71004:Identifier", idx) - globalThis.__npTrace("71007:71008:FirstLiteralToken", 1))));
                globalThis.__npTrace("71020:71056:CallExpression", globalThis.__npTrace("71020:71024:ThisKeyword", this).switchTab(globalThis.__npTrace("71035:71055:PropertyAccessExpression", globalThis.__npTrace("71035:71052:ElementAccessExpression", globalThis.__npTrace("71035:71044:PropertyAccessExpression", globalThis.__npTrace("71035:71039:ThisKeyword", this).tabs)[globalThis.__npTrace("71045:71051:Identifier", newIdx)]).id)));
            }
            else {
                globalThis.__npTrace("71083:71100:CallExpression", globalThis.__npTrace("71083:71087:ThisKeyword", this).renderTabs());
            }
            globalThis.__npTrace("71118:71136:CallExpression", globalThis.__npTrace("71118:71122:ThisKeyword", this).saveSession());
        }
        // --- File Operations ---
        async openFileDialog() {
            if (globalThis.__npTrace("71220:71245:PropertyAccessExpression", globalThis.__npTrace("71220:71226:Identifier", window).showOpenFilePicker)) {
                try {
                    const [fileHandle] = await globalThis.__npTrace("71302:71661:CallExpression", globalThis.__npTrace("71302:71308:Identifier", window).showOpenFilePicker(globalThis.__npTrace("71328:71660:ObjectLiteralExpression", {
                        types: globalThis.__npTrace("71350:71617:ArrayLiteralExpression", [
                            globalThis.__npTrace("71367:71602:ObjectLiteralExpression", {
                                description: globalThis.__npTrace("71399:71411:StringLiteral", 'Text Files'),
                                accept: globalThis.__npTrace("71438:71585:ObjectLiteralExpression", {
                                    'text/*': globalThis.__npTrace("71469:71566:ArrayLiteralExpression", [globalThis.__npTrace("71470:71476:StringLiteral", '.txt'), globalThis.__npTrace("71478:71483:StringLiteral", '.md'), globalThis.__npTrace("71485:71492:StringLiteral", '.json'), globalThis.__npTrace("71494:71499:StringLiteral", '.js'), globalThis.__npTrace("71501:71508:StringLiteral", '.html'), globalThis.__npTrace("71510:71516:StringLiteral", '.css'), globalThis.__npTrace("71518:71524:StringLiteral", '.xml'), globalThis.__npTrace("71526:71531:StringLiteral", '.py'), globalThis.__npTrace("71533:71545:StringLiteral", '.gitignore'), globalThis.__npTrace("71547:71551:StringLiteral", '.c'), globalThis.__npTrace("71553:71559:StringLiteral", '.cpp'), globalThis.__npTrace("71561:71565:StringLiteral", '.h')])
                                })
                            })
                        ]),
                        multiple: globalThis.__npTrace("71642:71647:FalseKeyword", false)
                    })));
                    const file = await globalThis.__npTrace("71693:71713:CallExpression", globalThis.__npTrace("71693:71703:Identifier", fileHandle).getFile());
                    const content = await globalThis.__npTrace("71748:71759:CallExpression", globalThis.__npTrace("71748:71752:Identifier", file).text());
                    globalThis.__npTrace("71772:71820:CallExpression", globalThis.__npTrace("71772:71776:ThisKeyword", this).createNewTab(globalThis.__npTrace("71790:71799:PropertyAccessExpression", globalThis.__npTrace("71790:71794:Identifier", file).name), globalThis.__npTrace("71801:71808:Identifier", content), globalThis.__npTrace("71810:71819:PropertyAccessExpression", globalThis.__npTrace("71810:71814:Identifier", file).name)));
                    return;
                }
                catch (err) {
                    if (globalThis.__npTrace("71881:71924:BinaryExpression", globalThis.__npTrace("71881:71907:PropertyAccessExpression", globalThis.__npTrace("71881:71902:ParenthesizedExpression", (globalThis.__npTrace("71882:71901:AsExpression", globalThis.__npTrace("71882:71885:Identifier", err)))).name) === globalThis.__npTrace("71912:71924:StringLiteral", 'AbortError')))
                        return;
                }
            }
            // Fallback: standard input[type=file]
            globalThis.__npTrace("72009:72424:BinaryExpression", globalThis.__npTrace("72009:72033:PropertyAccessExpression", globalThis.__npTrace("72009:72017:PropertyAccessExpression", globalThis.__npTrace("72009:72013:ThisKeyword", this).dom).hiddenFileInput).onchange = (e) => {
                const file = globalThis.__npTrace("72083:72124:ElementAccessExpression", globalThis.__npTrace("72083:72119:PropertyAccessExpression", globalThis.__npTrace("72083:72113:ParenthesizedExpression", (globalThis.__npTrace("72084:72112:AsExpression", globalThis.__npTrace("72084:72092:PropertyAccessExpression", globalThis.__npTrace("72084:72085:Identifier", e).target)))).files)?.[globalThis.__npTrace("72122:72123:FirstLiteralToken", 0)]);
                if (globalThis.__npTrace("72139:72144:PrefixUnaryExpression", !globalThis.__npTrace("72140:72144:Identifier", file)))
                    return;
                const reader = globalThis.__npTrace("72178:72194:NewExpression", new FileReader());
                globalThis.__npTrace("72205:72380:BinaryExpression", globalThis.__npTrace("72205:72211:Identifier", reader).onload = (event) => {
                    globalThis.__npTrace("72245:72320:CallExpression", globalThis.__npTrace("72245:72249:ThisKeyword", this).createNewTab(globalThis.__npTrace("72263:72272:PropertyAccessExpression", globalThis.__npTrace("72263:72267:Identifier", file).name), globalThis.__npTrace("72274:72308:CallExpression", String(globalThis.__npTrace("72281:72307:BinaryExpression", globalThis.__npTrace("72281:72301:PropertyAccessExpression", globalThis.__npTrace("72281:72293:PropertyAccessExpression", globalThis.__npTrace("72281:72286:Identifier", event).target)?.result) ?? globalThis.__npTrace("72305:72307:StringLiteral", '')))), globalThis.__npTrace("72310:72319:PropertyAccessExpression", globalThis.__npTrace("72310:72314:Identifier", file).name)));
                    globalThis.__npTrace("72333:72368:BinaryExpression", globalThis.__npTrace("72333:72357:PropertyAccessExpression", globalThis.__npTrace("72333:72341:PropertyAccessExpression", globalThis.__npTrace("72333:72337:ThisKeyword", this).dom).hiddenFileInput).value = globalThis.__npTrace("72366:72368:StringLiteral", ''));
                });
                globalThis.__npTrace("72391:72414:CallExpression", globalThis.__npTrace("72391:72397:Identifier", reader).readAsText(globalThis.__npTrace("72409:72413:Identifier", file)));
            });
            globalThis.__npTrace("72433:72465:CallExpression", globalThis.__npTrace("72433:72457:PropertyAccessExpression", globalThis.__npTrace("72433:72441:PropertyAccessExpression", globalThis.__npTrace("72433:72437:ThisKeyword", this).dom).hiddenFileInput).click());
        }
        async saveTab(tab, forceSaveAs = globalThis.__npTrace("72536:72541:FalseKeyword", false)) {
            if (globalThis.__npTrace("72556:72560:PrefixUnaryExpression", !globalThis.__npTrace("72557:72560:Identifier", tab)))
                return;
            globalThis.__npTrace("72577:72612:BinaryExpression", globalThis.__npTrace("72577:72580:Identifier", tab).content = globalThis.__npTrace("72591:72612:PropertyAccessExpression", globalThis.__npTrace("72591:72606:PropertyAccessExpression", globalThis.__npTrace("72591:72599:PropertyAccessExpression", globalThis.__npTrace("72591:72595:ThisKeyword", this).dom).editor).value));
            if (globalThis.__npTrace("72627:72690:BinaryExpression", globalThis.__npTrace("72627:72657:BinaryExpression", globalThis.__npTrace("72627:72639:PrefixUnaryExpression", !globalThis.__npTrace("72628:72639:Identifier", forceSaveAs)) && globalThis.__npTrace("72643:72657:PropertyAccessExpression", globalThis.__npTrace("72643:72646:Identifier", tab).fileHandle)) && globalThis.__npTrace("72661:72690:PropertyAccessExpression", globalThis.__npTrace("72661:72675:PropertyAccessExpression", globalThis.__npTrace("72661:72664:Identifier", tab).fileHandle).createWritable))) {
                try {
                    const writable = await globalThis.__npTrace("72743:72774:CallExpression", globalThis.__npTrace("72743:72757:PropertyAccessExpression", globalThis.__npTrace("72743:72746:Identifier", tab).fileHandle).createWritable());
                    await globalThis.__npTrace("72793:72820:CallExpression", globalThis.__npTrace("72793:72801:Identifier", writable).write(globalThis.__npTrace("72808:72819:PropertyAccessExpression", globalThis.__npTrace("72808:72811:Identifier", tab).content)));
                    await globalThis.__npTrace("72839:72855:CallExpression", globalThis.__npTrace("72839:72847:Identifier", writable).close());
                    globalThis.__npTrace("72868:72890:BinaryExpression", globalThis.__npTrace("72868:72871:Identifier", tab).isModified = globalThis.__npTrace("72885:72890:FalseKeyword", false));
                    globalThis.__npTrace("72903:72920:CallExpression", globalThis.__npTrace("72903:72907:ThisKeyword", this).renderTabs());
                    globalThis.__npTrace("72933:72951:CallExpression", globalThis.__npTrace("72933:72937:ThisKeyword", this).saveSession());
                    return;
                }
                catch (e) { }
            }
            if (globalThis.__npTrace("73018:73043:PropertyAccessExpression", globalThis.__npTrace("73018:73024:Identifier", window).showSaveFilePicker)) {
                try {
                    const handle = await globalThis.__npTrace("73094:73557:CallExpression", globalThis.__npTrace("73094:73100:Identifier", window).showSaveFilePicker(globalThis.__npTrace("73120:73556:ObjectLiteralExpression", {
                        suggestedName: globalThis.__npTrace("73150:73236:ConditionalExpression", globalThis.__npTrace("73150:73203:BinaryExpression", globalThis.__npTrace("73150:73176:CallExpression", globalThis.__npTrace("73150:73159:PropertyAccessExpression", globalThis.__npTrace("73150:73153:Identifier", tab).title).endsWith(globalThis.__npTrace("73169:73175:StringLiteral", '.txt'))) || globalThis.__npTrace("73180:73203:CallExpression", globalThis.__npTrace("73180:73189:PropertyAccessExpression", globalThis.__npTrace("73180:73183:Identifier", tab).title).includes(globalThis.__npTrace("73199:73202:StringLiteral", '.')))) ? globalThis.__npTrace("73206:73215:PropertyAccessExpression", globalThis.__npTrace("73206:73209:Identifier", tab).title) : globalThis.__npTrace("73218:73236:TemplateExpression", `${globalThis.__npTrace("73221:73230:PropertyAccessExpression", globalThis.__npTrace("73221:73224:Identifier", tab).title)}.txt`)),
                        types: globalThis.__npTrace("73258:73543:ArrayLiteralExpression", [
                            globalThis.__npTrace("73275:73401:ObjectLiteralExpression", {
                                description: globalThis.__npTrace("73307:73331:StringLiteral", 'Text Documents (*.txt)'),
                                accept: globalThis.__npTrace("73358:73384:ObjectLiteralExpression", { 'text/plain': globalThis.__npTrace("73374:73382:ArrayLiteralExpression", [globalThis.__npTrace("73375:73381:StringLiteral", '.txt')]) })
                            }),
                            globalThis.__npTrace("73418:73528:ObjectLiteralExpression", {
                                description: globalThis.__npTrace("73450:73467:StringLiteral", 'All Files (*.*)'),
                                accept: globalThis.__npTrace("73494:73511:ObjectLiteralExpression", { '*/*': globalThis.__npTrace("73503:73509:ArrayLiteralExpression", [globalThis.__npTrace("73504:73508:StringLiteral", '.*')]) })
                            })
                        ])
                    })));
                    const writable = await globalThis.__npTrace("73593:73616:CallExpression", globalThis.__npTrace("73593:73599:Identifier", handle).createWritable());
                    await globalThis.__npTrace("73635:73662:CallExpression", globalThis.__npTrace("73635:73643:Identifier", writable).write(globalThis.__npTrace("73650:73661:PropertyAccessExpression", globalThis.__npTrace("73650:73653:Identifier", tab).content)));
                    await globalThis.__npTrace("73681:73697:CallExpression", globalThis.__npTrace("73681:73689:Identifier", writable).close());
                    globalThis.__npTrace("73710:73733:BinaryExpression", globalThis.__npTrace("73710:73713:Identifier", tab).title = globalThis.__npTrace("73722:73733:PropertyAccessExpression", globalThis.__npTrace("73722:73728:Identifier", handle).name));
                    globalThis.__npTrace("73746:73769:BinaryExpression", globalThis.__npTrace("73746:73749:Identifier", tab).fileHandle = globalThis.__npTrace("73763:73769:Identifier", handle));
                    globalThis.__npTrace("73782:73804:BinaryExpression", globalThis.__npTrace("73782:73785:Identifier", tab).isModified = globalThis.__npTrace("73799:73804:FalseKeyword", false));
                    globalThis.__npTrace("73817:73834:CallExpression", globalThis.__npTrace("73817:73821:ThisKeyword", this).renderTabs());
                    globalThis.__npTrace("73847:73865:CallExpression", globalThis.__npTrace("73847:73851:ThisKeyword", this).saveSession());
                    return;
                }
                catch (err) {
                    if (globalThis.__npTrace("73926:73969:BinaryExpression", globalThis.__npTrace("73926:73952:PropertyAccessExpression", globalThis.__npTrace("73926:73947:ParenthesizedExpression", (globalThis.__npTrace("73927:73946:AsExpression", globalThis.__npTrace("73927:73930:Identifier", err)))).name) === globalThis.__npTrace("73957:73969:StringLiteral", 'AbortError')))
                        return;
                }
            }
            // Fallback: browser blob download
            const blob = globalThis.__npTrace("74063:74124:NewExpression", new Blob(globalThis.__npTrace("74072:74085:ArrayLiteralExpression", [globalThis.__npTrace("74073:74084:PropertyAccessExpression", globalThis.__npTrace("74073:74076:Identifier", tab).content)]), globalThis.__npTrace("74087:74123:ObjectLiteralExpression", { type: globalThis.__npTrace("74095:74121:StringLiteral", 'text/plain;charset=utf-8') })));
            const a = globalThis.__npTrace("74143:74170:CallExpression", globalThis.__npTrace("74143:74151:Identifier", document).createElement(globalThis.__npTrace("74166:74169:StringLiteral", 'a')));
            globalThis.__npTrace("74179:74213:BinaryExpression", globalThis.__npTrace("74179:74180:Identifier", a).href = globalThis.__npTrace("74188:74213:CallExpression", globalThis.__npTrace("74188:74191:Identifier", URL).createObjectURL(globalThis.__npTrace("74208:74212:Identifier", blob))));
            globalThis.__npTrace("74222:74291:BinaryExpression", globalThis.__npTrace("74222:74223:Identifier", a).download = globalThis.__npTrace("74235:74291:ConditionalExpression", globalThis.__npTrace("74235:74258:CallExpression", globalThis.__npTrace("74235:74244:PropertyAccessExpression", globalThis.__npTrace("74235:74238:Identifier", tab).title).includes(globalThis.__npTrace("74254:74257:StringLiteral", '.'))) ? globalThis.__npTrace("74261:74270:PropertyAccessExpression", globalThis.__npTrace("74261:74264:Identifier", tab).title) : globalThis.__npTrace("74273:74291:TemplateExpression", `${globalThis.__npTrace("74276:74285:PropertyAccessExpression", globalThis.__npTrace("74276:74279:Identifier", tab).title)}.txt`)));
            globalThis.__npTrace("74300:74328:CallExpression", globalThis.__npTrace("74300:74313:PropertyAccessExpression", globalThis.__npTrace("74300:74308:Identifier", document).body).appendChild(globalThis.__npTrace("74326:74327:Identifier", a)));
            globalThis.__npTrace("74337:74346:CallExpression", globalThis.__npTrace("74337:74338:Identifier", a).click());
            globalThis.__npTrace("74355:74383:CallExpression", globalThis.__npTrace("74355:74368:PropertyAccessExpression", globalThis.__npTrace("74355:74363:Identifier", document).body).removeChild(globalThis.__npTrace("74381:74382:Identifier", a)));
            globalThis.__npTrace("74392:74419:CallExpression", globalThis.__npTrace("74392:74395:Identifier", URL).revokeObjectURL(globalThis.__npTrace("74412:74418:PropertyAccessExpression", globalThis.__npTrace("74412:74413:Identifier", a).href)));
            globalThis.__npTrace("74428:74450:BinaryExpression", globalThis.__npTrace("74428:74431:Identifier", tab).isModified = globalThis.__npTrace("74445:74450:FalseKeyword", false));
            globalThis.__npTrace("74459:74476:CallExpression", globalThis.__npTrace("74459:74463:ThisKeyword", this).renderTabs());
            globalThis.__npTrace("74485:74503:CallExpression", globalThis.__npTrace("74485:74489:ThisKeyword", this).saveSession());
        }
        saveAllTabs() {
            globalThis.__npTrace("74542:74626:CallExpression", globalThis.__npTrace("74542:74551:PropertyAccessExpression", globalThis.__npTrace("74542:74546:ThisKeyword", this).tabs).forEach(tab => {
                if (globalThis.__npTrace("74582:74596:PropertyAccessExpression", globalThis.__npTrace("74582:74585:Identifier", tab).isModified))
                    globalThis.__npTrace("74598:74615:CallExpression", globalThis.__npTrace("74598:74602:ThisKeyword", this).saveTab(globalThis.__npTrace("74611:74614:Identifier", tab)));
            }));
        }
        // --- Status Bar & Editor Metrics ---
        calculateCursorLineCol() {
            const textarea = globalThis.__npTrace("74737:74752:PropertyAccessExpression", globalThis.__npTrace("74737:74745:PropertyAccessExpression", globalThis.__npTrace("74737:74741:ThisKeyword", this).dom).editor);
            const pos = globalThis.__npTrace("74773:74801:BinaryExpression", globalThis.__npTrace("74773:74796:PropertyAccessExpression", globalThis.__npTrace("74773:74781:Identifier", textarea).selectionStart) || globalThis.__npTrace("74800:74801:FirstLiteralToken", 0));
            const text = globalThis.__npTrace("74823:74855:CallExpression", globalThis.__npTrace("74823:74837:PropertyAccessExpression", globalThis.__npTrace("74823:74831:Identifier", textarea).value).substring(globalThis.__npTrace("74848:74849:FirstLiteralToken", 0), globalThis.__npTrace("74851:74854:Identifier", pos)));
            const lines = globalThis.__npTrace("74878:74894:CallExpression", globalThis.__npTrace("74878:74882:Identifier", text).split(globalThis.__npTrace("74889:74893:StringLiteral", '\n')));
            const line = globalThis.__npTrace("74916:74928:PropertyAccessExpression", globalThis.__npTrace("74916:74921:Identifier", lines).length);
            const col = globalThis.__npTrace("74949:74983:BinaryExpression", globalThis.__npTrace("74949:74979:PropertyAccessExpression", globalThis.__npTrace("74949:74972:ElementAccessExpression", globalThis.__npTrace("74949:74954:Identifier", lines)[globalThis.__npTrace("74955:74971:BinaryExpression", globalThis.__npTrace("74955:74967:PropertyAccessExpression", globalThis.__npTrace("74955:74960:Identifier", lines).length) - globalThis.__npTrace("74970:74971:FirstLiteralToken", 1))]).length) + globalThis.__npTrace("74982:74983:FirstLiteralToken", 1));
            return globalThis.__npTrace("74999:75012:ObjectLiteralExpression", { line, col });
        }
        updateStatusBar() {
            const activeTab = globalThis.__npTrace("75073:75092:CallExpression", globalThis.__npTrace("75073:75077:ThisKeyword", this).getActiveTab());
            if (globalThis.__npTrace("75105:75115:PrefixUnaryExpression", !globalThis.__npTrace("75106:75115:Identifier", activeTab)))
                return;
            const { line, col } = globalThis.__npTrace("75156:75185:CallExpression", globalThis.__npTrace("75156:75160:ThisKeyword", this).calculateCursorLineCol());
            const textarea = globalThis.__npTrace("75211:75226:PropertyAccessExpression", globalThis.__npTrace("75211:75219:PropertyAccessExpression", globalThis.__npTrace("75211:75215:ThisKeyword", this).dom).editor);
            const selStart = globalThis.__npTrace("75252:75275:PropertyAccessExpression", globalThis.__npTrace("75252:75260:Identifier", textarea).selectionStart);
            const selEnd = globalThis.__npTrace("75299:75320:PropertyAccessExpression", globalThis.__npTrace("75299:75307:Identifier", textarea).selectionEnd);
            const selLength = globalThis.__npTrace("75347:75374:CallExpression", globalThis.__npTrace("75347:75351:Identifier", Math).abs(globalThis.__npTrace("75356:75373:BinaryExpression", globalThis.__npTrace("75356:75362:Identifier", selEnd) - globalThis.__npTrace("75365:75373:Identifier", selStart))));
            globalThis.__npTrace("75385:75444:BinaryExpression", globalThis.__npTrace("75385:75405:PropertyAccessExpression", globalThis.__npTrace("75385:75393:PropertyAccessExpression", globalThis.__npTrace("75385:75389:ThisKeyword", this).dom).sbCursorPos).textContent = globalThis.__npTrace("75420:75444:TemplateExpression", `Ln ${globalThis.__npTrace("75426:75430:Identifier", line)}, Col ${globalThis.__npTrace("75439:75442:Identifier", col)}`));
            if (globalThis.__npTrace("75457:75470:BinaryExpression", globalThis.__npTrace("75457:75466:Identifier", selLength) > globalThis.__npTrace("75469:75470:FirstLiteralToken", 0))) {
                globalThis.__npTrace("75483:75541:BinaryExpression", globalThis.__npTrace("75483:75503:PropertyAccessExpression", globalThis.__npTrace("75483:75491:PropertyAccessExpression", globalThis.__npTrace("75483:75487:ThisKeyword", this).dom).sbCharCount).textContent = globalThis.__npTrace("75518:75541:TemplateExpression", `${globalThis.__npTrace("75521:75530:Identifier", selLength)} selected`));
            }
            else {
                globalThis.__npTrace("75568:75640:BinaryExpression", globalThis.__npTrace("75568:75588:PropertyAccessExpression", globalThis.__npTrace("75568:75576:PropertyAccessExpression", globalThis.__npTrace("75568:75572:ThisKeyword", this).dom).sbCharCount).textContent = globalThis.__npTrace("75603:75640:TemplateExpression", `${globalThis.__npTrace("75606:75627:PropertyAccessExpression", globalThis.__npTrace("75606:75620:PropertyAccessExpression", globalThis.__npTrace("75606:75614:Identifier", textarea).value).length)} characters`));
            }
            globalThis.__npTrace("75660:75741:BinaryExpression", globalThis.__npTrace("75660:75678:PropertyAccessExpression", globalThis.__npTrace("75660:75668:PropertyAccessExpression", globalThis.__npTrace("75660:75664:ThisKeyword", this).dom).sbDocType).textContent = globalThis.__npTrace("75693:75741:ConditionalExpression", globalThis.__npTrace("75693:75713:PropertyAccessExpression", globalThis.__npTrace("75693:75702:Identifier", activeTab).isMarkdown) ? globalThis.__npTrace("75716:75726:StringLiteral", 'Markdown') : globalThis.__npTrace("75729:75741:StringLiteral", 'Plain text')));
            globalThis.__npTrace("75750:75809:BinaryExpression", globalThis.__npTrace("75750:75770:PropertyAccessExpression", globalThis.__npTrace("75750:75758:PropertyAccessExpression", globalThis.__npTrace("75750:75754:ThisKeyword", this).dom).sbZoomLevel).textContent = globalThis.__npTrace("75785:75809:TemplateExpression", `${globalThis.__npTrace("75788:75806:PropertyAccessExpression", globalThis.__npTrace("75788:75801:PropertyAccessExpression", globalThis.__npTrace("75788:75792:ThisKeyword", this).settings).zoom)}%`));
            globalThis.__npTrace("75818:75874:BinaryExpression", globalThis.__npTrace("75818:75839:PropertyAccessExpression", globalThis.__npTrace("75818:75826:PropertyAccessExpression", globalThis.__npTrace("75818:75822:ThisKeyword", this).dom).sbLineEnding).textContent = globalThis.__npTrace("75854:75874:PropertyAccessExpression", globalThis.__npTrace("75854:75863:Identifier", activeTab).lineEnding));
            globalThis.__npTrace("75883:75935:BinaryExpression", globalThis.__npTrace("75883:75902:PropertyAccessExpression", globalThis.__npTrace("75883:75891:PropertyAccessExpression", globalThis.__npTrace("75883:75887:ThisKeyword", this).dom).sbEncoding).textContent = globalThis.__npTrace("75917:75935:PropertyAccessExpression", globalThis.__npTrace("75917:75926:Identifier", activeTab).encoding));
            // Status bar visibility
            globalThis.__npTrace("75978:76058:BinaryExpression", globalThis.__npTrace("75978:76002:PropertyAccessExpression", globalThis.__npTrace("75978:75996:PropertyAccessExpression", globalThis.__npTrace("75978:75986:PropertyAccessExpression", globalThis.__npTrace("75978:75982:ThisKeyword", this).dom).statusBar).style).display = globalThis.__npTrace("76013:76058:ConditionalExpression", globalThis.__npTrace("76013:76040:PropertyAccessExpression", globalThis.__npTrace("76013:76026:PropertyAccessExpression", globalThis.__npTrace("76013:76017:ThisKeyword", this).settings).showStatusBar) ? globalThis.__npTrace("76043:76049:StringLiteral", 'flex') : globalThis.__npTrace("76052:76058:StringLiteral", 'none')));
            globalThis.__npTrace("76067:76160:BinaryExpression", globalThis.__npTrace("76067:76096:PropertyAccessExpression", globalThis.__npTrace("76067:76090:PropertyAccessExpression", globalThis.__npTrace("76067:76075:PropertyAccessExpression", globalThis.__npTrace("76067:76071:ThisKeyword", this).dom).checkStatusBar).style).visibility = globalThis.__npTrace("76110:76160:ConditionalExpression", globalThis.__npTrace("76110:76137:PropertyAccessExpression", globalThis.__npTrace("76110:76123:PropertyAccessExpression", globalThis.__npTrace("76110:76114:ThisKeyword", this).settings).showStatusBar) ? globalThis.__npTrace("76140:76149:StringLiteral", 'visible') : globalThis.__npTrace("76152:76160:StringLiteral", 'hidden')));
            globalThis.__npTrace("76169:76256:BinaryExpression", globalThis.__npTrace("76169:76197:PropertyAccessExpression", globalThis.__npTrace("76169:76191:PropertyAccessExpression", globalThis.__npTrace("76169:76177:PropertyAccessExpression", globalThis.__npTrace("76169:76173:ThisKeyword", this).dom).checkWordWrap).style).visibility = globalThis.__npTrace("76211:76256:ConditionalExpression", globalThis.__npTrace("76211:76233:PropertyAccessExpression", globalThis.__npTrace("76211:76224:PropertyAccessExpression", globalThis.__npTrace("76211:76215:ThisKeyword", this).settings).wordWrap) ? globalThis.__npTrace("76236:76245:StringLiteral", 'visible') : globalThis.__npTrace("76248:76256:StringLiteral", 'hidden')));
        }
        applyEditorStyles() {
            const editor = globalThis.__npTrace("76316:76331:PropertyAccessExpression", globalThis.__npTrace("76316:76324:PropertyAccessExpression", globalThis.__npTrace("76316:76320:ThisKeyword", this).dom).editor);
            globalThis.__npTrace("76340:76408:BinaryExpression", globalThis.__npTrace("76340:76352:PropertyAccessExpression", globalThis.__npTrace("76340:76346:Identifier", editor).style).fontFamily = globalThis.__npTrace("76366:76408:TemplateExpression", `"${globalThis.__npTrace("76370:76394:PropertyAccessExpression", globalThis.__npTrace("76370:76383:PropertyAccessExpression", globalThis.__npTrace("76370:76374:ThisKeyword", this).settings).fontFamily)}", monospace`));
            globalThis.__npTrace("76417:76509:BinaryExpression", globalThis.__npTrace("76417:76429:PropertyAccessExpression", globalThis.__npTrace("76417:76423:Identifier", editor).style).fontSize = globalThis.__npTrace("76441:76509:TemplateExpression", `${globalThis.__npTrace("76444:76505:BinaryExpression", globalThis.__npTrace("76444:76476:CallExpression", parseInt(globalThis.__npTrace("76453:76475:PropertyAccessExpression", globalThis.__npTrace("76453:76466:PropertyAccessExpression", globalThis.__npTrace("76453:76457:ThisKeyword", this).settings).fontSize))) * globalThis.__npTrace("76479:76505:ParenthesizedExpression", (globalThis.__npTrace("76480:76504:BinaryExpression", globalThis.__npTrace("76480:76498:PropertyAccessExpression", globalThis.__npTrace("76480:76493:PropertyAccessExpression", globalThis.__npTrace("76480:76484:ThisKeyword", this).settings).zoom) / globalThis.__npTrace("76501:76504:FirstLiteralToken", 100)))))}pt`));
            if (globalThis.__npTrace("76524:76564:CallExpression", globalThis.__npTrace("76524:76547:PropertyAccessExpression", globalThis.__npTrace("76524:76537:PropertyAccessExpression", globalThis.__npTrace("76524:76528:ThisKeyword", this).settings).fontStyle).includes(globalThis.__npTrace("76557:76563:StringLiteral", 'Bold')))) {
                globalThis.__npTrace("76577:76608:BinaryExpression", globalThis.__npTrace("76577:76589:PropertyAccessExpression", globalThis.__npTrace("76577:76583:Identifier", editor).style).fontWeight = globalThis.__npTrace("76603:76608:StringLiteral", '700'));
            }
            else {
                globalThis.__npTrace("76635:76666:BinaryExpression", globalThis.__npTrace("76635:76647:PropertyAccessExpression", globalThis.__npTrace("76635:76641:Identifier", editor).style).fontWeight = globalThis.__npTrace("76661:76666:StringLiteral", '400'));
            }
            if (globalThis.__npTrace("76690:76732:CallExpression", globalThis.__npTrace("76690:76713:PropertyAccessExpression", globalThis.__npTrace("76690:76703:PropertyAccessExpression", globalThis.__npTrace("76690:76694:ThisKeyword", this).settings).fontStyle).includes(globalThis.__npTrace("76723:76731:StringLiteral", 'Italic')))) {
                globalThis.__npTrace("76745:76778:BinaryExpression", globalThis.__npTrace("76745:76757:PropertyAccessExpression", globalThis.__npTrace("76745:76751:Identifier", editor).style).fontStyle = globalThis.__npTrace("76770:76778:StringLiteral", 'italic'));
            }
            else {
                globalThis.__npTrace("76805:76838:BinaryExpression", globalThis.__npTrace("76805:76817:PropertyAccessExpression", globalThis.__npTrace("76805:76811:Identifier", editor).style).fontStyle = globalThis.__npTrace("76830:76838:StringLiteral", 'normal'));
            }
            if (globalThis.__npTrace("76862:76884:PropertyAccessExpression", globalThis.__npTrace("76862:76875:PropertyAccessExpression", globalThis.__npTrace("76862:76866:ThisKeyword", this).settings).wordWrap)) {
                globalThis.__npTrace("76897:76938:BinaryExpression", globalThis.__npTrace("76897:76903:Identifier", editor).className = globalThis.__npTrace("76916:76938:StringLiteral", 'editor-textarea wrap'));
            }
            else {
                globalThis.__npTrace("76965:77008:BinaryExpression", globalThis.__npTrace("76965:76971:Identifier", editor).className = globalThis.__npTrace("76984:77008:StringLiteral", 'editor-textarea nowrap'));
            }
            // Update sample preview in Settings
            const preview = globalThis.__npTrace("77088:77134:CallExpression", globalThis.__npTrace("77088:77096:Identifier", document).getElementById(globalThis.__npTrace("77112:77133:StringLiteral", 'font-sample-preview')));
            if (globalThis.__npTrace("77147:77154:Identifier", preview)) {
                globalThis.__npTrace("77167:77236:BinaryExpression", globalThis.__npTrace("77167:77180:PropertyAccessExpression", globalThis.__npTrace("77167:77174:Identifier", preview).style).fontFamily = globalThis.__npTrace("77194:77236:TemplateExpression", `"${globalThis.__npTrace("77198:77222:PropertyAccessExpression", globalThis.__npTrace("77198:77211:PropertyAccessExpression", globalThis.__npTrace("77198:77202:ThisKeyword", this).settings).fontFamily)}", monospace`));
                globalThis.__npTrace("77247:77301:BinaryExpression", globalThis.__npTrace("77247:77260:PropertyAccessExpression", globalThis.__npTrace("77247:77254:Identifier", preview).style).fontSize = globalThis.__npTrace("77272:77301:TemplateExpression", `${globalThis.__npTrace("77275:77297:PropertyAccessExpression", globalThis.__npTrace("77275:77288:PropertyAccessExpression", globalThis.__npTrace("77275:77279:ThisKeyword", this).settings).fontSize)}pt`));
                globalThis.__npTrace("77312:77395:BinaryExpression", globalThis.__npTrace("77312:77325:PropertyAccessExpression", globalThis.__npTrace("77312:77319:Identifier", preview).style).fontWeight = globalThis.__npTrace("77339:77395:ConditionalExpression", globalThis.__npTrace("77339:77379:CallExpression", globalThis.__npTrace("77339:77362:PropertyAccessExpression", globalThis.__npTrace("77339:77352:PropertyAccessExpression", globalThis.__npTrace("77339:77343:ThisKeyword", this).settings).fontStyle).includes(globalThis.__npTrace("77372:77378:StringLiteral", 'Bold'))) ? globalThis.__npTrace("77382:77387:StringLiteral", '700') : globalThis.__npTrace("77390:77395:StringLiteral", '400')));
                globalThis.__npTrace("77406:77496:BinaryExpression", globalThis.__npTrace("77406:77419:PropertyAccessExpression", globalThis.__npTrace("77406:77413:Identifier", preview).style).fontStyle = globalThis.__npTrace("77432:77496:ConditionalExpression", globalThis.__npTrace("77432:77474:CallExpression", globalThis.__npTrace("77432:77455:PropertyAccessExpression", globalThis.__npTrace("77432:77445:PropertyAccessExpression", globalThis.__npTrace("77432:77436:ThisKeyword", this).settings).fontStyle).includes(globalThis.__npTrace("77465:77473:StringLiteral", 'Italic'))) ? globalThis.__npTrace("77477:77485:StringLiteral", 'italic') : globalThis.__npTrace("77488:77496:StringLiteral", 'normal')));
            }
        }
        updateActiveTabContent() {
            const activeTab = globalThis.__npTrace("77573:77592:CallExpression", globalThis.__npTrace("77573:77577:ThisKeyword", this).getActiveTab());
            if (globalThis.__npTrace("77605:77614:Identifier", activeTab)) {
                globalThis.__npTrace("77627:77668:BinaryExpression", globalThis.__npTrace("77627:77642:PropertyAccessExpression", globalThis.__npTrace("77627:77635:PropertyAccessExpression", globalThis.__npTrace("77627:77631:ThisKeyword", this).dom).editor).value = globalThis.__npTrace("77651:77668:PropertyAccessExpression", globalThis.__npTrace("77651:77660:Identifier", activeTab).content));
            }
        }
        // --- Find and Replace System ---
        openFind(showReplace = globalThis.__npTrace("77756:77761:FalseKeyword", false)) {
            globalThis.__npTrace("77772:77789:CallExpression", globalThis.__npTrace("77772:77776:ThisKeyword", this).closeMenus());
            globalThis.__npTrace("77798:77833:BinaryExpression", globalThis.__npTrace("77798:77819:PropertyAccessExpression", globalThis.__npTrace("77798:77802:ThisKeyword", this).findReplaceState).isOpen = globalThis.__npTrace("77829:77833:TrueKeyword", true));
            globalThis.__npTrace("77842:77891:BinaryExpression", globalThis.__npTrace("77842:77863:PropertyAccessExpression", globalThis.__npTrace("77842:77846:ThisKeyword", this).findReplaceState).isReplaceOpen = globalThis.__npTrace("77880:77891:Identifier", showReplace));
            globalThis.__npTrace("77900:77947:CallExpression", globalThis.__npTrace("77900:77935:PropertyAccessExpression", globalThis.__npTrace("77900:77925:PropertyAccessExpression", globalThis.__npTrace("77900:77908:PropertyAccessExpression", globalThis.__npTrace("77900:77904:ThisKeyword", this).dom).findReplacePanel).classList).add(globalThis.__npTrace("77940:77946:StringLiteral", 'open')));
            globalThis.__npTrace("77956:78021:BinaryExpression", globalThis.__npTrace("77956:77981:PropertyAccessExpression", globalThis.__npTrace("77956:77975:PropertyAccessExpression", globalThis.__npTrace("77956:77964:PropertyAccessExpression", globalThis.__npTrace("77956:77960:ThisKeyword", this).dom).replaceRow).style).display = globalThis.__npTrace("77992:78021:ConditionalExpression", globalThis.__npTrace("77992:78003:Identifier", showReplace) ? globalThis.__npTrace("78006:78012:StringLiteral", 'flex') : globalThis.__npTrace("78015:78021:StringLiteral", 'none')));
            // Prepopulate with selected text if available
            const selText = globalThis.__npTrace("78102:78222:CallExpression", globalThis.__npTrace("78102:78123:PropertyAccessExpression", globalThis.__npTrace("78102:78117:PropertyAccessExpression", globalThis.__npTrace("78102:78110:PropertyAccessExpression", globalThis.__npTrace("78102:78106:ThisKeyword", this).dom).editor).value).substring(globalThis.__npTrace("78144:78174:PropertyAccessExpression", globalThis.__npTrace("78144:78159:PropertyAccessExpression", globalThis.__npTrace("78144:78152:PropertyAccessExpression", globalThis.__npTrace("78144:78148:ThisKeyword", this).dom).editor).selectionStart), globalThis.__npTrace("78185:78213:PropertyAccessExpression", globalThis.__npTrace("78185:78200:PropertyAccessExpression", globalThis.__npTrace("78185:78193:PropertyAccessExpression", globalThis.__npTrace("78185:78189:ThisKeyword", this).dom).editor).selectionEnd)));
            if (globalThis.__npTrace("78235:78269:BinaryExpression", globalThis.__npTrace("78235:78242:Identifier", selText) && globalThis.__npTrace("78246:78269:PrefixUnaryExpression", !globalThis.__npTrace("78247:78269:CallExpression", globalThis.__npTrace("78247:78254:Identifier", selText).includes(globalThis.__npTrace("78264:78268:StringLiteral", '\n')))))) {
                globalThis.__npTrace("78282:78321:BinaryExpression", globalThis.__npTrace("78282:78305:PropertyAccessExpression", globalThis.__npTrace("78282:78290:PropertyAccessExpression", globalThis.__npTrace("78282:78286:ThisKeyword", this).dom).findQueryInput).value = globalThis.__npTrace("78314:78321:Identifier", selText));
                globalThis.__npTrace("78332:78369:BinaryExpression", globalThis.__npTrace("78332:78353:PropertyAccessExpression", globalThis.__npTrace("78332:78336:ThisKeyword", this).findReplaceState).query = globalThis.__npTrace("78362:78369:Identifier", selText));
            }
            globalThis.__npTrace("78389:78407:CallExpression", globalThis.__npTrace("78389:78393:ThisKeyword", this).executeFind());
            globalThis.__npTrace("78416:78447:CallExpression", globalThis.__npTrace("78416:78439:PropertyAccessExpression", globalThis.__npTrace("78416:78424:PropertyAccessExpression", globalThis.__npTrace("78416:78420:ThisKeyword", this).dom).findQueryInput).focus());
            globalThis.__npTrace("78456:78488:CallExpression", globalThis.__npTrace("78456:78479:PropertyAccessExpression", globalThis.__npTrace("78456:78464:PropertyAccessExpression", globalThis.__npTrace("78456:78460:ThisKeyword", this).dom).findQueryInput).select());
        }
        closeFind() {
            globalThis.__npTrace("78525:78561:BinaryExpression", globalThis.__npTrace("78525:78546:PropertyAccessExpression", globalThis.__npTrace("78525:78529:ThisKeyword", this).findReplaceState).isOpen = globalThis.__npTrace("78556:78561:FalseKeyword", false));
            globalThis.__npTrace("78570:78620:CallExpression", globalThis.__npTrace("78570:78605:PropertyAccessExpression", globalThis.__npTrace("78570:78595:PropertyAccessExpression", globalThis.__npTrace("78570:78578:PropertyAccessExpression", globalThis.__npTrace("78570:78574:ThisKeyword", this).dom).findReplacePanel).classList).remove(globalThis.__npTrace("78613:78619:StringLiteral", 'open')));
            globalThis.__npTrace("78629:78652:CallExpression", globalThis.__npTrace("78629:78644:PropertyAccessExpression", globalThis.__npTrace("78629:78637:PropertyAccessExpression", globalThis.__npTrace("78629:78633:ThisKeyword", this).dom).editor).focus());
        }
        executeFind() {
            const query = globalThis.__npTrace("78705:78734:PropertyAccessExpression", globalThis.__npTrace("78705:78728:PropertyAccessExpression", globalThis.__npTrace("78705:78713:PropertyAccessExpression", globalThis.__npTrace("78705:78709:ThisKeyword", this).dom).findQueryInput).value);
            globalThis.__npTrace("78743:78778:BinaryExpression", globalThis.__npTrace("78743:78764:PropertyAccessExpression", globalThis.__npTrace("78743:78747:ThisKeyword", this).findReplaceState).query = globalThis.__npTrace("78773:78778:Identifier", query));
            const text = globalThis.__npTrace("78800:78821:PropertyAccessExpression", globalThis.__npTrace("78800:78815:PropertyAccessExpression", globalThis.__npTrace("78800:78808:PropertyAccessExpression", globalThis.__npTrace("78800:78804:ThisKeyword", this).dom).editor).value);
            if (globalThis.__npTrace("78836:78842:PrefixUnaryExpression", !globalThis.__npTrace("78837:78842:Identifier", query))) {
                globalThis.__npTrace("78855:78889:BinaryExpression", globalThis.__npTrace("78855:78876:PropertyAccessExpression", globalThis.__npTrace("78855:78859:ThisKeyword", this).findReplaceState).matches = globalThis.__npTrace("78887:78889:ArrayLiteralExpression", []));
                globalThis.__npTrace("78900:78939:BinaryExpression", globalThis.__npTrace("78900:78921:PropertyAccessExpression", globalThis.__npTrace("78900:78904:ThisKeyword", this).findReplaceState).currentIndex = globalThis.__npTrace("78937:78939:PrefixUnaryExpression", -globalThis.__npTrace("78938:78939:FirstLiteralToken", 1)));
                globalThis.__npTrace("78950:78998:BinaryExpression", globalThis.__npTrace("78950:78975:PropertyAccessExpression", globalThis.__npTrace("78950:78958:PropertyAccessExpression", globalThis.__npTrace("78950:78954:ThisKeyword", this).dom).findMatchCounter).textContent = globalThis.__npTrace("78990:78998:StringLiteral", '0 of 0'));
                return;
            }
            const flags = globalThis.__npTrace("79049:79093:ConditionalExpression", globalThis.__npTrace("79049:79080:PropertyAccessExpression", globalThis.__npTrace("79049:79070:PropertyAccessExpression", globalThis.__npTrace("79049:79053:ThisKeyword", this).findReplaceState).matchCase) ? globalThis.__npTrace("79083:79086:StringLiteral", 'g') : globalThis.__npTrace("79089:79093:StringLiteral", 'gi'));
            const escaped = globalThis.__npTrace("79118:79162:CallExpression", globalThis.__npTrace("79118:79123:Identifier", query).replace(globalThis.__npTrace("79132:79153:RegularExpressionLiteral", /[.*+?^${}()|[\]\\]/g), globalThis.__npTrace("79155:79161:StringLiteral", '\\$&')));
            const regex = globalThis.__npTrace("79185:79211:NewExpression", new RegExp(globalThis.__npTrace("79196:79203:Identifier", escaped), globalThis.__npTrace("79205:79210:Identifier", flags)));
            const matches = globalThis.__npTrace("79236:79238:ArrayLiteralExpression", []);
            let match;
            while (globalThis.__npTrace("79274:79309:BinaryExpression", globalThis.__npTrace("79274:79300:ParenthesizedExpression", (globalThis.__npTrace("79275:79299:BinaryExpression", match = globalThis.__npTrace("79283:79299:CallExpression", globalThis.__npTrace("79283:79288:Identifier", regex).exec(globalThis.__npTrace("79294:79298:Identifier", text)))))) !== globalThis.__npTrace("79305:79309:NullKeyword", null))) {
                globalThis.__npTrace("79322:79391:CallExpression", globalThis.__npTrace("79322:79329:Identifier", matches).push(globalThis.__npTrace("79335:79390:ObjectLiteralExpression", { start: globalThis.__npTrace("79344:79355:PropertyAccessExpression", globalThis.__npTrace("79344:79349:Identifier", match).index), end: globalThis.__npTrace("79362:79388:BinaryExpression", globalThis.__npTrace("79362:79373:PropertyAccessExpression", globalThis.__npTrace("79362:79367:Identifier", match).index) + globalThis.__npTrace("79376:79388:PropertyAccessExpression", globalThis.__npTrace("79376:79381:Identifier", query).length)) })));
                if (globalThis.__npTrace("79406:79437:BinaryExpression", globalThis.__npTrace("79406:79421:PropertyAccessExpression", globalThis.__npTrace("79406:79411:Identifier", regex).lastIndex) === globalThis.__npTrace("79426:79437:PropertyAccessExpression", globalThis.__npTrace("79426:79431:Identifier", match).index)))
                    globalThis.__npTrace("79439:79456:PostfixUnaryExpression", globalThis.__npTrace("79439:79444:Identifier", regex).lastIndex++);
            }
            globalThis.__npTrace("79476:79515:BinaryExpression", globalThis.__npTrace("79476:79497:PropertyAccessExpression", globalThis.__npTrace("79476:79480:ThisKeyword", this).findReplaceState).matches = globalThis.__npTrace("79508:79515:Identifier", matches));
            if (globalThis.__npTrace("79528:79546:BinaryExpression", globalThis.__npTrace("79528:79542:PropertyAccessExpression", globalThis.__npTrace("79528:79535:Identifier", matches).length) > globalThis.__npTrace("79545:79546:FirstLiteralToken", 0))) {
                const curPos = globalThis.__npTrace("79574:79604:PropertyAccessExpression", globalThis.__npTrace("79574:79589:PropertyAccessExpression", globalThis.__npTrace("79574:79582:PropertyAccessExpression", globalThis.__npTrace("79574:79578:ThisKeyword", this).dom).editor).selectionStart);
                let bestIdx = globalThis.__npTrace("79629:79670:CallExpression", globalThis.__npTrace("79629:79636:Identifier", matches).findIndex(m => globalThis.__npTrace("79652:79669:BinaryExpression", globalThis.__npTrace("79652:79659:PropertyAccessExpression", globalThis.__npTrace("79652:79653:Identifier", m).start) >= globalThis.__npTrace("79663:79669:Identifier", curPos))));
                if (globalThis.__npTrace("79685:79699:BinaryExpression", globalThis.__npTrace("79685:79692:Identifier", bestIdx) === globalThis.__npTrace("79697:79699:PrefixUnaryExpression", -globalThis.__npTrace("79698:79699:FirstLiteralToken", 1))))
                    globalThis.__npTrace("79701:79712:BinaryExpression", bestIdx = globalThis.__npTrace("79711:79712:FirstLiteralToken", 0));
                globalThis.__npTrace("79723:79767:BinaryExpression", globalThis.__npTrace("79723:79744:PropertyAccessExpression", globalThis.__npTrace("79723:79727:ThisKeyword", this).findReplaceState).currentIndex = globalThis.__npTrace("79760:79767:Identifier", bestIdx));
                globalThis.__npTrace("79778:79803:CallExpression", globalThis.__npTrace("79778:79782:ThisKeyword", this).selectMatch(globalThis.__npTrace("79795:79802:Identifier", bestIdx)));
            }
            else {
                globalThis.__npTrace("79830:79869:BinaryExpression", globalThis.__npTrace("79830:79851:PropertyAccessExpression", globalThis.__npTrace("79830:79834:ThisKeyword", this).findReplaceState).currentIndex = globalThis.__npTrace("79867:79869:PrefixUnaryExpression", -globalThis.__npTrace("79868:79869:FirstLiteralToken", 1)));
                globalThis.__npTrace("79880:79932:BinaryExpression", globalThis.__npTrace("79880:79905:PropertyAccessExpression", globalThis.__npTrace("79880:79888:PropertyAccessExpression", globalThis.__npTrace("79880:79884:ThisKeyword", this).dom).findMatchCounter).textContent = globalThis.__npTrace("79920:79932:StringLiteral", 'No results'));
            }
        }
        selectMatch(index) {
            const matches = globalThis.__npTrace("80009:80038:PropertyAccessExpression", globalThis.__npTrace("80009:80030:PropertyAccessExpression", globalThis.__npTrace("80009:80013:ThisKeyword", this).findReplaceState).matches);
            if (globalThis.__npTrace("80051:80123:BinaryExpression", globalThis.__npTrace("80051:80096:BinaryExpression", globalThis.__npTrace("80051:80083:BinaryExpression", globalThis.__npTrace("80051:80059:PrefixUnaryExpression", !globalThis.__npTrace("80052:80059:Identifier", matches)) || globalThis.__npTrace("80063:80083:BinaryExpression", globalThis.__npTrace("80063:80077:PropertyAccessExpression", globalThis.__npTrace("80063:80070:Identifier", matches).length) === globalThis.__npTrace("80082:80083:FirstLiteralToken", 0))) || globalThis.__npTrace("80087:80096:BinaryExpression", globalThis.__npTrace("80087:80092:Identifier", index) < globalThis.__npTrace("80095:80096:FirstLiteralToken", 0))) || globalThis.__npTrace("80100:80123:BinaryExpression", globalThis.__npTrace("80100:80105:Identifier", index) >= globalThis.__npTrace("80109:80123:PropertyAccessExpression", globalThis.__npTrace("80109:80116:Identifier", matches).length)))) {
                globalThis.__npTrace("80136:80184:BinaryExpression", globalThis.__npTrace("80136:80161:PropertyAccessExpression", globalThis.__npTrace("80136:80144:PropertyAccessExpression", globalThis.__npTrace("80136:80140:ThisKeyword", this).dom).findMatchCounter).textContent = globalThis.__npTrace("80176:80184:StringLiteral", '0 of 0'));
                return;
            }
            globalThis.__npTrace("80219:80261:BinaryExpression", globalThis.__npTrace("80219:80240:PropertyAccessExpression", globalThis.__npTrace("80219:80223:ThisKeyword", this).findReplaceState).currentIndex = globalThis.__npTrace("80256:80261:Identifier", index));
            const match = globalThis.__npTrace("80284:80298:ElementAccessExpression", globalThis.__npTrace("80284:80291:Identifier", matches)[globalThis.__npTrace("80292:80297:Identifier", index)]);
            globalThis.__npTrace("80307:80364:CallExpression", globalThis.__npTrace("80307:80322:PropertyAccessExpression", globalThis.__npTrace("80307:80315:PropertyAccessExpression", globalThis.__npTrace("80307:80311:ThisKeyword", this).dom).editor).setSelectionRange(globalThis.__npTrace("80341:80352:PropertyAccessExpression", globalThis.__npTrace("80341:80346:Identifier", match).start), globalThis.__npTrace("80354:80363:PropertyAccessExpression", globalThis.__npTrace("80354:80359:Identifier", match).end)));
            globalThis.__npTrace("80373:80448:BinaryExpression", globalThis.__npTrace("80373:80398:PropertyAccessExpression", globalThis.__npTrace("80373:80381:PropertyAccessExpression", globalThis.__npTrace("80373:80377:ThisKeyword", this).dom).findMatchCounter).textContent = globalThis.__npTrace("80413:80448:TemplateExpression", `${globalThis.__npTrace("80416:80425:BinaryExpression", globalThis.__npTrace("80416:80421:Identifier", index) + globalThis.__npTrace("80424:80425:FirstLiteralToken", 1))} of ${globalThis.__npTrace("80432:80446:PropertyAccessExpression", globalThis.__npTrace("80432:80439:Identifier", matches).length)}`));
            globalThis.__npTrace("80457:80479:CallExpression", globalThis.__npTrace("80457:80461:ThisKeyword", this).updateStatusBar());
        }
        findNext() {
            if (globalThis.__npTrace("80519:80561:BinaryExpression", globalThis.__npTrace("80519:80555:PropertyAccessExpression", globalThis.__npTrace("80519:80548:PropertyAccessExpression", globalThis.__npTrace("80519:80540:PropertyAccessExpression", globalThis.__npTrace("80519:80523:ThisKeyword", this).findReplaceState).matches).length) === globalThis.__npTrace("80560:80561:FirstLiteralToken", 0))) {
                globalThis.__npTrace("80574:80592:CallExpression", globalThis.__npTrace("80574:80578:ThisKeyword", this).executeFind());
                return;
            }
            let next = globalThis.__npTrace("80638:80676:BinaryExpression", globalThis.__npTrace("80638:80672:PropertyAccessExpression", globalThis.__npTrace("80638:80659:PropertyAccessExpression", globalThis.__npTrace("80638:80642:ThisKeyword", this).findReplaceState).currentIndex) + globalThis.__npTrace("80675:80676:FirstLiteralToken", 1));
            if (globalThis.__npTrace("80689:80733:BinaryExpression", globalThis.__npTrace("80689:80693:Identifier", next) >= globalThis.__npTrace("80697:80733:PropertyAccessExpression", globalThis.__npTrace("80697:80726:PropertyAccessExpression", globalThis.__npTrace("80697:80718:PropertyAccessExpression", globalThis.__npTrace("80697:80701:ThisKeyword", this).findReplaceState).matches).length))) {
                if (globalThis.__npTrace("80750:80782:PropertyAccessExpression", globalThis.__npTrace("80750:80771:PropertyAccessExpression", globalThis.__npTrace("80750:80754:ThisKeyword", this).findReplaceState).wrapAround))
                    globalThis.__npTrace("80784:80792:BinaryExpression", next = globalThis.__npTrace("80791:80792:FirstLiteralToken", 0));
                else
                    return;
            }
            globalThis.__npTrace("80832:80854:CallExpression", globalThis.__npTrace("80832:80836:ThisKeyword", this).selectMatch(globalThis.__npTrace("80849:80853:Identifier", next)));
        }
        findPrev() {
            if (globalThis.__npTrace("80894:80936:BinaryExpression", globalThis.__npTrace("80894:80930:PropertyAccessExpression", globalThis.__npTrace("80894:80923:PropertyAccessExpression", globalThis.__npTrace("80894:80915:PropertyAccessExpression", globalThis.__npTrace("80894:80898:ThisKeyword", this).findReplaceState).matches).length) === globalThis.__npTrace("80935:80936:FirstLiteralToken", 0))) {
                globalThis.__npTrace("80949:80967:CallExpression", globalThis.__npTrace("80949:80953:ThisKeyword", this).executeFind());
                return;
            }
            let prev = globalThis.__npTrace("81013:81051:BinaryExpression", globalThis.__npTrace("81013:81047:PropertyAccessExpression", globalThis.__npTrace("81013:81034:PropertyAccessExpression", globalThis.__npTrace("81013:81017:ThisKeyword", this).findReplaceState).currentIndex) - globalThis.__npTrace("81050:81051:FirstLiteralToken", 1));
            if (globalThis.__npTrace("81064:81072:BinaryExpression", globalThis.__npTrace("81064:81068:Identifier", prev) < globalThis.__npTrace("81071:81072:FirstLiteralToken", 0))) {
                if (globalThis.__npTrace("81089:81121:PropertyAccessExpression", globalThis.__npTrace("81089:81110:PropertyAccessExpression", globalThis.__npTrace("81089:81093:ThisKeyword", this).findReplaceState).wrapAround))
                    globalThis.__npTrace("81123:81170:BinaryExpression", prev = globalThis.__npTrace("81130:81170:BinaryExpression", globalThis.__npTrace("81130:81166:PropertyAccessExpression", globalThis.__npTrace("81130:81159:PropertyAccessExpression", globalThis.__npTrace("81130:81151:PropertyAccessExpression", globalThis.__npTrace("81130:81134:ThisKeyword", this).findReplaceState).matches).length) - globalThis.__npTrace("81169:81170:FirstLiteralToken", 1)));
                else
                    return;
            }
            globalThis.__npTrace("81210:81232:CallExpression", globalThis.__npTrace("81210:81214:ThisKeyword", this).selectMatch(globalThis.__npTrace("81227:81231:Identifier", prev)));
        }
        replaceCurrent() {
            if (globalThis.__npTrace("81278:81365:BinaryExpression", globalThis.__npTrace("81278:81320:BinaryExpression", globalThis.__npTrace("81278:81314:PropertyAccessExpression", globalThis.__npTrace("81278:81307:PropertyAccessExpression", globalThis.__npTrace("81278:81299:PropertyAccessExpression", globalThis.__npTrace("81278:81282:ThisKeyword", this).findReplaceState).matches).length) === globalThis.__npTrace("81319:81320:FirstLiteralToken", 0)) || globalThis.__npTrace("81324:81365:BinaryExpression", globalThis.__npTrace("81324:81358:PropertyAccessExpression", globalThis.__npTrace("81324:81345:PropertyAccessExpression", globalThis.__npTrace("81324:81328:ThisKeyword", this).findReplaceState).currentIndex) === globalThis.__npTrace("81363:81365:PrefixUnaryExpression", -globalThis.__npTrace("81364:81365:FirstLiteralToken", 1)))))
                return;
            const replaceWith = globalThis.__npTrace("81402:81434:PropertyAccessExpression", globalThis.__npTrace("81402:81428:PropertyAccessExpression", globalThis.__npTrace("81402:81410:PropertyAccessExpression", globalThis.__npTrace("81402:81406:ThisKeyword", this).dom).replaceQueryInput).value);
            const match = globalThis.__npTrace("81457:81522:ElementAccessExpression", globalThis.__npTrace("81457:81486:PropertyAccessExpression", globalThis.__npTrace("81457:81478:PropertyAccessExpression", globalThis.__npTrace("81457:81461:ThisKeyword", this).findReplaceState).matches)[globalThis.__npTrace("81487:81521:PropertyAccessExpression", globalThis.__npTrace("81487:81508:PropertyAccessExpression", globalThis.__npTrace("81487:81491:ThisKeyword", this).findReplaceState).currentIndex)]);
            const textarea = globalThis.__npTrace("81550:81565:PropertyAccessExpression", globalThis.__npTrace("81550:81558:PropertyAccessExpression", globalThis.__npTrace("81550:81554:ThisKeyword", this).dom).editor);
            const val = globalThis.__npTrace("81586:81600:PropertyAccessExpression", globalThis.__npTrace("81586:81594:Identifier", textarea).value);
            globalThis.__npTrace("81609:81696:BinaryExpression", globalThis.__npTrace("81609:81617:Identifier", textarea).value = globalThis.__npTrace("81626:81696:BinaryExpression", globalThis.__npTrace("81626:81669:BinaryExpression", globalThis.__npTrace("81626:81655:CallExpression", globalThis.__npTrace("81626:81629:Identifier", val).substring(globalThis.__npTrace("81640:81641:FirstLiteralToken", 0), globalThis.__npTrace("81643:81654:PropertyAccessExpression", globalThis.__npTrace("81643:81648:Identifier", match).start))) + globalThis.__npTrace("81658:81669:Identifier", replaceWith)) + globalThis.__npTrace("81672:81696:CallExpression", globalThis.__npTrace("81672:81675:Identifier", val).substring(globalThis.__npTrace("81686:81695:PropertyAccessExpression", globalThis.__npTrace("81686:81691:Identifier", match).end)))));
            const activeTab = globalThis.__npTrace("81725:81744:CallExpression", globalThis.__npTrace("81725:81729:ThisKeyword", this).getActiveTab());
            if (globalThis.__npTrace("81757:81766:Identifier", activeTab)) {
                globalThis.__npTrace("81779:81813:BinaryExpression", globalThis.__npTrace("81779:81788:Identifier", activeTab).content = globalThis.__npTrace("81799:81813:PropertyAccessExpression", globalThis.__npTrace("81799:81807:Identifier", textarea).value));
                globalThis.__npTrace("81824:81851:BinaryExpression", globalThis.__npTrace("81824:81833:Identifier", activeTab).isModified = globalThis.__npTrace("81847:81851:TrueKeyword", true));
            }
            globalThis.__npTrace("81869:81886:CallExpression", globalThis.__npTrace("81869:81873:ThisKeyword", this).renderTabs());
            globalThis.__npTrace("81895:81913:CallExpression", globalThis.__npTrace("81895:81899:ThisKeyword", this).executeFind());
        }
        replaceAll() {
            const query = globalThis.__npTrace("81965:81994:PropertyAccessExpression", globalThis.__npTrace("81965:81988:PropertyAccessExpression", globalThis.__npTrace("81965:81973:PropertyAccessExpression", globalThis.__npTrace("81965:81969:ThisKeyword", this).dom).findQueryInput).value);
            if (globalThis.__npTrace("82007:82013:PrefixUnaryExpression", !globalThis.__npTrace("82008:82013:Identifier", query)))
                return;
            const replaceWith = globalThis.__npTrace("82050:82082:PropertyAccessExpression", globalThis.__npTrace("82050:82076:PropertyAccessExpression", globalThis.__npTrace("82050:82058:PropertyAccessExpression", globalThis.__npTrace("82050:82054:ThisKeyword", this).dom).replaceQueryInput).value);
            const flags = globalThis.__npTrace("82105:82149:ConditionalExpression", globalThis.__npTrace("82105:82136:PropertyAccessExpression", globalThis.__npTrace("82105:82126:PropertyAccessExpression", globalThis.__npTrace("82105:82109:ThisKeyword", this).findReplaceState).matchCase) ? globalThis.__npTrace("82139:82142:StringLiteral", 'g') : globalThis.__npTrace("82145:82149:StringLiteral", 'gi'));
            const escaped = globalThis.__npTrace("82174:82218:CallExpression", globalThis.__npTrace("82174:82179:Identifier", query).replace(globalThis.__npTrace("82188:82209:RegularExpressionLiteral", /[.*+?^${}()|[\]\\]/g), globalThis.__npTrace("82211:82217:StringLiteral", '\\$&')));
            const regex = globalThis.__npTrace("82241:82267:NewExpression", new RegExp(globalThis.__npTrace("82252:82259:Identifier", escaped), globalThis.__npTrace("82261:82266:Identifier", flags)));
            const textarea = globalThis.__npTrace("82295:82310:PropertyAccessExpression", globalThis.__npTrace("82295:82303:PropertyAccessExpression", globalThis.__npTrace("82295:82299:ThisKeyword", this).dom).editor);
            globalThis.__npTrace("82319:82378:BinaryExpression", globalThis.__npTrace("82319:82327:Identifier", textarea).value = globalThis.__npTrace("82336:82378:CallExpression", globalThis.__npTrace("82336:82350:PropertyAccessExpression", globalThis.__npTrace("82336:82344:Identifier", textarea).value).replace(globalThis.__npTrace("82359:82364:Identifier", regex), globalThis.__npTrace("82366:82377:Identifier", replaceWith))));
            const activeTab = globalThis.__npTrace("82407:82426:CallExpression", globalThis.__npTrace("82407:82411:ThisKeyword", this).getActiveTab());
            if (globalThis.__npTrace("82439:82448:Identifier", activeTab)) {
                globalThis.__npTrace("82461:82495:BinaryExpression", globalThis.__npTrace("82461:82470:Identifier", activeTab).content = globalThis.__npTrace("82481:82495:PropertyAccessExpression", globalThis.__npTrace("82481:82489:Identifier", textarea).value));
                globalThis.__npTrace("82506:82533:BinaryExpression", globalThis.__npTrace("82506:82515:Identifier", activeTab).isModified = globalThis.__npTrace("82529:82533:TrueKeyword", true));
            }
            globalThis.__npTrace("82551:82568:CallExpression", globalThis.__npTrace("82551:82555:ThisKeyword", this).renderTabs());
            globalThis.__npTrace("82577:82595:CallExpression", globalThis.__npTrace("82577:82581:ThisKeyword", this).executeFind());
        }
        // --- Go To Line Dialog ---
        showGoToDialog() {
            globalThis.__npTrace("82671:82688:CallExpression", globalThis.__npTrace("82671:82675:ThisKeyword", this).closeMenus());
            const current = globalThis.__npTrace("82713:82747:PropertyAccessExpression", globalThis.__npTrace("82713:82742:CallExpression", globalThis.__npTrace("82713:82717:ThisKeyword", this).calculateCursorLineCol()).line);
            globalThis.__npTrace("82756:83667:CallExpression", globalThis.__npTrace("82756:82760:ThisKeyword", this).showModal(globalThis.__npTrace("82771:83666:ObjectLiteralExpression", {
                title: globalThis.__npTrace("82789:82801:StringLiteral", 'Go to line'),
                message: globalThis.__npTrace("82821:82835:StringLiteral", 'Line number:'),
                hasInput: globalThis.__npTrace("82856:82860:TrueKeyword", true),
                inputValue: globalThis.__npTrace("82883:82901:CallExpression", globalThis.__npTrace("82883:82890:Identifier", current).toString()),
                buttons: globalThis.__npTrace("82921:83657:ArrayLiteralExpression", [
                    globalThis.__npTrace("82934:83597:ObjectLiteralExpression", {
                        text: globalThis.__npTrace("82955:82962:StringLiteral", 'Go to'),
                        primary: globalThis.__npTrace("82986:82990:TrueKeyword", true),
                        action: (lineVal) => {
                            const lineNum = globalThis.__npTrace("83059:83086:CallExpression", parseInt(globalThis.__npTrace("83068:83081:BinaryExpression", globalThis.__npTrace("83068:83075:Identifier", lineVal) ?? globalThis.__npTrace("83079:83081:StringLiteral", '')), globalThis.__npTrace("83083:83085:FirstLiteralToken", 10)));
                            if (globalThis.__npTrace("83107:83137:BinaryExpression", globalThis.__npTrace("83107:83122:PrefixUnaryExpression", !globalThis.__npTrace("83108:83122:CallExpression", isNaN(globalThis.__npTrace("83114:83121:Identifier", lineNum)))) && globalThis.__npTrace("83126:83137:BinaryExpression", globalThis.__npTrace("83126:83133:Identifier", lineNum) > globalThis.__npTrace("83136:83137:FirstLiteralToken", 0)))) {
                                const lines = globalThis.__npTrace("83172:83205:CallExpression", globalThis.__npTrace("83172:83193:PropertyAccessExpression", globalThis.__npTrace("83172:83187:PropertyAccessExpression", globalThis.__npTrace("83172:83180:PropertyAccessExpression", globalThis.__npTrace("83172:83176:ThisKeyword", this).dom).editor).value).split(globalThis.__npTrace("83200:83204:StringLiteral", '\n')));
                                let targetPos = globalThis.__npTrace("83240:83241:FirstLiteralToken", 0);
                                for (let i = globalThis.__npTrace("83273:83274:FirstLiteralToken", 0); globalThis.__npTrace("83276:83315:BinaryExpression", globalThis.__npTrace("83276:83277:Identifier", i) < globalThis.__npTrace("83280:83315:CallExpression", globalThis.__npTrace("83280:83284:Identifier", Math).min(globalThis.__npTrace("83289:83300:BinaryExpression", globalThis.__npTrace("83289:83296:Identifier", lineNum) - globalThis.__npTrace("83299:83300:FirstLiteralToken", 1)), globalThis.__npTrace("83302:83314:PropertyAccessExpression", globalThis.__npTrace("83302:83307:Identifier", lines).length)))); globalThis.__npTrace("83317:83320:PostfixUnaryExpression", i++)) {
                                    globalThis.__npTrace("83343:83375:BinaryExpression", targetPos += globalThis.__npTrace("83356:83375:BinaryExpression", globalThis.__npTrace("83356:83371:PropertyAccessExpression", globalThis.__npTrace("83356:83364:ElementAccessExpression", globalThis.__npTrace("83356:83361:Identifier", lines)[globalThis.__npTrace("83362:83363:Identifier", i)]).length) + globalThis.__npTrace("83374:83375:FirstLiteralToken", 1)));
                                }
                                globalThis.__npTrace("83413:83468:CallExpression", globalThis.__npTrace("83413:83428:PropertyAccessExpression", globalThis.__npTrace("83413:83421:PropertyAccessExpression", globalThis.__npTrace("83413:83417:ThisKeyword", this).dom).editor).setSelectionRange(globalThis.__npTrace("83447:83456:Identifier", targetPos), globalThis.__npTrace("83458:83467:Identifier", targetPos)));
                                globalThis.__npTrace("83487:83510:CallExpression", globalThis.__npTrace("83487:83502:PropertyAccessExpression", globalThis.__npTrace("83487:83495:PropertyAccessExpression", globalThis.__npTrace("83487:83491:ThisKeyword", this).dom).editor).focus());
                                globalThis.__npTrace("83529:83551:CallExpression", globalThis.__npTrace("83529:83533:ThisKeyword", this).updateStatusBar());
                            }
                        }
                    }),
                    globalThis.__npTrace("83610:83646:ObjectLiteralExpression", { text: globalThis.__npTrace("83618:83626:StringLiteral", 'Cancel'), action: () => { } })
                ])
            })));
        }
        // --- Modal Dialog System ---
        showModal({ title, message, hasInput = globalThis.__npTrace("83758:83763:FalseKeyword", false), inputValue = globalThis.__npTrace("83778:83780:StringLiteral", ''), buttons = globalThis.__npTrace("83792:83794:ArrayLiteralExpression", []) }) {
            globalThis.__npTrace("83821:83861:BinaryExpression", globalThis.__npTrace("83821:83841:PropertyAccessExpression", globalThis.__npTrace("83821:83829:PropertyAccessExpression", globalThis.__npTrace("83821:83825:ThisKeyword", this).dom).dialogTitle).textContent = globalThis.__npTrace("83856:83861:Identifier", title));
            globalThis.__npTrace("83870:83914:BinaryExpression", globalThis.__npTrace("83870:83892:PropertyAccessExpression", globalThis.__npTrace("83870:83878:PropertyAccessExpression", globalThis.__npTrace("83870:83874:ThisKeyword", this).dom).dialogMessage).textContent = globalThis.__npTrace("83907:83914:Identifier", message));
            globalThis.__npTrace("83923:83963:BinaryExpression", globalThis.__npTrace("83923:83948:PropertyAccessExpression", globalThis.__npTrace("83923:83931:PropertyAccessExpression", globalThis.__npTrace("83923:83927:ThisKeyword", this).dom).dialogCustomBody).innerHTML = globalThis.__npTrace("83961:83963:StringLiteral", ''));
            let inputEl = globalThis.__npTrace("83988:83992:NullKeyword", null);
            if (globalThis.__npTrace("84005:84013:Identifier", hasInput)) {
                globalThis.__npTrace("84026:84067:BinaryExpression", inputEl = globalThis.__npTrace("84036:84067:CallExpression", globalThis.__npTrace("84036:84044:Identifier", document).createElement(globalThis.__npTrace("84059:84066:StringLiteral", 'input'))));
                globalThis.__npTrace("84078:84112:BinaryExpression", globalThis.__npTrace("84078:84085:Identifier", inputEl).className = globalThis.__npTrace("84098:84112:StringLiteral", 'dialog-input'));
                globalThis.__npTrace("84123:84144:BinaryExpression", globalThis.__npTrace("84123:84130:Identifier", inputEl).type = globalThis.__npTrace("84138:84144:StringLiteral", 'text'));
                globalThis.__npTrace("84155:84181:BinaryExpression", globalThis.__npTrace("84155:84162:Identifier", inputEl).value = globalThis.__npTrace("84171:84181:Identifier", inputValue));
                globalThis.__npTrace("84192:84238:CallExpression", globalThis.__npTrace("84192:84217:PropertyAccessExpression", globalThis.__npTrace("84192:84200:PropertyAccessExpression", globalThis.__npTrace("84192:84196:ThisKeyword", this).dom).dialogCustomBody).appendChild(globalThis.__npTrace("84230:84237:Identifier", inputEl)));
            }
            globalThis.__npTrace("84258:84295:BinaryExpression", globalThis.__npTrace("84258:84280:PropertyAccessExpression", globalThis.__npTrace("84258:84266:PropertyAccessExpression", globalThis.__npTrace("84258:84262:ThisKeyword", this).dom).dialogButtons).innerHTML = globalThis.__npTrace("84293:84295:StringLiteral", ''));
            globalThis.__npTrace("84304:84799:CallExpression", globalThis.__npTrace("84304:84311:Identifier", buttons).forEach(btnConfig => {
                const btn = globalThis.__npTrace("84356:84388:CallExpression", globalThis.__npTrace("84356:84364:Identifier", document).createElement(globalThis.__npTrace("84379:84387:StringLiteral", 'button')));
                globalThis.__npTrace("84399:84465:BinaryExpression", globalThis.__npTrace("84399:84402:Identifier", btn).className = globalThis.__npTrace("84415:84465:TemplateExpression", `fluent-btn ${globalThis.__npTrace("84429:84463:ConditionalExpression", globalThis.__npTrace("84429:84446:PropertyAccessExpression", globalThis.__npTrace("84429:84438:Identifier", btnConfig).primary) ? globalThis.__npTrace("84449:84458:StringLiteral", 'primary') : globalThis.__npTrace("84461:84463:StringLiteral", ''))}`));
                globalThis.__npTrace("84476:84508:BinaryExpression", globalThis.__npTrace("84476:84479:Identifier", btn).textContent = globalThis.__npTrace("84494:84508:PropertyAccessExpression", globalThis.__npTrace("84494:84503:Identifier", btnConfig).text));
                globalThis.__npTrace("84519:84738:CallExpression", globalThis.__npTrace("84519:84522:Identifier", btn).addEventListener(globalThis.__npTrace("84540:84547:StringLiteral", 'click'), () => {
                    globalThis.__npTrace("84568:84614:CallExpression", globalThis.__npTrace("84568:84599:PropertyAccessExpression", globalThis.__npTrace("84568:84589:PropertyAccessExpression", globalThis.__npTrace("84568:84576:PropertyAccessExpression", globalThis.__npTrace("84568:84572:ThisKeyword", this).dom).modalOverlay).classList).remove(globalThis.__npTrace("84607:84613:StringLiteral", 'open')));
                    if (globalThis.__npTrace("84631:84647:PropertyAccessExpression", globalThis.__npTrace("84631:84640:Identifier", btnConfig).action)) {
                        globalThis.__npTrace("84664:84712:CallExpression", globalThis.__npTrace("84664:84673:Identifier", btnConfig).action(globalThis.__npTrace("84681:84711:ConditionalExpression", globalThis.__npTrace("84681:84688:Identifier", inputEl) ? globalThis.__npTrace("84691:84704:PropertyAccessExpression", globalThis.__npTrace("84691:84698:Identifier", inputEl).value) : globalThis.__npTrace("84707:84711:NullKeyword", null))));
                    }
                }));
                globalThis.__npTrace("84749:84788:CallExpression", globalThis.__npTrace("84749:84771:PropertyAccessExpression", globalThis.__npTrace("84749:84757:PropertyAccessExpression", globalThis.__npTrace("84749:84753:ThisKeyword", this).dom).dialogButtons).appendChild(globalThis.__npTrace("84784:84787:Identifier", btn)));
            }));
            globalThis.__npTrace("84810:84853:CallExpression", globalThis.__npTrace("84810:84841:PropertyAccessExpression", globalThis.__npTrace("84810:84831:PropertyAccessExpression", globalThis.__npTrace("84810:84818:PropertyAccessExpression", globalThis.__npTrace("84810:84814:ThisKeyword", this).dom).modalOverlay).classList).add(globalThis.__npTrace("84846:84852:StringLiteral", 'open')));
            if (globalThis.__npTrace("84866:84873:Identifier", inputEl)) {
                globalThis.__npTrace("84886:84901:CallExpression", globalThis.__npTrace("84886:84893:Identifier", inputEl).focus());
                globalThis.__npTrace("84912:84928:CallExpression", globalThis.__npTrace("84912:84919:Identifier", inputEl).select());
                globalThis.__npTrace("84939:85329:CallExpression", globalThis.__npTrace("84939:84946:Identifier", inputEl).addEventListener(globalThis.__npTrace("84964:84973:StringLiteral", 'keydown'), (e) => {
                    if (globalThis.__npTrace("84999:85016:BinaryExpression", globalThis.__npTrace("84999:85004:PropertyAccessExpression", globalThis.__npTrace("84999:85000:Identifier", e).key) === globalThis.__npTrace("85009:85016:StringLiteral", 'Enter'))) {
                        const primaryBtn = globalThis.__npTrace("85052:85149:BinaryExpression", globalThis.__npTrace("85052:85111:CallExpression", globalThis.__npTrace("85052:85074:PropertyAccessExpression", globalThis.__npTrace("85052:85060:PropertyAccessExpression", globalThis.__npTrace("85052:85056:ThisKeyword", this).dom).dialogButtons).querySelector(globalThis.__npTrace("85089:85110:StringLiteral", '.fluent-btn.primary'))) || globalThis.__npTrace("85115:85149:ElementAccessExpression", globalThis.__npTrace("85115:85146:PropertyAccessExpression", globalThis.__npTrace("85115:85137:PropertyAccessExpression", globalThis.__npTrace("85115:85123:PropertyAccessExpression", globalThis.__npTrace("85115:85119:ThisKeyword", this).dom).dialogButtons).children)[globalThis.__npTrace("85147:85148:FirstLiteralToken", 0)]));
                        if (globalThis.__npTrace("85168:85178:Identifier", primaryBtn))
                            globalThis.__npTrace("85180:85198:CallExpression", globalThis.__npTrace("85180:85190:Identifier", primaryBtn).click());
                    }
                    else if (globalThis.__npTrace("85222:85240:BinaryExpression", globalThis.__npTrace("85222:85227:PropertyAccessExpression", globalThis.__npTrace("85222:85223:Identifier", e).key) === globalThis.__npTrace("85232:85240:StringLiteral", 'Escape'))) {
                        globalThis.__npTrace("85257:85303:CallExpression", globalThis.__npTrace("85257:85288:PropertyAccessExpression", globalThis.__npTrace("85257:85278:PropertyAccessExpression", globalThis.__npTrace("85257:85265:PropertyAccessExpression", globalThis.__npTrace("85257:85261:ThisKeyword", this).dom).modalOverlay).classList).remove(globalThis.__npTrace("85296:85302:StringLiteral", 'open')));
                    }
                }));
            }
        }
        // --- Settings Synchronization & View ---
        openSettings(scrollToSection = globalThis.__npTrace("85448:85452:NullKeyword", null)) {
            globalThis.__npTrace("85463:85480:CallExpression", globalThis.__npTrace("85463:85467:ThisKeyword", this).closeMenus());
            globalThis.__npTrace("85489:85532:CallExpression", globalThis.__npTrace("85489:85520:PropertyAccessExpression", globalThis.__npTrace("85489:85510:PropertyAccessExpression", globalThis.__npTrace("85489:85497:PropertyAccessExpression", globalThis.__npTrace("85489:85493:ThisKeyword", this).dom).settingsView).classList).add(globalThis.__npTrace("85525:85531:StringLiteral", 'open')));
            if (globalThis.__npTrace("85545:85560:Identifier", scrollToSection)) {
                const target = globalThis.__npTrace("85588:85628:CallExpression", globalThis.__npTrace("85588:85596:Identifier", document).getElementById(globalThis.__npTrace("85612:85627:Identifier", scrollToSection)));
                if (globalThis.__npTrace("85643:85649:Identifier", target)) {
                    globalThis.__npTrace("85664:85696:CallExpression", globalThis.__npTrace("85664:85680:PropertyAccessExpression", globalThis.__npTrace("85664:85670:Identifier", target).classList).add(globalThis.__npTrace("85685:85695:StringLiteral", 'expanded')));
                    globalThis.__npTrace("85709:85754:CallExpression", globalThis.__npTrace("85709:85715:Identifier", target).scrollIntoView(globalThis.__npTrace("85731:85753:ObjectLiteralExpression", { behavior: globalThis.__npTrace("85743:85751:StringLiteral", 'smooth') })));
                }
            }
        }
        closeSettings() {
            globalThis.__npTrace("85815:85861:CallExpression", globalThis.__npTrace("85815:85846:PropertyAccessExpression", globalThis.__npTrace("85815:85836:PropertyAccessExpression", globalThis.__npTrace("85815:85823:PropertyAccessExpression", globalThis.__npTrace("85815:85819:ThisKeyword", this).dom).settingsView).classList).remove(globalThis.__npTrace("85854:85860:StringLiteral", 'open')));
            globalThis.__npTrace("85870:85893:CallExpression", globalThis.__npTrace("85870:85885:PropertyAccessExpression", globalThis.__npTrace("85870:85878:PropertyAccessExpression", globalThis.__npTrace("85870:85874:ThisKeyword", this).dom).editor).focus());
        }
        syncSettingsUI() {
            // Theme
            const themeSelect = globalThis.__npTrace("85971:86018:CallExpression", globalThis.__npTrace("85971:85979:Identifier", document).getElementById(globalThis.__npTrace("85995:86017:StringLiteral", 'setting-theme-select')));
            if (globalThis.__npTrace("86031:86042:Identifier", themeSelect))
                globalThis.__npTrace("86044:86083:BinaryExpression", globalThis.__npTrace("86044:86055:Identifier", themeSelect).value = globalThis.__npTrace("86064:86083:PropertyAccessExpression", globalThis.__npTrace("86064:86077:PropertyAccessExpression", globalThis.__npTrace("86064:86068:ThisKeyword", this).settings).theme));
            // Font
            const fontFam = globalThis.__npTrace("86125:86171:CallExpression", globalThis.__npTrace("86125:86133:Identifier", document).getElementById(globalThis.__npTrace("86149:86170:StringLiteral", 'setting-font-family')));
            if (globalThis.__npTrace("86184:86191:Identifier", fontFam))
                globalThis.__npTrace("86193:86233:BinaryExpression", globalThis.__npTrace("86193:86200:Identifier", fontFam).value = globalThis.__npTrace("86209:86233:PropertyAccessExpression", globalThis.__npTrace("86209:86222:PropertyAccessExpression", globalThis.__npTrace("86209:86213:ThisKeyword", this).settings).fontFamily));
            const fontStyle = globalThis.__npTrace("86260:86305:CallExpression", globalThis.__npTrace("86260:86268:Identifier", document).getElementById(globalThis.__npTrace("86284:86304:StringLiteral", 'setting-font-style')));
            if (globalThis.__npTrace("86318:86327:Identifier", fontStyle))
                globalThis.__npTrace("86329:86370:BinaryExpression", globalThis.__npTrace("86329:86338:Identifier", fontStyle).value = globalThis.__npTrace("86347:86370:PropertyAccessExpression", globalThis.__npTrace("86347:86360:PropertyAccessExpression", globalThis.__npTrace("86347:86351:ThisKeyword", this).settings).fontStyle));
            const fontSize = globalThis.__npTrace("86396:86440:CallExpression", globalThis.__npTrace("86396:86404:Identifier", document).getElementById(globalThis.__npTrace("86420:86439:StringLiteral", 'setting-font-size')));
            if (globalThis.__npTrace("86453:86461:Identifier", fontSize))
                globalThis.__npTrace("86463:86502:BinaryExpression", globalThis.__npTrace("86463:86471:Identifier", fontSize).value = globalThis.__npTrace("86480:86502:PropertyAccessExpression", globalThis.__npTrace("86480:86493:PropertyAccessExpression", globalThis.__npTrace("86480:86484:ThisKeyword", this).settings).fontSize));
            // Opening files
            const openFiles = globalThis.__npTrace("86555:86603:CallExpression", globalThis.__npTrace("86555:86563:Identifier", document).getElementById(globalThis.__npTrace("86579:86602:StringLiteral", 'setting-opening-files')));
            if (globalThis.__npTrace("86616:86625:Identifier", openFiles))
                globalThis.__npTrace("86627:86671:BinaryExpression", globalThis.__npTrace("86627:86636:Identifier", openFiles).value = globalThis.__npTrace("86645:86671:PropertyAccessExpression", globalThis.__npTrace("86645:86658:PropertyAccessExpression", globalThis.__npTrace("86645:86649:ThisKeyword", this).settings).openingFiles));
            // Toggles
            globalThis.__npTrace("86700:86773:CallExpression", globalThis.__npTrace("86700:86704:ThisKeyword", this).updateToggleState(globalThis.__npTrace("86723:86748:StringLiteral", 'toggle-setting-wordwrap'), globalThis.__npTrace("86750:86772:PropertyAccessExpression", globalThis.__npTrace("86750:86763:PropertyAccessExpression", globalThis.__npTrace("86750:86754:ThisKeyword", this).settings).wordWrap)));
            globalThis.__npTrace("86782:86859:CallExpression", globalThis.__npTrace("86782:86786:ThisKeyword", this).updateToggleState(globalThis.__npTrace("86805:86832:StringLiteral", 'toggle-setting-formatting'), globalThis.__npTrace("86834:86858:PropertyAccessExpression", globalThis.__npTrace("86834:86847:PropertyAccessExpression", globalThis.__npTrace("86834:86838:ThisKeyword", this).settings).formatting)));
            globalThis.__npTrace("86868:86955:CallExpression", globalThis.__npTrace("86868:86872:ThisKeyword", this).updateToggleState(globalThis.__npTrace("86891:86920:StringLiteral", 'toggle-setting-recent-files'), globalThis.__npTrace("86922:86954:PropertyAccessExpression", globalThis.__npTrace("86922:86935:PropertyAccessExpression", globalThis.__npTrace("86922:86926:ThisKeyword", this).settings).recentFilesEnabled)));
            globalThis.__npTrace("86964:87041:CallExpression", globalThis.__npTrace("86964:86968:ThisKeyword", this).updateToggleState(globalThis.__npTrace("86987:87014:StringLiteral", 'toggle-setting-spellcheck'), globalThis.__npTrace("87016:87040:PropertyAccessExpression", globalThis.__npTrace("87016:87029:PropertyAccessExpression", globalThis.__npTrace("87016:87020:ThisKeyword", this).settings).spellCheck)));
        }
        updateToggleState(elementId, isChecked) {
            const el = globalThis.__npTrace("87134:87168:CallExpression", globalThis.__npTrace("87134:87142:Identifier", document).getElementById(globalThis.__npTrace("87158:87167:Identifier", elementId)));
            if (globalThis.__npTrace("87181:87184:PrefixUnaryExpression", !globalThis.__npTrace("87182:87184:Identifier", el)))
                return;
            if (globalThis.__npTrace("87205:87214:Identifier", isChecked)) {
                globalThis.__npTrace("87227:87249:CallExpression", globalThis.__npTrace("87227:87239:PropertyAccessExpression", globalThis.__npTrace("87227:87229:Identifier", el).classList).add(globalThis.__npTrace("87244:87248:StringLiteral", 'on')));
                globalThis.__npTrace("87260:87312:BinaryExpression", globalThis.__npTrace("87260:87293:CallExpression", globalThis.__npTrace("87260:87262:Identifier", el).querySelector(globalThis.__npTrace("87277:87292:StringLiteral", '.toggle-label'))).textContent = globalThis.__npTrace("87308:87312:StringLiteral", 'On'));
            }
            else {
                globalThis.__npTrace("87339:87364:CallExpression", globalThis.__npTrace("87339:87351:PropertyAccessExpression", globalThis.__npTrace("87339:87341:Identifier", el).classList).remove(globalThis.__npTrace("87359:87363:StringLiteral", 'on')));
                globalThis.__npTrace("87375:87428:BinaryExpression", globalThis.__npTrace("87375:87408:CallExpression", globalThis.__npTrace("87375:87377:Identifier", el).querySelector(globalThis.__npTrace("87392:87407:StringLiteral", '.toggle-label'))).textContent = globalThis.__npTrace("87423:87428:StringLiteral", 'Off'));
            }
        }
        // --- Menus Management - Seamless Zero-Gap Positioning ---
        toggleMenu(menuName) {
            if (globalThis.__npTrace("87560:87588:BinaryExpression", globalThis.__npTrace("87560:87575:PropertyAccessExpression", globalThis.__npTrace("87560:87564:ThisKeyword", this).activeMenu) === globalThis.__npTrace("87580:87588:Identifier", menuName))) {
                globalThis.__npTrace("87601:87618:CallExpression", globalThis.__npTrace("87601:87605:ThisKeyword", this).closeMenus());
                return;
            }
            globalThis.__npTrace("87653:87670:CallExpression", globalThis.__npTrace("87653:87657:ThisKeyword", this).closeMenus());
            globalThis.__npTrace("87679:87705:BinaryExpression", globalThis.__npTrace("87679:87683:ThisKeyword", this).activeMenu = globalThis.__npTrace("87697:87705:Identifier", menuName));
            let flyout = globalThis.__npTrace("87729:87733:NullKeyword", null);
            let btn = globalThis.__npTrace("87752:87756:NullKeyword", null);
            if (globalThis.__npTrace("87771:87790:BinaryExpression", globalThis.__npTrace("87771:87779:Identifier", menuName) === globalThis.__npTrace("87784:87790:StringLiteral", 'file'))) {
                globalThis.__npTrace("87803:87831:BinaryExpression", flyout = globalThis.__npTrace("87812:87831:PropertyAccessExpression", globalThis.__npTrace("87812:87820:PropertyAccessExpression", globalThis.__npTrace("87812:87816:ThisKeyword", this).dom).flyoutFile));
                globalThis.__npTrace("87842:87868:BinaryExpression", btn = globalThis.__npTrace("87848:87868:PropertyAccessExpression", globalThis.__npTrace("87848:87856:PropertyAccessExpression", globalThis.__npTrace("87848:87852:ThisKeyword", this).dom).menuBtnFile));
            }
            else if (globalThis.__npTrace("87888:87907:BinaryExpression", globalThis.__npTrace("87888:87896:Identifier", menuName) === globalThis.__npTrace("87901:87907:StringLiteral", 'edit'))) {
                globalThis.__npTrace("87920:87948:BinaryExpression", flyout = globalThis.__npTrace("87929:87948:PropertyAccessExpression", globalThis.__npTrace("87929:87937:PropertyAccessExpression", globalThis.__npTrace("87929:87933:ThisKeyword", this).dom).flyoutEdit));
                globalThis.__npTrace("87959:87985:BinaryExpression", btn = globalThis.__npTrace("87965:87985:PropertyAccessExpression", globalThis.__npTrace("87965:87973:PropertyAccessExpression", globalThis.__npTrace("87965:87969:ThisKeyword", this).dom).menuBtnEdit));
            }
            else if (globalThis.__npTrace("88005:88024:BinaryExpression", globalThis.__npTrace("88005:88013:Identifier", menuName) === globalThis.__npTrace("88018:88024:StringLiteral", 'view'))) {
                globalThis.__npTrace("88037:88065:BinaryExpression", flyout = globalThis.__npTrace("88046:88065:PropertyAccessExpression", globalThis.__npTrace("88046:88054:PropertyAccessExpression", globalThis.__npTrace("88046:88050:ThisKeyword", this).dom).flyoutView));
                globalThis.__npTrace("88076:88102:BinaryExpression", btn = globalThis.__npTrace("88082:88102:PropertyAccessExpression", globalThis.__npTrace("88082:88090:PropertyAccessExpression", globalThis.__npTrace("88082:88086:ThisKeyword", this).dom).menuBtnView));
            }
            if (globalThis.__npTrace("88126:88139:BinaryExpression", globalThis.__npTrace("88126:88132:Identifier", flyout) && globalThis.__npTrace("88136:88139:Identifier", btn))) {
                globalThis.__npTrace("88152:88177:CallExpression", globalThis.__npTrace("88152:88165:PropertyAccessExpression", globalThis.__npTrace("88152:88155:Identifier", btn).classList).add(globalThis.__npTrace("88170:88176:StringLiteral", 'open')));
                globalThis.__npTrace("88188:88216:CallExpression", globalThis.__npTrace("88188:88204:PropertyAccessExpression", globalThis.__npTrace("88188:88194:Identifier", flyout).classList).add(globalThis.__npTrace("88209:88215:StringLiteral", 'open')));
                // Align horizontally with menu button and vertically flush with menubar bottom (36px)
                globalThis.__npTrace("88323:88364:BinaryExpression", globalThis.__npTrace("88323:88335:PropertyAccessExpression", globalThis.__npTrace("88323:88329:Identifier", flyout).style).left = globalThis.__npTrace("88343:88364:TemplateExpression", `${globalThis.__npTrace("88346:88360:PropertyAccessExpression", globalThis.__npTrace("88346:88349:Identifier", btn).offsetLeft)}px`));
                globalThis.__npTrace("88375:88400:BinaryExpression", globalThis.__npTrace("88375:88387:PropertyAccessExpression", globalThis.__npTrace("88375:88381:Identifier", flyout).style).top = globalThis.__npTrace("88394:88400:StringLiteral", '36px'));
            }
        }
        closeMenus() {
            globalThis.__npTrace("88447:88469:BinaryExpression", globalThis.__npTrace("88447:88451:ThisKeyword", this).activeMenu = globalThis.__npTrace("88465:88469:NullKeyword", null));
            globalThis.__npTrace("88478:88562:CallExpression", globalThis.__npTrace("88478:88521:CallExpression", globalThis.__npTrace("88478:88486:Identifier", document).querySelectorAll(globalThis.__npTrace("88504:88520:StringLiteral", '.menu-item-btn'))).forEach(b => globalThis.__npTrace("88535:88561:CallExpression", globalThis.__npTrace("88535:88546:PropertyAccessExpression", globalThis.__npTrace("88535:88536:Identifier", b).classList).remove(globalThis.__npTrace("88554:88560:StringLiteral", 'open')))));
            globalThis.__npTrace("88571:88653:CallExpression", globalThis.__npTrace("88571:88612:CallExpression", globalThis.__npTrace("88571:88579:Identifier", document).querySelectorAll(globalThis.__npTrace("88597:88611:StringLiteral", '.flyout-menu'))).forEach(f => globalThis.__npTrace("88626:88652:CallExpression", globalThis.__npTrace("88626:88637:PropertyAccessExpression", globalThis.__npTrace("88626:88627:Identifier", f).classList).remove(globalThis.__npTrace("88645:88651:StringLiteral", 'open')))));
        }
        // --- Event Listeners & Dispatchers ---
        attachGlobalEvents() {
            const editor = globalThis.__npTrace("88760:88775:PropertyAccessExpression", globalThis.__npTrace("88760:88768:PropertyAccessExpression", globalThis.__npTrace("88760:88764:ThisKeyword", this).dom).editor);
            // Text input & modification
            globalThis.__npTrace("88822:89249:CallExpression", globalThis.__npTrace("88822:88828:Identifier", editor).addEventListener(globalThis.__npTrace("88846:88853:StringLiteral", 'input'), () => {
                const activeTab = globalThis.__npTrace("88890:88909:CallExpression", globalThis.__npTrace("88890:88894:ThisKeyword", this).getActiveTab());
                if (globalThis.__npTrace("88924:88933:Identifier", activeTab)) {
                    globalThis.__npTrace("88948:88980:BinaryExpression", globalThis.__npTrace("88948:88957:Identifier", activeTab).content = globalThis.__npTrace("88968:88980:PropertyAccessExpression", globalThis.__npTrace("88968:88974:Identifier", editor).value));
                    if (globalThis.__npTrace("88997:89018:PrefixUnaryExpression", !globalThis.__npTrace("88998:89018:PropertyAccessExpression", globalThis.__npTrace("88998:89007:Identifier", activeTab).isModified))) {
                        globalThis.__npTrace("89035:89062:BinaryExpression", globalThis.__npTrace("89035:89044:Identifier", activeTab).isModified = globalThis.__npTrace("89058:89062:TrueKeyword", true));
                        globalThis.__npTrace("89077:89094:CallExpression", globalThis.__npTrace("89077:89081:ThisKeyword", this).renderTabs());
                    }
                }
                globalThis.__npTrace("89129:89151:CallExpression", globalThis.__npTrace("89129:89133:ThisKeyword", this).updateStatusBar());
                if (globalThis.__npTrace("89166:89194:PropertyAccessExpression", globalThis.__npTrace("89166:89187:PropertyAccessExpression", globalThis.__npTrace("89166:89170:ThisKeyword", this).findReplaceState).isOpen)) {
                    globalThis.__npTrace("89209:89227:CallExpression", globalThis.__npTrace("89209:89213:ThisKeyword", this).executeFind());
                }
            }));
            // Cursor movement
            globalThis.__npTrace("89286:89408:CallExpression", globalThis.__npTrace("89286:89314:ArrayLiteralExpression", [globalThis.__npTrace("89287:89294:StringLiteral", 'keyup'), globalThis.__npTrace("89296:89303:StringLiteral", 'click'), globalThis.__npTrace("89305:89313:StringLiteral", 'select')]).forEach(ev => {
                globalThis.__npTrace("89340:89397:CallExpression", globalThis.__npTrace("89340:89346:Identifier", editor).addEventListener(globalThis.__npTrace("89364:89366:Identifier", ev), () => globalThis.__npTrace("89374:89396:CallExpression", globalThis.__npTrace("89374:89378:ThisKeyword", this).updateStatusBar())));
            }));
            // Tab key indent
            globalThis.__npTrace("89444:90075:CallExpression", globalThis.__npTrace("89444:89450:Identifier", editor).addEventListener(globalThis.__npTrace("89468:89477:StringLiteral", 'keydown'), (e) => {
                if (globalThis.__npTrace("89501:89516:BinaryExpression", globalThis.__npTrace("89501:89506:PropertyAccessExpression", globalThis.__npTrace("89501:89502:Identifier", e).key) === globalThis.__npTrace("89511:89516:StringLiteral", 'Tab'))) {
                    globalThis.__npTrace("89531:89549:CallExpression", globalThis.__npTrace("89531:89532:Identifier", e).preventDefault());
                    const start = globalThis.__npTrace("89576:89597:PropertyAccessExpression", globalThis.__npTrace("89576:89582:Identifier", editor).selectionStart);
                    const end = globalThis.__npTrace("89622:89641:PropertyAccessExpression", globalThis.__npTrace("89622:89628:Identifier", editor).selectionEnd);
                    globalThis.__npTrace("89654:89738:BinaryExpression", globalThis.__npTrace("89654:89660:Identifier", editor).value = globalThis.__npTrace("89669:89738:BinaryExpression", globalThis.__npTrace("89669:89708:BinaryExpression", globalThis.__npTrace("89669:89701:CallExpression", globalThis.__npTrace("89669:89681:PropertyAccessExpression", globalThis.__npTrace("89669:89675:Identifier", editor).value).substring(globalThis.__npTrace("89692:89693:FirstLiteralToken", 0), globalThis.__npTrace("89695:89700:Identifier", start))) + globalThis.__npTrace("89704:89708:StringLiteral", '\t')) + globalThis.__npTrace("89711:89738:CallExpression", globalThis.__npTrace("89711:89723:PropertyAccessExpression", globalThis.__npTrace("89711:89717:Identifier", editor).value).substring(globalThis.__npTrace("89734:89737:Identifier", end)))));
                    globalThis.__npTrace("89751:89806:BinaryExpression", globalThis.__npTrace("89751:89757:Identifier", editor).selectionStart = globalThis.__npTrace("89775:89806:BinaryExpression", globalThis.__npTrace("89775:89781:Identifier", editor).selectionEnd = globalThis.__npTrace("89797:89806:BinaryExpression", globalThis.__npTrace("89797:89802:Identifier", start) + globalThis.__npTrace("89805:89806:FirstLiteralToken", 1))));
                    const activeTab = globalThis.__npTrace("89837:89856:CallExpression", globalThis.__npTrace("89837:89841:ThisKeyword", this).getActiveTab());
                    if (globalThis.__npTrace("89873:89882:Identifier", activeTab)) {
                        globalThis.__npTrace("89899:89931:BinaryExpression", globalThis.__npTrace("89899:89908:Identifier", activeTab).content = globalThis.__npTrace("89919:89931:PropertyAccessExpression", globalThis.__npTrace("89919:89925:Identifier", editor).value));
                        globalThis.__npTrace("89946:89973:BinaryExpression", globalThis.__npTrace("89946:89955:Identifier", activeTab).isModified = globalThis.__npTrace("89969:89973:TrueKeyword", true));
                        globalThis.__npTrace("89988:90005:CallExpression", globalThis.__npTrace("89988:89992:ThisKeyword", this).renderTabs());
                    }
                    globalThis.__npTrace("90031:90053:CallExpression", globalThis.__npTrace("90031:90035:ThisKeyword", this).updateStatusBar());
                }
            }));
            // Window controls
            globalThis.__npTrace("90112:90771:CallExpression", globalThis.__npTrace("90112:90152:CallExpression", globalThis.__npTrace("90112:90120:Identifier", document).getElementById(globalThis.__npTrace("90136:90151:StringLiteral", 'btn-win-close'))).addEventListener(globalThis.__npTrace("90170:90177:StringLiteral", 'click'), () => {
                const hasUnsaved = globalThis.__npTrace("90215:90248:CallExpression", globalThis.__npTrace("90215:90224:PropertyAccessExpression", globalThis.__npTrace("90215:90219:ThisKeyword", this).tabs).some(t => globalThis.__npTrace("90235:90247:PropertyAccessExpression", globalThis.__npTrace("90235:90236:Identifier", t).isModified)));
                if (globalThis.__npTrace("90263:90273:Identifier", hasUnsaved)) {
                    globalThis.__npTrace("90288:90704:CallExpression", globalThis.__npTrace("90288:90292:ThisKeyword", this).showModal(globalThis.__npTrace("90303:90703:ObjectLiteralExpression", {
                        title: globalThis.__npTrace("90325:90335:StringLiteral", 'PowerPad'),
                        message: globalThis.__npTrace("90359:90422:StringLiteral", 'You have unsaved changes. Do you want to save before closing?'),
                        buttons: globalThis.__npTrace("90446:90690:ArrayLiteralExpression", [
                            globalThis.__npTrace("90463:90553:ObjectLiteralExpression", { text: globalThis.__npTrace("90471:90481:StringLiteral", 'Save All'), primary: globalThis.__npTrace("90492:90496:TrueKeyword", true), action: () => { globalThis.__npTrace("90514:90532:CallExpression", globalThis.__npTrace("90514:90518:ThisKeyword", this).saveAllTabs()); globalThis.__npTrace("90534:90548:CallExpression", globalThis.__npTrace("90534:90540:Identifier", window).close()); } }),
                            globalThis.__npTrace("90570:90622:ObjectLiteralExpression", { text: globalThis.__npTrace("90578:90590:StringLiteral", "Don't Save"), action: () => globalThis.__npTrace("90606:90620:CallExpression", globalThis.__npTrace("90606:90612:Identifier", window).close()) }),
                            globalThis.__npTrace("90639:90675:ObjectLiteralExpression", { text: globalThis.__npTrace("90647:90655:StringLiteral", 'Cancel'), action: () => { } })
                        ])
                    })));
                }
                else {
                    globalThis.__npTrace("90735:90749:CallExpression", globalThis.__npTrace("90735:90741:Identifier", window).close());
                }
            }));
            globalThis.__npTrace("90782:91064:CallExpression", globalThis.__npTrace("90782:90820:CallExpression", globalThis.__npTrace("90782:90790:Identifier", document).getElementById(globalThis.__npTrace("90806:90819:StringLiteral", 'btn-win-max'))).addEventListener(globalThis.__npTrace("90838:90845:StringLiteral", 'click'), () => {
                if (globalThis.__npTrace("90868:90895:PrefixUnaryExpression", !globalThis.__npTrace("90869:90895:PropertyAccessExpression", globalThis.__npTrace("90869:90877:Identifier", document).fullscreenElement))) {
                    globalThis.__npTrace("90910:90970:CallExpression", globalThis.__npTrace("90910:90954:CallExpression", globalThis.__npTrace("90910:90934:PropertyAccessExpression", globalThis.__npTrace("90910:90918:Identifier", document).documentElement).requestFullscreen()).catch(() => { }));
                }
                else {
                    globalThis.__npTrace("91001:91042:CallExpression", globalThis.__npTrace("91001:91026:CallExpression", globalThis.__npTrace("91001:91009:Identifier", document).exitFullscreen()).catch(() => { }));
                }
            }));
            // Tabs Header button
            globalThis.__npTrace("91104:91189:CallExpression", globalThis.__npTrace("91104:91122:PropertyAccessExpression", globalThis.__npTrace("91104:91112:PropertyAccessExpression", globalThis.__npTrace("91104:91108:ThisKeyword", this).dom).btnAddTab).addEventListener(globalThis.__npTrace("91140:91147:StringLiteral", 'click'), () => globalThis.__npTrace("91155:91188:CallExpression", globalThis.__npTrace("91155:91159:ThisKeyword", this).createNewTab(globalThis.__npTrace("91173:91183:StringLiteral", 'Untitled'), globalThis.__npTrace("91185:91187:StringLiteral", '')))));
            // Menu button click & hover navigation
            const menuPairs = globalThis.__npTrace("91265:91436:ArrayLiteralExpression", [
                globalThis.__npTrace("91276:91319:ObjectLiteralExpression", { name: globalThis.__npTrace("91284:91290:StringLiteral", 'file'), btn: globalThis.__npTrace("91297:91317:PropertyAccessExpression", globalThis.__npTrace("91297:91305:PropertyAccessExpression", globalThis.__npTrace("91297:91301:ThisKeyword", this).dom).menuBtnFile) }),
                globalThis.__npTrace("91330:91373:ObjectLiteralExpression", { name: globalThis.__npTrace("91338:91344:StringLiteral", 'edit'), btn: globalThis.__npTrace("91351:91371:PropertyAccessExpression", globalThis.__npTrace("91351:91359:PropertyAccessExpression", globalThis.__npTrace("91351:91355:ThisKeyword", this).dom).menuBtnEdit) }),
                globalThis.__npTrace("91384:91427:ObjectLiteralExpression", { name: globalThis.__npTrace("91392:91398:StringLiteral", 'view'), btn: globalThis.__npTrace("91405:91425:PropertyAccessExpression", globalThis.__npTrace("91405:91413:PropertyAccessExpression", globalThis.__npTrace("91405:91409:ThisKeyword", this).dom).menuBtnView) })
            ]);
            globalThis.__npTrace("91447:91810:CallExpression", globalThis.__npTrace("91447:91456:Identifier", menuPairs).forEach(({ name, btn }) => {
                globalThis.__npTrace("91495:91623:CallExpression", globalThis.__npTrace("91495:91498:Identifier", btn).addEventListener(globalThis.__npTrace("91516:91523:StringLiteral", 'click'), (e) => {
                    globalThis.__npTrace("91557:91576:CallExpression", globalThis.__npTrace("91557:91558:Identifier", e).stopPropagation());
                    globalThis.__npTrace("91589:91610:CallExpression", globalThis.__npTrace("91589:91593:ThisKeyword", this).toggleMenu(globalThis.__npTrace("91605:91609:Identifier", name)));
                }));
                globalThis.__npTrace("91634:91799:CallExpression", globalThis.__npTrace("91634:91637:Identifier", btn).addEventListener(globalThis.__npTrace("91655:91667:StringLiteral", 'mouseenter'), () => {
                    if (globalThis.__npTrace("91692:91735:BinaryExpression", globalThis.__npTrace("91692:91707:PropertyAccessExpression", globalThis.__npTrace("91692:91696:ThisKeyword", this).activeMenu) && globalThis.__npTrace("91711:91735:BinaryExpression", globalThis.__npTrace("91711:91726:PropertyAccessExpression", globalThis.__npTrace("91711:91715:ThisKeyword", this).activeMenu) !== globalThis.__npTrace("91731:91735:Identifier", name)))) {
                        globalThis.__npTrace("91752:91773:CallExpression", globalThis.__npTrace("91752:91756:ThisKeyword", this).toggleMenu(globalThis.__npTrace("91768:91772:Identifier", name)));
                    }
                }));
            }));
            // Settings toggle
            globalThis.__npTrace("91847:91926:CallExpression", globalThis.__npTrace("91847:91873:PropertyAccessExpression", globalThis.__npTrace("91847:91855:PropertyAccessExpression", globalThis.__npTrace("91847:91851:ThisKeyword", this).dom).btnSettingsToggle).addEventListener(globalThis.__npTrace("91891:91898:StringLiteral", 'click'), () => globalThis.__npTrace("91906:91925:CallExpression", globalThis.__npTrace("91906:91910:ThisKeyword", this).openSettings())));
            globalThis.__npTrace("91935:92013:CallExpression", globalThis.__npTrace("91935:91959:PropertyAccessExpression", globalThis.__npTrace("91935:91943:PropertyAccessExpression", globalThis.__npTrace("91935:91939:ThisKeyword", this).dom).settingsBtnBack).addEventListener(globalThis.__npTrace("91977:91984:StringLiteral", 'click'), () => globalThis.__npTrace("91992:92012:CallExpression", globalThis.__npTrace("91992:91996:ThisKeyword", this).closeSettings())));
            const settingsWinClose = globalThis.__npTrace("92047:92092:CallExpression", globalThis.__npTrace("92047:92055:Identifier", document).getElementById(globalThis.__npTrace("92071:92091:StringLiteral", 'settings-win-close')));
            if (globalThis.__npTrace("92105:92121:Identifier", settingsWinClose))
                globalThis.__npTrace("92123:92193:CallExpression", globalThis.__npTrace("92123:92139:Identifier", settingsWinClose).addEventListener(globalThis.__npTrace("92157:92164:StringLiteral", 'click'), () => globalThis.__npTrace("92172:92192:CallExpression", globalThis.__npTrace("92172:92176:ThisKeyword", this).closeSettings())));
            // Outside click closes menus
            globalThis.__npTrace("92241:92451:CallExpression", globalThis.__npTrace("92241:92247:Identifier", window).addEventListener(globalThis.__npTrace("92265:92272:StringLiteral", 'click'), (e) => {
                if (globalThis.__npTrace("92296:92397:BinaryExpression", globalThis.__npTrace("92296:92347:PrefixUnaryExpression", !globalThis.__npTrace("92297:92347:CallExpression", globalThis.__npTrace("92297:92318:ParenthesizedExpression", (globalThis.__npTrace("92298:92317:AsExpression", globalThis.__npTrace("92298:92306:PropertyAccessExpression", globalThis.__npTrace("92298:92299:Identifier", e).target)))).closest(globalThis.__npTrace("92327:92346:StringLiteral", '.powerpad-menubar')))) && globalThis.__npTrace("92351:92397:PrefixUnaryExpression", !globalThis.__npTrace("92352:92397:CallExpression", globalThis.__npTrace("92352:92373:ParenthesizedExpression", (globalThis.__npTrace("92353:92372:AsExpression", globalThis.__npTrace("92353:92361:PropertyAccessExpression", globalThis.__npTrace("92353:92354:Identifier", e).target)))).closest(globalThis.__npTrace("92382:92396:StringLiteral", '.flyout-menu')))))) {
                    globalThis.__npTrace("92412:92429:CallExpression", globalThis.__npTrace("92412:92416:ThisKeyword", this).closeMenus());
                }
            }));
            // Menu Actions Dispatcher
            globalThis.__npTrace("92496:92801:CallExpression", globalThis.__npTrace("92496:92547:CallExpression", globalThis.__npTrace("92496:92504:Identifier", document).querySelectorAll(globalThis.__npTrace("92522:92546:StringLiteral", '.menu-row[data-action]'))).forEach(item => {
                globalThis.__npTrace("92575:92790:CallExpression", globalThis.__npTrace("92575:92579:Identifier", item).addEventListener(globalThis.__npTrace("92597:92604:StringLiteral", 'click'), (e) => {
                    globalThis.__npTrace("92626:92645:CallExpression", globalThis.__npTrace("92626:92627:Identifier", e).stopPropagation());
                    const action = globalThis.__npTrace("92673:92709:PropertyAccessExpression", globalThis.__npTrace("92673:92702:PropertyAccessExpression", globalThis.__npTrace("92673:92694:ParenthesizedExpression", (globalThis.__npTrace("92674:92693:AsExpression", globalThis.__npTrace("92674:92678:Identifier", item)))).dataset).action);
                    globalThis.__npTrace("92722:92739:CallExpression", globalThis.__npTrace("92722:92726:ThisKeyword", this).closeMenus());
                    globalThis.__npTrace("92752:92777:CallExpression", globalThis.__npTrace("92752:92756:ThisKeyword", this).handleAction(globalThis.__npTrace("92770:92776:Identifier", action)));
                }));
            }));
            // Status Bar interactive clicks
            globalThis.__npTrace("92852:93457:CallExpression", globalThis.__npTrace("92852:92873:PropertyAccessExpression", globalThis.__npTrace("92852:92860:PropertyAccessExpression", globalThis.__npTrace("92852:92856:ThisKeyword", this).dom).sbLineEnding).addEventListener(globalThis.__npTrace("92891:92898:StringLiteral", 'click'), () => {
                const tab = globalThis.__npTrace("92929:92948:CallExpression", globalThis.__npTrace("92929:92933:ThisKeyword", this).getActiveTab());
                if (globalThis.__npTrace("92963:92967:PrefixUnaryExpression", !globalThis.__npTrace("92964:92967:Identifier", tab)))
                    return;
                if (globalThis.__npTrace("92990:93020:BinaryExpression", globalThis.__npTrace("92990:93004:PropertyAccessExpression", globalThis.__npTrace("92990:92993:Identifier", tab).lineEnding) === globalThis.__npTrace("93009:93020:StringLiteral", 'Unix (LF)'))) {
                    globalThis.__npTrace("93035:93068:BinaryExpression", globalThis.__npTrace("93035:93038:Identifier", tab).lineEnding = globalThis.__npTrace("93052:93068:StringLiteral", 'Windows (CRLF)'));
                    globalThis.__npTrace("93081:93156:BinaryExpression", globalThis.__npTrace("93081:93096:PropertyAccessExpression", globalThis.__npTrace("93081:93089:PropertyAccessExpression", globalThis.__npTrace("93081:93085:ThisKeyword", this).dom).editor).value = globalThis.__npTrace("93105:93156:CallExpression", globalThis.__npTrace("93105:93126:PropertyAccessExpression", globalThis.__npTrace("93105:93120:PropertyAccessExpression", globalThis.__npTrace("93105:93113:PropertyAccessExpression", globalThis.__npTrace("93105:93109:ThisKeyword", this).dom).editor).value).replace(globalThis.__npTrace("93135:93147:RegularExpressionLiteral", /(?<!\r)\n/g), globalThis.__npTrace("93149:93155:StringLiteral", '\r\n'))));
                }
                else {
                    globalThis.__npTrace("93187:93215:BinaryExpression", globalThis.__npTrace("93187:93190:Identifier", tab).lineEnding = globalThis.__npTrace("93204:93215:StringLiteral", 'Unix (LF)'));
                    globalThis.__npTrace("93228:93296:BinaryExpression", globalThis.__npTrace("93228:93243:PropertyAccessExpression", globalThis.__npTrace("93228:93236:PropertyAccessExpression", globalThis.__npTrace("93228:93232:ThisKeyword", this).dom).editor).value = globalThis.__npTrace("93252:93296:CallExpression", globalThis.__npTrace("93252:93273:PropertyAccessExpression", globalThis.__npTrace("93252:93267:PropertyAccessExpression", globalThis.__npTrace("93252:93260:PropertyAccessExpression", globalThis.__npTrace("93252:93256:ThisKeyword", this).dom).editor).value).replace(globalThis.__npTrace("93282:93289:RegularExpressionLiteral", /\r\n/g), globalThis.__npTrace("93291:93295:StringLiteral", '\n'))));
                }
                globalThis.__npTrace("93318:93353:BinaryExpression", globalThis.__npTrace("93318:93321:Identifier", tab).content = globalThis.__npTrace("93332:93353:PropertyAccessExpression", globalThis.__npTrace("93332:93347:PropertyAccessExpression", globalThis.__npTrace("93332:93340:PropertyAccessExpression", globalThis.__npTrace("93332:93336:ThisKeyword", this).dom).editor).value));
                globalThis.__npTrace("93364:93385:BinaryExpression", globalThis.__npTrace("93364:93367:Identifier", tab).isModified = globalThis.__npTrace("93381:93385:TrueKeyword", true));
                globalThis.__npTrace("93396:93413:CallExpression", globalThis.__npTrace("93396:93400:ThisKeyword", this).renderTabs());
                globalThis.__npTrace("93424:93446:CallExpression", globalThis.__npTrace("93424:93428:ThisKeyword", this).updateStatusBar());
            }));
            globalThis.__npTrace("93468:93635:CallExpression", globalThis.__npTrace("93468:93488:PropertyAccessExpression", globalThis.__npTrace("93468:93476:PropertyAccessExpression", globalThis.__npTrace("93468:93472:ThisKeyword", this).dom).sbZoomLevel).addEventListener(globalThis.__npTrace("93506:93513:StringLiteral", 'click'), () => {
                globalThis.__npTrace("93532:93556:BinaryExpression", globalThis.__npTrace("93532:93545:PropertyAccessExpression", globalThis.__npTrace("93532:93536:ThisKeyword", this).settings).zoom = globalThis.__npTrace("93553:93556:FirstLiteralToken", 100));
                globalThis.__npTrace("93567:93591:CallExpression", globalThis.__npTrace("93567:93571:ThisKeyword", this).applyEditorStyles());
                globalThis.__npTrace("93602:93624:CallExpression", globalThis.__npTrace("93602:93606:ThisKeyword", this).updateStatusBar());
            }));
            // Find & Replace Buttons
            globalThis.__npTrace("93679:93754:CallExpression", globalThis.__npTrace("93679:93702:PropertyAccessExpression", globalThis.__npTrace("93679:93687:PropertyAccessExpression", globalThis.__npTrace("93679:93683:ThisKeyword", this).dom).findQueryInput).addEventListener(globalThis.__npTrace("93720:93727:StringLiteral", 'input'), () => globalThis.__npTrace("93735:93753:CallExpression", globalThis.__npTrace("93735:93739:ThisKeyword", this).executeFind())));
            globalThis.__npTrace("93763:94041:CallExpression", globalThis.__npTrace("93763:93786:PropertyAccessExpression", globalThis.__npTrace("93763:93771:PropertyAccessExpression", globalThis.__npTrace("93763:93767:ThisKeyword", this).dom).findQueryInput).addEventListener(globalThis.__npTrace("93804:93813:StringLiteral", 'keydown'), (e) => {
                if (globalThis.__npTrace("93852:93869:BinaryExpression", globalThis.__npTrace("93852:93857:PropertyAccessExpression", globalThis.__npTrace("93852:93853:Identifier", e).key) === globalThis.__npTrace("93862:93869:StringLiteral", 'Enter'))) {
                    if (globalThis.__npTrace("93888:93898:PropertyAccessExpression", globalThis.__npTrace("93888:93889:Identifier", e).shiftKey))
                        globalThis.__npTrace("93900:93915:CallExpression", globalThis.__npTrace("93900:93904:ThisKeyword", this).findPrev());
                    else
                        globalThis.__npTrace("93933:93948:CallExpression", globalThis.__npTrace("93933:93937:ThisKeyword", this).findNext());
                }
                else if (globalThis.__npTrace("93970:93988:BinaryExpression", globalThis.__npTrace("93970:93975:PropertyAccessExpression", globalThis.__npTrace("93970:93971:Identifier", e).key) === globalThis.__npTrace("93980:93988:StringLiteral", 'Escape'))) {
                    globalThis.__npTrace("94003:94019:CallExpression", globalThis.__npTrace("94003:94007:ThisKeyword", this).closeFind());
                }
            }));
            globalThis.__npTrace("94052:94121:CallExpression", globalThis.__npTrace("94052:94072:PropertyAccessExpression", globalThis.__npTrace("94052:94060:PropertyAccessExpression", globalThis.__npTrace("94052:94056:ThisKeyword", this).dom).findBtnNext).addEventListener(globalThis.__npTrace("94090:94097:StringLiteral", 'click'), () => globalThis.__npTrace("94105:94120:CallExpression", globalThis.__npTrace("94105:94109:ThisKeyword", this).findNext())));
            globalThis.__npTrace("94130:94199:CallExpression", globalThis.__npTrace("94130:94150:PropertyAccessExpression", globalThis.__npTrace("94130:94138:PropertyAccessExpression", globalThis.__npTrace("94130:94134:ThisKeyword", this).dom).findBtnPrev).addEventListener(globalThis.__npTrace("94168:94175:StringLiteral", 'click'), () => globalThis.__npTrace("94183:94198:CallExpression", globalThis.__npTrace("94183:94187:ThisKeyword", this).findPrev())));
            globalThis.__npTrace("94208:94279:CallExpression", globalThis.__npTrace("94208:94229:PropertyAccessExpression", globalThis.__npTrace("94208:94216:PropertyAccessExpression", globalThis.__npTrace("94208:94212:ThisKeyword", this).dom).findBtnClose).addEventListener(globalThis.__npTrace("94247:94254:StringLiteral", 'click'), () => globalThis.__npTrace("94262:94278:CallExpression", globalThis.__npTrace("94262:94266:ThisKeyword", this).closeFind())));
            globalThis.__npTrace("94288:94565:CallExpression", globalThis.__npTrace("94288:94317:PropertyAccessExpression", globalThis.__npTrace("94288:94296:PropertyAccessExpression", globalThis.__npTrace("94288:94292:ThisKeyword", this).dom).findBtnToggleReplace).addEventListener(globalThis.__npTrace("94335:94342:StringLiteral", 'click'), () => {
                const willShow = globalThis.__npTrace("94378:94422:BinaryExpression", globalThis.__npTrace("94378:94411:PropertyAccessExpression", globalThis.__npTrace("94378:94403:PropertyAccessExpression", globalThis.__npTrace("94378:94397:PropertyAccessExpression", globalThis.__npTrace("94378:94386:PropertyAccessExpression", globalThis.__npTrace("94378:94382:ThisKeyword", this).dom).replaceRow).style).display) === globalThis.__npTrace("94416:94422:StringLiteral", 'none'));
                globalThis.__npTrace("94433:94495:BinaryExpression", globalThis.__npTrace("94433:94458:PropertyAccessExpression", globalThis.__npTrace("94433:94452:PropertyAccessExpression", globalThis.__npTrace("94433:94441:PropertyAccessExpression", globalThis.__npTrace("94433:94437:ThisKeyword", this).dom).replaceRow).style).display = globalThis.__npTrace("94469:94495:ConditionalExpression", globalThis.__npTrace("94469:94477:Identifier", willShow) ? globalThis.__npTrace("94480:94486:StringLiteral", 'flex') : globalThis.__npTrace("94489:94495:StringLiteral", 'none')));
                if (globalThis.__npTrace("94510:94518:Identifier", willShow))
                    globalThis.__npTrace("94520:94554:CallExpression", globalThis.__npTrace("94520:94546:PropertyAccessExpression", globalThis.__npTrace("94520:94528:PropertyAccessExpression", globalThis.__npTrace("94520:94524:ThisKeyword", this).dom).replaceQueryInput).focus());
            }));
            globalThis.__npTrace("94576:94837:CallExpression", globalThis.__npTrace("94576:94596:PropertyAccessExpression", globalThis.__npTrace("94576:94584:PropertyAccessExpression", globalThis.__npTrace("94576:94580:ThisKeyword", this).dom).findBtnCase).addEventListener(globalThis.__npTrace("94614:94621:StringLiteral", 'click'), () => {
                globalThis.__npTrace("94640:94706:BinaryExpression", globalThis.__npTrace("94640:94661:PropertyAccessExpression", globalThis.__npTrace("94640:94644:ThisKeyword", this).findReplaceState).matchCase = globalThis.__npTrace("94674:94706:PrefixUnaryExpression", !globalThis.__npTrace("94675:94706:PropertyAccessExpression", globalThis.__npTrace("94675:94696:PropertyAccessExpression", globalThis.__npTrace("94675:94679:ThisKeyword", this).findReplaceState).matchCase)));
                globalThis.__npTrace("94717:94797:CallExpression", globalThis.__npTrace("94717:94747:PropertyAccessExpression", globalThis.__npTrace("94717:94737:PropertyAccessExpression", globalThis.__npTrace("94717:94725:PropertyAccessExpression", globalThis.__npTrace("94717:94721:ThisKeyword", this).dom).findBtnCase).classList).toggle(globalThis.__npTrace("94755:94763:StringLiteral", 'active'), globalThis.__npTrace("94765:94796:PropertyAccessExpression", globalThis.__npTrace("94765:94786:PropertyAccessExpression", globalThis.__npTrace("94765:94769:ThisKeyword", this).findReplaceState).matchCase)));
                globalThis.__npTrace("94808:94826:CallExpression", globalThis.__npTrace("94808:94812:ThisKeyword", this).executeFind());
            }));
            globalThis.__npTrace("94848:95083:CallExpression", globalThis.__npTrace("94848:94868:PropertyAccessExpression", globalThis.__npTrace("94848:94856:PropertyAccessExpression", globalThis.__npTrace("94848:94852:ThisKeyword", this).dom).findBtnWrap).addEventListener(globalThis.__npTrace("94886:94893:StringLiteral", 'click'), () => {
                globalThis.__npTrace("94912:94980:BinaryExpression", globalThis.__npTrace("94912:94933:PropertyAccessExpression", globalThis.__npTrace("94912:94916:ThisKeyword", this).findReplaceState).wrapAround = globalThis.__npTrace("94947:94980:PrefixUnaryExpression", !globalThis.__npTrace("94948:94980:PropertyAccessExpression", globalThis.__npTrace("94948:94969:PropertyAccessExpression", globalThis.__npTrace("94948:94952:ThisKeyword", this).findReplaceState).wrapAround)));
                globalThis.__npTrace("94991:95072:CallExpression", globalThis.__npTrace("94991:95021:PropertyAccessExpression", globalThis.__npTrace("94991:95011:PropertyAccessExpression", globalThis.__npTrace("94991:94999:PropertyAccessExpression", globalThis.__npTrace("94991:94995:ThisKeyword", this).dom).findBtnWrap).classList).toggle(globalThis.__npTrace("95029:95037:StringLiteral", 'active'), globalThis.__npTrace("95039:95071:PropertyAccessExpression", globalThis.__npTrace("95039:95060:PropertyAccessExpression", globalThis.__npTrace("95039:95043:ThisKeyword", this).findReplaceState).wrapAround)));
            }));
            globalThis.__npTrace("95094:95170:CallExpression", globalThis.__npTrace("95094:95115:PropertyAccessExpression", globalThis.__npTrace("95094:95102:PropertyAccessExpression", globalThis.__npTrace("95094:95098:ThisKeyword", this).dom).btnDoReplace).addEventListener(globalThis.__npTrace("95133:95140:StringLiteral", 'click'), () => globalThis.__npTrace("95148:95169:CallExpression", globalThis.__npTrace("95148:95152:ThisKeyword", this).replaceCurrent())));
            globalThis.__npTrace("95179:95254:CallExpression", globalThis.__npTrace("95179:95203:PropertyAccessExpression", globalThis.__npTrace("95179:95187:PropertyAccessExpression", globalThis.__npTrace("95179:95183:ThisKeyword", this).dom).btnDoReplaceAll).addEventListener(globalThis.__npTrace("95221:95228:StringLiteral", 'click'), () => globalThis.__npTrace("95236:95253:CallExpression", globalThis.__npTrace("95236:95240:ThisKeyword", this).replaceAll())));
            // Settings Listeners
            globalThis.__npTrace("95294:95522:CallExpression", globalThis.__npTrace("95294:95341:CallExpression", globalThis.__npTrace("95294:95302:Identifier", document).getElementById(globalThis.__npTrace("95318:95340:StringLiteral", 'setting-theme-select'))).addEventListener(globalThis.__npTrace("95359:95367:StringLiteral", 'change'), (e) => {
                globalThis.__npTrace("95394:95453:BinaryExpression", globalThis.__npTrace("95394:95407:PropertyAccessExpression", globalThis.__npTrace("95394:95398:ThisKeyword", this).settings).theme = globalThis.__npTrace("95416:95453:PropertyAccessExpression", globalThis.__npTrace("95416:95447:ParenthesizedExpression", (globalThis.__npTrace("95417:95446:AsExpression", globalThis.__npTrace("95417:95425:PropertyAccessExpression", globalThis.__npTrace("95417:95418:Identifier", e).target)))).value));
                globalThis.__npTrace("95464:95481:CallExpression", globalThis.__npTrace("95464:95468:ThisKeyword", this).applyTheme());
                globalThis.__npTrace("95492:95511:CallExpression", globalThis.__npTrace("95492:95496:ThisKeyword", this).saveSettings());
            }));
            const updateFontSettings = () => {
                globalThis.__npTrace("95577:95656:BinaryExpression", globalThis.__npTrace("95577:95590:PropertyAccessExpression", globalThis.__npTrace("95577:95581:ThisKeyword", this).settings).fontFamily = globalThis.__npTrace("95604:95656:PropertyAccessExpression", globalThis.__npTrace("95604:95650:CallExpression", globalThis.__npTrace("95604:95612:Identifier", document).getElementById(globalThis.__npTrace("95628:95649:StringLiteral", 'setting-font-family'))).value));
                globalThis.__npTrace("95667:95744:BinaryExpression", globalThis.__npTrace("95667:95680:PropertyAccessExpression", globalThis.__npTrace("95667:95671:ThisKeyword", this).settings).fontStyle = globalThis.__npTrace("95693:95744:PropertyAccessExpression", globalThis.__npTrace("95693:95738:CallExpression", globalThis.__npTrace("95693:95701:Identifier", document).getElementById(globalThis.__npTrace("95717:95737:StringLiteral", 'setting-font-style'))).value));
                globalThis.__npTrace("95755:95830:BinaryExpression", globalThis.__npTrace("95755:95768:PropertyAccessExpression", globalThis.__npTrace("95755:95759:ThisKeyword", this).settings).fontSize = globalThis.__npTrace("95780:95830:PropertyAccessExpression", globalThis.__npTrace("95780:95824:CallExpression", globalThis.__npTrace("95780:95788:Identifier", document).getElementById(globalThis.__npTrace("95804:95823:StringLiteral", 'setting-font-size'))).value));
                globalThis.__npTrace("95841:95865:CallExpression", globalThis.__npTrace("95841:95845:ThisKeyword", this).applyEditorStyles());
                globalThis.__npTrace("95876:95895:CallExpression", globalThis.__npTrace("95876:95880:ThisKeyword", this).saveSettings());
            };
            globalThis.__npTrace("95916:96009:CallExpression", globalThis.__npTrace("95916:95962:CallExpression", globalThis.__npTrace("95916:95924:Identifier", document).getElementById(globalThis.__npTrace("95940:95961:StringLiteral", 'setting-font-family'))).addEventListener(globalThis.__npTrace("95980:95988:StringLiteral", 'change'), globalThis.__npTrace("95990:96008:Identifier", updateFontSettings)));
            globalThis.__npTrace("96018:96110:CallExpression", globalThis.__npTrace("96018:96063:CallExpression", globalThis.__npTrace("96018:96026:Identifier", document).getElementById(globalThis.__npTrace("96042:96062:StringLiteral", 'setting-font-style'))).addEventListener(globalThis.__npTrace("96081:96089:StringLiteral", 'change'), globalThis.__npTrace("96091:96109:Identifier", updateFontSettings)));
            globalThis.__npTrace("96119:96210:CallExpression", globalThis.__npTrace("96119:96163:CallExpression", globalThis.__npTrace("96119:96127:Identifier", document).getElementById(globalThis.__npTrace("96143:96162:StringLiteral", 'setting-font-size'))).addEventListener(globalThis.__npTrace("96181:96189:StringLiteral", 'change'), globalThis.__npTrace("96191:96209:Identifier", updateFontSettings)));
            globalThis.__npTrace("96221:96556:CallExpression", globalThis.__npTrace("96221:96271:CallExpression", globalThis.__npTrace("96221:96229:Identifier", document).getElementById(globalThis.__npTrace("96245:96270:StringLiteral", 'toggle-setting-wordwrap'))).addEventListener(globalThis.__npTrace("96289:96296:StringLiteral", 'click'), () => {
                globalThis.__npTrace("96315:96363:BinaryExpression", globalThis.__npTrace("96315:96328:PropertyAccessExpression", globalThis.__npTrace("96315:96319:ThisKeyword", this).settings).wordWrap = globalThis.__npTrace("96340:96363:PrefixUnaryExpression", !globalThis.__npTrace("96341:96363:PropertyAccessExpression", globalThis.__npTrace("96341:96354:PropertyAccessExpression", globalThis.__npTrace("96341:96345:ThisKeyword", this).settings).wordWrap)));
                globalThis.__npTrace("96374:96447:CallExpression", globalThis.__npTrace("96374:96378:ThisKeyword", this).updateToggleState(globalThis.__npTrace("96397:96422:StringLiteral", 'toggle-setting-wordwrap'), globalThis.__npTrace("96424:96446:PropertyAccessExpression", globalThis.__npTrace("96424:96437:PropertyAccessExpression", globalThis.__npTrace("96424:96428:ThisKeyword", this).settings).wordWrap)));
                globalThis.__npTrace("96458:96482:CallExpression", globalThis.__npTrace("96458:96462:ThisKeyword", this).applyEditorStyles());
                globalThis.__npTrace("96493:96515:CallExpression", globalThis.__npTrace("96493:96497:ThisKeyword", this).updateStatusBar());
                globalThis.__npTrace("96526:96545:CallExpression", globalThis.__npTrace("96526:96530:ThisKeyword", this).saveSettings());
            }));
            globalThis.__npTrace("96567:96844:CallExpression", globalThis.__npTrace("96567:96619:CallExpression", globalThis.__npTrace("96567:96575:Identifier", document).getElementById(globalThis.__npTrace("96591:96618:StringLiteral", 'toggle-setting-formatting'))).addEventListener(globalThis.__npTrace("96637:96644:StringLiteral", 'click'), () => {
                globalThis.__npTrace("96663:96715:BinaryExpression", globalThis.__npTrace("96663:96676:PropertyAccessExpression", globalThis.__npTrace("96663:96667:ThisKeyword", this).settings).formatting = globalThis.__npTrace("96690:96715:PrefixUnaryExpression", !globalThis.__npTrace("96691:96715:PropertyAccessExpression", globalThis.__npTrace("96691:96704:PropertyAccessExpression", globalThis.__npTrace("96691:96695:ThisKeyword", this).settings).formatting)));
                globalThis.__npTrace("96726:96803:CallExpression", globalThis.__npTrace("96726:96730:ThisKeyword", this).updateToggleState(globalThis.__npTrace("96749:96776:StringLiteral", 'toggle-setting-formatting'), globalThis.__npTrace("96778:96802:PropertyAccessExpression", globalThis.__npTrace("96778:96791:PropertyAccessExpression", globalThis.__npTrace("96778:96782:ThisKeyword", this).settings).formatting)));
                globalThis.__npTrace("96814:96833:CallExpression", globalThis.__npTrace("96814:96818:ThisKeyword", this).saveSettings());
            }));
            globalThis.__npTrace("96855:97063:CallExpression", globalThis.__npTrace("96855:96903:CallExpression", globalThis.__npTrace("96855:96863:Identifier", document).getElementById(globalThis.__npTrace("96879:96902:StringLiteral", 'setting-opening-files'))).addEventListener(globalThis.__npTrace("96921:96929:StringLiteral", 'change'), (e) => {
                globalThis.__npTrace("96956:97022:BinaryExpression", globalThis.__npTrace("96956:96969:PropertyAccessExpression", globalThis.__npTrace("96956:96960:ThisKeyword", this).settings).openingFiles = globalThis.__npTrace("96985:97022:PropertyAccessExpression", globalThis.__npTrace("96985:97016:ParenthesizedExpression", (globalThis.__npTrace("96986:97015:AsExpression", globalThis.__npTrace("96986:96994:PropertyAccessExpression", globalThis.__npTrace("96986:96987:Identifier", e).target)))).value));
                globalThis.__npTrace("97033:97052:CallExpression", globalThis.__npTrace("97033:97037:ThisKeyword", this).saveSettings());
            }));
            // Accordion card toggles (Default closed, click header or button to toggle)
            const toggleCardAccordion = (cardId) => {
                const card = globalThis.__npTrace("97230:97261:CallExpression", globalThis.__npTrace("97230:97238:Identifier", document).getElementById(globalThis.__npTrace("97254:97260:Identifier", cardId)));
                if (globalThis.__npTrace("97276:97280:Identifier", card))
                    globalThis.__npTrace("97282:97315:CallExpression", globalThis.__npTrace("97282:97296:PropertyAccessExpression", globalThis.__npTrace("97282:97286:Identifier", card).classList).toggle(globalThis.__npTrace("97304:97314:StringLiteral", 'expanded')));
            };
            globalThis.__npTrace("97336:97456:CallExpression", globalThis.__npTrace("97336:97382:CallExpression", globalThis.__npTrace("97336:97344:Identifier", document).getElementById(globalThis.__npTrace("97360:97381:StringLiteral", 'header-font-setting'))).addEventListener(globalThis.__npTrace("97400:97407:StringLiteral", 'click'), () => globalThis.__npTrace("97415:97455:CallExpression", toggleCardAccordion(globalThis.__npTrace("97435:97454:StringLiteral", 'card-font-setting')))));
            globalThis.__npTrace("97465:97591:CallExpression", globalThis.__npTrace("97465:97514:CallExpression", globalThis.__npTrace("97465:97473:Identifier", document).getElementById(globalThis.__npTrace("97489:97513:StringLiteral", 'header-startup-setting'))).addEventListener(globalThis.__npTrace("97532:97539:StringLiteral", 'click'), () => globalThis.__npTrace("97547:97590:CallExpression", toggleCardAccordion(globalThis.__npTrace("97567:97589:StringLiteral", 'card-startup-setting')))));
            // Startup session radios
            const radioContinue = globalThis.__npTrace("97657:97706:CallExpression", globalThis.__npTrace("97657:97665:Identifier", document).getElementById(globalThis.__npTrace("97681:97705:StringLiteral", 'radio-startup-continue')));
            const radioNew = globalThis.__npTrace("97732:97776:CallExpression", globalThis.__npTrace("97732:97740:Identifier", document).getElementById(globalThis.__npTrace("97756:97775:StringLiteral", 'radio-startup-new')));
            globalThis.__npTrace("97785:98071:CallExpression", globalThis.__npTrace("97785:97798:Identifier", radioContinue).addEventListener(globalThis.__npTrace("97816:97823:StringLiteral", 'click'), (e) => {
                globalThis.__npTrace("97855:97874:CallExpression", globalThis.__npTrace("97855:97856:Identifier", e).stopPropagation());
                globalThis.__npTrace("97885:97932:BinaryExpression", globalThis.__npTrace("97885:97898:PropertyAccessExpression", globalThis.__npTrace("97885:97889:ThisKeyword", this).settings).startupOption = globalThis.__npTrace("97915:97932:StringLiteral", 'continueSession'));
                globalThis.__npTrace("97943:97982:CallExpression", globalThis.__npTrace("97943:97966:PropertyAccessExpression", globalThis.__npTrace("97943:97956:Identifier", radioContinue).classList).add(globalThis.__npTrace("97971:97981:StringLiteral", 'selected')));
                globalThis.__npTrace("97993:98030:CallExpression", globalThis.__npTrace("97993:98011:PropertyAccessExpression", globalThis.__npTrace("97993:98001:Identifier", radioNew).classList).remove(globalThis.__npTrace("98019:98029:StringLiteral", 'selected')));
                globalThis.__npTrace("98041:98060:CallExpression", globalThis.__npTrace("98041:98045:ThisKeyword", this).saveSettings());
            }));
            globalThis.__npTrace("98080:98356:CallExpression", globalThis.__npTrace("98080:98088:Identifier", radioNew).addEventListener(globalThis.__npTrace("98106:98113:StringLiteral", 'click'), (e) => {
                globalThis.__npTrace("98145:98164:CallExpression", globalThis.__npTrace("98145:98146:Identifier", e).stopPropagation());
                globalThis.__npTrace("98175:98217:BinaryExpression", globalThis.__npTrace("98175:98188:PropertyAccessExpression", globalThis.__npTrace("98175:98179:ThisKeyword", this).settings).startupOption = globalThis.__npTrace("98205:98217:StringLiteral", 'newSession'));
                globalThis.__npTrace("98228:98262:CallExpression", globalThis.__npTrace("98228:98246:PropertyAccessExpression", globalThis.__npTrace("98228:98236:Identifier", radioNew).classList).add(globalThis.__npTrace("98251:98261:StringLiteral", 'selected')));
                globalThis.__npTrace("98273:98315:CallExpression", globalThis.__npTrace("98273:98296:PropertyAccessExpression", globalThis.__npTrace("98273:98286:Identifier", radioContinue).classList).remove(globalThis.__npTrace("98304:98314:StringLiteral", 'selected')));
                globalThis.__npTrace("98326:98345:CallExpression", globalThis.__npTrace("98326:98330:ThisKeyword", this).saveSettings());
            }));
            globalThis.__npTrace("98367:98672:CallExpression", globalThis.__npTrace("98367:98421:CallExpression", globalThis.__npTrace("98367:98375:Identifier", document).getElementById(globalThis.__npTrace("98391:98420:StringLiteral", 'toggle-setting-recent-files'))).addEventListener(globalThis.__npTrace("98439:98446:StringLiteral", 'click'), () => {
                globalThis.__npTrace("98465:98533:BinaryExpression", globalThis.__npTrace("98465:98478:PropertyAccessExpression", globalThis.__npTrace("98465:98469:ThisKeyword", this).settings).recentFilesEnabled = globalThis.__npTrace("98500:98533:PrefixUnaryExpression", !globalThis.__npTrace("98501:98533:PropertyAccessExpression", globalThis.__npTrace("98501:98514:PropertyAccessExpression", globalThis.__npTrace("98501:98505:ThisKeyword", this).settings).recentFilesEnabled)));
                globalThis.__npTrace("98544:98631:CallExpression", globalThis.__npTrace("98544:98548:ThisKeyword", this).updateToggleState(globalThis.__npTrace("98567:98596:StringLiteral", 'toggle-setting-recent-files'), globalThis.__npTrace("98598:98630:PropertyAccessExpression", globalThis.__npTrace("98598:98611:PropertyAccessExpression", globalThis.__npTrace("98598:98602:ThisKeyword", this).settings).recentFilesEnabled)));
                globalThis.__npTrace("98642:98661:CallExpression", globalThis.__npTrace("98642:98646:ThisKeyword", this).saveSettings());
            }));
            globalThis.__npTrace("98683:99024:CallExpression", globalThis.__npTrace("98683:98735:CallExpression", globalThis.__npTrace("98683:98691:Identifier", document).getElementById(globalThis.__npTrace("98707:98734:StringLiteral", 'toggle-setting-spellcheck'))).addEventListener(globalThis.__npTrace("98753:98760:StringLiteral", 'click'), () => {
                globalThis.__npTrace("98779:98831:BinaryExpression", globalThis.__npTrace("98779:98792:PropertyAccessExpression", globalThis.__npTrace("98779:98783:ThisKeyword", this).settings).spellCheck = globalThis.__npTrace("98806:98831:PrefixUnaryExpression", !globalThis.__npTrace("98807:98831:PropertyAccessExpression", globalThis.__npTrace("98807:98820:PropertyAccessExpression", globalThis.__npTrace("98807:98811:ThisKeyword", this).settings).spellCheck)));
                globalThis.__npTrace("98842:98919:CallExpression", globalThis.__npTrace("98842:98846:ThisKeyword", this).updateToggleState(globalThis.__npTrace("98865:98892:StringLiteral", 'toggle-setting-spellcheck'), globalThis.__npTrace("98894:98918:PropertyAccessExpression", globalThis.__npTrace("98894:98907:PropertyAccessExpression", globalThis.__npTrace("98894:98898:ThisKeyword", this).settings).spellCheck)));
                globalThis.__npTrace("98930:98983:BinaryExpression", globalThis.__npTrace("98930:98945:PropertyAccessExpression", globalThis.__npTrace("98930:98938:PropertyAccessExpression", globalThis.__npTrace("98930:98934:ThisKeyword", this).dom).editor).spellcheck = globalThis.__npTrace("98959:98983:PropertyAccessExpression", globalThis.__npTrace("98959:98972:PropertyAccessExpression", globalThis.__npTrace("98959:98963:ThisKeyword", this).settings).spellCheck));
                globalThis.__npTrace("98994:99013:CallExpression", globalThis.__npTrace("98994:98998:ThisKeyword", this).saveSettings());
            }));
            // Keyboard Shortcuts Router
            globalThis.__npTrace("99071:101305:CallExpression", globalThis.__npTrace("99071:99077:Identifier", window).addEventListener(globalThis.__npTrace("99095:99104:StringLiteral", 'keydown'), (e) => {
                if (globalThis.__npTrace("99128:99150:BinaryExpression", globalThis.__npTrace("99128:99137:PropertyAccessExpression", globalThis.__npTrace("99128:99129:Identifier", e).ctrlKey) && globalThis.__npTrace("99141:99150:PrefixUnaryExpression", !globalThis.__npTrace("99142:99150:PropertyAccessExpression", globalThis.__npTrace("99142:99143:Identifier", e).altKey)))) {
                    const key = globalThis.__npTrace("99177:99196:CallExpression", globalThis.__npTrace("99177:99182:PropertyAccessExpression", globalThis.__npTrace("99177:99178:Identifier", e).key).toLowerCase());
                    if (globalThis.__npTrace("99213:99224:BinaryExpression", globalThis.__npTrace("99213:99216:Identifier", key) === globalThis.__npTrace("99221:99224:StringLiteral", 'n'))) {
                        globalThis.__npTrace("99241:99259:CallExpression", globalThis.__npTrace("99241:99242:Identifier", e).preventDefault());
                        if (globalThis.__npTrace("99278:99288:PropertyAccessExpression", globalThis.__npTrace("99278:99279:Identifier", e).shiftKey))
                            globalThis.__npTrace("99290:99320:CallExpression", globalThis.__npTrace("99290:99294:ThisKeyword", this).handleAction(globalThis.__npTrace("99308:99319:StringLiteral", 'newWindow')));
                        else
                            globalThis.__npTrace("99340:99367:CallExpression", globalThis.__npTrace("99340:99344:ThisKeyword", this).handleAction(globalThis.__npTrace("99358:99366:StringLiteral", 'newTab')));
                    }
                    else if (globalThis.__npTrace("99391:99402:BinaryExpression", globalThis.__npTrace("99391:99394:Identifier", key) === globalThis.__npTrace("99399:99402:StringLiteral", 'o'))) {
                        globalThis.__npTrace("99419:99437:CallExpression", globalThis.__npTrace("99419:99420:Identifier", e).preventDefault());
                        globalThis.__npTrace("99452:99481:CallExpression", globalThis.__npTrace("99452:99456:ThisKeyword", this).handleAction(globalThis.__npTrace("99470:99480:StringLiteral", 'openFile')));
                    }
                    else if (globalThis.__npTrace("99505:99516:BinaryExpression", globalThis.__npTrace("99505:99508:Identifier", key) === globalThis.__npTrace("99513:99516:StringLiteral", 's'))) {
                        globalThis.__npTrace("99533:99551:CallExpression", globalThis.__npTrace("99533:99534:Identifier", e).preventDefault());
                        if (globalThis.__npTrace("99570:99580:PropertyAccessExpression", globalThis.__npTrace("99570:99571:Identifier", e).shiftKey))
                            globalThis.__npTrace("99582:99609:CallExpression", globalThis.__npTrace("99582:99586:ThisKeyword", this).handleAction(globalThis.__npTrace("99600:99608:StringLiteral", 'saveAs')));
                        else
                            globalThis.__npTrace("99629:99654:CallExpression", globalThis.__npTrace("99629:99633:ThisKeyword", this).handleAction(globalThis.__npTrace("99647:99653:StringLiteral", 'save')));
                    }
                    else if (globalThis.__npTrace("99678:99689:BinaryExpression", globalThis.__npTrace("99678:99681:Identifier", key) === globalThis.__npTrace("99686:99689:StringLiteral", 'w'))) {
                        globalThis.__npTrace("99706:99724:CallExpression", globalThis.__npTrace("99706:99707:Identifier", e).preventDefault());
                        if (globalThis.__npTrace("99743:99753:PropertyAccessExpression", globalThis.__npTrace("99743:99744:Identifier", e).shiftKey))
                            globalThis.__npTrace("99755:99787:CallExpression", globalThis.__npTrace("99755:99759:ThisKeyword", this).handleAction(globalThis.__npTrace("99773:99786:StringLiteral", 'closeWindow')));
                        else
                            globalThis.__npTrace("99807:99836:CallExpression", globalThis.__npTrace("99807:99811:ThisKeyword", this).handleAction(globalThis.__npTrace("99825:99835:StringLiteral", 'closeTab')));
                    }
                    else if (globalThis.__npTrace("99860:99871:BinaryExpression", globalThis.__npTrace("99860:99863:Identifier", key) === globalThis.__npTrace("99868:99871:StringLiteral", 'f'))) {
                        globalThis.__npTrace("99888:99906:CallExpression", globalThis.__npTrace("99888:99889:Identifier", e).preventDefault());
                        globalThis.__npTrace("99921:99941:CallExpression", globalThis.__npTrace("99921:99925:ThisKeyword", this).openFind(globalThis.__npTrace("99935:99940:FalseKeyword", false)));
                    }
                    else if (globalThis.__npTrace("99965:99976:BinaryExpression", globalThis.__npTrace("99965:99968:Identifier", key) === globalThis.__npTrace("99973:99976:StringLiteral", 'h'))) {
                        globalThis.__npTrace("99993:100011:CallExpression", globalThis.__npTrace("99993:99994:Identifier", e).preventDefault());
                        globalThis.__npTrace("100026:100045:CallExpression", globalThis.__npTrace("100026:100030:ThisKeyword", this).openFind(globalThis.__npTrace("100040:100044:TrueKeyword", true)));
                    }
                    else if (globalThis.__npTrace("100069:100080:BinaryExpression", globalThis.__npTrace("100069:100072:Identifier", key) === globalThis.__npTrace("100077:100080:StringLiteral", 'g'))) {
                        globalThis.__npTrace("100097:100115:CallExpression", globalThis.__npTrace("100097:100098:Identifier", e).preventDefault());
                        globalThis.__npTrace("100130:100151:CallExpression", globalThis.__npTrace("100130:100134:ThisKeyword", this).showGoToDialog());
                    }
                    else if (globalThis.__npTrace("100175:100186:BinaryExpression", globalThis.__npTrace("100175:100178:Identifier", key) === globalThis.__npTrace("100183:100186:StringLiteral", 'p'))) {
                        globalThis.__npTrace("100203:100221:CallExpression", globalThis.__npTrace("100203:100204:Identifier", e).preventDefault());
                        globalThis.__npTrace("100236:100262:CallExpression", globalThis.__npTrace("100236:100240:ThisKeyword", this).handleAction(globalThis.__npTrace("100254:100261:StringLiteral", 'print')));
                    }
                    else if (globalThis.__npTrace("100286:100312:BinaryExpression", globalThis.__npTrace("100286:100297:BinaryExpression", globalThis.__npTrace("100286:100289:Identifier", key) === globalThis.__npTrace("100294:100297:StringLiteral", '=')) || globalThis.__npTrace("100301:100312:BinaryExpression", globalThis.__npTrace("100301:100304:Identifier", key) === globalThis.__npTrace("100309:100312:StringLiteral", '+')))) {
                        globalThis.__npTrace("100329:100347:CallExpression", globalThis.__npTrace("100329:100330:Identifier", e).preventDefault());
                        globalThis.__npTrace("100362:100389:CallExpression", globalThis.__npTrace("100362:100366:ThisKeyword", this).handleAction(globalThis.__npTrace("100380:100388:StringLiteral", 'zoomIn')));
                    }
                    else if (globalThis.__npTrace("100413:100424:BinaryExpression", globalThis.__npTrace("100413:100416:Identifier", key) === globalThis.__npTrace("100421:100424:StringLiteral", '-'))) {
                        globalThis.__npTrace("100441:100459:CallExpression", globalThis.__npTrace("100441:100442:Identifier", e).preventDefault());
                        globalThis.__npTrace("100474:100502:CallExpression", globalThis.__npTrace("100474:100478:ThisKeyword", this).handleAction(globalThis.__npTrace("100492:100501:StringLiteral", 'zoomOut')));
                    }
                    else if (globalThis.__npTrace("100526:100537:BinaryExpression", globalThis.__npTrace("100526:100529:Identifier", key) === globalThis.__npTrace("100534:100537:StringLiteral", '0'))) {
                        globalThis.__npTrace("100554:100572:CallExpression", globalThis.__npTrace("100554:100555:Identifier", e).preventDefault());
                        globalThis.__npTrace("100587:100617:CallExpression", globalThis.__npTrace("100587:100591:ThisKeyword", this).handleAction(globalThis.__npTrace("100605:100616:StringLiteral", 'zoomReset')));
                    }
                }
                else if (globalThis.__npTrace("100652:100704:BinaryExpression", globalThis.__npTrace("100652:100673:BinaryExpression", globalThis.__npTrace("100652:100661:PropertyAccessExpression", globalThis.__npTrace("100652:100653:Identifier", e).ctrlKey) && globalThis.__npTrace("100665:100673:PropertyAccessExpression", globalThis.__npTrace("100665:100666:Identifier", e).altKey)) && globalThis.__npTrace("100677:100704:BinaryExpression", globalThis.__npTrace("100677:100696:CallExpression", globalThis.__npTrace("100677:100682:PropertyAccessExpression", globalThis.__npTrace("100677:100678:Identifier", e).key).toLowerCase()) === globalThis.__npTrace("100701:100704:StringLiteral", 's')))) {
                    globalThis.__npTrace("100719:100737:CallExpression", globalThis.__npTrace("100719:100720:Identifier", e).preventDefault());
                    globalThis.__npTrace("100750:100778:CallExpression", globalThis.__npTrace("100750:100754:ThisKeyword", this).handleAction(globalThis.__npTrace("100768:100777:StringLiteral", 'saveAll')));
                }
                else if (globalThis.__npTrace("100800:100814:BinaryExpression", globalThis.__npTrace("100800:100805:PropertyAccessExpression", globalThis.__npTrace("100800:100801:Identifier", e).key) === globalThis.__npTrace("100810:100814:StringLiteral", 'F3'))) {
                    globalThis.__npTrace("100829:100847:CallExpression", globalThis.__npTrace("100829:100830:Identifier", e).preventDefault());
                    if (globalThis.__npTrace("100864:100874:PropertyAccessExpression", globalThis.__npTrace("100864:100865:Identifier", e).shiftKey))
                        globalThis.__npTrace("100876:100891:CallExpression", globalThis.__npTrace("100876:100880:ThisKeyword", this).findPrev());
                    else
                        globalThis.__npTrace("100909:100924:CallExpression", globalThis.__npTrace("100909:100913:ThisKeyword", this).findNext());
                }
                else if (globalThis.__npTrace("100946:100960:BinaryExpression", globalThis.__npTrace("100946:100951:PropertyAccessExpression", globalThis.__npTrace("100946:100947:Identifier", e).key) === globalThis.__npTrace("100956:100960:StringLiteral", 'F5'))) {
                    globalThis.__npTrace("100975:100993:CallExpression", globalThis.__npTrace("100975:100976:Identifier", e).preventDefault());
                    globalThis.__npTrace("101006:101035:CallExpression", globalThis.__npTrace("101006:101010:ThisKeyword", this).handleAction(globalThis.__npTrace("101024:101034:StringLiteral", 'timeDate')));
                }
                else if (globalThis.__npTrace("101057:101075:BinaryExpression", globalThis.__npTrace("101057:101062:PropertyAccessExpression", globalThis.__npTrace("101057:101058:Identifier", e).key) === globalThis.__npTrace("101067:101075:StringLiteral", 'Escape'))) {
                    if (globalThis.__npTrace("101094:101122:PropertyAccessExpression", globalThis.__npTrace("101094:101115:PropertyAccessExpression", globalThis.__npTrace("101094:101098:ThisKeyword", this).findReplaceState).isOpen))
                        globalThis.__npTrace("101124:101140:CallExpression", globalThis.__npTrace("101124:101128:ThisKeyword", this).closeFind());
                    if (globalThis.__npTrace("101157:101205:CallExpression", globalThis.__npTrace("101157:101188:PropertyAccessExpression", globalThis.__npTrace("101157:101178:PropertyAccessExpression", globalThis.__npTrace("101157:101165:PropertyAccessExpression", globalThis.__npTrace("101157:101161:ThisKeyword", this).dom).modalOverlay).classList).contains(globalThis.__npTrace("101198:101204:StringLiteral", 'open'))))
                        globalThis.__npTrace("101207:101253:CallExpression", globalThis.__npTrace("101207:101238:PropertyAccessExpression", globalThis.__npTrace("101207:101228:PropertyAccessExpression", globalThis.__npTrace("101207:101215:PropertyAccessExpression", globalThis.__npTrace("101207:101211:ThisKeyword", this).dom).modalOverlay).classList).remove(globalThis.__npTrace("101246:101252:StringLiteral", 'open')));
                    globalThis.__npTrace("101266:101283:CallExpression", globalThis.__npTrace("101266:101270:ThisKeyword", this).closeMenus());
                }
            }));
        }
        // --- Central Action Handler ---
        handleAction(action) {
            const activeTab = globalThis.__npTrace("101428:101447:CallExpression", globalThis.__npTrace("101428:101432:ThisKeyword", this).getActiveTab());
            const editor = globalThis.__npTrace("101471:101486:PropertyAccessExpression", globalThis.__npTrace("101471:101479:PropertyAccessExpression", globalThis.__npTrace("101471:101475:ThisKeyword", this).dom).editor);
            switch (globalThis.__npTrace("101505:101511:Identifier", action)) {
                case globalThis.__npTrace("101529:101537:StringLiteral", 'newTab'):
                    globalThis.__npTrace("101550:101583:CallExpression", globalThis.__npTrace("101550:101554:ThisKeyword", this).createNewTab(globalThis.__npTrace("101568:101578:StringLiteral", 'Untitled'), globalThis.__npTrace("101580:101582:StringLiteral", '')));
                    break;
                case globalThis.__npTrace("101617:101628:StringLiteral", 'newWindow'):
                    globalThis.__npTrace("101641:101684:CallExpression", globalThis.__npTrace("101641:101647:Identifier", window).open(globalThis.__npTrace("101653:101673:PropertyAccessExpression", globalThis.__npTrace("101653:101668:PropertyAccessExpression", globalThis.__npTrace("101653:101659:Identifier", window).location).href), globalThis.__npTrace("101675:101683:StringLiteral", '_blank')));
                    break;
                case globalThis.__npTrace("101718:101734:StringLiteral", 'newMarkdownTab'):
                    globalThis.__npTrace("101747:101831:CallExpression", globalThis.__npTrace("101747:101751:ThisKeyword", this).createNewTab(globalThis.__npTrace("101765:101778:StringLiteral", 'Untitled.md'), globalThis.__npTrace("101780:101818:StringLiteral", '# Markdown Document\n\nWrite here...'), globalThis.__npTrace("101820:101824:NullKeyword", null), globalThis.__npTrace("101826:101830:TrueKeyword", true)));
                    break;
                case globalThis.__npTrace("101865:101875:StringLiteral", 'openFile'):
                    globalThis.__npTrace("101888:101909:CallExpression", globalThis.__npTrace("101888:101892:ThisKeyword", this).openFileDialog());
                    break;
                case globalThis.__npTrace("101943:101949:StringLiteral", 'save'):
                    globalThis.__npTrace("101962:101992:CallExpression", globalThis.__npTrace("101962:101966:ThisKeyword", this).saveTab(globalThis.__npTrace("101975:101984:Identifier", activeTab), globalThis.__npTrace("101986:101991:FalseKeyword", false)));
                    break;
                case globalThis.__npTrace("102026:102034:StringLiteral", 'saveAs'):
                    globalThis.__npTrace("102047:102076:CallExpression", globalThis.__npTrace("102047:102051:ThisKeyword", this).saveTab(globalThis.__npTrace("102060:102069:Identifier", activeTab), globalThis.__npTrace("102071:102075:TrueKeyword", true)));
                    break;
                case globalThis.__npTrace("102110:102119:StringLiteral", 'saveAll'):
                    globalThis.__npTrace("102132:102150:CallExpression", globalThis.__npTrace("102132:102136:ThisKeyword", this).saveAllTabs());
                    break;
                case globalThis.__npTrace("102184:102195:StringLiteral", 'pageSetup'):
                case globalThis.__npTrace("102211:102218:StringLiteral", 'print'):
                    globalThis.__npTrace("102231:102245:CallExpression", globalThis.__npTrace("102231:102237:Identifier", window).print());
                    break;
                case globalThis.__npTrace("102279:102289:StringLiteral", 'closeTab'):
                    if (globalThis.__npTrace("102306:102315:Identifier", activeTab))
                        globalThis.__npTrace("102317:102350:CallExpression", globalThis.__npTrace("102317:102321:ThisKeyword", this).promptCloseTab(globalThis.__npTrace("102337:102349:PropertyAccessExpression", globalThis.__npTrace("102337:102346:Identifier", activeTab).id)));
                    break;
                case globalThis.__npTrace("102384:102397:StringLiteral", 'closeWindow'):
                case globalThis.__npTrace("102413:102419:StringLiteral", 'exit'):
                    globalThis.__npTrace("102432:102446:CallExpression", globalThis.__npTrace("102432:102438:Identifier", window).close());
                    break;
                case globalThis.__npTrace("102480:102486:StringLiteral", 'undo'):
                    globalThis.__npTrace("102499:102527:CallExpression", globalThis.__npTrace("102499:102507:Identifier", document).execCommand(globalThis.__npTrace("102520:102526:StringLiteral", 'undo')));
                    break;
                case globalThis.__npTrace("102561:102566:StringLiteral", 'cut'):
                    globalThis.__npTrace("102579:102606:CallExpression", globalThis.__npTrace("102579:102587:Identifier", document).execCommand(globalThis.__npTrace("102600:102605:StringLiteral", 'cut')));
                    break;
                case globalThis.__npTrace("102640:102646:StringLiteral", 'copy'):
                    globalThis.__npTrace("102659:102687:CallExpression", globalThis.__npTrace("102659:102667:Identifier", document).execCommand(globalThis.__npTrace("102680:102686:StringLiteral", 'copy')));
                    break;
                case globalThis.__npTrace("102721:102728:StringLiteral", 'paste'):
                    globalThis.__npTrace("102741:103354:CallExpression", globalThis.__npTrace("102741:103282:CallExpression", globalThis.__npTrace("102741:102771:CallExpression", globalThis.__npTrace("102741:102760:PropertyAccessExpression", globalThis.__npTrace("102741:102750:Identifier", navigator).clipboard).readText()).then(clip => {
                        const start = globalThis.__npTrace("102814:102835:PropertyAccessExpression", globalThis.__npTrace("102814:102820:Identifier", editor).selectionStart);
                        const end = globalThis.__npTrace("102862:102881:PropertyAccessExpression", globalThis.__npTrace("102862:102868:Identifier", editor).selectionEnd);
                        globalThis.__npTrace("102896:102980:BinaryExpression", globalThis.__npTrace("102896:102902:Identifier", editor).value = globalThis.__npTrace("102911:102980:BinaryExpression", globalThis.__npTrace("102911:102950:BinaryExpression", globalThis.__npTrace("102911:102943:CallExpression", globalThis.__npTrace("102911:102923:PropertyAccessExpression", globalThis.__npTrace("102911:102917:Identifier", editor).value).substring(globalThis.__npTrace("102934:102935:FirstLiteralToken", 0), globalThis.__npTrace("102937:102942:Identifier", start))) + globalThis.__npTrace("102946:102950:Identifier", clip)) + globalThis.__npTrace("102953:102980:CallExpression", globalThis.__npTrace("102953:102965:PropertyAccessExpression", globalThis.__npTrace("102953:102959:Identifier", editor).value).substring(globalThis.__npTrace("102976:102979:Identifier", end)))));
                        globalThis.__npTrace("102995:103060:BinaryExpression", globalThis.__npTrace("102995:103001:Identifier", editor).selectionStart = globalThis.__npTrace("103019:103060:BinaryExpression", globalThis.__npTrace("103019:103025:Identifier", editor).selectionEnd = globalThis.__npTrace("103041:103060:BinaryExpression", globalThis.__npTrace("103041:103046:Identifier", start) + globalThis.__npTrace("103049:103060:PropertyAccessExpression", globalThis.__npTrace("103049:103053:Identifier", clip).length))));
                        if (globalThis.__npTrace("103079:103088:Identifier", activeTab)) {
                            globalThis.__npTrace("103107:103139:BinaryExpression", globalThis.__npTrace("103107:103116:Identifier", activeTab).content = globalThis.__npTrace("103127:103139:PropertyAccessExpression", globalThis.__npTrace("103127:103133:Identifier", editor).value));
                            globalThis.__npTrace("103156:103183:BinaryExpression", globalThis.__npTrace("103156:103165:Identifier", activeTab).isModified = globalThis.__npTrace("103179:103183:TrueKeyword", true));
                        }
                        globalThis.__npTrace("103213:103230:CallExpression", globalThis.__npTrace("103213:103217:ThisKeyword", this).renderTabs());
                        globalThis.__npTrace("103245:103267:CallExpression", globalThis.__npTrace("103245:103249:ThisKeyword", this).updateStatusBar());
                    })).catch(() => {
                        globalThis.__npTrace("103310:103339:CallExpression", globalThis.__npTrace("103310:103318:Identifier", document).execCommand(globalThis.__npTrace("103331:103338:StringLiteral", 'paste')));
                    }));
                    break;
                case globalThis.__npTrace("103388:103396:StringLiteral", 'delete'):
                    const start = globalThis.__npTrace("103423:103444:PropertyAccessExpression", globalThis.__npTrace("103423:103429:Identifier", editor).selectionStart);
                    const end = globalThis.__npTrace("103469:103488:PropertyAccessExpression", globalThis.__npTrace("103469:103475:Identifier", editor).selectionEnd);
                    if (globalThis.__npTrace("103505:103518:BinaryExpression", globalThis.__npTrace("103505:103510:Identifier", start) === globalThis.__npTrace("103515:103518:Identifier", end))) {
                        globalThis.__npTrace("103535:103618:BinaryExpression", globalThis.__npTrace("103535:103541:Identifier", editor).value = globalThis.__npTrace("103550:103618:BinaryExpression", globalThis.__npTrace("103550:103582:CallExpression", globalThis.__npTrace("103550:103562:PropertyAccessExpression", globalThis.__npTrace("103550:103556:Identifier", editor).value).substring(globalThis.__npTrace("103573:103574:FirstLiteralToken", 0), globalThis.__npTrace("103576:103581:Identifier", start))) + globalThis.__npTrace("103585:103618:CallExpression", globalThis.__npTrace("103585:103597:PropertyAccessExpression", globalThis.__npTrace("103585:103591:Identifier", editor).value).substring(globalThis.__npTrace("103608:103617:BinaryExpression", globalThis.__npTrace("103608:103613:Identifier", start) + globalThis.__npTrace("103616:103617:FirstLiteralToken", 1))))));
                    }
                    else {
                        globalThis.__npTrace("103653:103730:BinaryExpression", globalThis.__npTrace("103653:103659:Identifier", editor).value = globalThis.__npTrace("103668:103730:BinaryExpression", globalThis.__npTrace("103668:103700:CallExpression", globalThis.__npTrace("103668:103680:PropertyAccessExpression", globalThis.__npTrace("103668:103674:Identifier", editor).value).substring(globalThis.__npTrace("103691:103692:FirstLiteralToken", 0), globalThis.__npTrace("103694:103699:Identifier", start))) + globalThis.__npTrace("103703:103730:CallExpression", globalThis.__npTrace("103703:103715:PropertyAccessExpression", globalThis.__npTrace("103703:103709:Identifier", editor).value).substring(globalThis.__npTrace("103726:103729:Identifier", end)))));
                    }
                    globalThis.__npTrace("103756:103807:BinaryExpression", globalThis.__npTrace("103756:103762:Identifier", editor).selectionStart = globalThis.__npTrace("103780:103807:BinaryExpression", globalThis.__npTrace("103780:103786:Identifier", editor).selectionEnd = globalThis.__npTrace("103802:103807:Identifier", start)));
                    if (globalThis.__npTrace("103824:103833:Identifier", activeTab)) {
                        globalThis.__npTrace("103850:103882:BinaryExpression", globalThis.__npTrace("103850:103859:Identifier", activeTab).content = globalThis.__npTrace("103870:103882:PropertyAccessExpression", globalThis.__npTrace("103870:103876:Identifier", editor).value));
                        globalThis.__npTrace("103897:103924:BinaryExpression", globalThis.__npTrace("103897:103906:Identifier", activeTab).isModified = globalThis.__npTrace("103920:103924:TrueKeyword", true));
                    }
                    globalThis.__npTrace("103950:103967:CallExpression", globalThis.__npTrace("103950:103954:ThisKeyword", this).renderTabs());
                    globalThis.__npTrace("103980:104002:CallExpression", globalThis.__npTrace("103980:103984:ThisKeyword", this).updateStatusBar());
                    break;
                case globalThis.__npTrace("104036:104053:StringLiteral", 'clearFormatting'):
                    break;
                case globalThis.__npTrace("104087:104093:StringLiteral", 'find'):
                    globalThis.__npTrace("104106:104126:CallExpression", globalThis.__npTrace("104106:104110:ThisKeyword", this).openFind(globalThis.__npTrace("104120:104125:FalseKeyword", false)));
                    break;
                case globalThis.__npTrace("104160:104170:StringLiteral", 'findNext'):
                    globalThis.__npTrace("104183:104198:CallExpression", globalThis.__npTrace("104183:104187:ThisKeyword", this).findNext());
                    break;
                case globalThis.__npTrace("104232:104246:StringLiteral", 'findPrevious'):
                    globalThis.__npTrace("104259:104274:CallExpression", globalThis.__npTrace("104259:104263:ThisKeyword", this).findPrev());
                    break;
                case globalThis.__npTrace("104308:104317:StringLiteral", 'replace'):
                    globalThis.__npTrace("104330:104349:CallExpression", globalThis.__npTrace("104330:104334:ThisKeyword", this).openFind(globalThis.__npTrace("104344:104348:TrueKeyword", true)));
                    break;
                case globalThis.__npTrace("104383:104389:StringLiteral", 'goTo'):
                    globalThis.__npTrace("104402:104423:CallExpression", globalThis.__npTrace("104402:104406:ThisKeyword", this).showGoToDialog());
                    break;
                case globalThis.__npTrace("104457:104468:StringLiteral", 'selectAll'):
                    globalThis.__npTrace("104481:104496:CallExpression", globalThis.__npTrace("104481:104487:Identifier", editor).select());
                    break;
                case globalThis.__npTrace("104530:104540:StringLiteral", 'timeDate'):
                    const now = globalThis.__npTrace("104565:104575:NewExpression", new Date());
                    const timeStr = globalThis.__npTrace("104604:104670:CallExpression", globalThis.__npTrace("104604:104607:Identifier", now).toLocaleTimeString(globalThis.__npTrace("104627:104629:ArrayLiteralExpression", []), globalThis.__npTrace("104631:104669:ObjectLiteralExpression", { hour: globalThis.__npTrace("104639:104648:StringLiteral", 'numeric'), minute: globalThis.__npTrace("104658:104667:StringLiteral", '2-digit') })));
                    const dateStr = globalThis.__npTrace("104699:104760:TemplateExpression", `${globalThis.__npTrace("104702:104720:BinaryExpression", globalThis.__npTrace("104702:104716:CallExpression", globalThis.__npTrace("104702:104705:Identifier", now).getMonth()) + globalThis.__npTrace("104719:104720:FirstLiteralToken", 1))}/${globalThis.__npTrace("104724:104737:CallExpression", globalThis.__npTrace("104724:104727:Identifier", now).getDate())}/${globalThis.__npTrace("104741:104758:CallExpression", globalThis.__npTrace("104741:104744:Identifier", now).getFullYear())}`);
                    const stamp = globalThis.__npTrace("104787:104810:TemplateExpression", `${globalThis.__npTrace("104790:104797:Identifier", timeStr)} ${globalThis.__npTrace("104801:104808:Identifier", dateStr)}`);
                    const cPos = globalThis.__npTrace("104836:104857:PropertyAccessExpression", globalThis.__npTrace("104836:104842:Identifier", editor).selectionStart);
                    globalThis.__npTrace("104870:104970:BinaryExpression", globalThis.__npTrace("104870:104876:Identifier", editor).value = globalThis.__npTrace("104885:104970:BinaryExpression", globalThis.__npTrace("104885:104924:BinaryExpression", globalThis.__npTrace("104885:104916:CallExpression", globalThis.__npTrace("104885:104897:PropertyAccessExpression", globalThis.__npTrace("104885:104891:Identifier", editor).value).substring(globalThis.__npTrace("104908:104909:FirstLiteralToken", 0), globalThis.__npTrace("104911:104915:Identifier", cPos))) + globalThis.__npTrace("104919:104924:Identifier", stamp)) + globalThis.__npTrace("104927:104970:CallExpression", globalThis.__npTrace("104927:104939:PropertyAccessExpression", globalThis.__npTrace("104927:104933:Identifier", editor).value).substring(globalThis.__npTrace("104950:104969:PropertyAccessExpression", globalThis.__npTrace("104950:104956:Identifier", editor).selectionEnd)))));
                    globalThis.__npTrace("104983:105048:BinaryExpression", globalThis.__npTrace("104983:104989:Identifier", editor).selectionStart = globalThis.__npTrace("105007:105048:BinaryExpression", globalThis.__npTrace("105007:105013:Identifier", editor).selectionEnd = globalThis.__npTrace("105029:105048:BinaryExpression", globalThis.__npTrace("105029:105033:Identifier", cPos) + globalThis.__npTrace("105036:105048:PropertyAccessExpression", globalThis.__npTrace("105036:105041:Identifier", stamp).length))));
                    if (globalThis.__npTrace("105065:105074:Identifier", activeTab)) {
                        globalThis.__npTrace("105091:105123:BinaryExpression", globalThis.__npTrace("105091:105100:Identifier", activeTab).content = globalThis.__npTrace("105111:105123:PropertyAccessExpression", globalThis.__npTrace("105111:105117:Identifier", editor).value));
                        globalThis.__npTrace("105138:105165:BinaryExpression", globalThis.__npTrace("105138:105147:Identifier", activeTab).isModified = globalThis.__npTrace("105161:105165:TrueKeyword", true));
                    }
                    globalThis.__npTrace("105191:105208:CallExpression", globalThis.__npTrace("105191:105195:ThisKeyword", this).renderTabs());
                    globalThis.__npTrace("105221:105243:CallExpression", globalThis.__npTrace("105221:105225:ThisKeyword", this).updateStatusBar());
                    break;
                case globalThis.__npTrace("105277:105295:StringLiteral", 'openFontSettings'):
                    globalThis.__npTrace("105308:105346:CallExpression", globalThis.__npTrace("105308:105312:ThisKeyword", this).openSettings(globalThis.__npTrace("105326:105345:StringLiteral", 'card-font-setting')));
                    break;
                case globalThis.__npTrace("105380:105388:StringLiteral", 'zoomIn'):
                    if (globalThis.__npTrace("105405:105429:BinaryExpression", globalThis.__npTrace("105405:105423:PropertyAccessExpression", globalThis.__npTrace("105405:105418:PropertyAccessExpression", globalThis.__npTrace("105405:105409:ThisKeyword", this).settings).zoom) < globalThis.__npTrace("105426:105429:FirstLiteralToken", 500))) {
                        globalThis.__npTrace("105446:105470:BinaryExpression", globalThis.__npTrace("105446:105459:PropertyAccessExpression", globalThis.__npTrace("105446:105450:ThisKeyword", this).settings).zoom += globalThis.__npTrace("105468:105470:FirstLiteralToken", 10));
                        globalThis.__npTrace("105485:105509:CallExpression", globalThis.__npTrace("105485:105489:ThisKeyword", this).applyEditorStyles());
                        globalThis.__npTrace("105524:105546:CallExpression", globalThis.__npTrace("105524:105528:ThisKeyword", this).updateStatusBar());
                    }
                    break;
                case globalThis.__npTrace("105593:105602:StringLiteral", 'zoomOut'):
                    if (globalThis.__npTrace("105619:105642:BinaryExpression", globalThis.__npTrace("105619:105637:PropertyAccessExpression", globalThis.__npTrace("105619:105632:PropertyAccessExpression", globalThis.__npTrace("105619:105623:ThisKeyword", this).settings).zoom) > globalThis.__npTrace("105640:105642:FirstLiteralToken", 20))) {
                        globalThis.__npTrace("105659:105683:BinaryExpression", globalThis.__npTrace("105659:105672:PropertyAccessExpression", globalThis.__npTrace("105659:105663:ThisKeyword", this).settings).zoom -= globalThis.__npTrace("105681:105683:FirstLiteralToken", 10));
                        globalThis.__npTrace("105698:105722:CallExpression", globalThis.__npTrace("105698:105702:ThisKeyword", this).applyEditorStyles());
                        globalThis.__npTrace("105737:105759:CallExpression", globalThis.__npTrace("105737:105741:ThisKeyword", this).updateStatusBar());
                    }
                    break;
                case globalThis.__npTrace("105806:105817:StringLiteral", 'zoomReset'):
                    globalThis.__npTrace("105830:105854:BinaryExpression", globalThis.__npTrace("105830:105843:PropertyAccessExpression", globalThis.__npTrace("105830:105834:ThisKeyword", this).settings).zoom = globalThis.__npTrace("105851:105854:FirstLiteralToken", 100));
                    globalThis.__npTrace("105867:105891:CallExpression", globalThis.__npTrace("105867:105871:ThisKeyword", this).applyEditorStyles());
                    globalThis.__npTrace("105904:105926:CallExpression", globalThis.__npTrace("105904:105908:ThisKeyword", this).updateStatusBar());
                    break;
                case globalThis.__npTrace("105960:105977:StringLiteral", 'toggleStatusBar'):
                    globalThis.__npTrace("105990:106048:BinaryExpression", globalThis.__npTrace("105990:106003:PropertyAccessExpression", globalThis.__npTrace("105990:105994:ThisKeyword", this).settings).showStatusBar = globalThis.__npTrace("106020:106048:PrefixUnaryExpression", !globalThis.__npTrace("106021:106048:PropertyAccessExpression", globalThis.__npTrace("106021:106034:PropertyAccessExpression", globalThis.__npTrace("106021:106025:ThisKeyword", this).settings).showStatusBar)));
                    globalThis.__npTrace("106061:106080:CallExpression", globalThis.__npTrace("106061:106065:ThisKeyword", this).saveSettings());
                    globalThis.__npTrace("106093:106115:CallExpression", globalThis.__npTrace("106093:106097:ThisKeyword", this).updateStatusBar());
                    break;
                case globalThis.__npTrace("106149:106165:StringLiteral", 'toggleWordWrap'):
                    globalThis.__npTrace("106178:106226:BinaryExpression", globalThis.__npTrace("106178:106191:PropertyAccessExpression", globalThis.__npTrace("106178:106182:ThisKeyword", this).settings).wordWrap = globalThis.__npTrace("106203:106226:PrefixUnaryExpression", !globalThis.__npTrace("106204:106226:PropertyAccessExpression", globalThis.__npTrace("106204:106217:PropertyAccessExpression", globalThis.__npTrace("106204:106208:ThisKeyword", this).settings).wordWrap)));
                    globalThis.__npTrace("106239:106258:CallExpression", globalThis.__npTrace("106239:106243:ThisKeyword", this).saveSettings());
                    globalThis.__npTrace("106271:106295:CallExpression", globalThis.__npTrace("106271:106275:ThisKeyword", this).applyEditorStyles());
                    globalThis.__npTrace("106308:106330:CallExpression", globalThis.__npTrace("106308:106312:ThisKeyword", this).updateStatusBar());
                    globalThis.__npTrace("106343:106416:CallExpression", globalThis.__npTrace("106343:106347:ThisKeyword", this).updateToggleState(globalThis.__npTrace("106366:106391:StringLiteral", 'toggle-setting-wordwrap'), globalThis.__npTrace("106393:106415:PropertyAccessExpression", globalThis.__npTrace("106393:106406:PropertyAccessExpression", globalThis.__npTrace("106393:106397:ThisKeyword", this).settings).wordWrap)));
                    break;
                case globalThis.__npTrace("106450:106473:StringLiteral", 'toggleMarkdownPreview'):
                    globalThis.__npTrace("106486:106512:CallExpression", globalThis.__npTrace("106486:106490:ThisKeyword", this).showMarkdownPreview());
                    break;
            }
        }
        showMarkdownPreview() {
            const activeTab = globalThis.__npTrace("106604:106623:CallExpression", globalThis.__npTrace("106604:106608:ThisKeyword", this).getActiveTab());
            if (globalThis.__npTrace("106636:106646:PrefixUnaryExpression", !globalThis.__npTrace("106637:106646:Identifier", activeTab)))
                return;
            const html = globalThis.__npTrace("106676:106720:CallExpression", globalThis.__npTrace("106676:106680:ThisKeyword", this).simpleMarkdownToHtml(globalThis.__npTrace("106702:106719:PropertyAccessExpression", globalThis.__npTrace("106702:106711:Identifier", activeTab).content)));
            globalThis.__npTrace("106729:106904:CallExpression", globalThis.__npTrace("106729:106733:ThisKeyword", this).showModal(globalThis.__npTrace("106744:106903:ObjectLiteralExpression", {
                title: globalThis.__npTrace("106762:106800:TemplateExpression", `Markdown Preview: ${globalThis.__npTrace("106783:106798:PropertyAccessExpression", globalThis.__npTrace("106783:106792:Identifier", activeTab).title)}`),
                message: globalThis.__npTrace("106820:106822:StringLiteral", ''),
                buttons: globalThis.__npTrace("106842:106894:ArrayLiteralExpression", [globalThis.__npTrace("106843:106893:ObjectLiteralExpression", { text: globalThis.__npTrace("106851:106858:StringLiteral", 'Close'), primary: globalThis.__npTrace("106869:106873:TrueKeyword", true), action: () => { } })])
            })));
            const body = globalThis.__npTrace("106926:106971:CallExpression", globalThis.__npTrace("106926:106934:Identifier", document).getElementById(globalThis.__npTrace("106950:106970:StringLiteral", 'dialog-custom-body')));
            globalThis.__npTrace("106980:107145:BinaryExpression", globalThis.__npTrace("106980:106984:Identifier", body).innerHTML = globalThis.__npTrace("106997:107145:TemplateExpression", `<div style="max-height: 380px; overflow-y: auto; padding: 12px; background: rgba(0,0,0,0.2); border-radius: 6px; user-select: text;">${globalThis.__npTrace("107133:107137:Identifier", html)}</div>`));
        }
        simpleMarkdownToHtml(md) {
            return globalThis.__npTrace("107210:107735:CallExpression", globalThis.__npTrace("107210:107700:CallExpression", globalThis.__npTrace("107210:107566:CallExpression", globalThis.__npTrace("107210:107517:CallExpression", globalThis.__npTrace("107210:107456:CallExpression", globalThis.__npTrace("107210:107406:CallExpression", globalThis.__npTrace("107210:107357:CallExpression", globalThis.__npTrace("107210:107309:CallExpression", globalThis.__npTrace("107210:107277:CallExpression", globalThis.__npTrace("107210:107245:CallExpression", globalThis.__npTrace("107210:107212:Identifier", md).replace(globalThis.__npTrace("107231:107235:RegularExpressionLiteral", /&/g), globalThis.__npTrace("107237:107244:StringLiteral", '&amp;'))).replace(globalThis.__npTrace("107264:107268:RegularExpressionLiteral", /</g), globalThis.__npTrace("107270:107276:StringLiteral", '&lt;'))).replace(globalThis.__npTrace("107296:107300:RegularExpressionLiteral", />/g), globalThis.__npTrace("107302:107308:StringLiteral", '&gt;'))).replace(globalThis.__npTrace("107328:107341:RegularExpressionLiteral", /^# (.*$)/gim), globalThis.__npTrace("107343:107356:StringLiteral", '<h1>$1</h1>'))).replace(globalThis.__npTrace("107376:107390:RegularExpressionLiteral", /^## (.*$)/gim), globalThis.__npTrace("107392:107405:StringLiteral", '<h2>$1</h2>'))).replace(globalThis.__npTrace("107425:107440:RegularExpressionLiteral", /^### (.*$)/gim), globalThis.__npTrace("107442:107455:StringLiteral", '<h3>$1</h3>'))).replace(globalThis.__npTrace("107475:107493:RegularExpressionLiteral", /\*\*(.*?)\*\*/gim), globalThis.__npTrace("107495:107516:StringLiteral", '<strong>$1</strong>'))).replace(globalThis.__npTrace("107536:107550:RegularExpressionLiteral", /\*(.*?)\*/gim), globalThis.__npTrace("107552:107565:StringLiteral", '<em>$1</em>'))).replace(globalThis.__npTrace("107585:107599:RegularExpressionLiteral", /`([^`]+)`/gim), globalThis.__npTrace("107601:107699:StringLiteral", '<code style="background: rgba(255,255,255,0.1); padding: 2px 4px; border-radius: 3px;">$1</code>'))).replace(globalThis.__npTrace("107719:107726:RegularExpressionLiteral", /\n/gim), globalThis.__npTrace("107728:107734:StringLiteral", '<br>')));
        }
        escapeHTML(str) {
            return globalThis.__npTrace("107791:107960:CallExpression", globalThis.__npTrace("107791:107794:Identifier", str).replace(globalThis.__npTrace("107803:107813:RegularExpressionLiteral", /[&<>'"]/g), tag => globalThis.__npTrace("107822:107959:ParenthesizedExpression", (globalThis.__npTrace("107823:107958:BinaryExpression", globalThis.__npTrace("107823:107951:ElementAccessExpression", globalThis.__npTrace("107823:107946:ObjectLiteralExpression", {
                '&': globalThis.__npTrace("107839:107846:StringLiteral", '&amp;'),
                '<': globalThis.__npTrace("107862:107868:StringLiteral", '&lt;'),
                '>': globalThis.__npTrace("107884:107890:StringLiteral", '&gt;'),
                "'": globalThis.__npTrace("107906:107913:StringLiteral", '&#39;'),
                '"': globalThis.__npTrace("107929:107937:StringLiteral", '&quot;')
            })[globalThis.__npTrace("107947:107950:Identifier", tag)]) || globalThis.__npTrace("107955:107958:Identifier", tag))))));
        }
    }
    // Auto-initialize when DOM is ready
    if (globalThis.__npTrace("108023:108056:BinaryExpression", globalThis.__npTrace("108023:108042:PropertyAccessExpression", globalThis.__npTrace("108023:108031:Identifier", document).readyState) === globalThis.__npTrace("108047:108056:StringLiteral", 'loading'))) {
        globalThis.__npTrace("108065:108135:CallExpression", globalThis.__npTrace("108065:108073:Identifier", document).addEventListener(globalThis.__npTrace("108091:108109:StringLiteral", 'DOMContentLoaded'), () => globalThis.__npTrace("108117:108134:NewExpression", new PowerPadApp())));
    }
    else {
        globalThis.__npTrace("108154:108171:NewExpression", new PowerPadApp());
    }
    // Export for modular usage
    globalThis.__npTrace("108214:108246:BinaryExpression", globalThis.__npTrace("108214:108220:Identifier", window).PowerPadApp = globalThis.__npTrace("108235:108246:Identifier", PowerPadApp));
})());
