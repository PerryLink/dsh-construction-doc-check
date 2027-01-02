# Changelog

## [Unreleased]

## [0.1.22] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.1.21] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.1.19] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.18] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.17] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.16] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

- Docs: added explicit no-telemetry wording to the five-language "what it does not do" section and a `docs/USE-CASE.md` walkthrough covering the synthetic archive and a deliberate missing-report run (real output). No code/API change.

## [0.1.15] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.14] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies and docs aligned to the 0.3 line.

## [0.1.13] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool result is this plugin's genuine `construction_doc_check` output (13 tests pass; 12 present, 0 missing over 7 directories and 12 files). `capture.json` and `screenshots.json` record the capture as `real: true` together with the session fixture, generation command, selectors and assertions. README notes are synced to the real capture and the old generated banner/flow/demo images stay in `docs/assets/` for external deep links. No code/API change.

## [0.1.12] - 2026-12-13

### Changed

- Docs: add the explicit "what it does not do" boundary section (five languages). No code change.

## [0.1.11] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.10] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.9] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.8] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.7] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.6] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.1.5] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## 0.1.1

**Fixes three rules that overstated their authority.** CD-030, CD-040 and CD-041 were
`severity: warn` while their `basis.kind` is `institutional-configuration` — a
requirement that comes from the organisation's own filing policy, not from a national
standard. The family caps that kind at `info` precisely so a reader is never told
「法规要求」 about something the company decided for itself.

Found by the new family-wide `scripts/audit-basis.mjs`, which applies the severity
ceiling across every pack. This package's own tests did not, because it is not a
table plugin and does not use the shared suite that enforces the ceiling.

No rule removed; the three still fire, one severity down.


## 0.1.0

First release. L0 completeness scan: filename-only, no document is opened.

- Twelve requirements checked by directory and file name, plus two set-level
  checks (revision leftovers, zero-byte files).
- **Matches the relative path, not just the file name.** Real archives classify by
  folder — `危大工程/模板工程验收记录.docx` — so requiring the keyword in the file
  name alone reported a document that was plainly present as missing.
- A zero-byte file still counts as present for the requirement and is reported
  separately: "the file is there" and "the file is usable" are different claims.
- The report states its scope before its findings: filename-only, missing does not
  mean not done, and counts are not judged.
- 13 tests over generated directory trees.
