# OpenContext Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Desktop-Client für OpenContext, einen lokalen Speicher, mit Ein-Klick-Installer.

**Aktuelle Version:** [v1.3.0](https://github.com/gatesenman/opencontext-desktop/releases/tag/v1.3.0)

**English** | [简体中文](README.zh-CN.md)

Ein Ein-Klick-Desktop-Client für **OpenContext**, einen lokalen Speicherspeicher, der vollständig auf Ihrem eigenen Rechner läuft. Es ist eine Electron-Hülle um die agentische Kontext-Laufzeit von OpenContext ([`@melandlabs/opencontext`](https://www.npmjs.com/package/@melandlabs/opencontext)). Beim ersten Lauf prüft er die Umgebung, installiert die Laufzeit automatisch und startet den lokalen Dienst. Danach können Sie Erinnerungen in einer eingebauten Steuerleiste schreiben, durchsuchen und verwalten und sie über MCP oder eine token-geschützte HTTP-API mit KI-Werkzeugen verbinden. Es unterstützt auch Aktualisierungen in der App. Die Oberfläche ist auf Chinesisch.

## Screenshots

![Startseite: Merken und Suchen (v1.3.0)](docs/screenshots/dashboard-home.png)

*Startseite: Merken und Suchen (v1.3.0)*

![Ersteinrichtung: Laufzeitumgebung installieren](docs/screenshots/setup-check.png)

*Ersteinrichtung: Laufzeitumgebung installieren*

![Einstellungen: Benutzername, Suchmodus, Infobereich und Tastenkürzel](docs/screenshots/settings.png)

*Einstellungen: Benutzername, Suchmodus, Infobereich und Tastenkürzel*

## Funktionen

- **Einrichtung beim ersten Start**: prüft die Plattform (Linux / macOS / Windows, x64 / arm64), Node.js, npm, die npm-Registrierung und den Port und installiert dann alles mit einem Klick. Hat der Rechner kein geeignetes Node.js (≥ 20), lädt er ein verwaltetes Node.js LTS von `nodejs.org` herunter. Anschließend installiert er `@melandlabs/opencontext` und `@melandlabs/ai-rag` ins App-Datenverzeichnis und führt eine Gesundheitsprüfung aus.
- **Lokale Dienstverwaltung**: startet den OpenContext-HTTP-Dienst auf `127.0.0.1` (Standardport 7421, wechselt zum nächsten freien Port, wenn belegt), Autostart, Start / Stopp / Neustart, Gesundheitsprüfung, Dienst- und Desktop-Protokolle.
- **Gedächtnis-Startseite**: Notizen schreiben (mit Markdown-Vorschau), Stichwortsuche, kürzliche Erinnerungen, JSON-Export.
- **Gedächtnisbibliothek**: Statistiken, 14-Tage-Trend, Schlagwortfilter, Sortierung, Seitenumbruch, Papierkorb mit Wiederherstellen / endgültigem Löschen, JSON-Import / -Export.
- **KI-Verbindung**:
- **MCP**: erzeugt eine zum Einfügen bereite MCP-Konfiguration (für Claude Desktop, Cursor usw.), die `opencontext mcp` über stdio gegen dieselbe lokale Datenbank ausführt.
- **Zugriffstoken**: ein kleiner Proxy im Hauptprozess (Standardport 7431) verlangt `Authorization: Bearer <token>` und leitet an den Dämon weiter; Token werden in der Oberfläche angelegt und widerrufen.
- **Infobereich und globale Tastenkürzel**: bleibt im Infobereich; `Control+Alt+O` öffnet die schnelle Erfassung und `Control+Alt+P` die schnelle Suche (konfigurierbar).
- **Suchmodi**: Stichwort (Standard, offline), intelligente Suche (lokales Einbettungsmodell, etwa 90 MB Download bei der ersten Nutzung) oder ein Cloud-Modell (braucht Ihre eigene API-Schlüssel-Umgebungsvariable).
- **Erweiterte Werkzeuge**: Dienststatus, API-Konsole (`POST /v1/raw-messages`, `POST /v1/search`, `GET /v1/raw-messages/:id`), eingebettete Webseite und Live-Protokolle.
- **Aktualisierungen**: `electron-updater` gegenüber GitHub Releases (prüfen, herunterladen, neu starten und installieren).

## Voraussetzungen

- Electron 31 (schlichter HTML- / CSS- / JS-Renderer, `contextIsolation` + Preload-Brücke)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs und yauzl zum Entpacken des verwalteten Node.js-Archivs
- Laufzeit: `@melandlabs/opencontext` + `@melandlabs/ai-rag` (beim ersten Start installiert, nicht mitgeliefert)

## Installation

Für die Entwicklung wird Node.js 20 benötigt (die in CI verwendete Version).

```bash
git clone https://github.com/gatesenman/opencontext-desktop.git
cd opencontext-desktop
npm ci
npm start            # electron .
```

Installer in `dist/` packen:

```bash
npm run dist         # aktuelle Plattform
npm run dist:linux   # AppImage + deb (x64)
npm run dist:win     # NSIS-Installer (x64)
npm run dist:mac     # dmg + zip (x64, arm64)
```

Das Hochladen eines `v*`-Tags führt `.github/workflows/release.yml` aus, das unter Ubuntu, Windows und macOS baut und auf GitHub Releases veröffentlicht.

## Konfiguration

Einstellungen werden in der App (Seite Einstellungen) bearbeitet und in `config.json` im Electron-Benutzerdatenverzeichnis gespeichert (zum Beispiel `~/.config/OpenContext Desktop` unter Linux). Dasselbe Verzeichnis enthält `node-runtime/`, `server/`, `data/memory.db` und `logs/`.

| Einstellung | Standard |
| --- | --- |
| Lauschadresse / -port | `127.0.0.1` / `7421` |
| Token-Proxy-Port | `7431` |
| Speicher-Backend | `sqlite-vec` (auch `chroma`, `none`) |
| Einbettungsanbieter | `none` (Stichwortsuche) |
| Tastenkürzel für Schnellerfassung / Schnellsuche | `Control+Alt+O` / `Control+Alt+P` |
| npm-Register / Node.js-Spiegel | npm-Standard / `https://nodejs.org/dist` |

Umgebungsvariable: `OPENCONTEXT_NODE_PATH` lässt die App vor dem System-`node` eine bestimmte Node.js-Binärdatei versuchen.

## Technik

- Electron 31 (einfacher HTML-/CSS-/JS-Renderer, contextIsolation + preload-Brücke)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs und yauzl zum Entpacken des verwalteten Node.js-Archivs
- Laufzeit: @melandlabs/opencontext + @melandlabs/ai-rag (wird beim ersten Start installiert, nicht mitgeliefert)

## Dokumentation

- [Lizenzdatei](LICENSE)

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Projekt steht unter der Apache-2.0-Lizenz. Details stehen in der Datei [LICENSE](LICENSE).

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

