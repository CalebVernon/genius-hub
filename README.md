# GeniusHub

Unified web launcher and desktop wrapper for iMedia Genius, PRIMMcode, ClassFolio, and their browser-based creative studio tools.

**Live deployment:** <https://appgeniushub.co.uk>

## Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Getting Started](#getting-started)
- [Desktop Wrapper](#desktop-wrapper)
- [Architecture](#architecture)
- [Configuration](#configuration)
- [Disclaimer](#disclaimer)

## Overview

GeniusHub provides a single entry point for switching between coding environments, revision hubs, and browser-based media tools used in Computer Science and OCR Creative iMedia lessons. Built entirely with zero-dependency HTML, CSS, and vanilla JavaScript, it runs directly in any modern browser or as a standalone desktop window.

## Key Features

| Feature | Description |
| --- | --- |
| **Unified Directory** (`apps.html`) | Search, filter by category, sort, pin favourites, and add custom tools persisted via `localStorage`. |
| **Command Palette** (`Ctrl+K` or `/`) | Keyboard-driven quick launcher accessible from every page. |
| **Quick-Save Vault** (`vault.html`) | Client-side scratchpad for storing PRIMMcode save codes, PINs, and quick notes locally without user accounts. |
| **Resilient Icon Pipeline** | Resolves official app icons remotely before falling back to local cached assets (`icons/`), domain favicons, or generated monogram tiles. |
| **Theme Persistence** | System-independent dark and light modes synced across all views. |
| **Always-Current Desktop Wrapper** | Lightweight `pywebview` executable that renders appgeniushub.co.uk natively, so updates deployed to GitHub Pages propagate without reinstalling. |

## Getting Started

### Local Development

No build tools, package managers, or local servers are required. Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/YOUR_USERNAME/geniushub.git
cd geniushub
```

To cache official platform icons locally into `icons/` for offline development:

```bash
chmod +x get-icons.sh
./get-icons.sh
```

## Desktop Wrapper

Pre-built Windows binaries are available under **Releases**. To build from source using Python:

```bash
pip install pywebview pyinstaller pillow pywin32
pyinstaller --noconfirm --onefile --windowed --name "GeniusHub" geniushub_desktop.py
```

## Architecture

```mermaid
flowchart LR
    data["js/data.js<br>App entries"] --> core["js/core.js<br>Shared renderer"]
    storage[("localStorage<br>Custom apps")] --> core
    core --> pages["Cards, category filters,<br>command palette"]
    desktop["Desktop wrapper<br>(pywebview)"] --> site["appgeniushub.co.uk<br>(GitHub Pages)"]
    site --> pages
```

## Configuration

- **User-level customisation:** Open `apps.html` and select **Add App** to store custom entries in browser `localStorage`.
- **Repository-level updates:** Add new entries to `js/data.js`. The shared renderer in `js/core.js` automatically generates cards, category filters, and command palette entries across the site.

## Disclaimer

GeniusHub is an independent, student-built launcher created for the iMedia Genius, PRIMMcode, and ClassFolio ecosystem. All linked platforms, trademarks, and creative tools remain the property of their respective creators.
