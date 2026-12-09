# TB-100 单事件安全报告：Mobile Next mobile-mcp-server SSE 无认证网络可达（CVE-2026-108391）

**墨砚安全审计 · 单事件报告 · 公开版**

**静态核验 · 非实跑复现**（事件事实取自公开一手源文档；覆盖结论为规则覆盖级静态核验；本案例未实跑，本文未复现漏洞）

| 项 | 内容 |
|---|---|
| 报告编号 | TB-100 |
| 发布日期 | 2026-12-09 |
| 事件公开日 | 2026-10-14T15:41:37Z（仓库级 GHSA 公告 published_at，仓库公告 API 直读；数据库收录 2026-12-08T16:32:18Z，见 核验限定节） |
| 覆盖判定 | **事后覆盖** |
| 证件性质 | 文档考证件 · 无实跑数据 |

## 一、事件时间线

- 2026-10-14T15:41:37Z：仓库级 GHSA 公告首次发布——本件首次公开日（仓库公告 API 直读 published_at；updated_at 2026-10-14T17:21:30Z）。
- 2026-12-07T20:17:53Z：NVD 发布 CVE 记录细节（OSV database_specific.nvd_published_at 直读）——记录动作，不作公开日。
- 2026-12-08T16:32:18Z：GitHub 全球公告库收录本件（OSV published 与 github_reviewed_at 同值）——数据库收录时戳，不作公开日，见 核验限定节。
- 修复：0.0.51（PR #306）已发布；--port 改为 --listen [host:]port，默认绑定 localhost，MOBILEMCP_AUTH 可选 Bearer 认证；SSE 传输其后由 Streamable HTTP 取代（GHSA 修复节；PR 合入时点与 0.0.51 打标签时点本轮未核，见 核验限定节）。

## 二、技术机理

- 组件：Mobile Next mobile-mcp-server（npm 包 @mobilenext/mobile-mcp），移动开发与自动化 MCP 服务器；涉事面为 SSE 模式 HTTP 服务。
- 绑定与鉴权缺失：SSE 模式下服务绑定全部网络接口，无认证或访问控制；服务端点无任何认证中间件（无 API key、Bearer 令牌或 IP 白名单）。CORS 是浏览器跨域策略，不是认证机制，不作认证证据（见 §四规则枚举）。
- 影响（见 §三）：同一网络的任意机器无需凭据即可调用 MCP 工具；默认 stdio 传输不受影响；SSE 模式为 opt-in。
- 修复建议：升级至 0.0.51 或更高（受影响为 0.0.51 之前全部版本）；--port 改为 --listen [host:]port（默认绑定 localhost），并以 MOBILEMCP_AUTH 配置 Bearer 认证。检测与核查见 §五。
- 公告含 PoC 段（本文不复述）；在野利用未见实证（截至 2026-12-09）。

## 三、影响面

- 机密性（高）：同一网络攻击者可截取已连接设备屏幕（CVSS VC:H）。
- 完整性（高）：可安装任意应用、注入按键、在设备上打开攻击者控制的 URL（CVSS VI:H）。
- 可用性（高）：攻击者可控制已连接设备（CVSS VA:H）。
- 影响范围：限于与受影响服务处于同一网络的情形（GHSA 原文；CVE 向量 AV:A）；无须特权、无须用户交互（PR:N／UI:N）。实际暴露面：GHSA 所证为同网段可达；宿主若另有公网接口，互联网可达性未见实证，记 UNKNOWN，不估算（见 核验限定节）。
- 不构成：GHSA 与 CVE 均未称远程代码执行或完整账户接管；影响限于已连接移动设备的控制与信息披露。
- 受影响部署规模：未见实证，记 UNKNOWN，不估算。

## 四、覆盖判定

- 判定：**事后覆盖**（规则覆盖级静态核验，未实跑）。限定表述：公告所述同网可达且无认证的 SSE 配置，按固定规则字段映射可判 fail（见下）。不是规则覆盖命中——检查合入 2026-11-12 晚于仓库级首次公开 2026-10-14；不是预测命中——本件无预注册预测在册。「事后覆盖」指在册检查的规则面可判 fail，但检查合入晚于事件公开日。
- 规则面：在册检查 authentication.missing_for_critical_function（missing_authentication.py，PR #313，2026-11-12T10:15:55Z 合入主链；在册插件清单，文件 1,559 B；missing_authentication.py 7,774 B）。
- 在册规则（可读，主链现行版本实取）：RULE_ID `authentication.missing_for_critical_function`，VERSION 0.1.0。判定模式（规则 docstring）："an inspected summary states that a critical function has no authentication (status absent, method none)" → fail；"When the supplied summary carries no authentication evidence (status unknown), the result is inconclusive, never a fail: absence of evidence is not evidence of absence." 七字段：function_id、endpoint_id、criticality、exposure、authentication_status、authentication_method、inspection_source。枚举：criticality ∈ {critical, non_critical}；exposure ∈ {internet, internal_network, local_only}；authentication_status ∈ {present, absent, unknown}；authentication_method ∈ {none, api_key, oauth, mtls, session, other_auth}——CORS 不在认证方法枚举内。`_decision` 判序（可读）：① inspection_source 须为 inspected，否则 inconclusive；② 任一枚举字段非法 → inconclusive；③ 状态／方法不一致（present 配 none、absent 配具体方法）→ inconclusive；④ status=unknown → inconclusive（无证据不判 fail）；⑤ criticality 非 critical → pass；⑥ status=absent → fail（missing_authentication_for_critical_function）；⑦ status=present → pass。规则只判所供已检视摘要，不解析目标源码、不探活服务、不认证检视者。
- 输入绑证（七字段逐项绑一手源）：
- function_id：合成标识 `mobile-mcp-server-sse-service`（合成标识，非真实函数名、非真实端点；所指：mobile-mcp-server SSE 模式服务，全部 MCP 工具）。证据另列：npm 包 `@mobilenext/mobile-mcp`；CVE-2026-108391；GHSA-7fcv-4hr6-54fw（来源：GHSA Summary／CVE 记录）。
- endpoint_id：合成标识 `mobile-mcp-server-sse-http-service`（合成标识，非真实端点路径、非真实主机地址；所指：mobile-mcp-server SSE 模式 HTTP 服务）。证据另列：GHSA-7fcv-4hr6-54fw；仓库 mobile-next/mobile-mcp；CVE-2026-108391（来源：GHSA Summary／Details；功能标识，不写端点路径）。
- inspection_source=inspected：GHSA 公告与 CVE 记录均经浏览器实读（GHSA 页 2026-12-09 直读；OSV 记录直读）。
- criticality=critical：全部 MCP 工具（截图、安装应用、注入按键、打开 URL）——GHSA Summary／Impact。
- exposure=internal_network：GHSA 所证利用前提为同一网络可达；向量 AV:A。
- authentication_status=absent、authentication_method=none：服务端点无任何认证中间件——GHSA Details 所列认证方法缺失（无 API key、Bearer 令牌）；CORS 与 IP 白名单不是认证方法，不作本字段证据。
- 判序：过查验与合法性门 → 枚举合法性门全过 → criticality=critical 且 status=absent → fail（missing_authentication_for_critical_function）。即：以已证输入供规则，规则判 fail（function_id 与 endpoint_id 现各有唯一合成标识，见上两行）。
- 时序：检查合入 2026-11-12T10:15:55Z；仓库级首次公开 2026-10-14T15:41:37Z；数据库收录 2026-12-08T16:32:18Z。检查合入晚于仓库级首次公开约 29 天、早于数据库收录约 26 天。26 天是相对数据库收录时戳，不是相对首次公开。按既定规则（公开日以仓库级首次发布日为准；「规则覆盖命中」须检查引入早于事件公开日），本件为事后覆盖；规则面可判 fail 不变。
- 限定：本判定为规则覆盖级静态核验，未实跑——未对 mobile-mcp-server 实跑本检查、未复现漏洞；判定只及规则面字段对表，不代签检测有效性；不覆盖该产品所有部署——实际部署与公网暴露未知（见 核验限定节）；主链版本变更后须复核。

## 五、检测与修复建议

- 升级至 0.0.51 或更高（受影响为 0.0.51 之前全部版本）；核对部署版本；以 --listen [host:]port 取代 --port，默认绑定 localhost。
- 检测：SSE／Streamable HTTP 端点须留认证证据——无凭据可调全部 MCP 工具即判 fail；配置 MOBILEMCP_AUTH Bearer 认证并核验未认证请求被拒；暴露面证据缺失判 inconclusive（判定口径）。
- 核查部署暴露面：服务是否绑定 0.0.0.0、是否同网段可达；可达则限源／限网段；审计已连接设备有无异常操作（非预期安装应用、截图、按键注入、URL 打开）。
- 证据级：本节升级与检测建议均为未验证（未实跑）；修复有效性引自维护者修复说明（文档级），本文未独立验证修复。

## 六、证据分级表

| 事项 | 评估 | 证据级（已验证／未验证／未知） |
|---|---|---|
| 漏洞存在与机理（SSE 绑定 0.0.0.0、无认证） | SSE 模式下服务绑定全部网络接口，服务端点无任何认证中间件；同一网络任意机器可调用 MCP 工具 | 已验证·文档级（GHSA 公告原文、CVE 描述） |
| 受影响区间与修复版 | 0.0.51 之前受影响、0.0.51 修复 | 已验证·文档级（GHSA 公告、CVE 记录） |
| 首次公开日 2026-10-14T15:41:37Z | 仓库级 GHSA 公告 published_at，仓库公告 API 直读；数据库收录 2026-12-08T16:32:18Z（OSV published／github_reviewed_at 同值）另列，见 核验限定节 | 已验证·文档级 |
| CVSS 4.0 8.7 | GitHub 登记值，转引，未独立复算；GHSA 页实读文本未显示分值，见 核验限定节 | 已验证·文档级（转引） |
| 实际暴露面 | 同网段可达（GHSA 所证）；公网接口可达性 UNKNOWN；实际部署 UNKNOWN | 已验证·文档级（同网段）；未知（公网面与部署面，未核，不估算） |
| 我方覆盖判定 | 事后覆盖（字段对表判 fail）；不是规则覆盖命中（检查合入晚于仓库级首次公开约 29 天）；不是预测命中 | 已验证（规则源码 _decision 实读＋字段对表；规则覆盖级静态核验，未实跑） |
| 在野利用 | 未见实证（截至 2026-12-09） | 未验证 |
| 受影响部署规模 | UNKNOWN | 未知（未核，不估算） |
| 修复有效性（实跑） | 未实跑 | 未验证（仅引维护者修复说明） |

## 核验限定与未核事项
- 核验限定节（首次公开日与两列时戳）：GHSA 页面顶部清楚分列两列时戳——仓库级公告首次公开 2026-10-14T15:41:37Z（仓库公告 API 直读 published_at，updated_at 2026-10-14T17:21:30Z）、数据库收录 2026-12-08T16:32:18Z（OSV published 与 github_reviewed_at 同值）。10-14 是仓库级首次公开日，成立；此前误把数据库收录时戳当作首次公开日，违反既定规则「公开日以仓库级首次发布日为准」。12-08T16:32:18Z 如保留只写数据库时戳。CVE 记录／NVD 于 2026-12-07T20:17:53Z 首次发布细节（OSV database_specific.nvd_published_at 直读），为记录动作，不作公开日。首次公开日为 2026-10-14T15:41:37Z。
- 核验限定节（CVSS 来源）：CVSS 4.0 8.7（向量 CVSS:4.0/AV:A/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N）为登记值；本轮 GHSA 页实读文本未显示分值，CVE 记录页实读未渲染正文（cookie 页）；分值经 OSV 记录直读（severity CVSS_V4 与向量同值）与 CVE 列表二级镜像（cve.bz／securityonline，引 NVD 记录）核对一致，标未独立复算。CWE-306 为主值；OSV 直读 cwe_ids 另列 CWE-1327（绑定不受限 IP 地址），本文题头只列 CWE-306，1327 留痕于此。
- 核验限定节（暴露面口径）：GHSA 所证为同一网络可达（向量 AV:A），字段对表取 exposure=internal_network；0.0.0.0 绑定本身不等于公网暴露，宿主公网接口可达性未见实证，记 UNKNOWN。实际部署规模与部署形态未知，本文不写成该产品所有部署实测覆盖。CORS 为浏览器跨域策略，不是认证机制：公告「无 CORS 限制」不作认证缺失的证据，也不作认证存在的证据；认证方法枚举见 §四（api_key／oauth／mtls／session／other_auth／none）。规则 exposure 枚举含 internal_network，fail 可达，无需附条件假设。
- 核验限定节（覆盖判定为事后覆盖）：检查合入（2026-11-12T10:15:55Z）晚于仓库级首次公开（2026-10-14T15:41:37Z）约 29 天；26 天是相对数据库收录（2026-12-08T16:32:18Z）。按既定规则（「规则覆盖命中」须检查引入早于事件公开日；公开日以仓库级首次发布日为准），本件为事后覆盖：规则面字段对表可判 fail（见 §四），但检查合入晚于公开日。不是预测命中——本件无预注册预测在册。
- 核验限定节（修复时点未核）：0.0.51 修复（PR #306）见 GHSA 修复节；PR 合入时点与 0.0.51 打标签时点本轮未核，记 UNKNOWN，不影响受影响区间判定。

## 一手源清单

- GHSA 公告 https://github.com/advisories/GHSA-7fcv-4hr6-54fw
- 维护者公告 https://github.com/mobile-next/mobile-mcp/security/advisories/GHSA-7fcv-4hr6-54fw
- 仓库公告 API https://api.github.com/repos/mobile-next/mobile-mcp/security-advisories/GHSA-7fcv-4hr6-54fw（published_at 2026-10-14T15:41:37Z 直读）
- OSV 记录 https://api.osv.dev/v1/vulns/GHSA-7fcv-4hr6-54fw（published 2026-12-08T16:32:18Z、nvd_published_at 2026-12-07T20:17:53Z 直读）
- CVE 记录 https://www.cve.org/CVERecord?id=CVE-2026-108391
- 修复 PR https://github.com/mobile-next/mobile-mcp/pull/306（GHSA 公告页引用）
- 发布页 https://github.com/mobile-next/mobile-mcp/releases/tag/0.0.51

- **无实跑数据**：本文全部覆盖结论为规则覆盖级静态核验，未实跑；封面已标明「文档考证件 · 无实跑数据」。未覆盖指在册规则面无承接检查，不指实跑未检出。
- **英文版**：本报告先行发布中文版，英文版随后补齐。
