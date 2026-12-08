# OpenContext Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Cliente de ambiente de trabalho para o OpenContext, um armazenamento de memória local com instalador de um clique.

**Última versão:** [v1.3.0](https://github.com/gatesenman/opencontext-desktop/releases/tag/v1.3.0)

**English** | [简体中文](README.zh-CN.md)

Um cliente de ambiente de trabalho de um clique para o **OpenContext**, um armazenamento de memória local que corre inteiramente no seu próprio computador. É uma casca Electron em torno do tempo de execução de contexto agentico do OpenContext ([`@melandlabs/opencontext`](https://www.npmjs.com/package/@melandlabs/opencontext)). Na primeira execução verifica o ambiente, instala o tempo de execução automaticamente e inicia o serviço local. Depois pode escrever, pesquisar e gerir memórias num painel de controlo embutido, e ligá-las a ferramentas de IA por MCP ou uma API HTTP protegida por token. Também suporta atualizações na aplicação. A interface está em chinês.

## Capturas de ecrã

![Início: lembrar e pesquisar (v1.3.0)](docs/screenshots/dashboard-home.png)

*Início: lembrar e pesquisar (v1.3.0)*

![Configuração inicial: instalar o ambiente de execução](docs/screenshots/setup-check.png)

*Configuração inicial: instalar o ambiente de execução*

![Definições: nome de utilizador, modo de pesquisa, tabuleiro e atalhos](docs/screenshots/settings.png)

*Definições: nome de utilizador, modo de pesquisa, tabuleiro e atalhos*

## Funcionalidades

- **Configuração da primeira execução**: verifica a plataforma (Linux / macOS / Windows, x64 / arm64), Node.js, npm, o registo npm e a porta, e depois instala tudo com um clique. Se a máquina não tiver um Node.js adequado (≥ 20), transfere um Node.js LTS gerido de `nodejs.org`. Em seguida instala `@melandlabs/opencontext` e `@melandlabs/ai-rag` no diretório de dados da aplicação e executa uma verificação de estado.
- **Gestão do serviço local**: inicia o daemon HTTP OpenContext em `127.0.0.1` (porta predefinida 7421, passa para a próxima porta livre se estiver ocupada), arranque automático, iniciar / parar / reiniciar, verificação de estado, registos do serviço e do ambiente de trabalho.
- **Página inicial de memória**: escrever notas (com pré-visualização Markdown), pesquisa por palavras-chave, memórias recentes, exportação JSON.
- **Biblioteca de memória**: estatísticas, tendência de 14 dias, filtro de etiquetas, ordenação, paginação, lixo com restaurar / apagar em definitivo, importação / exportação JSON.
- **Ligação de IA**:
- **MCP**: gera uma configuração MCP pronta a colar (para Claude Desktop, Cursor, etc.) que executa `opencontext mcp` por stdio contra a mesma base local.
- **Tokens de acesso**: um pequeno proxy no processo principal (porta predefinida 7431) exige `Authorization: Bearer <token>` e reencaminha para o daemon; os tokens são criados e revogados na IU.
- **Bandeja e atalhos globais**: permanece na bandeja do sistema; `Control+Alt+O` abre a captura rápida e `Control+Alt+P` abre a pesquisa rápida (configurável).
- **Modos de pesquisa**: palavras-chave (predefinição, sem ligação), pesquisa inteligente (modelo de incorporação local, transferência de cerca de 90 MB na primeira utilização) ou um modelo na nuvem (é necessária a sua própria variável de ambiente de chave de API).
- **Ferramentas avançadas**: estado do serviço, consola de API (`POST /v1/raw-messages`, `POST /v1/search`, `GET /v1/raw-messages/:id`), página Web embutida e registos ao vivo.
- **Atualizações**: `electron-updater` face às Releases do GitHub (verificar, transferir, reiniciar e instalar).

## Requisitos

- Electron 31 (renderizador HTML / CSS / JS simples, `contextIsolation` + ponte preload)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs e yauzl para desempacotar o arquivo Node.js gerido
- Tempo de execução: `@melandlabs/opencontext` + `@melandlabs/ai-rag` (instalados na primeira execução, não incluídos no pacote)

## Instalação

Requer Node.js 20 para o desenvolvimento (a versão usada no CI).

```bash
git clone https://github.com/gatesenman/opencontext-desktop.git
cd opencontext-desktop
npm ci
npm start            # electron .
```

Empacotar instaladores em `dist/`:

```bash
npm run dist         # plataforma atual
npm run dist:linux   # AppImage + deb (x64)
npm run dist:win     # instalador NSIS (x64)
npm run dist:mac     # dmg + zip (x64, arm64)
```

Enviar uma etiqueta `v*` executa `.github/workflows/release.yml`, que compila no Ubuntu, Windows e macOS e publica no GitHub Releases.

## Configuração

As definições editam-se na aplicação (página Definições) e são guardadas em `config.json` no diretório de dados do utilizador do Electron (por exemplo `~/.config/OpenContext Desktop` no Linux). O mesmo diretório contém `node-runtime/`, `server/`, `data/memory.db` e `logs/`.

| Definição | Predefinição |
| --- | --- |
| Endereço / porta de escuta | `127.0.0.1` / `7421` |
| Porta do proxy de tokens | `7431` |
| Motor de memória | `sqlite-vec` (também `chroma`, `none`) |
| Fornecedor de incorporações | `none` (pesquisa por palavras-chave) |
| Atalhos de captura rápida / pesquisa rápida | `Control+Alt+O` / `Control+Alt+P` |
| Registo npm / espelho Node.js | Predefinição npm / `https://nodejs.org/dist` |

Variável de ambiente: `OPENCONTEXT_NODE_PATH` faz a aplicação tentar um binário Node.js específico antes do `node` do sistema.

## Stack tecnológica

- Electron 31 (renderizador HTML / CSS / JS simples, contextIsolation + ponte preload)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs e yauzl para descomprimir o arquivo Node.js gerido
- Tempo de execução: @melandlabs/opencontext + @melandlabs/ai-rag (instalado na primeira execução, não incluído)

## Documentação

- [Ficheiro de licença](LICENSE)

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este projeto é licenciado sob a licença Apache-2.0. Consulte o ficheiro [LICENSE](LICENSE) para mais pormenores.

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

