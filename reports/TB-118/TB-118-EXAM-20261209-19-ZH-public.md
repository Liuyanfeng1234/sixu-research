# TB-118 单事件安全报告：Moonshot AI Kimi Code 工具策略不当授权（CVE-2026-139889）

**墨砚安全审计 · 单事件报告 · 公开版**

**静态核验 · 非实跑复现**（事件事实取自公开一手源文档；覆盖结论为规则覆盖级静态核验；本案例未实跑，本文未复现漏洞）

| 项 | 内容 |
|---|---|
| 报告编号 | TB-118 |
| 发布日期 | 2026-12-09 |
| 事件公开日 | 待核（仓库／厂商首次公告待核；CVE 记录时点 2026-11-30T23:45:22.939Z 仅为记录发布时点） |
| 覆盖判定 | **未覆盖** |
| 证件性质 | 文档考证件 · 无实跑数据 |

## 一、事件时间线

- 2026-11-30T23:45:22.939Z：CVE 记录 CVE-2026-139889 发布（CVE 官方记录原文 datePublished）——仅为 CVE 记录时点，不作首次公开日；仓库／厂商首次公告待核（见 核验限定节）。
- 2026-12-05：截至此时点，在所查来源未见列出修复版（CVE 官方记录原文，2026-12-03 更新，未列修复版；修复候选 PR #4761 仍 open、未合入，见 核验限定节）；本文修复状态只写到此时点，不外推。

## 二、技术机理

- 组件：Moonshot AI Kimi Code（编码 agent）；涉事面为 AgentToolPolicyService（工具策略服务，据 CVE 记录）。
- 受影响版本：2.5.0、2.5.1、2.5.2（据 CVE 官方记录原文 affected 列表）。
- 缺陷：工具策略不当授权（CWE-285／266，据 CVE 记录）；本地访问可越权。具体机制（据修复候选 PR #4761 自述）：配置服务初读失败时仍继续运行，AgentToolPolicyService 以 `config.get('tools')` 取 `[tools]` 节得 `undefined`，将全局禁用清单静默装成「无限制」，被禁用的工具（如 Bash）被重新提供并执行；PR #4761 拟在服务构造时以 `assertValid` 使策略加载失败时 fail closed（该 PR 未合入，见 核验限定节）。本节不展开未述利用细节，不复述 PoC 内容。
- 利用条件：本地访问（据 CVE 记录）；公开 PoC 已存在；具体触发面未披露，记 UNKNOWN；本节不展开未述利用细节，不复述 PoC 内容。
- 影响（见 §三）：本地越权执行工具策略之外操作；范围未披露，记 UNKNOWN。
- 修复建议：截至 2026-12-05，在所查来源未见列出修复版（见 §五与 核验限定节）；建议见 §五。

## 三、影响面

- 完整性：本地越权可致工具策略之外操作；具体操作范围未披露，记 UNKNOWN，不估算。
- 机密性：UNKNOWN（未披露，不估算）。
- 可用性：UNKNOWN（未披露，不估算）。
- 利用前提：本地访问（据 CVE 记录）；公开 PoC 已存在；是否须本地账户未披露，记 UNKNOWN。
- 实际暴露面：本地访问面；远程可达与否未披露，记 UNKNOWN，不估算。
- 在野利用：UNKNOWN（未核，截至 2026-12-09）。
- 受影响部署规模：UNKNOWN（未核，不估算）。

## 四、覆盖判定

- 判定：**未覆盖**——在册无工具策略授权面检查。本判定只记事后未覆盖。
- 规则面：在册 20 个插件已按规则合同逐件核对（规则合同清单，内部存档）：无一覆盖工具策略授权面。最近邻两件：missing_authorization（authorization.missing_for_management_operation，8,741 B）只判管理操作授权 absent——授权已执行且范围不可自授时该规则判通过，不判授权决策本身是否正确（本件授权存在但不正确，CWE-285／266）；authorization_specificity（authorization.insufficient_enforcement_specificity，10,822 B）只判缓存键绑定维度与批量导入属主检查粒度两面，且其合同明言通过「不说明授权策略本身是否正确」，均装不下工具策略授权面。其余 18 件合同分属归档一致性（archive_byte_plan、archive_plan）、缓存准入（cache_replay_admission）、调用方参数限额（caller_parameter_resource_limit）、通道发送方核验（channel_sender_verification）、命令注入（command_injection）、网关凭据覆盖（gateway_credential_override）、身份断言传播（identity_assertion_propagation）、索引缺失声明（index_absence）、测零声明（measured_zero_normal）、认证存在性（missing_authentication）、模型制品完整性（model_artifact_integrity）、非有限分数（nonfinite_score）、出站轨迹（outbound_trace）、路径校验（path_validation_pinning）、SQL 构造（sql_construction_neutralization）、声明边界执行（statement_boundary_enforcement）、供应模式守卫（supplied_pattern_filter_guard）——均不含工具策略授权面。
- 限定：本判定为规则覆盖级静态核验，未实跑——未对 Kimi Code 实跑本检查、未复现漏洞；判定只及规则面有无，不代签检测有效性。版本更新后须复核。

## 五、检测与修复建议

- 以 CVE 记录与厂商公告核对受影响版本与修复版：受影响版本 2.5.0、2.5.1、2.5.2（据 CVE 官方记录原文）；截至 2026-12-05，在所查来源未见列出修复版（CVE 官方记录原文未列修复版；修复候选 PR #4761 仍 open、未合入），之后状态不外推，须重新核对。
- 检测：工具策略授权是否逐项核权（策略面授权证据）；本地访问者能否越过策略执行未授权工具操作。证据缺失判 inconclusive。
- 缓解：收紧工具策略授权、本地访问最小权限、审计工具调用记录。
- 证据级：本节升级与检测建议均为未验证（未实跑）；修复有效性未核（截至 2026-12-05，在所查来源未见列出修复版）。

## 六、证据分级表

| 事项 | 评估 | 证据级（已验证／未验证／未知） |
|---|---|---|
| 漏洞存在与机理（工具策略不当授权 CWE-285／266，本地访问可越权） | AgentToolPolicyService 不当授权，本地访问可越权 | 已验证·文档级（CVE 记录） |
| CVSS | CVSS 4.0 4.8（MEDIUM）／CVSS 3.1 5.3（MEDIUM），CNA 转引、未独立复算 | 已验证·文档级（转引：CVE 官方记录原文 CNA 评分已核对在位；分数本身未独立复算） |
| 仓库／厂商首次公告 | 待核；CVE 记录时点 2026-11-30T23:45:22.939Z 仅为记录发布时点 | 未验证（待核） |
| 受影响版本 | 2.5.0、2.5.1、2.5.2 | 已验证·文档级（CVE 官方记录原文 affected 列表） |
| 修复状态 | 截至 2026-12-05，在所查来源未见列出修复版；之后状态不外推 | 已验证·文档级（截至 2026-12-05，据 CVE 官方记录原文＋修复候选 PR #4761 状态） |
| 利用前提 | 本地访问；公开 PoC 已存在；其余面 UNKNOWN | 已验证·文档级（本地访问与公开 PoC，据 CVE 记录） |
| 实际暴露面 | 本地访问面；远程可达与否 UNKNOWN | 未知（未核，不估算） |
| 我方覆盖判定 | 未覆盖（规则合同核对 20/20，静态核验，未实跑） | 已验证（在册清单实读＋合同逐件核对） |
| 在野利用 | UNKNOWN（未核，截至 2026-12-09） | 未知（未核） |
| 受影响部署规模 | UNKNOWN | 未知（未核，不估算） |
| 修复有效性（实跑） | 未实跑 | 未验证 |

## 核验限定与未核事项
- 核验限定节（仓库／厂商首次公告待核）：2026-11-30T23:45:22.939Z 仅是 CVE 记录发布时点（CVE 官方记录原文 datePublished），不作首次公开日；仓库／厂商首次公告待核，待一手公告实证后订正。CVE 记录自身时间线所列「Advisory disclosed 2026-11-30T00:00:00Z」为 VulDB 侧条目，非 Moonshot／厂商公告，不作首次公开日。
- 核验限定节（CVSS 转引）：CNA（VulDB）评分：CVSS 4.0 4.8（MEDIUM，向量 CVSS:4.0/AV:L/AC:L/AT:N/PR:L/UI:N/VC:L/VI:L/VA:L/SC:N/SI:N/SA:N/E:P）／CVSS 3.1 5.3（MEDIUM，向量 CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:L/E:P/RL:X/RC:C），据 CVE 官方记录原文，转引、未独立复算。记录另载 CVSS 3.0 5.3／2.0 4.3（同 CNA），本文只取 4.0 与 3.1 两版。
- 核验限定节（修复状态只到 2026-12-05）：截至 2026-12-05，在所查来源未见列出修复版——CVE 官方记录原文（2026-12-03 更新）受影响止于 2.5.2、未列修复版；修复候选 PR #4761（CVE 记录所引 patch 参考，题为「fix(toolPolicy): prevent a broken config.toml from re-enabling disabled tools」）截至 2026-12-09 直读仍 open、未合入（创建 2026-11-09，最后更新 2026-11-11），故 12-05 时点亦未合入。本句不是断言从未发布修复；之后有无修复版未核，本文不外推。
- 核验限定节（受影响版本已核）：CVE 官方记录原文 affected 列表：Moonshot AI Kimi Code 2.5.0、2.5.1、2.5.2（status affected），已验证·文档级；不再记 UNKNOWN。
- 核验限定节（补扫入册）：存疑定证后补扫入册，首发 2026-11-30 落前轮窗口、前轮未捕获；漏因正式归类待定，不改前轮结论。


## 一手源清单

- CVE 官方记录原文 https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/139xxx/CVE-2026-139889.json（本轮亦直读 MITRE API https://cveawg.mitre.org/api/cve/CVE-2026-139889 同版：datePublished 2026-11-30T23:45:22.939Z，dateUpdated 2026-12-03T16:38:58.727Z）
- 修复候选 PR（CVE 记录所引 patch 参考）https://github.com/MoonshotAI/kimi-code/pull/4761（截至 2026-12-09 直读：state open、merged_at 空、创建 2026-11-09、最后更新 2026-11-11）
- CVE 记录https://intel.fencer.dev/CVE-2026-139889

- **无实跑数据**：本文全部覆盖结论为规则覆盖级静态核验，未实跑；封面已标明「文档考证件 · 无实跑数据」。未覆盖指在册规则面无承接检查，不指实跑未检出。
- **英文版**：本报告先行发布中文版，英文版随后补齐。
