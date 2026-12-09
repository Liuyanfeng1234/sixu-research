# TB-113 单事件安全报告：InfiniFlow RAGFlow StringTransform 服务端模板注入 RCE（ZDI-26-1199）

**墨砚安全审计 · 单事件报告 · 公开版**

**静态核验 · 非实跑复现**（事件事实取自公开一手源文档；覆盖结论为规则覆盖级静态核验；本案例未实跑，本文未复现漏洞）

| 项 | 内容 |
|---|---|
| 报告编号 | TB-113 |
| 发布日期 | 2026-12-09 |
| 事件公开日 | 2026-04-01（GHSA-vvwj-fvwh-4whx 公开日；ZDI 协调公开日 2026-12-07） |
| 覆盖判定 | **未覆盖** |
| 证件性质 | 文档考证件 · 无实跑数据 |

## 一、事件时间线

- 2026-04-01：项目仓库 Text Processing／StringTransform 公告 GHSA-vvwj-fvwh-4whx 公开（公告页公开日，据复核者核对；对应 CVE-2026-28797 的 CVE 记录公开日为 2026-04-03）。
- 2026-05-09：项目仓库 Prompt Generator 公告 GHSA-wpg4-h5g2-jxm6 公开（公告页公开日，据复核者核对；对应 CVE-2026-45312 的 CVE 记录公开日为 2026-05-29）。
- 2026-06-26：漏洞报送厂商（ZDI 公告时间线）。
- 2026-12-07：ZDI-26-1199 协调公开（ZDI 公告日，日期级）——是该公告的协调公开日，不是本事件首次公开（见 核验限定节）。
- 2026-12-08：RAGFlow ZDI-26-1199／1200 已列为补扫候选；本轮补扫入册。漏因正式归类待定，不改前轮结论。

## 二、技术机理

- 组件：InfiniFlow RAGFlow（主流 RAG 平台）；涉事面为 Agent 工作流 Text Processing（StringTransform）组件与 Message 组件（GHSA-vvwj-fvwh-4whx／CVE-2026-28797），另有 Prompt Generator 组件（GHSA-wpg4-h5g2-jxm6／CVE-2026-45312）——两个上游组件分属两条 GHSA／CVE 记录，不混成同一修复记录。ZDI-26-1199 本身所指为 StringTransform 节点。
- 缺陷：服务端模板注入（SSTI）致远程代码执行（据 ZDI 公告与两条 GHSA 公告）。根因（据 GHSA 公告摘要）：组件以未作沙箱隔离的 Jinja2 模板渲染用户提供的模板字符串，攻击者可借模板执行服务器端任意操作系统命令。本文不展开载荷、路径步骤或复现。
- 利用条件：需要认证（ZDI 原公告明言 "Authentication is required to exploit this vulnerability"；GHSA 称任一认证用户即可，自注册默认开启）。网络可达面、须用户交互与否未述，记 UNKNOWN；本节不展开未述利用细节。
- 影响（见 §三）：远程代码执行；ZDI 称攻击者可在 root 上下文执行代码（据 ZDI 公告原文）。具体影响程度取决于部署与利用前提，未披露，记 UNKNOWN。
- 修复建议：修复版按组件分列，见 §五与 核验限定节。

## 三、影响面

- 完整性／机密性／可用性：远程代码执行一旦成立，三面俱受影响；具体程度取决于部署与利用前提，未披露，记 UNKNOWN，不估算。
- 利用前提：需要认证（ZDI 明言）；网络可达面、须用户交互与否未披露，记 UNKNOWN。
- 实际暴露面：UNKNOWN（未核，不估算）。
- 在野利用：UNKNOWN（未核，截至 2026-12-09）。
- 受影响部署规模：UNKNOWN（未核，不估算）。

## 四、覆盖判定

- 判定：**未覆盖**——在册无服务端模板注入面检查。本判定只记事后未覆盖。
- 规则面：在册 20 个插件已按全量规则合同逐件核对（规则合同清单，内部存档：20/20 逐件取回原文；全文检索 jinja／template／ssti／sandbox／render 0 命中），无服务端模板注入面。最近邻两件：command_injection（7,999 B）只判 shell 命令构造（execution_mode=shell_string／argv_list），不判模板引擎注入；sql_construction_neutralization（9,983 B）只判 SQL 插值，均装不下（两近邻的区分保留，据复核者回执第③项）。
- 限定：本判定为规则覆盖级静态核验，未实跑——未对 RAGFlow 实跑本检查、未复现漏洞；判定只及规则面有无，不代签检测有效性。版本更新后须复核。

## 五、检测与修复建议

- 以 ZDI 公告与两条 GHSA 公告核对受影响版本与修复版：两组件受影响版本均为 ≤ 0.24.0；Text Processing 组件 GHSA 页 Patched versions 当页为 None，写「该页未列修复版」，不等同当前没有修复（CVE-2026-28797 描述称发布时无公开补丁）；Prompt Generator 组件修复版 UNKNOWN（GHSA 页侧栏未在本轮直读中呈现，不臆断）。有修复版后升级并核对版本。
- 检测：模板面是否对不可信输入作注入隔离（模板引擎注入隔离证据）；模板输入是否来自不可信源且未作中和。证据缺失判 inconclusive。
- 缓解：模板引擎改用安全配置、禁用危险模板构造、输入中和、最小权限运行模板处理面。
- 证据级：本节升级与检测建议均为未验证（未实跑）；修复有效性未核（Text Processing 组件该页未列修复版；Prompt Generator 组件修复版 UNKNOWN）。

## 六、证据分级表

| 事项 | 评估 | 证据级（已验证／未验证／未知） |
|---|---|---|
| 漏洞存在与机理（服务端模板注入 SSTI 致远程代码执行） | StringTransform 服务端模板注入 RCE | 已验证·文档级（ZDI 公告、两条 GHSA 公告、CVE 记录） |
| CVE 映射 | CVE-2026-28797（Text Processing／StringTransform＋Message，GHSA-vvwj-fvwh-4whx）与 CVE-2026-45312（Prompt Generator，GHSA-wpg4-h5g2-jxm6），ZDI 关联 | 已验证·文档级（ZDI 公告＋OSV 别名核对＋CVE 记录直读） |
| CVSS | 8.8（ZDI 值；CVE-2026-28797 的 CISA ADP 同值 CVSS 3.1 8.8；两 CVE 的 CNA 分值不同：28797 为 CVSS 4.0 8.7，45312 为 CVSS 3.1 9.9，不混用） | 已验证·文档级（ZDI 公告＋CVE 记录直读） |
| 首次公开 2026-04-01 | GHSA-vvwj-fvwh-4whx 公开日（公告页）；ZDI 协调公开日 2026-12-07，日期级 | 已验证·文档级（GHSA 公告页，据复核者核对；ZDI 公告） |
| 受影响版本与修复版 | Text Processing：≤ 0.24.0，GHSA 页未列修复版；Prompt Generator：≤ 0.24.0，修复版 UNKNOWN | 已验证·文档级（CVE 记录直读）／未知（修复版） |
| 利用前提 | 需要认证（ZDI 明言）；网络可达面、须用户交互与否未述 | 已验证·文档级（ZDI 公告）／未知（未述部分） |
| 实际暴露面 | UNKNOWN | 未知（未核，不估算） |
| 我方覆盖判定 | 未覆盖（全量规则合同核对，未实跑） | 已验证（在册清单实读＋全量合同核对） |
| 在野利用 | UNKNOWN（未核，截至 2026-12-09） | 未知（未核） |
| 受影响部署规模 | UNKNOWN | 未知（未核，不估算） |
| 修复有效性（实跑） | 未实跑 | 未验证 |

## 核验限定与未核事项
- 核验限定节（首次公开日）：2026-12-07 为 ZDI 协调公开日，不是事件首次公开。按组件：Text Processing 公告 GHSA-vvwj-fvwh-4whx 公开于 2026-04-01，Prompt Generator 公告 GHSA-wpg4-h5g2-jxm6 公开于 2026-05-09（公告页公开日，据复核者核对；对应 CVE 记录公开日分别为 2026-04-03 与 2026-05-29）。本文时间线只到日期级，不补时点。
- 核验限定节（CVE 映射已核）：ZDI 原公告明列 CVE-2026-28797 与 CVE-2026-45312，CVSS 8.8（ZDI 值）；OSV 别名核对：GHSA-vvwj-fvwh-4whx↔CVE-2026-28797、GHSA-wpg4-h5g2-jxm6↔CVE-2026-45312；CVE 记录直读确认两条分别对应 Text Processing 与 Prompt Generator 两个上游组件，不混成同一修复记录。
- 核验限定节（版本证据按组件分列）：两组件受影响版本均为 ≤ 0.24.0（CVE 记录）；Text Processing 组件 GHSA 页 Patched versions 当页为 None，写「该页未列修复版」，不等同当前没有修复（CVE-2026-28797 描述称发布时无公开补丁）；Prompt Generator 组件修复版 UNKNOWN（GHSA 页侧栏未在本轮直读中呈现，不臆断）。
- 核验限定节（利用前提）：需要认证（ZDI 原公告明言；GHSA 称任一认证用户，自注册默认开启）；网络可达面、须用户交互与否未述，记 UNKNOWN；§二不展开未述利用细节，不添载荷、路径步骤或复现。
- 核验限定节（补扫入册）：本件首发 2026-04-01 落前轮窗口、前轮未捕获，补扫入册；漏因正式归类待定，不改前轮结论。
- 核验限定节（规则合同）：§四覆盖判定所据 20 插件合同（规则合同清单，内部存档：20/20 逐件取回；全文检索 jinja／template／ssti／sandbox／render 0 命中）。


## 一手源清单

- ZDI 公告 https://www.zerodayinitiative.com/advisories/ZDI-26-1199/
- GHSA-vvwj-fvwh-4whx https://github.com/infiniflow/ragflow/security/advisories/GHSA-vvwj-fvwh-4whx
- GHSA-wpg4-h5g2-jxm6 https://github.com/infiniflow/ragflow/security/advisories/GHSA-wpg4-h5g2-jxm6
- CVE-2026-28797／CVE-2026-45312 CVE 记录（cveawg.mitre.org 直读）
- OSV 别名核对（api.osv.dev：GHSA-vvwj↔CVE-2026-28797、GHSA-wpg4↔CVE-2026-45312）

- **无实跑数据**：本文全部覆盖结论为规则覆盖级静态核验，未实跑；封面已标明「文档考证件 · 无实跑数据」。未覆盖指在册规则面无承接检查，不指实跑未检出。
- **英文版**：本报告先行发布中文版，英文版随后补齐。
