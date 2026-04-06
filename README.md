# Tab Copy

Copy all tab URLs in the current window to clipboard with a configurable delimiter.

## Install

1. Open `chrome://extensions`
2. Enable Developer Mode
3. Click "Load unpacked" and select this folder

## Usage

- Click the toolbar icon, or
- Press `Ctrl+Shift+C` (`Cmd+Shift+C` on Mac)

All tab URLs in the current window are copied to the clipboard. A green checkmark badge appears briefly to confirm.

## Options

Right-click the toolbar icon → Options to choose a delimiter:

- Space (default)
- Comma
- Newline

## Files

```
manifest.json    Extension manifest (Manifest V3)
background.js    Service worker — queries tabs, triggers copy, shows badge
offscreen.html   Offscreen document for clipboard access
offscreen.js     Receives URLs and writes to clipboard
options.html     Delimiter settings page
options.js       Save/load delimiter preference
icons/           Extension icons (16/48/128px)
```
