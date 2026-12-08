# OpenContext Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

OpenContext 向けデスクトップクライアント。ローカルメモリストアで、ワンクリックインストーラー付き。

**最新リリース:** [v1.3.0](https://github.com/gatesenman/opencontext-desktop/releases/tag/v1.3.0)

**English** | [简体中文](README.zh-CN.md)

**OpenContext** 向けのワンクリックデスクトップクライアントです。完全に自分のコンピュータ上で動くローカルメモリストアです。OpenContext のエージェンティック・コンテキスト・ランタイム（[`@melandlabs/opencontext`](https://www.npmjs.com/package/@melandlabs/opencontext)）を囲む Electron シェルです。初回実行時に環境を確認し、ランタイムを自動導入してローカルサービスを起動します。その後は組み込みのコントロールパネルでメモリの書き込み、検索、管理ができ、MCP またはトークン保護の HTTP API 経由で AI ツールに接続できます。アプリ内更新にも対応します。UI は中国語です。

## スクリーンショット

![ホーム：記録と検索（v1.3.0）](docs/screenshots/dashboard-home.png)

*ホーム：記録と検索（v1.3.0）*

![初回セットアップ：ランタイムのインストール](docs/screenshots/setup-check.png)

*初回セットアップ：ランタイムのインストール*

![設定：ユーザー名、検索方式、トレイ、ショートカット](docs/screenshots/settings.png)

*設定：ユーザー名、検索方式、トレイ、ショートカット*

## 機能

- **初回セットアップ**：プラットフォーム（Linux / macOS / Windows、x64 / arm64）、Node.js、npm、npm レジストリ、ポートを確認し、ワンクリックですべてを入れます。マシンに適切な Node.js（≥ 20）がない場合は、`nodejs.org` から管理対象の Node.js LTS をダウンロードします。その後 `@melandlabs/opencontext` と `@melandlabs/ai-rag` をアプリデータディレクトリに入れ、ヘルスチェックを実行します。
- **ローカルサービス管理**：OpenContext HTTP デーモンを `127.0.0.1` で起動します（既定ポート 7421。使用中なら次の空きポートへ移ります）。自動起動、開始 / 停止 / 再起動、ヘルスチェック、サービスとデスクトップのログ。
- **記憶ホーム**：メモを書く（Markdown プレビュー付き）、キーワード検索、最近の記憶、JSON 書き出し。
- **記憶ライブラリ**：統計、14 日の傾向、タグ絞り込み、並べ替え、ページ分割、復元 / 完全削除付きのごみ箱、JSON の入出力。
- **AI 接続**：
- **MCP**：同じローカルデータベースに対して stdio で `opencontext mcp` を動かす、貼り付け可能な MCP 設定（Claude Desktop、Cursor など向け）を生成します。
- **アクセストークン**：メインプロセス内の小さなプロキシ（既定ポート 7431）は `Authorization: Bearer <token>` を要求し、デーモンへ転送します。トークンは UI で作成・取り消しします。
- **トレイとグローバルホットキー**：システムトレイに常駐。`Control+Alt+O` でクイック取り込み、`Control+Alt+P` でクイック検索（設定可）。
- **検索モード**：キーワード（既定、オフライン）、スマート検索（ローカル埋め込みモデル。初回使用時に約 90 MB のダウンロード）、またはクラウドモデル（自身の API キー環境変数が必要）。
- **高度なツール**：サービスの状態、API コンソール（`POST /v1/raw-messages`、`POST /v1/search`、`GET /v1/raw-messages/:id`）、埋め込みウェブページとライブログ。
- **更新**：GitHub Releases に対する `electron-updater`（確認、ダウンロード、再起動してインストール）。

## 動作環境

- Electron 31（素の HTML / CSS / JS レンダラ、`contextIsolation` + preload ブリッジ）
- electron-builder 24（AppImage、deb、NSIS、dmg、zip）、electron-updater 6
- 管理対象の Node.js アーカイブを展開する tar-fs と yauzl
- 実行時：`@melandlabs/opencontext` + `@melandlabs/ai-rag`（初回起動でインストール。同梱されない）

## インストール

開発には Node.js 20 が必要です（CI で使われている版）。

```bash
git clone https://github.com/gatesenman/opencontext-desktop.git
cd opencontext-desktop
npm ci
npm start            # electron .
```

インストーラーを `dist/` にパッケージします：

```bash
npm run dist         # 現在のプラットフォーム
npm run dist:linux   # AppImage + deb（x64）
npm run dist:win     # NSIS インストーラー（x64）
npm run dist:mac     # dmg + zip（x64、arm64）
```

`v*` タグをプッシュすると `.github/workflows/release.yml` が走り、Ubuntu、Windows、macOS で構築し、GitHub Releases に公開します。

## 設定

設定はアプリ内（設定ページ）で編集し、Electron のユーザーデータディレクトリ（Linux では例えば `~/.config/OpenContext Desktop`）の `config.json` に保存されます。同じディレクトリに `node-runtime/`、`server/`、`data/memory.db`、`logs/` があります。

| 設定 | 既定 |
| --- | --- |
| 待ち受けアドレス / ポート | `127.0.0.1` / `7421` |
| トークンプロキシのポート | `7431` |
| メモリバックエンド | `sqlite-vec`（`chroma`、`none` も可） |
| 埋め込みプロバイダー | `none`（キーワード検索） |
| クイックキャプチャ / クイック検索のホットキー | `Control+Alt+O` / `Control+Alt+P` |
| npm レジストリ / Node.js ミラー | npm 既定 / `https://nodejs.org/dist` |

環境変数：`OPENCONTEXT_NODE_PATH` により、アプリはシステムの `node` の前に指定の Node.js バイナリを試します。

## 技術スタック

- Electron 31（素の HTML / CSS / JS レンダラー、contextIsolation + preload ブリッジ）
- electron-builder 24（AppImage、deb、NSIS、dmg、zip）、electron-updater 6
- 管理対象の Node.js アーカイブの展開に tar-fs と yauzl を使用
- ランタイム：@melandlabs/opencontext + @melandlabs/ai-rag（初回実行時に導入。同梱されません）

## 関連ドキュメント

- [ライセンスファイル](LICENSE)

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このプロジェクトは Apache-2.0 ライセンスです。詳細は [LICENSE](LICENSE) を参照してください。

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

