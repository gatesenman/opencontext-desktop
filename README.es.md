# OpenContext Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Cliente de escritorio para OpenContext, un almacén de memoria local con instalador de un clic.

**Última versión:** [v1.3.0](https://github.com/gatesenman/opencontext-desktop/releases/tag/v1.3.0)

**English** | [简体中文](README.zh-CN.md)

Un cliente de escritorio de un clic para **OpenContext**, un almacén de memoria local que se ejecuta por completo en su propio equipo. Es una cáscara Electron alrededor del tiempo de ejecución de contexto agéntico de OpenContext ([`@melandlabs/opencontext`](https://www.npmjs.com/package/@melandlabs/opencontext)). En la primera ejecución comprueba el entorno, instala el tiempo de ejecución automáticamente e inicia el servicio local. Después puede escribir, buscar y gestionar recuerdos en un panel de control integrado, y conectarlos a herramientas de IA a través de MCP o una API HTTP protegida por token. También admite actualizaciones dentro de la aplicación. La interfaz está en chino.

## Capturas de pantalla

![Inicio: recordar y buscar (v1.3.0)](docs/screenshots/dashboard-home.png)

*Inicio: recordar y buscar (v1.3.0)*

![Configuración inicial: instalar el entorno de ejecución](docs/screenshots/setup-check.png)

*Configuración inicial: instalar el entorno de ejecución*

![Ajustes: nombre de usuario, modo de búsqueda, bandeja y atajos](docs/screenshots/settings.png)

*Ajustes: nombre de usuario, modo de búsqueda, bandeja y atajos*

## Funciones

- **Configuración del primer arranque**: comprueba la plataforma (Linux / macOS / Windows, x64 / arm64), Node.js, npm, el registro de npm y el puerto, y luego instala todo con un clic. Si la máquina no tiene un Node.js adecuado (≥ 20), descarga un Node.js LTS gestionado desde `nodejs.org`. Después instala `@melandlabs/opencontext` y `@melandlabs/ai-rag` en el directorio de datos de la aplicación y ejecuta una comprobación de estado.
- **Gestión del servicio local**: inicia el demonio HTTP OpenContext en `127.0.0.1` (puerto por defecto 7421, pasa al siguiente puerto libre si está ocupado), arranque automático, iniciar / detener / reiniciar, comprobación de estado, registros del servicio y del escritorio.
- **Página de inicio de memoria**: escribir notas (con vista previa Markdown), búsqueda por palabras clave, recuerdos recientes, exportación JSON.
- **Biblioteca de memoria**: estadísticas, tendencia de 14 días, filtro de etiquetas, ordenación, paginación, papelera con restaurar / borrar definitivo, importación / exportación JSON.
- **Conexión de IA**:
- **MCP**: genera una configuración MCP lista para pegar (para Claude Desktop, Cursor, etc.) que ejecuta `opencontext mcp` por stdio contra la misma base local.
- **Tokens de acceso**: un pequeño proxy en el proceso principal (puerto predeterminado 7431) exige `Authorization: Bearer <token>` y reenvía al demonio; los tokens se crean y se revocan en la IU.
- **Bandeja y atajos globales**: permanece en la bandeja del sistema; `Control+Alt+O` abre la captura rápida y `Control+Alt+P` abre la búsqueda rápida (configurable).
- **Modos de búsqueda**: palabras clave (predeterminado, sin conexión), búsqueda inteligente (modelo de incrustación local, descarga de unos 90 MB en el primer uso) o un modelo en la nube (hace falta su propia variable de entorno de clave de API).
- **Herramientas avanzadas**: estado del servicio, consola de API (`POST /v1/raw-messages`, `POST /v1/search`, `GET /v1/raw-messages/:id`), página web incrustada y registros en vivo.
- **Actualizaciones**: `electron-updater` frente a GitHub Releases (comprobar, descargar, reiniciar e instalar).

## Requisitos

- Electron 31 (renderizador HTML / CSS / JS sencillo, `contextIsolation` + puente preload)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs y yauzl para desempaquetar el archivo Node.js gestionado
- Tiempo de ejecución: `@melandlabs/opencontext` + `@melandlabs/ai-rag` (instalados en el primer arranque, no incluidos en el paquete)

## Instalación

Requiere Node.js 20 para el desarrollo (la versión usada en CI).

```bash
git clone https://github.com/gatesenman/opencontext-desktop.git
cd opencontext-desktop
npm ci
npm start            # electron .
```

Empaquetar instaladores en `dist/`:

```bash
npm run dist         # plataforma actual
npm run dist:linux   # AppImage + deb (x64)
npm run dist:win     # instalador NSIS (x64)
npm run dist:mac     # dmg + zip (x64, arm64)
```

Enviar una etiqueta `v*` ejecuta `.github/workflows/release.yml`, que construye en Ubuntu, Windows y macOS y publica en GitHub Releases.

## Configuración

Los ajustes se editan en la aplicación (página Ajustes) y se almacenan en `config.json` en el directorio de datos de usuario de Electron (por ejemplo `~/.config/OpenContext Desktop` en Linux). El mismo directorio contiene `node-runtime/`, `server/`, `data/memory.db` y `logs/`.

| Ajuste | Predeterminado |
| --- | --- |
| Dirección / puerto de escucha | `127.0.0.1` / `7421` |
| Puerto del proxy de tokens | `7431` |
| Motor de memoria | `sqlite-vec` (también `chroma`, `none`) |
| Proveedor de incrustaciones | `none` (búsqueda por palabras clave) |
| Atajos de captura rápida / búsqueda rápida | `Control+Alt+O` / `Control+Alt+P` |
| Registro npm / espejo de Node.js | Predeterminado de npm / `https://nodejs.org/dist` |

Variable de entorno: `OPENCONTEXT_NODE_PATH` hace que la aplicación pruebe un binario Node.js concreto antes del `node` del sistema.

## Stack tecnológico

- Electron 31 (renderizador HTML / CSS / JS simple, contextIsolation + puente preload)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs y yauzl para descomprimir el archivo Node.js gestionado
- Tiempo de ejecución: @melandlabs/opencontext + @melandlabs/ai-rag (se instala en la primera ejecución, no va incluido)

## Documentación

- [Archivo de licencia](LICENSE)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este proyecto se publica bajo la licencia Apache-2.0. Consulte el archivo [LICENSE](LICENSE) para más detalles.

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

