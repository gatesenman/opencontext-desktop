# OpenContext Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Настольный клиент OpenContext, локальное хранилище памяти с установщиком в один клик.

**Последний выпуск:** [v1.3.0](https://github.com/gatesenman/opencontext-desktop/releases/tag/v1.3.0)

**English** | [简体中文](README.zh-CN.md)

Одноклавишный настольный клиент для **OpenContext** — локального хранилища памяти, которое целиком работает на вашем компьютере. Это оболочка Electron вокруг агентной контекстной среды OpenContext ([`@melandlabs/opencontext`](https://www.npmjs.com/package/@melandlabs/opencontext)). При первом запуске она проверяет окружение, автоматически устанавливает среду и запускает локальную службу. Затем можно записывать, искать и управлять воспоминаниями во встроенной панели управления и подключать их к инструментам ИИ через MCP или защищённый токеном HTTP API. Также поддерживаются обновления внутри приложения. Интерфейс на китайском.

## Снимки экрана

![Главная: запомнить и найти (v1.3.0)](docs/screenshots/dashboard-home.png)

*Главная: запомнить и найти (v1.3.0)*

![Первый запуск: установка среды выполнения](docs/screenshots/setup-check.png)

*Первый запуск: установка среды выполнения*

![Настройки: имя пользователя, режим поиска, трей и горячие клавиши](docs/screenshots/settings.png)

*Настройки: имя пользователя, режим поиска, трей и горячие клавиши*

## Возможности

- **Настройка первого запуска**: проверяет платформу (Linux / macOS / Windows, x64 / arm64), Node.js, npm, реестр npm и порт, затем устанавливает всё одним нажатием. Если на машине нет подходящего Node.js (≥ 20), загружает управляемый Node.js LTS с `nodejs.org`. Затем ставит `@melandlabs/opencontext` и `@melandlabs/ai-rag` в каталог данных приложения и выполняет проверку работоспособности.
- **Управление локальной службой**: запускает HTTP-демон OpenContext на `127.0.0.1` (порт по умолчанию 7421, переходит на следующий свободный порт, если занят), автозапуск, старт / стоп / перезапуск, проверка работоспособности, журналы службы и рабочего стола.
- **Домашняя страница памяти**: писать заметки (с предпросмотром Markdown), поиск по ключевым словам, недавние воспоминания, экспорт JSON.
- **Библиотека памяти**: статистика, 14-дневный тренд, фильтр меток, сортировка, постраничный вывод, корзина с восстановлением / окончательным удалением, импорт / экспорт JSON.
- **Подключение ИИ**:
- **MCP**: создаёт готовую к вставке конфигурацию MCP (для Claude Desktop, Cursor и т. д.), которая запускает `opencontext mcp` по stdio к той же локальной базе.
- **Токены доступа**: небольшой прокси в главном процессе (порт по умолчанию 7431) требует `Authorization: Bearer <token>` и пересылает демону; токены создаются и отзываются в интерфейсе.
- **Лоток и глобальные комбинации**: остаётся в системном лотке; `Control+Alt+O` открывает быстрый захват, `Control+Alt+P` — быстрый поиск (настраивается).
- **Режимы поиска**: ключевые слова (по умолчанию, офлайн), умный поиск (локальная модель эмбеддингов, при первом использовании загрузка около 90 МБ) или облачная модель (нужна своя переменная окружения с ключом API).
- **Расширенные инструменты**: состояние службы, консоль API (`POST /v1/raw-messages`, `POST /v1/search`, `GET /v1/raw-messages/:id`), встроенная веб-страница и журналы в реальном времени.
- **Обновления**: `electron-updater` относительно GitHub Releases (проверка, загрузка, перезапуск и установка).

## Требования

- Electron 31 (простой отрисовщик HTML / CSS / JS, `contextIsolation` + мост preload)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs и yauzl для распаковки управляемого архива Node.js
- Среда выполнения: `@melandlabs/opencontext` + `@melandlabs/ai-rag` (устанавливаются при первом запуске, в пакет не входят)

## Установка

Для разработки нужен Node.js 20 (версия, используемая в CI).

```bash
git clone https://github.com/gatesenman/opencontext-desktop.git
cd opencontext-desktop
npm ci
npm start            # electron .
```

Упаковать установщики в `dist/`:

```bash
npm run dist         # текущая платформа
npm run dist:linux   # AppImage + deb (x64)
npm run dist:win     # установщик NSIS (x64)
npm run dist:mac     # dmg + zip (x64, arm64)
```

Отправка метки `v*` запускает `.github/workflows/release.yml`, который собирает проект в Ubuntu, Windows и macOS и публикует в GitHub Releases.

## Конфигурация

Настройки правятся в приложении (страница «Настройки») и хранятся в `config.json` в каталоге пользовательских данных Electron (например `~/.config/OpenContext Desktop` в Linux). В том же каталоге лежат `node-runtime/`, `server/`, `data/memory.db` и `logs/`.

| Параметр | По умолчанию |
| --- | --- |
| Адрес / порт прослушивания | `127.0.0.1` / `7421` |
| Порт прокси токенов | `7431` |
| Движок памяти | `sqlite-vec` (также `chroma`, `none`) |
| Поставщик эмбеддингов | `none` (поиск по ключевым словам) |
| Горячие клавиши быстрого захвата / быстрого поиска | `Control+Alt+O` / `Control+Alt+P` |
| Реестр npm / зеркало Node.js | Значение npm по умолчанию / `https://nodejs.org/dist` |

Переменная окружения: `OPENCONTEXT_NODE_PATH` заставляет приложение сначала пробовать указанный двоичный файл Node.js, а не системный `node`.

## Технологии

- Electron 31 (простой отрисовщик HTML / CSS / JS, contextIsolation + мост preload)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs и yauzl для распаковки управляемого архива Node.js
- Среда выполнения: @melandlabs/opencontext + @melandlabs/ai-rag (устанавливается при первом запуске, в поставку не входит)

## Документация

- [Файл лицензии](LICENSE)

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

Этот проект распространяется по лицензии Apache-2.0. Подробности см. в файле [LICENSE](LICENSE).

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

