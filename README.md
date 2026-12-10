# Juke Client website

The public information site for **Juke Client**, an independent Minecraft: Java Edition launcher for Windows. macOS and Linux are planned. This folder is the source for the public `Juke-Client-Info` repository.

- Website: <https://jukeclient.github.io/Juke-Client-Info/>
- Releases: <https://github.com/JukeClient/Juke-Client-Releases>
- Contact: <JukeClient@proton.me>

## About this repository

This repository contains the static, dependency-free website. It has no build step, no runtime dependencies and no analytics. The launcher itself is proprietary; this site holds project information only.

## Preview locally

Serve this folder over HTTP so the web manifest and `localStorage` behave as they do in production:

```sh
py -m http.server 8000
```

Then open `http://localhost:8000/index.html`.

The branded `404.html` uses absolute `/Juke-Client-Info/` paths, so check it on the deployed site; a server rooted at `site/` cannot resolve those paths.

## Trademarks

"Minecraft" is a trademark of Mojang Synergies AB. Juke Client is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft.
