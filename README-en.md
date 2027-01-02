# dsh-construction-doc-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Construction archive directory checker for DeepSeek Harness: verifies 12 required document categories by relative path and flags stale version duplicates or zero-byte files—offline, read-only, filename-only inspection.

![dsh-construction-doc-check tool card](docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png)

## Overview

`dsh-construction-doc-check` is a local, read-only directory checker for construction document controllers, site supervisors, and project owners (and the recommended replacement for the deprecated `dsh-settlement-docs`). Without requiring a manual spreadsheet first, it scans an archive folder by relative path and file size against 14 versioned rules (12 required categories + 2 collection-level checks) to report missing categories, duplicate versions, and zero-byte files.

## Quick Start

### 1. Install the plugin

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

### Try this first after install

> 用自带样例扫描一遍施工资料目录，告诉我哪些类别齐全、哪些缺件。

*(Bundled sample: `samples/quickstart/input/archive`)*


### 2. Run with the bundled sample

Ask DeepSeek Harness in chat:

> Scan the bundled construction archive directory and tell me which document categories are present and which are missing.

Or run the bundled verification script:

```bash
node samples/quickstart/run.mjs --check
```

The plugin scans `samples/quickstart/input/archive` (7 directories, 12 files) and outputs category coverage plus structured `resultJson`.

![dsh-construction-doc-check quickstart example](docs/assets/quickstart.png)

## Core Capabilities

- **12 category checks by relative path (CD-001…CD-030)**: Matches both folder names and filenames (e.g., `危大工程/模板工程验收记录.docx`) regardless of file extension.
- **2 collection-level checks**: `CD-040` flags potential stale version duplicates (`(1)`, `副本`, `最终`, `最新`, `修订`, `旧版`, `V2`, etc.); `CD-041` flags zero-byte files separately while still counting the category as present.
- **Data-driven rule pack & citation gate**: Rules live in `rules/construction-doc-check.yaml` (version `2026.1`); `check:citations` verifies verbatim excerpts against `rules/evidence/clauses.md`, capping principle rules at `warn` and institutional rules at `info`.
- **Zero content reading**: Inspects only directory trees, relative paths, and byte sizes—fast even on thousand-file archives.

## How It Works

Running as pure offline ESM, the tool traverses `dir` within `maxDepth` and `skipDirs` bounds, evaluates the 12 path rules and 2 collection rules, and returns a Markdown receipt, `warnings`, and structured `resultJson`.

![dsh-construction-doc-check workflow](docs/assets/dsh-construction-doc-check-flow-v5-light.svg)

## Commands, Tools & UI

| Tool | Risk Level | Purpose |
|---|---|---|
| `construction_doc_check` | R0 (Read-only) | Scans a construction archive folder (`dir`) for 12 required categories, version duplicates, and zero-byte files |

See [docs/configuration.md](docs/configuration.md) for parameters (`dir`, `rulePackFile`, `maxDepth`), scan defaults, and referenced standards.

## Configuration

Override `rulePackFile` (default `rules/construction-doc-check.yaml`) and `timeoutMs` (default `120000`) in `cordis.patch.yml`. Scan limits (`maxDepth: 6`, `skipDirs`, `emptyFileBytes: 0`) are defined in the rule pack. Full details are in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Read-only & filename-only**: Never opens file contents, writes nothing to disk, makes zero network calls, and invokes no external models.
- **Presence ≠ compliance**: Does not inspect document content, signatures, or copy counts; a missing category means no matching path was found in the archive.
- **Explicit scan warnings**: Unreadable directories, depth truncation, and empty folders are surfaced in `warnings`.

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · Offline read-only directory scanner
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **5,136** (2026-10-23 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-10-23:2026-12-21/dsh-construction-doc-check); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Extensions & Advanced Usage

- Customize `rules/construction-doc-check.yaml` for regional construction archive rules and pass its path via `rulePackFile`.
- Override `maxDepth` per invocation without editing profile configuration.

## FAQ

**Q: Are zero-byte files counted as missing categories?**
A: No. Presence and usability are reported separately—zero-byte files count as present while `CD-041` flags them as unusable.

**Q: Does it open my PDFs, Word docs, or CAD files?**
A: No. Only relative paths, filenames, and byte sizes are inspected.

**Q: Which directories are skipped by default?**
A: `.git`, `node_modules`, `__MACOSX`, `临时`, `废稿`, and `旧版备份` (configurable under `scan.skipDirs`).

## Ecosystem & Interoperability

- Recommended replacement for the deprecated [dsh-settlement-docs](https://github.com/PerryLink/dsh-settlement-docs); pairs with [dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check) and [dsh-progress-payment](https://github.com/PerryLink/dsh-progress-payment).
- Browse all 99 PerryLink DSH plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm run check
```

`pnpm run check` executes `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licensed under [Apache-2.0](LICENSE).

<!-- automd:footer -->
