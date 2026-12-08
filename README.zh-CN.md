# OpenContext Desktop

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

OpenContext 桌面版：一键安装的本机记忆库客户端

**最新发行版:** [v1.3.0](https://github.com/gatesenman/opencontext-desktop/releases/tag/v1.3.0)

[English](README.md) | **简体中文**

OpenContext 桌面版：一键安装、开箱可用的本机记忆库客户端。

这是 OpenContext agentic context runtime（[`@melandlabs/opencontext`](https://www.npmjs.com/package/@melandlabs/opencontext)）的 Electron 桌面外壳。首次启动时它会检测电脑环境、自动安装运行时并启动本地服务。之后可以在内置控制面板里记录、搜索、管理记忆，也可以通过 MCP 或带令牌的 HTTP 接口接给 AI 工具，并支持应用内更新。所有内容只保存在本机。

## 界面截图

![首页：记一条与搜一下（v1.3.0）](docs/screenshots/dashboard-home.png)

*首页：记一条与搜一下（v1.3.0）*

![首次运行：安装运行环境](docs/screenshots/setup-check.png)

*首次运行：安装运行环境*

![设置：用户名、搜索方式、托盘与快捷键](docs/screenshots/settings.png)

*设置：用户名、搜索方式、托盘与快捷键*

## 功能特性

- **首次启动向导**：检测平台（Linux / macOS / Windows，x64 / arm64）、Node.js、npm、npm 源与端口，然后一键安装。本机没有合适的 Node.js（≥ 20）时，会从 `nodejs.org` 下载托管的 Node.js LTS；接着把 `@melandlabs/opencontext` 和 `@melandlabs/ai-rag` 安装到应用数据目录，并做健康检查。
- **本地服务管理**：在 `127.0.0.1` 启动 OpenContext HTTP 服务（默认端口 7421，被占用时自动顺延），支持自动启动、启动 / 停止 / 重启、健康检查、服务与桌面端日志。
- **首页**：记一条（支持 Markdown 预览）、关键词搜索、最近记住的、导出备份。
- **记忆库**：统计、最近 14 天趋势、按标签筛选、排序、翻页，回收站可恢复 / 彻底删除，JSON 导入 / 导出。
- **AI 连接**
- **MCP**：生成可直接粘贴的 MCP 配置（Claude Desktop、Cursor 等），以 stdio 方式运行 `opencontext mcp`，读写同一个本地数据库。
- **访问令牌**：主进程内置一个小代理（默认端口 7431），校验 `Authorization: Bearer <令牌>` 后转发到本地服务，令牌在界面中创建和吊销。
- **托盘与全局快捷键**：常驻系统托盘；`Control+Alt+O` 快速记一条，`Control+Alt+P` 查询记忆（可在设置中修改）。
- **搜索方式**：关键词（默认，完全离线）、智能搜索（本地嵌入模型，首次下载约 90MB）、云端模型（需自备 API Key 环境变量）。
- **高级功能**：服务状态、接口调试（`POST /v1/raw-messages`、`POST /v1/search`、`GET /v1/raw-messages/:id`）、内嵌页面、运行日志。
- **自动更新**：基于 `electron-updater` 和 GitHub Releases（检查、下载、重启安装）。

## 运行环境

- Electron 31（渲染层为原生 HTML / CSS / JS，`contextIsolation` + preload 桥接）
- electron-builder 24（AppImage、deb、NSIS、dmg、zip），electron-updater 6
- tar-fs、yauzl：解压托管 Node.js 安装包
- 运行时：`@melandlabs/opencontext` + `@melandlabs/ai-rag`（首次运行时安装，不随包分发）

## 安装

开发需要 Node.js 20（CI 使用的版本）。

```bash
git clone https://github.com/gatesenman/opencontext-desktop.git
cd opencontext-desktop
npm ci
npm start            # electron .
```

打包安装包到 `dist/`：

```bash
npm run dist         # 当前平台
npm run dist:linux   # AppImage + deb（x64）
npm run dist:win     # NSIS 安装包（x64）
npm run dist:mac     # dmg + zip（x64、arm64）
```

推送 `v*` 标签会触发 `.github/workflows/release.yml`，在 Ubuntu、Windows、macOS 上构建并发布到 GitHub Releases。

## 配置

在应用「设置」页修改，保存在 Electron 用户数据目录下的 `config.json` 中（Linux 上例如 `~/.config/OpenContext Desktop`）。同一目录下还有 `node-runtime/`、`server/`、`data/memory.db` 和 `logs/`。

| 配置项 | 默认值 |
| --- | --- |
| 监听地址 / 端口 | `127.0.0.1` / `7421` |
| 令牌代理端口 | `7431` |
| 记忆后端 | `sqlite-vec`（可选 `chroma`、`none`） |
| 嵌入模型 | `none`（关键词搜索） |
| 快速记一条 / 查询记忆快捷键 | `Control+Alt+O` / `Control+Alt+P` |
| npm 源 / Node.js 下载源 | npm 默认 / `https://nodejs.org/dist` |

环境变量：`OPENCONTEXT_NODE_PATH` 可指定优先使用的 Node.js 可执行文件。

## 技术栈

- Electron 31 (plain HTML / CSS / JS renderer, contextIsolation + preload bridge)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs and yauzl for unpacking the managed Node.js archive
- Runtime: @melandlabs/opencontext + @melandlabs/ai-rag (installed at first run, not bundled)

## 相关文档

- [许可证文件](LICENSE)

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/opencontext-desktop/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 Apache-2.0 许可证。详见 [LICENSE](LICENSE) 文件。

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

