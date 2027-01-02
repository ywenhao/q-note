# AGENTS.md

## Project

Q Note (`blood` branch) is a 100% pure-Blood 0.0.30 native desktop application built with Blood's native GPU UI toolkit (`ui`, `ui.app`, `ui.desktop`), a built-in pure-Blood SQLite 3 file-format codec (`sqlite_codec.blood`, verified against `bsqlite` in tests), native OS HTTP (`WinHTTP` on Windows, streaming `curl`/`wget` on Linux/macOS), pure-Blood image/SVG decoding (`image`, `svg`), and time-zone support (`time`). Zero C, C++, Rust, JS/TS, Python, or shell source code lives in this repository.

## Commands

- Fetch verified dependencies: `blood pkg fetch`
- Typecheck and ownership verification: `blood check --frozen`
- Run static lint checks: `blood lint --frozen`
- Run test suite (debug / release / memory-guard):
  - `blood test --frozen`
  - `blood test --frozen --release`
  - `blood test --frozen --guard`
- Launch desktop app in dev mode: `blood run --frozen`
- Build optimized release binary: `blood build --frozen --release --opt z --lto full -o build/q-note`
- Render headless GPU screenshots (isolated temp DB): `build/q-note --screenshot out.png --view main|editor|settings|preview|dock --lang zh|en --demo`
- Regenerate PNG / Windows ICO / macOS ICNS icons: `blood run scripts/icon.blood -- assets`
- Package portable archive for current OS: `blood run scripts/portable.blood`
- Cross-compile Windows x64 executable on Linux: `blood run scripts/windows_cross.blood`
- Generate `SHA256SUMS` and `blood-latest.json`: `blood run scripts/portable.blood -- --manifest dist blood-v0.3.0 0.3.0`
- Verify packaged binary round-trip: `blood run tests/roundtrip.blood -- /path/to/q-note`

## Release

- The `blood` branch releases on the dedicated `blood-v*` channel (e.g. `blood-v0.3.0`) with `--latest=false` so `main`'s Tauri `releases/latest/download/latest.json` endpoint is never broken.
- In-app update checks strictly filter `blood-v*` releases and validate asset URL, byte size, and SHA-256 checksums before preparing or installing.
- Pushing a `blood-v*` tag triggers `.github/workflows/release.yml`, which builds Linux (`x86_64`), macOS (`arm64`), and Windows (`x86_64`) portable archives, verifies them via `tests/roundtrip.blood`, generates `SHA256SUMS` and `blood-latest.json`, and publishes the GitHub Release with `--latest=false`.

## Working Rules

- Keep the repository 100% pure Blood (`.blood` sources, scripts, and tests; zero custom C/Rust/JS/TS/Python/shell scripts).
- Keep UI text in `i18n.blood` so Chinese and English stay aligned.
- Store durable note, attachment, setting, and pending-update-draft data through `storage.blood` (`~/.q-note/q-note.db`, overridable via `Q_NOTE_DATA_DIR`).
- Keep comments in English and add them only when they clarify non-obvious logic.
- Preserve the main background color `#ffd150` and editor background `#fff9df`.
- Keep card color choices centralized in `model.blood` (`note_colors()`).
- Do not remove user data during import/export changes unless the import flow explicitly replaces data.

## Functional Specification Sync (Mandatory)

- `docs/FEATURES.md` is the single source of truth for current product functionality, interaction details, visual invariants, persistence behavior, and migration acceptance.
- The completeness target is a clean-room reimplementation: a new AI must be able to use `docs/FEATURES.md` for product rules and `docs/TEST_CASES.md` for executable acceptance requirements to reproduce the app and generate tests in another framework or language without depending on the old source structure.
- Read `docs/FEATURES.md` completely before changing features, UI behavior, interaction flow, settings, persistence semantics, import/export, updates, tray behavior, window behavior, docking, language behavior, timing, thresholds, defaults, or user-visible styling.
- Update `docs/FEATURES.md` in the same task whenever any of those behaviors are added, removed, renamed, reordered, or adjusted. Small interaction details and changed constants count as behavior changes.
- Keep `docs/FEATURES.md` framework- and language-independent. Record what users observe and what constraints must hold; do not record source paths, modules, types, callbacks, libraries, APIs, or implementation plans.
- Before finishing a task, compare the implementation changes with `docs/FEATURES.md`. Do not report completion while the implementation and functional specification disagree.

## AI Reading Order and Test Generation (Mandatory)

- Before changing user-visible behavior or migrating the stack, read this file, all of `docs/FEATURES.md`, all of `docs/TEST_CASES.md`, `docs/WINDOWS_REGRESSIONS.md`, and the reference images under `docs/images/`.
- `docs/FEATURES.md` remains the single source of product rules. `docs/TEST_CASES.md` instantiates them as stable IDs, independent fixtures, preconditions, actions, exact expected results, failure/cancellation/restart cases, boundary matrices, and evidence requirements.
- Use isolated data directories, deterministic clocks, real transaction failure points, and controlled file/network fixtures. Never run destructive tests against the user's actual database, startup registration, or installation. Restore test-owned system changes and remove temporary scripts/data after verification.
- A headless or mock-only pass does not verify native OS desktop compositing, multi-monitor DPI scaling, real OS tray icons, OS startup registration, or real Windows/macOS process restarts. Record those honestly as not run when executed in a Linux headless environment.
- Before changing Windows window/tray/animation behavior, read [Windows regression history](./docs/WINDOWS_REGRESSIONS.md) and retain DOCK-022–025.
- Use only these result statuses: passed, failed, not run, blocked, or not applicable with a concrete platform/specification reason. State material unexecuted cases explicitly before reporting a migration complete.
