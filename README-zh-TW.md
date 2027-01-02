# dsh-construction-doc-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

掃描施工資料歸檔目錄，依相對路徑與檔名核對 12 類規定資料是否齊全，並同步辨識多版本殘留與零位元組空檔案（唯讀離線、不開啟檔案內容）。

![dsh-construction-doc-check 工具卡片](docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png)

### 裝完後第一句試試

> 用內建範例掃描一遍施工資料目錄，告訴我哪些類別齊全、哪些缺件。

## 簡介

`dsh-construction-doc-check` 是面向施工資料員、監理與建設單位資料管理人員的 DeepSeek Harness（DSH）目錄級核查外掛（同時作為已棄用外掛 `dsh-settlement-docs` 的推薦替代方案）。它無需先人工整理台帳，直接唯讀遍歷施工專案歸檔資料夾，依相對路徑與檔名比對隨包 14 條規則（12 類規定資料 + 2 條集合級檢查），即時輸出「缺哪一類、依據哪一條、哪些檔案疑似多版本或零位元組」的掃描清單。

## 快速上手

### 1. 安裝外掛

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

### 2. 使用內建範例試跑

在 DeepSeek Harness 對話中直接輸入：

> 用內建範例掃描一遍施工資料目錄，告訴我哪些類別齊全、哪些缺件。

或在本儲存庫執行快速驗證腳本：

```bash
node samples/quickstart/run.mjs --check
```

外掛將掃描 `samples/quickstart/input/archive`（7 個目錄、12 個檔案），輸出各類別齊備統計與結構化 `resultJson`。

![dsh-construction-doc-check 快速上手範例](docs/assets/quickstart.png)

## 核心能力

- **12 類規定資料依相對路徑比對（CD-001…CD-030）**：不僅看檔名，也納入分類資料夾名（如 `危大工程/模板工程验收记录.docx`），不依賴副檔名。
- **2 條集合級異常檢查**：`CD-040` 辨識同一資料存在多份版本殘留（如 `(1)`、`副本`、`最终`、`最新`、`修订`、`旧版`、`V2`）；`CD-041` 單獨標記零位元組空檔案（計入「存在」同時提示「有但用不了」）。
- **14 條規則資料化 + 引文門禁**：規則宣告於 `rules/construction-doc-check.yaml`（版本 `2026.1`），`check:citations` 強制核對 `rules/evidence/clauses.md` 逐字引文，原則推導封頂 `warn`，本機構辦法封頂 `info`。
- **零內容讀取、高吞吐掃描**：僅遍歷目錄樹、相對路徑與檔案位元組數，不開啟任何業務檔案正文，可快速掃描上千份歸檔檔案。

## 工作原理

工具以純 ESM 本機唯讀方式遞迴掃描目標目錄（受 `maxDepth`、`skipDirs` 保護），將相對路徑與規則庫 12 類正規表達式及 2 條集合規則比對，輸出 Markdown 缺件清單、掃描告警（`warnings`）與結構化 `resultJson`。

![dsh-construction-doc-check 工作流程圖](docs/assets/dsh-construction-doc-check-flow-v5-light.svg)

## 命令、工具與介面

| 工具名 | 風險等級 | 作用 |
|---|---|---|
| `construction_doc_check` | R0（唯讀） | 掃描指定施工資料歸檔目錄 `dir`，核對 12 類規定資料、多版本殘留與零位元組檔案 |

工具參數（`dir`、`rulePackFile`、`maxDepth`）、掃描設定與依據標準清單詳見 [docs/configuration.md](docs/configuration.md)。

## 設定

可在 `cordis.patch.yml` 中設定 `rulePackFile`（預設 `rules/construction-doc-check.yaml`）與 `timeoutMs`（預設 `120000`）；規則庫 `scan` 段內建 `maxDepth: 6`、`skipDirs` 與 `emptyFileBytes: 0`。完整參數表見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **純本機唯讀、不開啟檔案**：僅讀取目錄結構、相對路徑與檔案大小，不讀取檔案內容、不寫盤、不聯網、不呼叫模型。
- **存在 ≠ 合格，缺件 ≠ 現場未做**：不判斷表格填寫是否合格、簽章是否完整，也不核對檢驗批份數是否充足；缺件僅說明歸檔目錄中未比對到對應路徑。
- **掃描範圍透明提示**：無權限目錄、超出 `maxDepth` 上限或空目錄均顯式寫入 `warnings`。

## 相容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式） · Node.js `^24.22.3 || >=26.13.1` · 純本機唯讀目錄掃描
<!-- /automd:compat -->

## 擴充與進階

- 可依地方城建檔案館或企業歸檔目錄規範，複製並客製 `rules/construction-doc-check.yaml`，透過 `rulePackFile` 參數切換規則集。
- 呼叫時可臨時傳入 `maxDepth` 覆寫預設遞迴深度，無需修改 profile 設定。

## FAQ

**Q：零位元組檔案會被算成「缺件」嗎？**
A：不會。外掛把「有沒有檔案」與「檔案是否可用」分開報告：零位元組檔案仍計入該類別已存在，同時由 `CD-041` 單獨提示「有但用不了」。

**Q：會開啟我的 PDF、Word 或 CAD 圖紙讀取正文嗎？**
A：不會，本工具刻意僅讀取相對路徑、檔名與檔案位元組數，既保護機密又確保掃描速度。

**Q：哪些目錄會被自動跳過？**
A：預設跳過 `.git`、`node_modules`、`__MACOSX`、`临时`、`废稿`、`旧版备份`（可在規則庫 `scan.skipDirs` 中調整）。

## 生態與互操作

- 為已棄用外掛 `dsh-settlement-docs` 的推薦替代方案；可與 `dsh-site-log-check`、`dsh-progress-payment` 配合覆蓋施工到竣工歸檔流程。
- 瀏覽全部 PerryLink 外掛請見 [docs/family.md](docs/family.md)。

## 開發與授權條款

```bash
pnpm install
pnpm run check
```

`pnpm run check` 將依序執行 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`。

本儲存庫採用 [Apache-2.0](LICENSE) 授權條款開源。
