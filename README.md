<p align="center">
  <img src="./assets/icon.png" alt="Q Note icon" width="120" height="120" />
</p>

<h1 align="center">Q Note (Pure Blood)</h1>

<p align="center">
  A compact native desktop note board for snippets, images, links, and local paths — reimplemented 100% in pure <a href="https://github.com/anomalyco/blood">Blood 0.0.30</a>.
</p>

<p align="center">
  <a href="./README.zh-CN.md">中文说明</a>
</p>

## Overview

This `blood` branch reimplements Q Note **100% in pure Blood 0.0.30** with zero JavaScript, TypeScript, WebView, Rust, C, C++, Python, or shell code in the repository. Every layer — multi-window GPU UI (`ui`, `ui.app`, `ui.desktop`), built-in SQLite 3 file-format persistence (`sqlite_codec.blood`), native OS HTTP updater (`WinHTTP` on Windows, streaming `curl`/`wget` on Linux/macOS), PNG/JPEG/GIF/WebP/BMP/SVG decoding (`image`, `svg`), vector icons, icon generator, portable packager, Windows cross-builder, and automated tests — is written in `.blood`.

It preserves full product parity and database compatibility (`~/.q-note/q-note.db`, including active-WAL legacy migration and v1/v2/v3 schema upgrades) defined in [docs/FEATURES.md](./docs/FEATURES.md), [docs/TEST_CASES.md](./docs/TEST_CASES.md), and [docs/WINDOWS_REGRESSIONS.md](./docs/WINDOWS_REGRESSIONS.md).

## Quick Start

```bash
blood pkg fetch
blood check --frozen
blood test --frozen
blood run --frozen
```

## Commands

| Command | Purpose |
| --- | --- |
| `blood pkg fetch` | Fetch all 18 locked Blood 0.0.30 dependencies |
| `blood check --frozen` | Typecheck & ownership check |
| `blood lint --frozen` | Run soundness & style lints |
| `blood test --frozen` | Run full pure-Blood test suite (28 suites + property tests) |
| `blood test --frozen --release` | Run full test suite in release mode |
| `blood test --frozen --guard` | Run full test suite with memory-guard checks |
| `blood build --frozen --release --opt z --lto full -o build/q-note` | Build optimized native release binary |
| `build/q-note --screenshot out.png --view main --lang zh --demo` | Render headless GPU screenshot (`main`/`editor`/`settings`/`preview`/`dock`) |
| `blood run scripts/icon.blood -- assets` | Regenerate `icon.png`, `icon.ico`, `AppIcon.icns` in pure Blood |
| `blood run scripts/portable.blood` | Package native portable `.tar.xz` (Linux) / `.zip` (macOS & Windows) |
| `blood run scripts/windows_cross.blood` | Cross-compile `build/q-note.exe` (x86_64 Windows) from Linux |
| `blood run tests/roundtrip.blood -- <binary>` | Smoke-test packaged binary CLI & headless rendering |

## Release Channel

Releases for this branch use the dedicated `blood-v*` tag namespace (e.g. `blood-v0.3.0`) published with `--latest=false` so the `main` branch's Tauri `releases/latest/download/latest.json` endpoint remains untouched.

Pushing a `blood-v*` tag runs [`.github/workflows/release.yml`](./.github/workflows/release.yml), building Linux (`x86_64`), macOS (`arm64`), and Windows (`x86_64`) portable archives along with `SHA256SUMS` and `blood-latest.json`.

## Stack

| Area | Pure-Blood Implementation |
| --- | --- |
| Language & Runtime | Blood 0.0.30 |
| Multi-window Native UI | `ui`, `ui.app`, `ui.desktop`, `ui.doc`, `ui.authority`, `motion` |
| Persistence | Built-in pure-Blood SQLite 3 file-format codec (`sqlite_codec.blood`, compatible with `~/.q-note/q-note.db`, WAL replay & durable atomic writes; cross-verified against `bsqlite` in tests) |
| Networking & Updater | Native OS HTTP (`winhttp.dll` on Windows, streaming `curl`/`wget` on Linux & macOS; `blood-v*` channel, SHA-256 + size verified) |
| Images & Vector Icons | `image`, `svg`, zero-allocation `@budget(max_heap_allocs: 0)` canvas icons |
| Time & Scheduling | `time` (TZif local time for export naming & daily 17:00 update schedule) |
| Testing | Built-in `blood test`, `verify` property tests, fault-injected SQLite & headless UI tests |

## Product Specification

For full product rules, acceptance tests, and regression baselines, read in order:

1. [AGENTS.md](./AGENTS.md)
2. [docs/FEATURES.md](./docs/FEATURES.md)
3. [docs/TEST_CASES.md](./docs/TEST_CASES.md)
4. [docs/WINDOWS_REGRESSIONS.md](./docs/WINDOWS_REGRESSIONS.md)
5. [docs/NOTICE.md](./docs/NOTICE.md)
