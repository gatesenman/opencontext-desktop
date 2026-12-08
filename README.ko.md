# OpenContext Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

OpenContext용 데스크톱 클라이언트. 로컬 메모리 저장소이며 원클릭 설치 프로그램이 있습니다.

**최신 릴리스:** [v1.3.0](https://github.com/gatesenman/opencontext-desktop/releases/tag/v1.3.0)

**English** | [简体中文](README.zh-CN.md)

**OpenContext**용 원클릭 데스크톱 클라이언트입니다. 전적으로 본인 컴퓨터에서 실행되는 로컬 메모리 저장소입니다. OpenContext 에이전트형 컨텍스트 런타임([`@melandlabs/opencontext`](https://www.npmjs.com/package/@melandlabs/opencontext))을 둘러싼 Electron 셸입니다. 처음 실행할 때 환경을 확인하고, 런타임을 자동으로 설치한 뒤 로컬 서비스를 시작합니다. 이후에는 내장 제어판에서 메모리를 쓰고, 검색하고, 관리할 수 있으며, MCP 또는 토큰으로 보호된 HTTP API로 AI 도구에 연결할 수 있습니다. 앱 내 업데이트도 지원합니다. UI는 중국어입니다.

## 스크린샷

![홈: 기억하기와 검색 (v1.3.0)](docs/screenshots/dashboard-home.png)

*홈: 기억하기와 검색 (v1.3.0)*

![첫 실행 설정: 런타임 설치](docs/screenshots/setup-check.png)

*첫 실행 설정: 런타임 설치*

![설정: 사용자 이름, 검색 방식, 트레이 및 단축키](docs/screenshots/settings.png)

*설정: 사용자 이름, 검색 방식, 트레이 및 단축키*

## 기능

- **첫 실행 설정**: 플랫폼(Linux / macOS / Windows, x64 / arm64), Node.js, npm, npm 레지스트리, 포트를 확인한 뒤 한 번에 모두 설치합니다. 머신에 적합한 Node.js(≥ 20)가 없으면 `nodejs.org`에서 관리되는 Node.js LTS를 받습니다. 그런 다음 `@melandlabs/opencontext`와 `@melandlabs/ai-rag`를 앱 데이터 디렉터리에 설치하고 상태 확인을 실행합니다.
- **로컬 서비스 관리**: OpenContext HTTP 데몬을 `127.0.0.1`에서 시작합니다(기본 포트 7421, 사용 중이면 다음 빈 포트로 이동). 자동 시작, 시작 / 중지 / 다시 시작, 상태 확인, 서비스와 데스크톱 로그.
- **메모리 홈**: 메모 작성(Markdown 미리보기 포함), 키워드 검색, 최근 메모리, JSON 내보내기.
- **메모리 라이브러리**: 통계, 14일 추세, 태그 필터, 정렬, 페이지 나누기, 복원 / 영구 삭제가 있는 휴지통, JSON 가져오기 / 내보내기.
- **AI 연결**:
- **MCP**: 같은 로컬 데이터베이스에 대해 stdio로 `opencontext mcp`를 실행하는, 바로 붙여 넣을 수 있는 MCP 구성(Claude Desktop, Cursor 등)을 생성합니다.
- **액세스 토큰**: 메인 프로세스의 작은 프록시(기본 포트 7431)는 `Authorization: Bearer <token>`을 요구하고 데몬으로 전달합니다. 토큰은 UI에서 만들고 취소합니다.
- **트레이와 전역 단축키**: 시스템 트레이에 머뭅니다. `Control+Alt+O`는 빠른 캡처, `Control+Alt+P`는 빠른 검색을 엽니다(구성 가능).
- **검색 모드**: 키워드(기본, 오프라인), 스마트 검색(로컬 임베딩 모델, 첫 사용 시 약 90 MB 다운로드), 또는 클라우드 모델(자신의 API 키 환경 변수 필요).
- **고급 도구**: 서비스 상태, API 콘솔(`POST /v1/raw-messages`, `POST /v1/search`, `GET /v1/raw-messages/:id`), 임베드된 웹 페이지와 실시간 로그.
- **업데이트**: GitHub Releases에 대한 `electron-updater`(확인, 다운로드, 다시 시작하여 설치).

## 요구 사항

- Electron 31(순수 HTML / CSS / JS 렌더러, `contextIsolation` + preload 브리지)
- electron-builder 24(AppImage, deb, NSIS, dmg, zip), electron-updater 6
- 관리되는 Node.js 아카이브를 푸는 tar-fs와 yauzl
- 런타임: `@melandlabs/opencontext` + `@melandlabs/ai-rag`(첫 실행 시 설치, 번들에 포함되지 않음)

## 설치

개발에는 Node.js 20이 필요합니다(CI에서 쓰는 버전).

```bash
git clone https://github.com/gatesenman/opencontext-desktop.git
cd opencontext-desktop
npm ci
npm start            # electron .
```

설치 프로그램을 `dist/`에 패키징합니다:

```bash
npm run dist         # 현재 플랫폼
npm run dist:linux   # AppImage + deb(x64)
npm run dist:win     # NSIS 설치 프로그램(x64)
npm run dist:mac     # dmg + zip(x64, arm64)
```

`v*` 태그를 푸시하면 `.github/workflows/release.yml`이 실행되어 Ubuntu, Windows, macOS에서 빌드하고 GitHub Releases에 게시합니다.

## 구성

설정은 앱 안(설정 페이지)에서 편집되며, Electron 사용자 데이터 디렉터리(Linux에서는 예를 들어 `~/.config/OpenContext Desktop`)의 `config.json`에 저장됩니다. 같은 디렉터리에 `node-runtime/`, `server/`, `data/memory.db`, `logs/`가 있습니다.

| 설정 | 기본값 |
| --- | --- |
| 수신 주소 / 포트 | `127.0.0.1` / `7421` |
| 토큰 프록시 포트 | `7431` |
| 메모리 백엔드 | `sqlite-vec`(`chroma`, `none`도 가능) |
| 임베딩 공급자 | `none`(키워드 검색) |
| 빠른 캡처 / 빠른 검색 단축키 | `Control+Alt+O` / `Control+Alt+P` |
| npm 레지스트리 / Node.js 미러 | npm 기본 / `https://nodejs.org/dist` |

환경 변수: `OPENCONTEXT_NODE_PATH`는 앱이 시스템 `node`보다 먼저 지정한 Node.js 바이너리를 시도하게 합니다.

## 기술 스택

- Electron 31(일반 HTML / CSS / JS 렌더러, contextIsolation + preload 브리지)
- electron-builder 24(AppImage, deb, NSIS, dmg, zip), electron-updater 6
- 관리되는 Node.js 아카이브 압축 해제에 tar-fs와 yauzl 사용
- 런타임: @melandlabs/opencontext + @melandlabs/ai-rag(첫 실행 시 설치되며, 번들에 포함되지 않음)

## 관련 문서

- [라이선스 파일](LICENSE)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 프로젝트는 Apache-2.0 라이선스입니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참고하세요.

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

