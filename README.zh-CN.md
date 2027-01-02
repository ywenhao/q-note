<p align="center">
  <img src="./assets/icon.png" alt="Q Note 图标" width="120" height="120" />
</p>

<h1 align="center">Q Note（纯 Blood 实现）</h1>

<p align="center">
  一个小而快的桌面便签面板，用来保存经常复制的文本、图片、链接和本地文件路径 — 100% 纯 <a href="https://github.com/anomalyco/blood">Blood 0.0.30</a> 原生重构。
</p>

<p align="center">
  <a href="./README.md">English</a>
</p>

## 项目说明

`blood` 分支将 Q Note **100% 纯 Blood 0.0.30 重写**，仓库内零 JavaScript、TypeScript、WebView、Rust、C、C++、Python 或 Shell 源码。多窗口原生 GPU 界面（`ui` / `ui.app` / `ui.desktop`）、内置纯 Blood SQLite 3 文件格式存储引擎（`sqlite_codec.blood`）、系统原生 HTTP 更新器（Windows `WinHTTP` / Linux & macOS 流式 `curl`/`wget`）、图片与 SVG 解码（`image` / `svg`）、零分配矢量图标、应用图标生成器、便携打包脚本、Linux→Windows 交叉编译脚本及全量测试全部由 `.blood` 编写。

完整保留 [docs/FEATURES.md](./docs/FEATURES.md)、[docs/TEST_CASES.md](./docs/TEST_CASES.md) 与 [docs/WINDOWS_REGRESSIONS.md](./docs/WINDOWS_REGRESSIONS.md) 中定义的产品行为、视觉规格和 `~/.q-note/q-note.db` 数据库格式兼容（含活动 WAL 旧库迁移与 v1/v2/v3 无损升级）。

## 快速开始

```bash
blood pkg fetch
blood check --frozen
blood test --frozen
blood run --frozen
```

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `blood pkg fetch` | 拉取 `package.lock` 锁定的全部 18 个 Blood 依赖 |
| `blood check --frozen` | 类型检查与所有权校验 |
| `blood lint --frozen` | 静态健全性与代码规范检查 |
| `blood test --frozen` | 运行全量纯 Blood 测试（含 `verify` 属性测试、故障注入 SQLite、无头 UI） |
| `blood test --frozen --release` | Release 模式运行全量测试 |
| `blood test --frozen --guard` | Memory Guard 模式运行全量测试 |
| `blood build --frozen --release --opt z --lto full -o build/q-note` | 构建优化原生发布二进制 |
| `build/q-note --screenshot out.png --view main --lang zh --demo` | 渲染无头 GPU 截图（支持 `main`/`editor`/`settings`/`preview`/`dock`） |
| `blood run scripts/icon.blood -- assets` | 纯 Blood 生成 `icon.png`、`icon.ico`、`AppIcon.icns` |
| `blood run scripts/portable.blood` | 打包当前平台便携包（Linux `.tar.xz` / macOS & Windows `.zip`） |
| `blood run scripts/windows_cross.blood` | 在 Linux 下交叉编译 Windows x64 `build/q-note.exe` |
| `blood run tests/roundtrip.blood -- <可执行文件>` | 校验打包产物 CLI 与无头渲染 |

## 发布渠道

本分支使用独立的 `blood-v*` 标签渠道（如 `blood-v0.3.0`），并以 `--latest=false` 发布，不干扰 `main` 分支 Tauri 的 `releases/latest/download/latest.json` 更新通道。

推送 `blood-v*` 标签会自动触发 [`.github/workflows/release.yml`](./.github/workflows/release.yml)，构建并验证 Linux (`x86_64`)、macOS (`arm64`)、Windows (`x86_64`) 便携包，生成 `SHA256SUMS` 与 `blood-latest.json` 后发布到 GitHub Release。

## 技术栈

| 层级 | 纯 Blood 实现 |
| --- | --- |
| 语言与编译器 | Blood 0.0.30 |
| 多窗口原生 UI | `ui`、`ui.app`、`ui.desktop`、`ui.doc`、`ui.authority`、`motion` |
| 数据持久化 | 内置纯 Blood SQLite 3 文件格式引擎（`sqlite_codec.blood`，兼容 `~/.q-note/q-note.db`、WAL 回放与原子持久化，测试与 `bsqlite` 双向校验） |
| 网络与更新 | 系统原生 HTTP（Windows `WinHTTP`、Linux/macOS 流式 `curl`/`wget`；仅检查 `blood-v*` 通道，校验大小与 SHA-256） |
| 图片与图标 | `image`、`svg`、零堆分配 `@budget(max_heap_allocs: 0)` 矢量图标 |
| 时区与调度 | `time`（导出文件本地时间命名与每日 17:00 定时更新检查） |
| 自动化测试 | `blood test`、`verify` 属性测试、事务故障注入与无头 `ui.Scene` 渲染验证 |

## 规格与文档

1. [AGENTS.md](./AGENTS.md)
2. [docs/FEATURES.md](./docs/FEATURES.md)
3. [docs/TEST_CASES.md](./docs/TEST_CASES.md)
4. [docs/WINDOWS_REGRESSIONS.md](./docs/WINDOWS_REGRESSIONS.md)
5. [docs/NOTICE.md](./docs/NOTICE.md)
