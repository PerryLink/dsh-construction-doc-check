# dsh-construction-doc-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

施工資料アーカイブディレクトリを走査し、相対パスとファイル名から 12 カテゴリの必須書類の充足状況を確認するとともに、旧版重複ファイルや 0 バイト空ファイルを検出するオフライン読み取り専用プラグインです（ファイル本文は一切開きません）。

![dsh-construction-doc-check ツールカード](docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png)

### インストール直後に試す一言

> 同梱サンプルの施工資料ディレクトリを走査し、揃っているカテゴリと欠落しているカテゴリを教えてください。

## 概要

`dsh-construction-doc-check` は、施工資料担当者・監理者・発注者向けの DeepSeek Harness（DSH）ディレクトリ検証プラグインであり、非推奨となった `dsh-settlement-docs` の推奨後継です。事前に台帳を手作業で作成する必要なく、アーカイブフォルダを読み取り専用で走査し、同梱の 14 ルール（必須 12 カテゴリ + 集合チェック 2 件）で欠落・重複版・0 バイトファイルを即座に報告します。

## クイックスタート

### 1. プラグインのインストール

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

### 2. 同梱サンプルで試す

DeepSeek Harness チャットで次のように依頼します：

> 同梱サンプルの施工資料ディレクトリを走査し、揃っているカテゴリと欠落しているカテゴリを教えてください。

またはリポジトリ直下で検証スクリプトを実行します：

```bash
node samples/quickstart/run.mjs --check
```

`samples/quickstart/input/archive`（7 ディレクトリ、12 ファイル）を走査し、カテゴリ充足統計と構造化 `resultJson` を出力します。

![dsh-construction-doc-check クイックスタート](docs/assets/quickstart.png)

## 主な機能

- **相対パスによる 12 カテゴリ検証（CD-001…CD-030）**：ファイル名だけでなく親フォルダ名も対象とし、拡張子に依存せず照合します。
- **2 件の集合レベル異常検出**：`CD-040` が旧版重複（`(1)`、`副本`、`最终`、`最新`、`修订`、`旧版`、`V2` など）を検出し、`CD-041` が 0 バイト空ファイルを別枠で警告します。
- **データ駆動ルールと引用ゲート**：`rules/construction-doc-check.yaml`（`2026.1`）にルールを定義し、`check:citations` が `rules/evidence/clauses.md` との逐語一致を検証します（原則導出は上限 `warn`、機関規程は上限 `info`）。
- **本文非読込・高速走査**：ツリー構造・相対パス・バイトサイズのみを参照するため、数千件規模でも高速かつ安全に走査できます。

## 動作の仕組み

純粋 ESM のローカル読み取り専用ツールとして対象ディレクトリを `maxDepth`・`skipDirs` の範囲内で再帰走査し、12 のパスルールと 2 つの集合ルールを評価して Markdown レポート、`warnings`、`resultJson` を返却します。

![dsh-construction-doc-check ワークフロー](docs/assets/dsh-construction-doc-check-flow-v5-light.svg)

## コマンド・ツール・UI

| ツール名 | リスク区分 | 役割 |
|---|---|---|
| `construction_doc_check` | R0（読み取り専用） | 指定された施工資料ディレクトリ `dir` を走査し、12 カテゴリの充足・重複版・0 バイトファイルを検査 |

パラメータ（`dir`、`rulePackFile`、`maxDepth`）や参照規格の詳細は [docs/configuration.md](docs/configuration.md) をご覧ください。

## 設定

`cordis.patch.yml` で `rulePackFile`（既定 `rules/construction-doc-check.yaml`）および `timeoutMs`（既定 `120000`）を設定できます。ルールパックの `scan` セクションに `maxDepth: 6`、`skipDirs`、`emptyFileBytes: 0` が定義されています。詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **完全オフライン・本文非読込**：ディレクトリ構造・相対パス・ファイルサイズのみを参照し、内容読込・ディスク書込・ネットワーク通信・外部モデル呼び出しを一切行いません。
- **存在 ≠ 合格、欠落 ≠ 未実施**：記載内容や押印の妥当性、部数充足は判定しません。欠落はアーカイブ内に一致パスが見つからなかったことを示します。
- **走査範囲の透明性**：権限不足ディレクトリ、`maxDepth` 超過、空ディレクトリは `warnings` に明示されます。

## 互換性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応） · Node.js `^24.22.3 || >=26.13.1` · ローカル読み取り専用ディレクトリ走査
<!-- /automd:compat -->

## 拡張と応用

- 地域の建設アーカイブ基準や自社規程に合わせ、`rules/construction-doc-check.yaml` を複製・調整し `rulePackFile` で切り替えられます。
- 実行時に `maxDepth` を一時指定してプロファイル設定を変えずに再帰深度を上書きできます。

## FAQ

**Q：0 バイトファイルは「欠落」扱いになりますか？**
A：いいえ。「存在」と「利用可否」を分離しており、カテゴリ存在として計上しつつ `CD-041` で使用不可として警告します。

**Q：PDF や Word、CAD 図面の本文を開いて読み込みますか？**
A：いいえ。相対パス・ファイル名・バイトサイズのみを読み取るため機密保護と高速走査を両立します。

**Q：既定でスキップされるディレクトリはどれですか？**
A：`.git`、`node_modules`、`__MACOSX`、`临时`、`废稿`、`旧版备份` です（`scan.skipDirs` で調整可能）。

## エコシステムと相互運用

- 非推奨プラグイン `dsh-settlement-docs` の推奨後継であり、`dsh-site-log-check` や `dsh-progress-payment` と連携して施工から竣工アーカイブまで支援します。
- PerryLink プラグイン一覧は [docs/family.md](docs/family.md) をご覧ください。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

`pnpm run check` は `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` を順に実行します。

本リポジトリは [Apache-2.0](LICENSE) ライセンスで公開されています。
