# 单事件安全报告：Vanna 授权不当（CVE-2026-151170，CNA 所载）

**书证 · 无实跑数据**（未下载／运行样本，未独立复现；覆盖未核、不计命中；非预测命中。主张逐项归因 CNA 并收窄至 CNA 所载字段；未经证实的二手机理不载）

| 项 | 内容 |
|---|---|
| 报告号 | TB-246（EXAM-20261215-03） |
| 成文日 | 2026-12-15 |
| 对象与适用版本 | Vanna；CNA（assigner：VulDB）列受影响 2.0.0／2.0.1／2.0.2，incorrect authorization，remote，CWE-863／CWE-285；unsupported，无修复版列明 |
| 记录时点 | datePublished 2026-12-14T17:15:08.411Z；无 datePublic；timeline 载 `Advisory disclosed` 2026-12-14T00:00Z（CNA 所记事件，不签最早公开日期） |
| 评分字段 | CVSS 4.0＝5.3，向量 `CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N/E:P`；CVSS 3.1＝4.3，向量 `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N/E:P/RL:X/RC:C`（CNA 记录评分，非我方实测） |
| 类别 | 工具滥用（授权不当，候选归类） |
| 覆盖判定 | **覆盖未核、不计命中** |

## 1. 公告事实（收窄主张）

CNA 所载：Vanna 2.0.0／2.0.1／2.0.2 存在 incorrect authorization，类别 CWE-863／CWE-285，攻击面 remote（CVE-2026-151170；assigner VulDB）。CNA 载受影响版本 unsupported、无修复版列明。

前提与影响只按向量所载表述，不外推：CVSS 4.0 向量载 AV:N／AC:L／AT:N／PR:L／UI:N，即网络可达、低攻击复杂度、无攻击前置条件、低权限（PR:L）、无需用户交互；影响载 VC:L（保密性低）／VI:N／VA:N，SC:N／SI:N／SA:N，E:P。CVSS 3.1 向量载 AV:N／AC:L／PR:L／UI:N／S:U，C:L／I:N／A:N，E:P／RL:X／RC:C。两组分数为 CNA 记录评分，非我方实测，不作前提已全部独立证实。

以下事项超出 CNA 所载字段，逐项标 **UNKNOWN**：最早公开日期（未核）；低权限主体的具体身份与取得方式；越权可读数据的具体范围；暴露面与配置条件；在野利用与实际受害情况；此后修复安排。

## 2. 影响

本节只记 CNA 向量所载影响：保密性低（VC:L／C:L），完整性与可用性为 N（VI:N／VA:N；I:N／A:N），后续系统影响 SC:N／SI:N／SA:N。实际发生案例、受影响部署数量、确认受害案例与实际泄露数据量均为 **UNKNOWN**，不估算。

## 3. 覆盖判定

**覆盖未核、不计命中。** 本件覆盖判定独立证物未齐，记静态候选待核；核验为规则覆盖级静态核验，不是实跑，不称预测命中。

## 4. 处置与分级状态

状态：**未定级／覆盖待核。**

- CNA 载 unsupported、无修复版列明，本节不写升级修复指引；待厂商／CNA 修复信息到手后再定。
- 清点部署是否含 CNA 列受影响 2.0.0／2.0.1／2.0.2，清点结论作线索、不能单独作排除依据。

## 5. 证据分级表

| 编号 | 核心主张 | 证据锚点 | 推断上限／禁推结论 |
|---|---|---|---|
| C-01 | CNA 所载：Vanna incorrect authorization，remote，CWE-863／CWE-285，受影响 2.0.0／2.0.1／2.0.2，unsupported，无修复版列明 | 一手 CNA 原件直读（assigner：VulDB） | 只称 CNA 所载；超出所载字段标 UNKNOWN |
| C-02 | datePublished 2026-12-14T17:15:08.411Z，无 datePublic；timeline `Advisory disclosed` 2026-12-14T00:00Z | 一手 CNA 原件直读 | timeline 只作 CNA 所记事件，不签最早公开日期；最早公开日期未核 |
| C-03 | CVSS 4.0＝5.3、3.1＝4.3 及文首表向量（PR:L、VC:L／C:L 为向量所载） | 一手 CNA 原件直读 | 记录评分非实测；前提不作已全部证实 |
| C-04 | 覆盖未核、不计命中 | 静态核验口径 | 静态候选待核；不计命中、不称预测命中 |

补证分列——**已证（CNA 所载）**：assigner VulDB、datePublished 与无 datePublic、timeline 所记事件、CWE-863／CWE-285、受影响版本、incorrect authorization、remote、unsupported 与无修复版列明、CVSS 分数与向量。**仍缺**：最早公开日期（未核）、主体身份与可读范围、暴露面与配置条件、在野利用与受害范围、覆盖判词。

一手源：CVE-2026-151170 记录（assigner：VulDB），原件直读。
