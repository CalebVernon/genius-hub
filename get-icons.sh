#!/bin/sh
# Run this once, from this folder: sh get-icons.sh
# Downloads each app icon into ./icons so the site can show them offline.
cd "$(dirname "$0")" && mkdir -p icons

curl -fsSL "https://classfolio.co.uk/logo.svg" -o "icons/classfolio-logo.svg" && echo "ok      classfolio-logo.svg" || echo "FAILED  https://classfolio.co.uk/logo.svg"
curl -fsSL "https://imediagenius.co.uk/assets/img/brand/icon-192.png" -o "icons/imediagenius-icon-192.png" && echo "ok      imediagenius-icon-192.png" || echo "FAILED  https://imediagenius.co.uk/assets/img/brand/icon-192.png"
curl -fsSL "https://imediagenius.co.uk/tools/img/anicraft.png" -o "icons/imediagenius-anicraft.png" && echo "ok      imediagenius-anicraft.png" || echo "FAILED  https://imediagenius.co.uk/tools/img/anicraft.png"
curl -fsSL "https://imediagenius.co.uk/tools/img/convert.svg" -o "icons/imediagenius-convert.svg" && echo "ok      imediagenius-convert.svg" || echo "FAILED  https://imediagenius.co.uk/tools/img/convert.svg"
curl -fsSL "https://imediagenius.co.uk/tools/img/filmcraft.png" -o "icons/imediagenius-filmcraft.png" && echo "ok      imediagenius-filmcraft.png" || echo "FAILED  https://imediagenius.co.uk/tools/img/filmcraft.png"
curl -fsSL "https://imediagenius.co.uk/tools/img/kapowcraft.png" -o "icons/imediagenius-kapowcraft.png" && echo "ok      imediagenius-kapowcraft.png" || echo "FAILED  https://imediagenius.co.uk/tools/img/kapowcraft.png"
curl -fsSL "https://imediagenius.co.uk/tools/img/photocraft.png" -o "icons/imediagenius-photocraft.png" && echo "ok      imediagenius-photocraft.png" || echo "FAILED  https://imediagenius.co.uk/tools/img/photocraft.png"
curl -fsSL "https://imediagenius.co.uk/tools/img/plancraft.png" -o "icons/imediagenius-plancraft.png" && echo "ok      imediagenius-plancraft.png" || echo "FAILED  https://imediagenius.co.uk/tools/img/plancraft.png"
curl -fsSL "https://imediagenius.co.uk/tools/img/seamless.svg" -o "icons/imediagenius-seamless.svg" && echo "ok      imediagenius-seamless.svg" || echo "FAILED  https://imediagenius.co.uk/tools/img/seamless.svg"
curl -fsSL "https://imediagenius.co.uk/tools/img/storycraft.png" -o "icons/imediagenius-storycraft.png" && echo "ok      imediagenius-storycraft.png" || echo "FAILED  https://imediagenius.co.uk/tools/img/storycraft.png"
curl -fsSL "https://imediagenius.co.uk/tools/img/vectorcraft.png" -o "icons/imediagenius-vectorcraft.png" && echo "ok      imediagenius-vectorcraft.png" || echo "FAILED  https://imediagenius.co.uk/tools/img/vectorcraft.png"
curl -fsSL "https://imediagenius.co.uk/tools/img/voice-studio.svg" -o "icons/imediagenius-voice-studio.svg" && echo "ok      imediagenius-voice-studio.svg" || echo "FAILED  https://imediagenius.co.uk/tools/img/voice-studio.svg"
curl -fsSL "https://imediagenius.co.uk/tools/img/wavecraft.png" -o "icons/imediagenius-wavecraft.png" && echo "ok      imediagenius-wavecraft.png" || echo "FAILED  https://imediagenius.co.uk/tools/img/wavecraft.png"
curl -fsSL "https://imediagenius.co.uk/tools/img/webcraft.png" -o "icons/imediagenius-webcraft.png" && echo "ok      imediagenius-webcraft.png" || echo "FAILED  https://imediagenius.co.uk/tools/img/webcraft.png"
curl -fsSL "https://primmcode.co.uk/icon.svg" -o "icons/primmcode-icon.svg" && echo "ok      primmcode-icon.svg" || echo "FAILED  https://primmcode.co.uk/icon.svg"
