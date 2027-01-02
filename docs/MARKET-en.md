# Construction Document Check (`dsh-construction-doc-check`)

A local, read-only directory archive checker for DeepSeek Harness (DSH) built for construction document controllers, site supervisors, and project owners (and the recommended replacement for the deprecated `dsh-settlement-docs`). It scans an archive folder by relative path and file size against 14 versioned rules—12 required categories plus 2 collection-level checks—without ever opening file contents.

## Core Capabilities

- **12 Category Checks by Relative Path (`CD-001…CD-030`)**: Matches both folder names and filenames regardless of file extension.
- **2 Collection-Level Checks**: `CD-040` flags potential stale version duplicates (`(1)`, `副本`, `最终`, `最新`, `修订`, `旧版`, `V2`, etc.); `CD-041` flags zero-byte files separately while still counting the category as present.
- **Data-Driven Rule Pack & Citation Gate**: Rules reside in `rules/construction-doc-check.yaml` (`2026.1`); `check:citations` verifies verbatim excerpts in `rules/evidence/clauses.md`, capping principle rules at `warn` and institutional rules at `info`.
- **Zero Content Reading**: Traverses only directory trees, relative paths, and byte sizes for fast, confidential sweeps across large archives.

## Quick Start

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

Run the bundled sample (`samples/quickstart/input/archive`) in chat right after installation:

> Scan the bundled construction archive directory and tell me which document categories are present and which are missing.

## Security & Scope Boundaries

- **Read-Only & Filename-Only**: Declares `network: false`, `writes: []`, and `external: []`; never opens PDFs, Word docs, or CAD files, writes nothing to disk, and makes zero network calls.
- **Presence ≠ Compliance**: Does not inspect signatures, form completeness, or copy counts; missing items indicate no matching archive path was found, and unreadable or depth-truncated directories are explicitly reported in `warnings`.
