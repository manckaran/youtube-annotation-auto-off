# YouTube Annotation Auto-Off

<p align="center">
  <strong>Automatically disable YouTube's native video annotations.</strong>
</p>

A lightweight Chrome extension designed to provide a cleaner YouTube viewing experience by automatically managing YouTube's built-in Annotations setting.

No more manually switching annotations off every time you open a video.

---

## Features

- **Automatic disabling:** Automatically turns off YouTube's native Annotations setting when enabled.
- **One-click control:** Enable or pause automatic management directly from the extension popup.
- **Restore previous setting:** When automatic management is disabled, the extension restores annotations if it previously turned them off.
- **YouTube navigation support:** Works when opening videos, switching between videos, navigating back, and refreshing pages.
- **Lightweight:** Designed to run with minimal overhead.
- **Clean interface:** A modern, dark-themed popup with a simple toggle and status indicator.

## Screenshots

<img width="446" height="626" alt="image" src="https://github.com/user-attachments/assets/84000ab5-9a7b-4fb6-8ef0-ab37940b6b7d" /> <img width="381" height="386" alt="image" src="https://github.com/user-attachments/assets/f1849bc8-3b5f-4e33-8c1f-c26d474ca144" />



## Preview

The extension includes a simple control panel where you can enable or pause automatic annotation management.

## Installation

### Install from source

1. Download or clone this repository.
2. Extract the downloaded ZIP file if necessary.
3. Open Google Chrome.
4. Visit `chrome://extensions/`.
5. Enable **Developer mode** in the top-right corner.
6. Click **Load unpacked**.
7. Select the `youtube-annotation-auto-off` project folder.
8. Open YouTube and enjoy a cleaner viewing experience.

## How to Use

1. Install the extension.
2. Open YouTube.
3. Click the extension icon in Chrome's toolbar.
4. Use the toggle to enable or pause automatic annotation management.

**Enabled:** The extension automatically manages YouTube's Annotations setting and turns it off.

**Disabled:** Automatic management is paused, and annotations are restored if the extension had previously turned them off.

## Compatibility

- Browser: Google Chrome and compatible Chromium-based browsers.
- Extension platform: Manifest V3.
- Website: YouTube (`youtube.com`).

## Project Structure

```text
youtube-annotation-auto-off/
│
├── manifest.json    # Extension configuration
├── content.js       # YouTube annotation management
├── popup.html       # Extension popup structure
├── popup.css        # Popup styling
├── popup.js         # Popup functionality and settings
│
├── icons/           # Extension icons
│
└── README.md        # Project documentation
```

## Permissions

The extension uses the following permissions:

| Permission | Purpose |
|---|---|
| `storage` | Saves the extension's enabled/disabled preference |
| YouTube host access | Allows the content script to interact with YouTube |

The extension does not require access to unrelated websites.

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Chrome Extensions API
- Manifest V3

## Development

Want to modify the extension?

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Edit the relevant files.
4. Visit `chrome://extensions/`.
5. Click the reload icon on the extension.
6. Refresh YouTube to test your changes.

## Contributing

Suggestions, bug reports, and improvements are welcome.

If you find a bug or have an idea for a feature, feel free to open an issue or submit a pull request.

## License

No license has been specified yet. All rights are reserved by the repository owner unless a license is added.

---

<p align="center">
  <strong>YouTube Annotation Auto-Off</strong><br>
  A cleaner YouTube experience, automatically.
</p>
