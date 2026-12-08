# OpenContext Desktop

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Desktop client for OpenContext, a local memory store with a one-click installer

**Latest release:** [v1.3.0](https://github.com/gatesenman/opencontext-desktop/releases/tag/v1.3.0)

**English** | [简体中文](README.zh-CN.md)

A one-click desktop client for **OpenContext**, a local memory store that runs entirely on your own computer. It is an Electron shell around the OpenContext agentic context runtime ([`@melandlabs/opencontext`](https://www.npmjs.com/package/@melandlabs/opencontext)). On first run it checks the environment, installs the runtime automatically and starts the local service. After that you can write, search and manage memories in a built-in control panel, and connect them to AI tools over MCP or a token-protected HTTP API. It also supports in-app updates. The UI is in Chinese.

## Screenshots

![Home: remember and search (v1.3.0)](docs/screenshots/dashboard-home.png)

*Home: remember and search (v1.3.0)*

![First-run setup: install the runtime](docs/screenshots/setup-check.png)

*First-run setup: install the runtime*

![Settings: user name, search mode, tray, and hotkeys](docs/screenshots/settings.png)

*Settings: user name, search mode, tray, and hotkeys*

## Features

- **First-run setup**: checks the platform (Linux / macOS / Windows, x64 / arm64), Node.js, npm, the npm registry and the port, then installs everything with one click. If the machine has no suitable Node.js (≥ 20), it downloads a managed Node.js LTS from `nodejs.org`. It then installs `@melandlabs/opencontext` and `@melandlabs/ai-rag` into the app data directory and runs a health check.
- **Local service management**: starts the OpenContext HTTP daemon on `127.0.0.1` (default port 7421, moves to the next free port if busy), auto-start, start / stop / restart, health check, service and desktop logs.
- **Memory home page**: write notes (with Markdown preview), keyword search, recent memories, JSON export.
- **Memory library**: stats, 14-day trend, tag filter, sort, paging, trash with restore / permanent delete, JSON import / export.
- **AI connection**:
- **MCP**: generates a ready-to-paste MCP config (for Claude Desktop, Cursor, etc.) that runs `opencontext mcp` over stdio against the same local database.
- **Access tokens**: a small proxy in the main process (default port 7431) requires `Authorization: Bearer <token>` and forwards to the daemon; tokens are created and revoked in the UI.
- **Tray and global hotkeys**: stays in the system tray; `Control+Alt+O` opens quick capture and `Control+Alt+P` opens quick search (configurable).
- **Search modes**: keyword (default, offline), smart search (local embedding model, ~90 MB download on first use), or a cloud model (needs your own API key environment variable).
- **Advanced tools**: service status, API console (`POST /v1/raw-messages`, `POST /v1/search`, `GET /v1/raw-messages/:id`), embedded web page and live logs.
- **Updates**: `electron-updater` against GitHub Releases (check, download, restart and install).

## Requirements

- Electron 31 (plain HTML / CSS / JS renderer, `contextIsolation` + preload bridge)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs and yauzl for unpacking the managed Node.js archive
- Runtime: `@melandlabs/opencontext` + `@melandlabs/ai-rag` (installed at first run, not bundled)

## Installation

Requires Node.js 20 for development (the version used in CI).

```bash
git clone https://github.com/gatesenman/opencontext-desktop.git
cd opencontext-desktop
npm ci
npm start            # electron .
```

Package installers into `dist/`:

```bash
npm run dist         # current platform
npm run dist:linux   # AppImage + deb (x64)
npm run dist:win     # NSIS installer (x64)
npm run dist:mac     # dmg + zip (x64, arm64)
```

Pushing a `v*` tag runs `.github/workflows/release.yml`, which builds on Ubuntu, Windows and macOS and publishes to GitHub Releases.

## Configuration

Settings are edited in the app (Settings page) and stored in `config.json` in the Electron user-data directory (for example `~/.config/OpenContext Desktop` on Linux). The same directory holds `node-runtime/`, `server/`, `data/memory.db` and `logs/`.

| Setting | Default |
| --- | --- |
| Listen address / port | `127.0.0.1` / `7421` |
| Token proxy port | `7431` |
| Memory backend | `sqlite-vec` (also `chroma`, `none`) |
| Embedding provider | `none` (keyword search) |
| Quick capture / quick search hotkeys | `Control+Alt+O` / `Control+Alt+P` |
| npm registry / Node.js mirror | npm default / `https://nodejs.org/dist` |

Environment variable: `OPENCONTEXT_NODE_PATH` makes the app try a specific Node.js binary before the system `node`.

## Tech stack

- Electron 31 (plain HTML / CSS / JS renderer, contextIsolation + preload bridge)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs and yauzl for unpacking the managed Node.js archive
- Runtime: @melandlabs/opencontext + @melandlabs/ai-rag (installed at first run, not bundled)

## Documentation

- [License file](LICENSE)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/opencontext-desktop/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the Apache-2.0 license. See the [LICENSE](LICENSE) file for details.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/opencontext-desktop/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/opencontext-desktop/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

