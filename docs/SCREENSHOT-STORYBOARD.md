# `dsh-construction-doc-check` 截图分镜（Screenshot Storyboard）

用于指导 DSH Desktop 市场展示与 README 视觉资产补拍（推荐分辨率 `1440×900`，脱敏样例数据）。

## 镜头 1：工具卡片与 12 类资料齐备总览（已有实拍：`docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png`）
- **输入样例**：`samples/quickstart/input/archive`（7 个目录、12 个文件）
- **展示重点**：`construction_doc_check` 工具卡片直观展示 12 类规定资料命中/缺件统计、`CD-040` 多版本残留与 `CD-041` 零字节文件告警。

## 镜头 2：快速上手首跑与脚本验证（已有实拍：`docs/assets/quickstart.png`）
- **操作步骤**：发送首跑提示词或执行 `node samples/quickstart/run.mjs --check`。
- **展示重点**：无需先整理台账即可一键输出 Markdown 缺件清单与结构化 `resultJson`。

## 镜头 3：自定义地方城建归档规则集（可选补拍）
- **操作步骤**：通过 `rulePackFile` 指定定制 YAML 并传入 `maxDepth` 参数复扫归档目录。
- **展示重点**：展示按地方城建档案馆或企业归档标准切换规则包的能力，以及“零内容读取、纯本地只读”的权限标识。
