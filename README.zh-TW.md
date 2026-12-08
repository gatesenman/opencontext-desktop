# OpenContext Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

OpenContext 桌面版：一鍵安裝的本機記憶庫客戶端

**最新發行版:** [v1.3.0](https://github.com/gatesenman/opencontext-desktop/releases/tag/v1.3.0)

[English](README.md) | **簡體中文**

OpenContext 桌面版：一鍵安裝、開箱可用的本機記憶庫客戶端。

這是 OpenContext agentic context runtime（[`@melandlabs/opencontext`](https://www.npmjs.com/package/@melandlabs/opencontext)）的 Electron 桌面外殼。首次啓動時它會檢測電腦環境、自動安裝運行時並啓動本地服務。之後可以在內建控制面板裏記錄、搜尋、管理記憶，也可以通過 MCP 或帶令牌的 HTTP 接口接給 AI 工具，並支持應用內更新。所有內容只保存在本機。

## 介面截圖

![首頁：記一條與搜一下（v1.3.0）](docs/screenshots/dashboard-home.png)

*首頁：記一條與搜一下（v1.3.0）*

![首次運行：安裝運行環境](docs/screenshots/setup-check.png)

*首次運行：安裝運行環境*

![設定：使用者名、搜尋方式、託盤與快捷鍵](docs/screenshots/settings.png)

*設定：使用者名、搜尋方式、託盤與快捷鍵*

## 功能特色

- **首次啓動嚮導**：檢測平臺（Linux / macOS / Windows，x64 / arm64）、Node.js、npm、npm 源與連接埠，然後一鍵安裝。本機沒有合適的 Node.js（≥ 20）時，會從 `nodejs.org` 下載託管的 Node.js LTS；接着把 `@melandlabs/opencontext` 和 `@melandlabs/ai-rag` 安裝到應用資料目錄，並做健康檢查。
- **本地服務管理**：在 `127.0.0.1` 啓動 OpenContext HTTP 服務（預設連接埠 7421，被佔用時自動順延），支持自動啓動、啓動 / 停止 / 重啓、健康檢查、服務與桌面端日誌。
- **首頁**：記一條（支持 Markdown 預覽）、關鍵詞搜尋、最近記住的、匯出備份。
- **記憶庫**：統計、最近 14 天趨勢、按標籤篩選、排序、翻頁，回收站可還原 / 徹底刪除，JSON 匯入 / 匯出。
- **AI 連接**
- **MCP**：生成可直接貼上的 MCP 配置（Claude Desktop、Cursor 等），以 stdio 方式運行 `opencontext mcp`，讀寫同一個本地資料庫。
- **訪問令牌**：主處理程序內建一個小代理（預設連接埠 7431），校驗 `Authorization: Bearer <令牌>` 後轉發到本地服務，令牌在介面中創建和吊銷。
- **託盤與全局快捷鍵**：常駐系統託盤；`Control+Alt+O` 快速記一條，`Control+Alt+P` 查詢記憶（可在設定中修改）。
- **搜尋方式**：關鍵詞（預設，完全離線）、智能搜尋（本地嵌入模型，首次下載約 90MB）、雲端模型（需自備 API Key 環境變量）。
- **高級功能**：服務狀態、接口偵錯（`POST /v1/raw-messages`、`POST /v1/search`、`GET /v1/raw-messages/:id`）、內嵌頁面、運行日誌。
- **自動更新**：基於 `electron-updater` 和 GitHub Releases（檢查、下載、重啓安裝）。

## 執行環境

- Electron 31（渲染層爲原生 HTML / CSS / JS，`contextIsolation` + preload 橋接）
- electron-builder 24（AppImage、deb、NSIS、dmg、zip），electron-updater 6
- tar-fs、yauzl：解壓託管 Node.js 安裝包
- 運行時：`@melandlabs/opencontext` + `@melandlabs/ai-rag`（首次運行時安裝，不隨包分發）

## 安裝

開發需要 Node.js 20（CI 使用的版本）。

```bash
git clone https://github.com/gatesenman/opencontext-desktop.git
cd opencontext-desktop
npm ci
npm start            # electron .
```

打包安裝包到 `dist/`：

```bash
npm run dist         # 當前平臺
npm run dist:linux   # AppImage + deb（x64）
npm run dist:win     # NSIS 安裝包（x64）
npm run dist:mac     # dmg + zip（x64、arm64）
```

推送 `v*` 標籤會觸發 `.github/workflows/release.yml`，在 Ubuntu、Windows、macOS 上構建並行布到 GitHub Releases。

## 設定

在應用「設定」頁修改，保存在 Electron 使用者資料目錄下的 `config.json` 中（Linux 上例如 `~/.config/OpenContext Desktop`）。同一目錄下還有 `node-runtime/`、`server/`、`data/memory.db` 和 `logs/`。

| 配置項 | 預設值 |
| --- | --- |
| 監聽地址 / 連接埠 | `127.0.0.1` / `7421` |
| 令牌代理連接埠 | `7431` |
| 記憶後端 | `sqlite-vec`（可選 `chroma`、`none`） |
| 嵌入模型 | `none`（關鍵詞搜尋） |
| 快速記一條 / 查詢記憶快捷鍵 | `Control+Alt+O` / `Control+Alt+P` |
| npm 源 / Node.js 下載源 | npm 預設 / `https://nodejs.org/dist` |

環境變量：`OPENCONTEXT_NODE_PATH` 可指定優先使用的 Node.js 可執行文件。

## 技術棧

- Electron 31 (plain HTML / CSS / JS renderer, contextIsolation + preload bridge)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs and yauzl for unpacking the managed Node.js archive
- Runtime: @melandlabs/opencontext + @melandlabs/ai-rag (installed at first run, not bundled)

## 相關文件

- [許可證文件](LICENSE)

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/opencontext-desktop/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 Apache-2.0 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

