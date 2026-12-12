# GeniusHub

One launcher for iMedia Genius, PRIMMcode, ClassFolio and their browser-based creative tools.

**Live site:** https://appgeniushub.co.uk

> GeniusHub is an independent, student-built project. It was **not** created by the makers of the linked apps.

## Overview

GeniusHub is a single place to switch between the coding environments, revision games and media tools used in Computer Science and OCR Creative iMedia lessons. It is plain HTML, CSS and JavaScript with no build step, and runs in a modern browser or in its own desktop window.

## Features

- **App directory** (`apps.html`): search, filter, sort, star favourites and add your own apps.
- **Quick search**: press <kbd>Ctrl</kbd>+<kbd>K</kbd> or <kbd>/</kbd> on any page.
- **Quick-save vault** (`vault.html`): keep code snippets, links and notes, with export and import. No account needed.
- **Icon fallbacks**: if a site's own icon can't load, GeniusHub tries `icons/`, then the site favicon, then a letter tile.
- **Light and dark themes**.
- **Desktop app**: a small [pywebview](https://pywebview.flowrl.com/) window that loads the live site, so site updates appear without reinstalling. It needs an internet connection.

## Getting started

### Run locally

Clone the repository and open `index.html` in your browser:

```bash
git clone https://github.com/YOUR_USERNAME/geniushub.git
cd geniushub
```

To save the app icons into `icons/` for offline use:

```bash
sh get-icons.sh
```

### Desktop app

Windows builds are available under **Releases**. To build it yourself:

```bash
pip install pywebview pyinstaller
pyinstaller --noconfirm --onefile --windowed --name "GeniusHub" geniushub_desktop.py
```

The executable is created in `dist/`.

## Project structure

```text
index.html        Home
apps.html         All apps
classfolio.html   ClassFolio page
imedia.html       iMedia Genius page
primmcode.html    PRIMMcode page
vault.html        Quick-save vault
css/style.css     Styling
js/data.js        Apps and platforms
js/core.js        Shared navigation, theme, search, icons and cards
js/*.js           Page scripts
get-icons.sh      Downloads icons for offline use
```

## Adding apps

- **Just for you:** open `apps.html` and choose **Add app**. It is saved in your browser only.
- **For everyone:** add an entry to `js/data.js` and deploy the site.

## Your data

Favourites, added apps and vault entries are stored in your browser. Clearing site data removes them, so export your vault to keep a backup. Don't store passwords or PINs in it, especially on a shared computer.

## Disclaimer

GeniusHub is not affiliated with or endorsed by iMedia Genius, PRIMMcode or ClassFolio. All linked platforms, tools and trademarks belong to their respective owners.
