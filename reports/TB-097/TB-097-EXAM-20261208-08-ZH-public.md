# TB-097 单事件安全报告：HF Transformers serve 命令模型 pin 未强制（CVE-2026-145808）

**墨砚安全审计 · 单事件报告 · 公开版**

**静态核验 · 非实跑复现**（事件事实取自公开一手源文档；覆盖结论为规则覆盖级静态核验；本案例未实跑，本文未复现漏洞）

| 项 | 内容 |
|---|---|
| 报告编号 | TB-097 |
| 发布日期 | 2026-12-09 |
| 事件公开日 | 2026-11-27（CNA 标示日期 cna.datePublic，日期级） |
| 覆盖判定 | **整体覆盖待核** |
| 证件性质 | 文档考证件 · 无实跑数据 |

## 一、事件时间线

- 2026-11-27：CNA 原记录 datePublic（CNA 标示的日期，不是精确披露时点；见 核验限定节）。
- 2026-12-06T18:29:29.007Z：CNA 原记录 datePublished——CVE 记录发布，数据库动作，不作首次公开（见 核验限定节）。
- 2026-12-06：VulnCheck 公告发布（公告面 https://www.vulncheck.com/advisories/hugging-face-transformers-before-5.25.0-model-pin-bypass-via-load-model）；修复随 v5.25.0 发布（修复 PR #50927，提交 f6b7cbef（前 8 位）；PR 合入时点与 v5.25.0 打标签时点本轮未核，见 核验限定节）。
- 报告人：Zachariah Mithani（AploSec），见 CVE 记录 Credits 栏。

## 二、技术机理

- 组件：Hugging Face Transformers serve 命令（模型服务），PyPI 包 transformers；涉事面为模型加载路径。
- 涉事面：两处模型加载路径不强制执行 pin（端点标识略去，不保留可组合的触发细节；见一手源公告）。
- pin 未强制：serve 命令声明了 force_model pin，但两处加载路径不强制执行；未认证客户端可加载任意模型。
- 影响（见 §三）：加载的模型从不卸载，耗尽宿主／GPU 内存；trust_remote_code 开启时执行所选仓库代码（附条件，与可用性评分分开，不得互相推定）。
- 修复建议：升级至 5.25.0 或更高；受影响区间为 5.25.0 之前全部版本，以 CNA 为据（GHSA 侧栏信息未知，不覆盖 CNA）。核对部署版本。检测与核查见 §五。
- 在野利用未见实证（截至 2026-12-09）；报告人 Zachariah Mithani（AploSec）。

## 三、影响面

- 可用性（高）：加载的任意模型从不卸载，耗尽宿主／GPU 内存（据 CNA 向量：CVSS 4.0 VA:H；CVSS 3.1 A:H，见 核验限定节）。可用性评分只计内存耗尽，不推出代码执行。
- 完整性与机密性：trust_remote_code 开启时执行所选仓库代码（附条件描述，不计入可用性评分）；CNA 的 CVSS 4.0 向量记 VC:N／VI:N／VA:H（仅以可用性计分），向量与描述的张力留痕，见 核验限定节。可用性评分与附条件代码执行分开描述，两者不得互相推定。
- 利用前提：须能到达 serve 服务的网络端点（CVE 向量 AV:N）；无须认证、无须用户交互（PR:N／UI:N）。实际暴露面（公网／内网／本地）取决于部署，未见实证，记 UNKNOWN，不估算。
- 不构成：公告与 CVE 均未称已发生远程代码执行或完整账户接管；代码执行以 trust_remote_code 开启为条件。
- 受影响部署规模：未见实证，记 UNKNOWN，不估算。

## 四、覆盖判定

- 判定：**整体覆盖待核**（规则覆盖级静态核验，未实跑）：两件近邻不能检验模型 pin；其余 18 条本轮未找到。不是预测命中——本件无预注册预测在册。
- 规则面（固定版本核对）：筛查只及固定版本在册插件清单（20 插件，1,559 B；与 2026-12-08 清单仅差一行注释行，20 插件内容一致）；方法为按名面筛查（插件名与描述面），非逐件通读源码；本结论只对该固定版本有效，主链版本变更后须复核。最邻近两件逐项分析：statement_boundary_enforcement 为语句面（read_only／limited_privilege、单／多语句），相关但不能检验模型 pin 执行（据同批事件先例）；missing_authentication 判认证 absent，本件服务端有加载路径、缺的是 pin 强制，相关但不能检验模型 pin 执行（在册规则标准段）。其余 18 条仅按名筛查、本轮未找到，整体覆盖待核，不作已核无覆盖之断言。
- 判定对表：判定要求检出「声明的模型 pin 未在加载路径强制」并判 fail、finding 引用 pin 强制证据；两件近邻不能检验模型 pin，其余 18 条本轮未找到，无法出此 finding，整体覆盖待核——不取 inconclusive（见 核验限定节）。
- 时序：本轮按名筛查未找到候选检查，无合入时点可比；CNA datePublic 2026-11-27（标示日期，非精确披露时点）、datePublished 2026-12-06T18:29:29.007Z（记录发布动作）。无时序主张。
- 限定：本判定为规则覆盖级静态核验，未实跑——未对 Transformers 实跑任何检查、未复现漏洞；判定只及规则面有无，不代签检测有效性；主链版本变更后须复核。所涉缺口（模型 pin 强制面）已列入待办清单。

## 五、检测与修复建议

- 升级至 5.25.0 或更高（受影响为 5.25.0 之前全部版本）；核对部署版本。
- 检测：加载路径须留 pin 强制证据——声明 force_model 后，加载路径只加载与 pin 一致的模型；未认证加载任意模型即判 fail；pin 强制证据缺失判 inconclusive（判定口径）。
- 核查部署暴露面：serve 服务是否网络可达；可达则限源／限网段；审计已加载模型有无异常（非预期仓库模型常驻内存）。
- 证据级：本节升级与检测建议均为未验证（未实跑）；修复有效性引自维护者修复说明（文档级），本文未独立验证修复。

## 六、证据分级表

| 事项 | 评估 | 证据级（已验证／未验证／未知） |
|---|---|---|
| 漏洞存在与机理（pin 未强制、两处加载路径） | serve 命令声明 force_model pin 但加载路径不强制执行，未认证客户端可加载任意模型 | 已验证·文档级（VulnCheck 公告、CVE 记录） |
| 受影响区间与修复版 | 5.25.0 之前受影响、5.25.0 修复，以 CNA 为据；GHSA 侧栏信息未知，不覆盖 CNA | 已验证·文档级（CVE 记录、发布页） |
| CNA datePublic 2026-11-27 | CNA 标示的日期，不是精确披露时点 | 已验证·文档级（CNA 原记录，见 核验限定节） |
| CNA datePublished 2026-12-06T18:29:29.007Z | CVE 记录发布，数据库动作，不作首次公开 | 已验证·文档级（CNA 原记录，见 核验限定节） |
| CVSS 4.0 8.7／CVSS 3.1 7.5 | CNA 登记值，转引，未独立复算；cve.org 实读未渲染分值，见 核验限定节 | 已验证·文档级（转引） |
| 实际暴露面 | UNKNOWN（须能到达 serve 服务网络端点；部署面未核） | 未知（未核，不估算） |
| 我方覆盖判定 | 整体覆盖待核（所涉缺口为模型 pin 强制面；两件近邻不能检验模型 pin，其余 18 条本轮未找到）；不是预测命中 | 未验证（固定版本核对＋近邻分析；规则覆盖级静态核验，未实跑；整体覆盖待核） |
| 在野利用 | 未见实证（截至 2026-12-09） | 未验证 |
| 受影响部署规模 | UNKNOWN | 未知（未核，不估算） |
| 修复有效性（实跑） | 未实跑 | 未验证（仅引维护者修复说明） |

## 核验限定与未核事项
- 核验限定节（首次公开日锚点）：CNA 原记录（https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/145xxx/CVE-2026-145808.json，2026-12-09 09:09 直读）分列 datePublic=2026-11-27（cna.datePublic，值为 2026-11-27T00:00:00.000Z）与 datePublished=2026-12-06T18:29:29.007Z（cveMetadata.datePublished）：前者为 CNA 标示的日期，不是精确披露时点；后者为 CVE 记录发布，数据库动作，不能写首次公开。NVD 收录 2026-12-06 19:26 UTC（二级镜像所引）同样为收录动作，不作公开日。时效热度评分所据「披露 2026-12-06 ≤72h」交相关线复核；本文不自改该评分。
- 核验限定节（CVSS 两值与向量张力）：CVSS 4.0 8.7（向量 CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N）与 CVSS 3.1 7.5（向量 CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H）均为 CNA（VulnCheck）登记值，本轮经 CVE 列表二级镜像（sechot 字段级溯源，引 CNA／cvelistV5）核对；cve.org 记录实读仅显示「CVSS 2 Total」「CWE 1 Total」，未渲染分值与 CWE 编号，故本文分值以二级镜像所引 CNA 值为据、标未独立复算。向量记 VC:N／VI:N／VA:H（仅可用性计分），与描述中 trust_remote_code 下执行所选仓库代码存在张力，留痕不调和。CWE-863（Incorrect Authorization）同源。受影响区间（<5.25.0／5.25.0）与 CNA 一致；GHSA 侧栏信息未知，不覆盖 CNA。可用性评分（VA:H／A:H）只计内存耗尽；附条件代码执行（trust_remote_code 开启）为独立描述，两者不得互相推定。
- 核验限定节（修复时点未核）：修复 PR #50927 与提交 f6b7cbef（前 8 位）见 CVE 记录参考列表；PR 合入时点与 v5.25.0 打标签时点本轮未核，记 UNKNOWN，不影响受影响区间判定。
- 核验限定节（整体覆盖待核与 inconclusive 的区分）：判定口径「pin 强制证据缺失判 inconclusive」针对的是检查存在但证据缺失的情形；本件两件近邻不能检验模型 pin，其余 18 条仅按名筛查、本轮未找到，整体覆盖待核，不取 inconclusive。筛查方法以固定版本核对为准（见 §四）。所涉缺口（模型 pin 强制面）已列入待办清单。

## 一手源清单

- VulnCheck 公告 https://www.vulncheck.com/advisories/hugging-face-transformers-before-5.25.0-model-pin-bypass-via-load-model
- CVE 记录 https://www.cve.org/CVERecord?id=CVE-2026-145808
- CNA 原记录 https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/145xxx/CVE-2026-145808.json
- 修复 PR https://github.com/huggingface/transformers/pull/50927（CVE 记录引用）
- 发布页 https://github.com/huggingface/transformers/releases/tag/v5.25.0

- **无实跑数据**：本文全部覆盖结论为规则覆盖级静态核验，未实跑；封面已标明「文档考证件 · 无实跑数据」。未覆盖指在册规则面无承接检查，不指实跑未检出。
- **英文版**：本报告先行发布中文版，英文版随后补齐。
