# 真实使用场景：归档里少了一份竣工报告

> **合成样例，不是客户归档。** 仓库自带 `samples/quickstart/input/archive/` 是测试用合成资料集（文件名与目录是演示用途），不含真实工程文件或客户资料。
>
> 2026-12-19 在仓库 `0.1.15` 上实跑（Node `v24.22.3`）。社区插件，与 DeepSeek 官方无关。

## 场景

工程资料员把竣工资料归档目录交给插件，想知道：规则库声明的资料类别里，哪些**按目录与文件名找不到**。工具只按文件名匹配，不打开文件、不判断内容、不判断份数；「缺件」只表示归档无法证明，不等于现场没做。

## 输入

自带合成归档（扫描到 7 个目录、12 个文件；含归档根目录）：

```text
samples/quickstart/input/archive/
├── 危大工程/       模板工程专项施工方案.docx、模板工程验收记录.docx
├── 安全管理/       生产安全事故应急预案.docx
├── 施工记录/       主体结构分部工程验收记录.docx、施工日志.docx、检验批质量验收记录.xlsx、隐蔽工程验收记录.docx
├── 施工试验/       钢筋复试报告.pdf
├── 监理资料/       监理日志.pdf
├── 竣工验收/       单位工程质量竣工验收记录.docx、工程质量保修书.docx、竣工报告.docx
```

为演示「缺件」检测，本次把归档复制到临时目录，并删除了 `竣工验收/竣工报告.docx`（11 个文件）。仓库里的样例本身没有被修改。

## 运行

基线（自带样例，缺件 0）：

```sh
node samples/quickstart/run.mjs --check
# 实跑输出：
# construction_doc_check: quickstart OK — output matches expected/result.json
#
# 摘要：
# construction_doc_check: 12 present, 0 missing — 0 error, 0 warn, 0 info (12 files, 7 dirs)
```

缺件场景（临时副本，删掉竣工报告）：

```sh
TMP_ARCHIVE="$(mktemp -d /tmp/construction-archive-XXXXXX)"
cp -r samples/quickstart/input/archive/. "$TMP_ARCHIVE/"
rm "$TMP_ARCHIVE/竣工验收/竣工报告.docx"

node --input-type=module -e '
import * as plugin from "./lib/index.mjs";
const registered = [];
plugin.apply({ tools: { register: (t) => { registered.push(t); return () => {}; } } }, plugin.Config({}));
const tool = registered.find((t) => t.name === plugin.TOOL_NAME);
const result = await tool.execute({ dir: process.argv[1] }, { signal: new AbortController().signal });
console.log(JSON.stringify({ tool: tool.name, packVersion: result.packVersion, summary: result.summary, missingCategories: result.missingCategories }, null, 2));
' "$TMP_ARCHIVE"
```

2026-12-19 实跑输出：

```json
{
  "tool": "construction_doc_check",
  "packVersion": "2026.1",
  "summary": {
    "present": 11,
    "missing": 1,
    "errors": 1,
    "warnings": 0,
    "infos": 0,
    "dirsScanned": 7,
    "filesScanned": 11
  },
  "missingCategories": [
    "CD-002 应有工程竣工报告"
  ]
}
```

报告正文（节选）：

```text
# 施工资料完整性核查

- 检查对象：<临时归档目录>
- 规则库版本：2026.1
- 扫描结果：7 个目录、11 个文件
- 结果统计：缺件 1 类 · 错误 1 · 提示 0 · 参考 0

## 缺件清单

- **[错误] CD-002**（竣工验收）归档中没有找到「应有工程竣工报告」这一类文件（按目录与文件名匹配：竣工报告）
  - 依据：《《建设工程质量管理条例》》国务院令第279号 第十六条：建设单位收到建设工程竣工报告后，应当组织设计、施工、工程监理等有关单位进行竣工验收。
```

## 验证

- 基线：`node samples/quickstart/run.mjs --check` 与 `samples/quickstart/expected/result.json` 一致（实跑返回 `quickstart OK`）。
- 缺件：`present` 从 12 降到 11、`missing` 从 0 变成 1，`missingCategories` 指向 CD-002；只按文件名匹配，删除一个文件正好命中一类。
- `pnpm test`（2026-12-19）：`2` 个测试文件、`24` 个测试全部通过。
- 规则库版本 `2026.1` 随包发布；规则来源见 `rules/` 与 README 的「规则来源」节。

## 限制

- 只按目录与文件名匹配，**不打开文件内容**，不做 OCR；内容是空的、写错的，工具不会知道。
- 只判断「有没有」，**不判断份数够不够**；缺件不等于未做，只说明该归档无法证明。
- 只覆盖规则库声明的资料类别；读不了的目录、超过深度上限、空目录进入 `warnings`，不会静默通过。
- 只接受一个资料目录路径；不联网、不调模型、不上传材料、不发送遥测、不修改原始归档。
