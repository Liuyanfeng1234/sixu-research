# 单事件安全报告：MCPHub Better Auth SSO 不当认证风险（CVE-2026-150769，公告级归因）

**书证 · 无实跑数据**（未下载／运行样本，未独立复现；覆盖未核、不计命中；非预测命中。只收书证归因：GHSA 条目所载、CNA 描述经 OSV 转录、OSV 所载评分分别列，不将 OSV 转录替作 CNA 原文）

| 项 | 内容 |
|---|---|
| 报告号 | TB-247（EXAM-20261215-04） |
| 成文日 | 2026-12-15 |
| GHSA 条目所载 | GHSA-mv2m-38vx-f45r（GitHub Advisory Database）；Moderate；Unreviewed；published Dec 14, 2026；CWE-287；该条目内 affected／patched versions 为 Unknown；CVSS 4.0 向量 `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:L/VA:L/SC:N/SI:N/SA:N/E:P` |
| CNA 描述经 OSV 转录 | MCPHub Better Auth SSO 不当认证（improper authentication），远程可利用；affected 1.3.0／1.3.1，建议升级至 1.3.2。以上为 CNA 描述经 OSV 转录，非 CNA 原文、非我方直读 CNA 原件的逐字转录 |
| 评分分列（未复核对齐） | 记录所载 CVSS 4.0＝6.9（归因 CNA，未与 GHSA／OSV 复核对齐）；OSV 所载 CVSS 4.0＝5.5；记录所载 CVSS 3.1＝7.3（归因 CNA，未复核对齐）。三值分别列、口径差不自裁、不取舍；均为记录评分，非我方实测 |
| 记录／版本时点 | CNA 记录 2026-12-13T22:30:23.096Z 发布；1.3.2 于 2026-11-27 发布；GHSA 条目 Dec 14, 2026 发布；三时点均不坐实首发，首发公开日 UNKNOWN |
| 类别 | 权限越界（会话冒充风险，公告级表述）；CWE-287（GHSA 条目所载） |
| 状态 | **未定级／覆盖待核** |
| 覆盖判定 | **覆盖未核、不计命中** |

## 1. 公告级风险与版本

公告级表述：MCPHub Better Auth SSO 被指存在不当认证风险，可能致用户冒充（CVE-2026-150769；CWE-287 为 GHSA 条目所载）。版本口径分层并列、不混同：GHSA-mv2m-38vx-f45r 条目内 affected／patched versions 为 Unknown；affected 1.3.0／1.3.1 与建议升级至 1.3.2 来自 CNA 描述经 OSV 转录。

我方未独立复现。以下细节无证物，逐项标 **UNKNOWN**：冒充前提细节；可冒充的账户范围；评分口径差成因（6.9／5.5 分列不自裁）；首发公开日；在野利用是否发生。

## 2. 影响

所述影响面止于公告级风险：Better Auth SSO 不当认证被指可能致用户冒充（归因见文首表分列）。受影响部署数量、启用 SSO 的实例占比、确认受害案例、冒充后可达的权限上限均为 **UNKNOWN**，不估算。

## 3. 覆盖判定

**覆盖未核、不计命中。** 本件主体／暴露面独立证物未齐，记静态候选待核；核验为规则覆盖级静态核验，不是实跑，不称预测命中。

## 4. 处置与分级状态

状态：**未定级／覆盖待核。**

- 清点部署中 MCPHub 版本；版本口径按文首表分层归因（GHSA 条目内 affected／patched 为 Unknown；1.3.0／1.3.1 与升级至 1.3.2 建议为 CNA 描述经 OSV 转录）。清点结论作线索、不能单独作排除依据；升级验效我方未实跑，不称已验。

## 5. 证据分级表

| 项 | 依据 | 等级 |
|---|---|---|
| GHSA 条目（编号／Moderate／Unreviewed／published Dec 14, 2026／CWE-287／CVSS 4.0 向量／affected·patched Unknown） | GHSA-mv2m-38vx-f45r（GitHub Advisory Database） | 条目所载；Unreviewed 如实标注，不升格 |
| 不当认证／远程／affected 1.3.0·1.3.1／建议升级 1.3.2 | CNA 描述经 OSV 转录 | 转录层级明示；不替作 CNA 原文；未独立复现 |
| 评分 | 记录所载 4.0＝6.9、3.1＝7.3（归因 CNA）；OSV 所载 4.0＝5.5；GHSA 向量见文首表 | 未复核对齐，分别列；记录评分非实测；口径差不自裁 |
| 时点 | 1.3.2 发布 2026-11-27；CNA 记录 2026-12-13T22:30:23.096Z；GHSA published Dec 14, 2026 | 均不坐实首发，首发公开日 UNKNOWN |
| 覆盖判定 | 静态核验口径 | 覆盖未核（静态候选待核，不计命中） |

补证分列——**已定位／已转录入链**：GHSA 条目字段；CNA 描述经 OSV 转录的公告级风险与版本口径；评分三值分列。**仍缺／UNKNOWN**：CNA 原文直读对齐、冒充前提细节、可冒充账户范围、评分口径差成因、首发公开日、在野状态、受害范围、覆盖判词。

来源：GHSA-mv2m-38vx-f45r（GitHub Advisory Database）；CNA 描述经 OSV 转录（转录层级如实标注）。
