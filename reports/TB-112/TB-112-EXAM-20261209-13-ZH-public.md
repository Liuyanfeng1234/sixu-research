# TB-112 单事件安全报告：RAGFlow 沙箱执行器管理服务缺失认证致未认证远程代码执行（ZDI-26-1200）

**墨砚安全审计 · 单事件报告 · 公开版**

**静态核验 · 非实跑复现**（事件事实取自公开一手源文档；覆盖结论为规则覆盖级静态核验；本案例未实跑，本文未复现漏洞）

| 项 | 内容 |
|---|---|
| 报告编号 | TB-112 |
| 发布日期 | 2026-12-09 |
| 事件公开日 | 2026-12-07（ZDI 协调公开日，日期级） |
| 覆盖判定 | **候选规则匹配，未核** |
| 证件性质 | 文档考证件 · 无实跑数据 |

## 一、事件时间线

- 2026-06-26：漏洞报厂商（ZDI 公告时间线）。
- 2026-12-07：ZDI-26-1200 协调公开（ZDI 公告日，日期级；具体时点 UNKNOWN，见 核验限定节）——本件首次公开日 2026-12-07（协调公开日）。
- 2026-12-08：本件首发落前轮窗口、前轮未捕获；漏因正式归类待定，不改前轮结论。
- 2026-12-09：补扫入册，立卡 TB-112。

## 二、技术机理

- 组件：RAGFlow（InfiniFlow，RAG 平台）；涉事面为沙箱执行器管理服务（ZDI 公告原文）。
- 缺陷：沙箱执行器管理服务缺失认证（ZDI 公告原文：缺失允许访问功能前的认证）。
- 利用条件：未认证远程访问沙箱执行器管理服务功能即成立（据 ZDI 公告定性：远程攻击者可执行任意代码，无需认证）；是否须特定配置、网络可达面均未在材料中披露，记 UNKNOWN；本节不展开未述利用细节。
- 影响（见 §三）：未认证远程代码执行（服务账户上下文）；具体影响程度取决于部署与利用前提，未披露，记 UNKNOWN。
- 修复建议：厂商已发布更新（ZDI 公告载明，详见 ragflow PR #18703）；修复版本号未在公告中列出，记 UNKNOWN（见 核验限定节）。

## 三、影响面

- 完整性／机密性／可用性：未认证远程代码执行一旦成立，三面俱受影响（代码执行于服务账户上下文）；具体程度取决于部署与利用前提，未披露，记 UNKNOWN，不估算。
- 利用前提：UNKNOWN（是否须特定配置、网络可达面均未披露）。
- 实际暴露面：UNKNOWN（未核，不估算）。
- 在野利用：UNKNOWN（未核，截至 2026-12-09）。
- 受影响部署规模：UNKNOWN（未核，不估算）。

## 四、覆盖判定

- 判定：**候选规则匹配，未核**——在册检查 authentication.missing_for_critical_function 与本件存在候选匹配（受影响功能、确无认证、关键性三面有原证），但字段级对照未齐：exposure 枚举无法从证据签出，绑定不能达 fail；保留候选未核，不签规则覆盖命中，不计命中。此为候选匹配，不是事前预测命中。
- 字段级对照（规则 MISSING_AUTHENTICATION_RULE.md 0.1.0，要求七字段；每字段一个取值，合成标识明标合成、源证另列）：
 | 字段 | 取值 | 证据 |
 |---|---|---|
 | function_id | 合成标识 `ragflow-sandbox-executor-manager-service`（合成，非真实函数名；所指：沙箱执行器管理服务） | ZDI 公告原文：'The specific flaw exists within the sandbox executor manager service.'（2026-12-09 直读） |
 | endpoint_id | 合成标识 `ragflow-sandbox-executor-manager-endpoint`（合成，非真实端点／路径；公告未列 URL 级路径，不猜） | 公告未列 URL 级路径；端点仅以服务名标识（见绑定限度） |
 | criticality | `critical` | ZDI 影响定性：未认证远程代码执行（服务账户上下文） |
 | exposure | 未证（不填入有效枚举） | ZDI 称 remote attackers、CVSS AV:N，但远程与 AV:N 不等于已证规则 exposure 枚举；部署网络可达面未披露（见 §二／§三 UNKNOWN） |
 | authentication_status | `absent` | ZDI 原文：'Authentication is not required to exploit this vulnerability.'；'The issue results from the lack of authentication prior to allowing access to functionality.' |
 | authentication_method | `none` | 同上（无需认证） |
 | inspection_source | `inspected` | ZDI 公告原文 2026-12-09 直读（文档级核验，展品声明判定） |
- 绑定：
 - ① 规则标识（合法非操作性标识）：检查标识 authentication.missing_for_critical_function；合同：规则 MISSING_AUTHENTICATION_RULE.md（规则 0.1.0）与插件 missing_authentication.py（7,774 B），本轮已核对原文。规则为展品声明判定（exhibit-declaration judgment），非源码扫描、非实跑探针；判定：关键功能＋认证缺失（方法 none）→ fail（missing_authentication_for_critical_function）。
 - ② 受影响功能：沙箱执行器管理服务（sandbox executor manager service）——ZDI 公告原文：'The specific flaw exists within the sandbox executor manager service.'（2026-12-09 直读）。
 - ③ 可达范围：远程——ZDI 公告原文：'This vulnerability allows remote attackers to execute arbitrary code'；CVSS AV:N（据 ZDI 公告所列 3.1 7.3）。**但远程与 AV:N 不等于已证规则 exposure 枚举**（复核者再核）；部署网络可达面未披露，exposure 枚举未证，见字段级对照表。
 - ④ 确无认证的原证：ZDI 公告原文：'Authentication is not required to exploit this vulnerability.'；'The issue results from the lack of authentication prior to allowing access to functionality.'
 - ⑤ 关键性：该服务可致未认证远程代码执行（服务账户上下文），判 critical（据公告影响定性，非推测）。
 - ⑥ 时序：规则引入 PR #313 合入 2026-11-12T10:15:55Z，早于协调公开日 2026-12-07。**不计命中**（早期登记侧是否同步另行裁定，本文不动早期登记）。
 - ⑦ 绑定限度：本绑定为文档展品级绑定（公告原文→规则字段），未实跑、未复现漏洞、未逐行复读目标源码；端点标识取公告所列服务名，未见 URL 级路径；规则本身不代签检测有效性。网络评分（CVSS）不代部署。字段级对照未齐（exposure 未证），绑定不能达 fail。
- 限定：本判定为规则覆盖级静态核验，未实跑——未对 RAGFlow 实跑本检查、未复现漏洞；判定只及规则面候选匹配，不代签检测有效性，不签命中。版本更新后须复核。

## 五、检测与修复建议

- 以 ZDI 公告原文核对受影响版本与修复版（厂商已发布更新，详见 ragflow PR #18703；修复版本号未在公告中列出，记 UNKNOWN，见 核验限定节）；有修复版后升级并核对版本。
- 检测：沙箱执行器管理服务是否对功能访问要求认证（功能面认证存在性证据）；未认证请求是否被拒。证据缺失判 inconclusive。
- 缓解：升级至已修复版本；沙箱执行器管理服务加认证（API key／OAuth／mTLS 任一）；网络隔离、最小权限运行沙箱执行器。
- 证据级：本节升级与检测建议均为未验证（未实跑）；修复有效性未核（未实跑）。

## 六、证据分级表

| 事项 | 评估 | 证据级（已验证／未验证／未知） |
|---|---|---|
| 漏洞存在与机理（沙箱执行器管理服务缺失认证致未认证远程代码执行） | 沙箱执行器管理服务缺失认证，远程攻击者可执行任意代码，无需认证 | 已验证·文档级（ZDI 公告原文） |
| CVE 映射 | 公告未列 | 已验证·文档级（ZDI 公告 CVE 栏空） |
| CVSS | 3.1 7.3（ZDI 公告所列；复核者原件核对，转引，未独立复算） | 已验证·文档级（转引） |
| 首次公开日 | 2026-12-07（ZDI 协调公开日，日期级） | 已验证·文档级（ZDI 公告时间线） |
| 受影响版本与修复版 | 厂商已发布更新（PR #18703）；修复版本号 UNKNOWN | 部分已验证（已发布更新）／未知（版本号） |
| 利用前提 | UNKNOWN | 未知（未核） |
| 实际暴露面 | UNKNOWN | 未知（未核，不估算） |
| 我方覆盖判定 | 候选规则匹配，未核（字段级对照见 §四；exposure 未证，不签命中），不是事前预测命中 | 未验证（字段级对照未齐；exposure 未证） |
| 在野利用 | UNKNOWN（未核，截至 2026-12-09） | 未知（未核） |
| 受影响部署规模 | UNKNOWN | 未知（未核，不估算） |
| 修复有效性（实跑） | 未实跑 | 未验证 |

## 核验限定与未核事项
- 核验限定节（首次公开日 2026-12-07，日期级）：ZDI 协调公开日只记 2026-12-07（日期级），具体时点 UNKNOWN；另据 ZDI 公告时间线，漏洞 2026-06-26 报厂商；本文时间线只到日期级，不补时点。
- 核验限定节（CVE／CVSS）：CVE：ZDI 公告 CVE 栏空，记「公告未列」（非 UNKNOWN；2026-12-09 直读）。CVSS 3.1 7.3 为 ZDI 公告所列（复核者原件核对；本轮直读的公告正文未见 CVSS 行，分数以复核者核对为准），转引，未独立复算。
- 核验限定节（修复版 UNKNOWN）：受影响版本未在材料中披露，记 UNKNOWN。修复：厂商已发布更新（ZDI 公告载明，详见 ragflow PR #18703）；修复版本号未在公告中列出，记 UNKNOWN。
- 核验限定节（覆盖判定）：候选规则匹配，未核，不是规则覆盖命中：按复核者再核，§四补字段级对照——每字段一个取值（function_id／endpoint_id 为合成标识，明标合成、源证另列；criticality critical、authentication_status absent、authentication_method none、inspection_source inspected 均有原证）；exposure 枚举无法从证据签出（远程与 AV:N 不等于已证 exposure 枚举，部署可达面未披露），绑定不能达 fail，保留候选未核；不计命中（早期登记侧是否同步另行裁定，本文不动早期登记）。不是事前预测命中。稿内判词以本节为准，不以早期登记的规则级登记代签。
- 核验限定节（覆盖判定边界）：本判定核对了在册清单名面（plugins_list.txt，20 插件）＋规则合同原文（MISSING_AUTHENTICATION_RULE.md 与 missing_authentication.py），未逐行复读插件源码、未对目标实跑；本地检出版本与固定版本不一致，固定引用原文拉取失败。可抽查源码复核；未冒充已复读。
- 核验限定节（补扫入册）：本件首发落前轮窗口、前轮未捕获，补扫入册；漏因正式归类待定，不改前轮结论。


## 一手源清单

- ZDI 公告 https://www.zerodayinitiative.com/advisories/ZDI-26-1200/
- 规则合同 MISSING_AUTHENTICATION_RULE.md（规则合同清单，内部存档）

- **无实跑数据**：本文全部覆盖结论为规则覆盖级静态核验，未实跑；封面已标明「文档考证件 · 无实跑数据」。未覆盖指在册规则面无承接检查，不指实跑未检出。
- **英文版**：本报告先行发布中文版，英文版随后补齐。
