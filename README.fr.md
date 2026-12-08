# OpenContext Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Client bureau pour OpenContext, un magasin de mémoire local avec installeur en un clic.

**Dernière version:** [v1.3.0](https://github.com/gatesenman/opencontext-desktop/releases/tag/v1.3.0)

**English** | [简体中文](README.zh-CN.md)

Un client de bureau en un clic pour **OpenContext**, un magasin de mémoire local qui s'exécute entièrement sur votre propre ordinateur. C'est une coquille Electron autour du runtime de contexte agentique OpenContext ([`@melandlabs/opencontext`](https://www.npmjs.com/package/@melandlabs/opencontext)). Au premier lancement, il vérifie l'environnement, installe le runtime automatiquement et démarre le service local. Ensuite, vous pouvez écrire, rechercher et gérer des souvenirs dans un panneau de contrôle intégré, et les relier à des outils IA via MCP ou une API HTTP protégée par jeton. Il prend aussi en charge les mises à jour dans l'application. L'interface est en chinois.

## Captures d'écran

![Accueil : mémoriser et rechercher (v1.3.0)](docs/screenshots/dashboard-home.png)

*Accueil : mémoriser et rechercher (v1.3.0)*

![Premier lancement : installer l’environnement d’exécution](docs/screenshots/setup-check.png)

*Premier lancement : installer l’environnement d’exécution*

![Paramètres : nom d’utilisateur, mode de recherche, zone de notification et raccourcis](docs/screenshots/settings.png)

*Paramètres : nom d’utilisateur, mode de recherche, zone de notification et raccourcis*

## Fonctionnalités

- **Configuration du premier lancement** : vérifie la plateforme (Linux / macOS / Windows, x64 / arm64), Node.js, npm, le registre npm et le port, puis installe tout en un clic. Si la machine n'a pas de Node.js adapté (≥ 20), elle télécharge un Node.js LTS géré depuis `nodejs.org`. Elle installe ensuite `@melandlabs/opencontext` et `@melandlabs/ai-rag` dans le répertoire de données de l'application et lance un contrôle de santé.
- **Gestion du service local** : démarre le démon HTTP OpenContext sur `127.0.0.1` (port par défaut 7421, passe au port libre suivant s'il est occupé), démarrage automatique, démarrer / arrêter / redémarrer, contrôle de santé, journaux du service et du bureau.
- **Page d'accueil de la mémoire** : écrire des notes (avec aperçu Markdown), recherche par mots-clés, souvenirs récents, export JSON.
- **Bibliothèque de mémoire** : statistiques, tendance sur 14 jours, filtre d'étiquettes, tri, pagination, corbeille avec restauration / suppression définitive, import / export JSON.
- **Connexion IA** :
- **MCP** : génère une configuration MCP prête à coller (pour Claude Desktop, Cursor, etc.) qui exécute `opencontext mcp` en stdio contre la même base locale.
- **Jetons d'accès** : un petit proxy dans le processus principal (port par défaut 7431) exige `Authorization: Bearer <token>` et transmet au démon ; les jetons sont créés et révoqués dans l'IU.
- **Zone de notification et raccourcis globaux** : reste dans la zone de notification ; `Control+Alt+O` ouvre la capture rapide et `Control+Alt+P` ouvre la recherche rapide (configurable).
- **Modes de recherche** : mots-clés (par défaut, hors ligne), recherche intelligente (modèle d'embeddings local, téléchargement d'environ 90 Mo à la première utilisation) ou un modèle cloud (il faut votre propre variable d'environnement de clé API).
- **Outils avancés** : état du service, console d'API (`POST /v1/raw-messages`, `POST /v1/search`, `GET /v1/raw-messages/:id`), page Web intégrée et journaux en direct.
- **Mises à jour** : `electron-updater` contre les Releases GitHub (vérifier, télécharger, redémarrer et installer).

## Prérequis

- Electron 31 (moteur de rendu HTML / CSS / JS simple, `contextIsolation` + pont preload)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs et yauzl pour déballer l'archive Node.js gérée
- Exécution : `@melandlabs/opencontext` + `@melandlabs/ai-rag` (installés au premier lancement, non inclus dans le paquet)

## Installation

Nécessite Node.js 20 pour le développement (la version utilisée en CI).

```bash
git clone https://github.com/gatesenman/opencontext-desktop.git
cd opencontext-desktop
npm ci
npm start            # electron .
```

Empaqueter les installeurs dans `dist/` :

```bash
npm run dist         # plateforme actuelle
npm run dist:linux   # AppImage + deb (x64)
npm run dist:win     # installeur NSIS (x64)
npm run dist:mac     # dmg + zip (x64, arm64)
```

Pousser une étiquette `v*` exécute `.github/workflows/release.yml`, qui construit sous Ubuntu, Windows et macOS et publie sur GitHub Releases.

## Configuration

Les réglages s'éditent dans l'application (page Réglages) et sont stockés dans `config.json` dans le répertoire de données utilisateur d'Electron (par exemple `~/.config/OpenContext Desktop` sous Linux). Le même répertoire contient `node-runtime/`, `server/`, `data/memory.db` et `logs/`.

| Réglage | Par défaut |
| --- | --- |
| Adresse / port d'écoute | `127.0.0.1` / `7421` |
| Port du proxy de jetons | `7431` |
| Moteur de mémoire | `sqlite-vec` (aussi `chroma`, `none`) |
| Fournisseur d'embeddings | `none` (recherche par mots-clés) |
| Raccourcis de capture rapide / recherche rapide | `Control+Alt+O` / `Control+Alt+P` |
| Registre npm / miroir Node.js | Défaut npm / `https://nodejs.org/dist` |

Variable d'environnement : `OPENCONTEXT_NODE_PATH` fait que l'application essaie un binaire Node.js précis avant le `node` du système.

## Pile technique

- Electron 31 (rendu HTML / CSS / JS simple, contextIsolation + pont preload)
- electron-builder 24 (AppImage, deb, NSIS, dmg, zip), electron-updater 6
- tar-fs et yauzl pour décompresser l'archive Node.js gérée
- Runtime : @melandlabs/opencontext + @melandlabs/ai-rag (installé au premier lancement, non inclus)

## Documentation

- [Fichier de licence](LICENSE)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce projet est placé sous licence Apache-2.0. Voir le fichier [LICENSE](LICENSE) pour les détails.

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

