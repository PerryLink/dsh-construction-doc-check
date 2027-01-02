# dsh-construction-doc-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

시공 자료 아카이브 디렉터리를 스캔해 상대 경로와 파일명만으로 12개 필수 문서 분류의 구비 여부를 확인하고, 구버전 중복 파일과 0바이트 빈 파일을 탐지하는 오프라인 읽기 전용 플러그인입니다(파일 본문은 열지 않습니다).

![dsh-construction-doc-check 도구 카드](docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png)

### 설치 후 바로 해볼 첫 질문

> 내장 샘플 시공 자료 디렉터리를 스캔해서 어떤 분류가 갖춰졌고 어떤 항목이 누락되었는지 알려줘.

## 개요

`dsh-construction-doc-check`은 시공 자료 담당자·감리·발주처 담당자를 위한 DeepSeek Harness(DSH) 디렉터리 수준 점검 플러그인이며, 지원 중단된 `dsh-settlement-docs`의 권장 대체 플러그인입니다. 수동 대장 정리 없이 아카이브 폴더를 읽기 전용으로 순회하여 내장 14개 규칙(필수 12개 분류 + 집합 검사 2개)으로 누락·중복 버전·0바이트 파일을 즉시 보고합니다.

## 빠른 시작

### 1. 플러그인 설치

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

### 2. 내장 샘플로 실행

DeepSeek Harness 대화창에 입력합니다:

> 내장 샘플 시공 자료 디렉터리를 스캔해서 어떤 분류가 갖춰졌고 어떤 항목이 누락되었는지 알려줘.

또는 저장소에서 빠른 검증 스크립트를 실행합니다:

```bash
node samples/quickstart/run.mjs --check
```

`samples/quickstart/input/archive`(7개 디렉터리, 12개 파일)를 스캔하여 분류별 구비 통계와 구조화된 `resultJson`을 출력합니다.

![dsh-construction-doc-check 빠른 시작 예시](docs/assets/quickstart.png)

## 핵심 기능

- **상대 경로 기반 12개 분류 매칭(CD-001…CD-030)**: 파일명뿐 아니라 분류 폴더명까지 함께 매칭하며 파일 확장자에 의존하지 않습니다.
- **2개 집합 수준 이상 탐지**: `CD-040`은 구버전 중복(`(1)`, `副本`, `最终`, `最新`, `修订`, `旧版`, `V2` 등)을 식별하고, `CD-041`은 0바이트 빈 파일을 별도로 경고합니다.
- **데이터 기반 규칙 팩 및 인용 게이트**: 규칙은 `rules/construction-doc-check.yaml`(`2026.1`)에 정의되며, `check:citations`가 `rules/evidence/clauses.md` 원문 인용을 검증합니다(원칙 규칙 상한 `warn`, 기관 규정 상한 `info`).
- **본문 미열람·고속 스캔**: 디렉터리 트리, 상대 경로, 파일 크기만 읽어 수천 개 파일도 빠르고 안전하게 점검합니다.

## 작동 방식

순수 ESM 로컬 읽기 전용 방식으로 `maxDepth`와 `skipDirs` 제한 내에서 대상 디렉터리를 재귀 스캔하고, 12개 경로 규칙과 2개 집합 규칙을 평가해 Markdown 목록, `warnings`, `resultJson`을 반환합니다.

![dsh-construction-doc-check 워크플로](docs/assets/dsh-construction-doc-check-flow-v5-light.svg)

## 명령, 도구 및 UI

| 도구명 | 위험 등급 | 역할 |
|---|---|---|
| `construction_doc_check` | R0(읽기 전용) | 지정된 시공 자료 아카이브 디렉터리 `dir`을 스캔해 12개 필수 분류, 중복 버전, 0바이트 파일을 점검 |

파라미터(`dir`, `rulePackFile`, `maxDepth`)와 기준 목록은 [docs/configuration.md](docs/configuration.md)에서 확인할 수 있습니다.

## 설정

`cordis.patch.yml`에서 `rulePackFile`(기본 `rules/construction-doc-check.yaml`)과 `timeoutMs`(기본 `120000`)를 설정할 수 있습니다. 규칙 팩 `scan` 섹션에는 `maxDepth: 6`, `skipDirs`, `emptyFileBytes: 0`이 내장되어 있습니다. 자세한 내용은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 경계, 권한 및 알려진 제한 사항

- **로컬 읽기 전용·본문 미열람**: 디렉터리 구조, 상대 경로, 파일 크기만 읽으며 파일 내용 열람·디스크 쓰기·네트워크 통신·외부 모델 호출이 없습니다.
- **존재 ≠ 합격, 누락 ≠ 미시공**: 서식 적정성, 서명·날인, 부수 충족 여부는 판정하지 않으며 누락은 아카이브 경로 미매칭을 의미합니다.
- **스캔 범위 투명 보고**: 접근 불가 디렉터리, `maxDepth` 초과, 빈 폴더는 `warnings`에 명시됩니다.

## 호환성

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원) · Node.js `^24.22.3 || >=26.13.1` · 로컬 읽기 전용 디렉터리 스캐너
<!-- /automd:compat -->

## 확장 및 고급 활용

- 지역 건설 아카이브 규정이나 사내 기준에 맞춰 `rules/construction-doc-check.yaml`을 복사·수정하고 `rulePackFile`로 전환할 수 있습니다.
- 호출 시 `maxDepth`를 임시 전달해 프로필 설정 변경 없이 재귀 깊이를 덮어쓸 수 있습니다.

## FAQ

**Q: 0바이트 파일은 누락으로 집계되나요?**
A: 아니요. 존재 여부와 사용 가능 여부를 분리하여 분류는 존재로 집계하되 `CD-041`로 별도 경고합니다.

**Q: PDF, Word, CAD 도면 본문을 열어 읽나요?**
A: 아니요. 상대 경로, 파일명, 바이트 크기만 읽어 기밀성과 속도를 모두 확보합니다.

**Q: 기본적으로 건너뛰는 디렉터리는 무엇인가요?**
A: `.git`, `node_modules`, `__MACOSX`, `临时`, `废稿`, `旧版备份`입니다(`scan.skipDirs`에서 조정 가능).

## 생태계 및 상호운용성

- 지원 중단된 `dsh-settlement-docs`의 권장 대체 플러그인이며 `dsh-site-log-check`, `dsh-progress-payment`와 연계해 시공부터 준공 아카이브까지 지원합니다.
- 전체 PerryLink 플러그인 목록은 [docs/family.md](docs/family.md)를 참고하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

`pnpm run check`는 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`을 순차 실행합니다.

본 저장소는 [Apache-2.0](LICENSE) 라이선스로 배포됩니다.
