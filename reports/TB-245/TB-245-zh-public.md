# 单事件安全报告：Vanna Agent Memory 授权绕过（CVE-2026-151171，CNA 所载）

**书证 · 无实跑数据**（未下载／运行样本，未独立复现；覆盖未核、不计命中；非预测命中。主张逐项归因 CNA 并收窄至 CNA 所载字段；未经证实的二手机理不载）

| 项 | 内容 |
|---|---|
| 报告号 | TB-245（EXAM-20261215-02） |
| 成文日 | 2026-12-15 |
| 对象与适用版本 | Vanna Agent Memory；CNA（assigner：VulDB）列受影响 2.0.0／2.0.1／2.0.2，authorization bypass，remote，CWE-639／CWE-285；unsupported-when-assigned，无修复版列明（不称修复不存在） |
| 评分字段 | CVSS 4.0＝5.3，向量 `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N/E:P`；CVSS 3.1＝4.3，向量 `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N/E:P/RL:X/RC:C`（2026-12-15 我方直读 CNA 原件转录；记录评分不作我方实测） |
| 类别 | 授权绕过／记忆检索隔离（SE112 候选归类，候选归类不作覆盖定论） |
| 覆盖判定 | **覆盖未核、不计命中** |

## 1. 时间线

- **2026-12-14T00:00Z**：CNA 记录 timeline 载 `Advisory disclosed`（2026-12-15 我方直读）。此为 CNA 所记事件，不据此签最早公开日期。
- **2026-12-14T17:30:16.688Z**：CNA 记录 datePublished（assigner：VulDB）；记录无 datePublic。

时效：最早公开日期未核。

## 2. 公告事实（收窄主张）

CNA 所载：Vanna Agent Memory 存在 authorization bypass，remote；CWE-639／CWE-285；受影响 2.0.0／2.0.1／2.0.2，unsupported-when-assigned，无修复版列明。CVSS 向量载 AV:N、PR:L、UI:N，保密性影响低（4.0 VC:L／3.1 C:L）、完整性与可用性无影响（VI:N／VA:N，I:N／A:N），E:P；完整向量见文首表。

未核面（不推）：机理细节、厂商公告原文、部署规模、在野利用／CISA KEV／EPSS 记 UNKNOWN；记录评分不作实测；无修复版列明不等于修复不存在，不借同产品其他件的版本或修复信息作证。

## 3. 影响面

- CNA 所载影响：remote authorization bypass，CVSS 保密性低、完整性与可用性无，CVSS 4.0＝5.3、3.1＝4.3。受影响 2.0.0／2.0.1／2.0.2，unsupported-when-assigned。
- 实际发生案例、业务敏感度与规模：UNKNOWN，不估算。
- 在野利用、CISA KEV 收录、EPSS：UNKNOWN，不写「无利用」定论。

## 4. 覆盖判定

**覆盖未核、不计命中。** SE112 为候选归类，不作覆盖定论；静态核验未在本稿逐件对表完成，故不落判词、不计规则覆盖命中、更不称预测命中。

## 5. 处置与分级状态

状态：**未定级／覆盖待核。**

- 无修复版列明，现无可执行升级版本号；待厂商／CNA 修复信息到手后再定升级目标（CNA 所载级）。
- 清点部署是否含 CNA 列受影响 2.0.0／2.0.1／2.0.2，清点结论作线索、不能单独作排除依据。

## 6. 证据分级表

| 编号 | 核心主张 | 证据锚点 | 推断上限／禁推结论 |
|---|---|---|---|
| C-01 | CNA 所载：Vanna Agent Memory authorization bypass，remote，CWE-639／CWE-285，受影响 2.0.0／2.0.1／2.0.2，unsupported-when-assigned，无修复版列明 | 2026-12-15 我方直读 CVE 记录（assigner：VulDB） | 只称 CNA 所载；无修复版列明不等于修复不存在 |
| C-02 | datePublished 2026-12-14T17:30:16.688Z，无 datePublic；timeline `Advisory disclosed` 2026-12-14T00:00Z | 2026-12-15 我方直读 CVE 记录 | timeline 只作 CNA 所记事件，不签最早公开日期；最早公开日期未核 |
| C-03 | CVSS 4.0＝5.3、3.1＝4.3 及文首表向量 | 2026-12-15 我方直读 CVE 记录 | 记录评分非我方实测 |
| C-04 | SE112 候选归类；覆盖未核、不计命中 | 静态核验口径 | 候选分类不作定论；不落判词、不计命中 |

补证分列——**已证（CNA 所载）**：assigner VulDB、datePublished 与无 datePublic、timeline 所记事件、受影响版本、CWE-639／CWE-285、authorization bypass、remote、unsupported-when-assigned、无修复版列明、CVSS 分数与向量。**仍缺**：最早公开日期（未核）、机理细节、厂商公告原文、修复版、在野／KEV／EPSS、部署规模、覆盖判词。

一手源：CVE-2026-151171 记录（assigner：VulDB），2026-12-15 我方直读。
