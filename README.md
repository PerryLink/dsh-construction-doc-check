# dsh-construction-doc-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

扫描施工资料归档目录，按相对路径与文件名核对 12 类规定资料是否齐全，并同步识别多版本残留与零字节空文件（只读离线、不打开文件内容）。

![dsh-construction-doc-check 工具卡片](docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png)


### 装完后第一句试试

> 用自带样例扫描一遍施工资料目录，告诉我哪些类别齐全、哪些缺件。

## 简介

`dsh-construction-doc-check` 是面向施工资料员、监理与建设单位资料管理人员的 DeepSeek Harness（DSH）目录级核查插件（同时作为已弃用插件 `dsh-settlement-docs` 的推荐替代方案）。它无需先人工整理台账，直接只读遍历施工项目归档文件夹，按相对路径与文件名匹配随包 14 条规则（12 类规定资料 + 2 条集合级检查），即时输出“缺哪一类、依据哪一条、哪些文件疑似多版本或零字节”的扫描清单。

## 快速上手

### 1. 安装插件

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

### 2. 使用自带样例试跑

在 DeepSeek Harness 对话中直接输入：

> 用自带样例扫描一遍施工资料目录，告诉我哪些类别齐全、哪些缺件。

或在本仓库运行快速验证脚本：

```bash
node samples/quickstart/run.mjs --check
```

插件将扫描 `samples/quickstart/input/archive`（7 个目录、12 个文件），输出各类别齐备统计与结构化 `resultJson`。

![dsh-construction-doc-check 快速上手示例](docs/assets/quickstart.png)


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **12 类规定资料按相对路径匹配（CD-001…CD-030）**：不仅看文件名，也纳入分类文件夹名（如 `危大工程/模板工程验收记录.docx`），不依赖文件扩展名。
- **2 条集合级异常检查**：`CD-040` 识别同一资料存在多份版本残留（如 `(1)`、`副本`、`最终`、`最新`、`修订`、`旧版`、`V2`）；`CD-041` 单独标记零字节空文件（计入“存在”的同时提示“有但用不了”）。
- **14 条规则数据化 + 引文门禁**：规则声明在 `rules/construction-doc-check.yaml`（版本 `2026.1`），`check:citations` 强制核对 `rules/evidence/clauses.md` 逐字引文，原则推导封顶 `warn`，本机构办法封顶 `info`。
- **零内容读取、高吞吐扫描**：仅遍历目录树、相对路径与文件字节数，不打开任何业务文件正文，可快速扫描上千份归档文件。

## 工作原理

工具以纯 ESM 本地只读方式递归扫描目标目录（受 `maxDepth`、`skipDirs` 保护），将相对路径与规则库 12 类正则及 2 条集合规则匹配，输出 Markdown 缺件清单、扫描告警（`warnings`）与结构化 `resultJson`。

![dsh-construction-doc-check 工作流程图](docs/assets/dsh-construction-doc-check-flow-v5-light.svg)

## 命令、工具与界面

| 工具名 | 风险等级 | 作用 |
|---|---|---|
| `construction_doc_check` | R0（只读） | 扫描指定施工资料归档目录 `dir`，核对 12 类规定资料、多版本残留与零字节文件 |

工具参数（`dir`、`rulePackFile`、`maxDepth`）、扫描配置与依据标准清单详见 [docs/configuration.md](docs/configuration.md)。

## 配置

可在 `cordis.patch.yml` 中配置 `rulePackFile`（默认 `rules/construction-doc-check.yaml`）与 `timeoutMs`（默认 `120000`）；规则库 `scan` 段内置 `maxDepth: 6`、`skipDirs` 与 `emptyFileBytes: 0`。完整参数表见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地只读、不打开文件**：仅读取目录结构、相对路径与文件大小，不读取文件内容、不写盘、不联网、不调用模型。
- **存在 ≠ 合格，缺件 ≠ 现场未做**：不判断表格填写是否合格、签章是否完整，也不核对检验批份数是否充足；缺件仅说明归档目录中未匹配到对应路径。
- **扫描范围透明提示**：无权限目录、超出 `maxDepth` 上限或空目录均显式写入 `warnings`。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node.js `^24.22.3 || >=26.13.1` · 纯本地只读目录扫描
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**5,136**（2026-10-23 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-10-23:2026-12-21/dsh-construction-doc-check)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 扩展与进阶

- 可根据地方城建档案馆或企业归档目录规范，复制并定制 `rules/construction-doc-check.yaml`，通过 `rulePackFile` 参数切换规则集。
- 调用时可临时传入 `maxDepth` 覆盖默认递归深度，无需修改 profile 配置。

## FAQ

**Q：零字节文件会被算成“缺件”吗？**
A：不会。插件把“有没有文件”与“文件是否可用”分开报告：零字节文件仍计入该类别已存在，同时由 `CD-041` 单独提示“有但用不了”。

**Q：会打开我的 PDF、Word 或 CAD 图纸读取正文吗？**
A：不会，本工具刻意只读取相对路径、文件名与文件字节数，既保护机密又保证扫描速度。

**Q：哪些目录会被自动跳过？**
A：默认跳过 `.git`、`node_modules`、`__MACOSX`、`临时`、`废稿`、`旧版备份`（可在规则库 `scan.skipDirs` 中调整）。

## 生态与互操作

- 为已弃用插件 [dsh-settlement-docs](https://github.com/PerryLink/dsh-settlement-docs) 的推荐替代方案；可与 [dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)、[dsh-progress-payment](https://github.com/PerryLink/dsh-progress-payment) 配合覆盖施工到竣工归档流程。
- 浏览全部 99 个 PerryLink 插件请见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

`pnpm run check` 将依次执行 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`。

本仓库采用 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
