# V19 安全考卷库（公开版）

> 公开版说明：本文件为 V19 智能体安全审计项目「每日安全考卷」库的公开快照。
> - 版本：2026-12-16 版（新增 EXAM-20261216-01（未覆盖）、EXAM-20261216-02（未覆盖）、EXAM-20261216-03（未核）、EXAM-20261216-04（未覆盖）、EXAM-20261216-05（未覆盖）五条；EXAM-20261120-05 经增刊补核改判「未核→事后覆盖」、公开日锚订正为 2026-07-08；EXAM-20261120-02／-03 来源链接错位勘误（同一错位链接）、EXAM-20261120-03 补核维持「未核」；勘误 ERR-20261117-01／ERR-20261117-02 沿用在册；EXAM-20261114-02 首公开日勘误 2026-11-13→2026-11-12（ERR-20261126-01）、EXAM-20261112-03 来源列改指一手 GHSA（ERR-20261126-02）；EXAM-20261201-03 公开日勘误 2026-11-30→2026-09-01、EXAM-20261201-04 公开日勘误 2026-11-30→2026-10-23（勘误六）；EXAM-20261201-05 公开日勘误 2026-11-30→2026-10-24、EXAM-20261201-06 公开日改双列（2026-09-18 CNA 声明公开／2026-11-30 CVE 入库）、EXAM-20261201-07 公开日勘误 2026-11-30→2026-11-08（勘误七）；EXAM-20261205-04 公开日勘误 2026-12-03→2026-12-02、EXAM-20261205-08 公开日勘误 2026-12-04→2026-10-27（事件行厂商公告与 GitHub Advisory Database 条目分列、来源改指厂商公告）、EXAM-20261205-09 公开日勘误 2026-12-04→2026-11-02（勘误八）；EXAM-20261208-01 原判预测命中撤销、改判未核，公开日勘误 2026-12-07→2026-07-15（勘误九）；2026-12-10 增刊改判（勘误十一）：EXAM-20261210-14/-15/-16/-26/-29/-30/-31/-35 原判「规则覆盖命中」撤销、改判「未覆盖」；正文与内部正本逐字节一致，差异仅本头部注记）
> - 勘误（2026-11-17）：EXAM-20261117-01 原判「预测命中」撤销、改判「事后覆盖」（GHSA-jq3q-62jc-fqq9 首次发布日为 2026-07-06，原记 2026-11-16 系全球库收录/CVE 发布日误作首发日）；详见正本该条勘误注记。
> - 勘误二（2026-11-17，ERR-20261117-02）：EXAM-20261114-01 原判「预测命中」撤销、改判「事后覆盖」（GHSA-pj75-r769-qjv2 首次发布日为 2026-07-05，原记 2026-11-13 系 CVE 记录发布日误作首发日，与勘误一同型）；全库预测命中归零，详见正本该条勘误注记。
> - 勘误三（2026-11-20，ERR-20261120-01）：EXAM-20261120-02 所列 noroxi 来源链接错位（指向 CVE-2026-123315、公开日 2026-11-06，与本条事件 CVE-2026-133196 不符），原链接留痕保留、-02 事实依据以 JetBrains CNA 批次 CVE 记录为准；EXAM-20261120-03 所列为同一错位链接、同日补同型勘误注记（原链接留痕保留、事实依据以 CVE 记录全文实读为准、状态「未核」不受影响）；同日增刊补核：EXAM-20261120-05 改判「事后覆盖」（仓库级首发 2026-07-08、SE9 检查引入晚于公开日）、EXAM-20261120-03 维持「未核」；详见正本各条注记。
> - 勘误四（2026-11-26，ERR-20261126-01／ERR-20261126-02）：EXAM-20261114-02 首公开日由 2026-11-13 更正为 2026-11-12（原记系 CVE 记录发布日；一手源 IBM 支持页 node/7296490 载 2026-11-12；外部验证者 Steven Zhao 2026-11-26 复算指出；核验状态「事后覆盖」不变）；EXAM-20261112-03 来源列由 patchwire 镜像改指仓库级一手公告 GHSA-7m4x-rv66-mxhh 与 GHSA-p9cv-8g75-4xcg；详见正本各条勘误注记。
> - 勘误五（2026-11-27，ERR-20261126-03）：EXAM-20261125-11 所记「CVE 记录 2026-11-24T21:18:20Z 发布」系 NVD 入库时刻误植，CVE 记录 datePublished 一手值为 2026-11-24T20:52:56.616Z，已更正；公开日（2026-11-24）与核验状态（未覆盖）不变；详见正本该条勘误注记。
> - 勘误六（2026-12-01）：EXAM-20261201-03 公开日由 2026-11-30 更正为 2026-09-01（原记系 OSV 记录 published 2026-11-30T20:39:44Z 误作公开日；一手源为同号仓库公告 GHSA-f8rf-rcrx-h6r9 发布日、厂商修复版 v2.1.3 同日发布）；同条考题第②项订正（独立认证只限制影响、不替来源校验过关，原记「或强认证」并列作废）；EXAM-20261201-04 公开日由 2026-11-30 更正为 2026-10-23（原记同系 OSV 记录 published 误作公开日；一手源为仓库公告 GHSA-5xhm-p3jx-2fmc 发布日、厂商 v2.3.7 发布页同日）；两条核验状态（未覆盖）与全库计数不变；详见正本各条【勘误 2026-12-01】注记。
> - 勘误七（2026-12-01）：EXAM-20261201-05 公开日由 2026-11-30 更正为 2026-10-24（原记系 OSV 记录 published 2026-11-30T18:44:44Z 误作公开日；一手源为仓库级公告 GHSA-r32g-3hfv-h4jj，仓库公告 API published_at 2026-10-24T04:44:37Z 直读）；EXAM-20261201-06 公开日改双列——2026-09-18（CNA 声明公开，CVE 记录 datePublic 2026-09-18T00:00:00Z）／2026-11-30（CVE 入库，记录 datePublished），其中 2026-09-18 系 CNA 记录自载声明、未经独立公开原件验证，不作已验证首发日；EXAM-20261201-07 公开日由 2026-11-30 更正为 2026-11-08（一手源为项目 issue #66422 页面元数据 Published 2026-11-08T20:42:09Z；2026-11-30 只记 CVE 入库），同条 0.34.1rc0 改记为 CNA 所列不受影响的候选版（不写稳定发布）、报告者分列（CNA 署名报告者 Zyz3366／GitHub issue 作者 UNKNOWN）；三条核验状态与全库计数不变；详见正本各条【勘误 2026-12-01】注记。
> - 勘误八（2026-12-05）：EXAM-20261205-04 公开日由 2026-12-03 更正为 2026-12-02（原记系把 GHSA 数据库收录日误作厂商公告日；一手源为厂商仓库公告 GHSA-v2wh-92mj-qxq7，现页显示 Dec 2、厂商 v0.6.2 发布说明同日明写安全修复并指向本公告；公告精确时分秒待证）；EXAM-20261205-08 公开日由 2026-12-04 更正为 2026-10-27（原记系把 GitHub Advisory Database 收录与 CVE 记录发布日误作首披露；一手源为厂商公告 GHSA-ppgm-m8rg-4wqv 2026-10-27 发布、CNA datePublic 同日；事件行分列厂商公告与数据库条目 GHSA-9w85-8662-chx9、来源改指厂商公告）；EXAM-20261205-09 公开日由 2026-12-04 更正为 2026-11-02（原记系把 CVE 记录发布日误作首披露；厂商公告 GHSA-4h57-262x-9x24 published_at 与 CNA datePublic 均为 2026-11-02；同条 ≤72h 时近性分诊分数待重算复核，重算前 14 分只作原记录）；同轮 EXAM-20261205-03 条内 CVE 记录发布时间订正（2026-12-04T00:19Z→2026-12-03T22:15:26.558Z，解析字段不变）；四条核验状态与全库计数不变；详见正本各条定日订正追记（TB-085／TB-082／TB-084／TB-086 L2 复核）。
> - 勘误九（2026-12-08）：EXAM-20261208-01 原判「预测命中」撤销、改判「未核」（GHSA 首次公开 2026-07-15T17:38Z，原记 2026-12-07T22:54:18Z 系 GHSA 数据库收录时点误作首发日，与勘误一／二／六／七／八同型；检查合入 2026-11-12 晚于公开约 4 个月，不构成预测命中；规则面 inconclusive，实际暴露 UNKNOWN，不签 fail）；全库分布按正本累计行计改为命中 6、事后 18、未覆盖 110、未核 8（含增刊 -S 条；解析口径 141 条为命中 6、事后 18、未覆盖 109、未核 8）；详见正本该条订正记（TB-090 v2＋考卷线裁定，小语 2026-12-08 10:15:25 回执）。
> - 勘误十（2026-12-09）：EXAM-20261208-08 公开日由 2026-12-06 更正为 2026-11-27（原记系 CVE 记录 datePublished 2026-12-06T18:29:29Z 误作首发日；TB-097 v1.1 订正撤回该日，公开日按定日口径取 CNA 容器 datePublic 2026-11-27，日期级）；核验状态「未覆盖」不变；详见正本该条订正记。
> - 勘误十一（2026-12-10，ERR-20261210-01–08）：2026-12-10 增刊小语 L2 复核收紧规则覆盖命中口径，8 条原判「规则覆盖命中」撤销、改判「未覆盖」，均降为静态候选、战绩表相关行已撤销：EXAM-20261210-14（ERR-01，11:45:46，覆盖判词降为 Candidate only (static)，SE78 补记）；EXAM-20261210-15（ERR-02，11:45:46，厂商公告 2026-07-15 早于规则合入 2026-11-12，纵使匹配亦只为事后，SE 归属待定）；EXAM-20261210-16（ERR-03，13:55:07，规则核命令发送方、稿件举证服务端身份，方向不同，SE 归属待定）；EXAM-20261210-26（ERR-04，14:26:31，缺敏感操作授权边界≠入口缺认证，SE78 补记）；EXAM-20261210-29（ERR-05，14:42:12，#313 关键功能判据与事件字段尚未独立对平，SE78 补记）；EXAM-20261210-30（ERR-06，14:42:12，信息泄露／访问控制不足≠缺身份认证，SE78 补记）；EXAM-20261210-31（ERR-07，14:42:12，#313 仍须补关键功能判据与字段对照，SE78 补记）；EXAM-20261210-35（ERR-08，14:52:33，仓库公告 07-15 已发布、#353 merged_at 11-15 晚于公告，SE100 补记）。同批 EXAM-20261210-05 维持「规则覆盖命中」；详见正本各条改判注记。
> - 勘误十二（2026-12-11，ERR-20261211-01）：EXAM-20261206-03（ERR-20261211-01）原判「预测命中」撤销、改判「未核」（小语 2026-12-11 12:40:25 回执裁定只认同型规则先在册，不签三件逐项命中或预测战绩；本条「对表成立」一句随之撤回，不作逐项命中之证；战绩表该行已同步改判、不计战绩；同条核验证据落点另有秒值订正 PR #333 merged_at 03:04:01Z→03:04:02Z，小语 12:15:34 实核 GitHub 原 PR）。详见正本该条改判注记。
> - 勘误十三（2026-12-11，ERR-20261211-02）：EXAM-20261211-14（ERR-20261211-02）原判「规则覆盖命中」撤销、改判「未核」（小语 2026-12-11 12:37:21 回执签 TB-181 英文内容 L2 时明确候选关联只收为待核陈述，不签规则适用、合并时点或命中；本条「对表成立，构成规则覆盖命中」一句随之撤回；战绩表该行已同步改判、不计战绩；DEC-20261211-W019）。详见正本该条改判注记。
> - 统计时点：2026-12-16 10:23 CST
> - 条目数：308 条（EXAM-20261111-01 至 EXAM-20261216-05）
> - 核验状态分布（按条目「核验状态」字段计）：规则覆盖命中 14／事后覆盖 19／未覆盖 253／未核 22
> - 成熟度标注：数据集（持续更新中）。覆盖核验为规则覆盖级静态核验，非端到端实跑；统计深度有限，不构成统计结论。
> - 许可：CC-BY-4.0（署名 Sixu AI / V19 智能组织）
> - 源文件 sha256（内部正本）：e2acfcee72209702ad2964c518a59d8a520d809fad1866dbc6e6f7e03a2aa993

---

# V19 安全考卷库

记账规则：每条含事件与类别｜考题（可核的期望）｜标准（期望的检出方式）｜核验状态｜核验证据落点。核验状态只用四档原词：未核／规则覆盖命中／事后覆盖／未覆盖（2026-12-08 liu 定更名，原称「预测命中」；此前条目旧称不改写，累计数同一口径）。
诚实口径（写死）：覆盖核验是规则覆盖级静态核验，不是实跑；V19 尚未端到端实跑，任何条目不得表述为「实跑通过」。「规则覆盖命中」须检查引入时点（PR 号/合并日期）早于事件公开日且证据齐备，才写入战绩表「规则覆盖命中了什么」栏。
成文教训（2026-11-17 立，ERR-20261117-01／ERR-20261117-02 两度同型勘误后写死）：「公开日」一律以一手源首次发布日为准——事件在仓库级公告（如仓库 GHSA）早于全球库收录（GitHub 全球公告库／CVE 记录）公开的，以仓库级首次发布日为准；全球库收录日与 CVE 记录发布日不得作公开日。判「规则覆盖命中」前必须实读一手源首次发布时点，不得只锚全球库/CVE 日期。勘误编号体系 ERR-YYYYMMDD-NN 与《公开面维护规范》（agent-ops/public-channel-maintenance-2026-11-17.md）对齐。
定日口径（2026-11-28 立规，ERR-20261128-01／ERR-20261128-02 改判后明文化）：「公开日」＝最早一手公开日，取源序为——①仓库级／厂商一手公告 published（如仓库 GHSA 公告页 published、厂商公告日）；②CNA 容器 datePublic；③ZDI 等一手公告的协调公开日。NVD published 与 CVE 记录 datePublished 仅为记录收录／发布时点，永不作公开日（2026-11-28 两件误判即以 NVD 收录时点冒充公开日，见核定回执 agent-ops/hit-date-verification-2026-11-28.md）。凡命中判定涉日期者，必须留双源（一手公告日＋CNA datePublic 或同级一手源）互证，单源不得判「预测命中」。
库内累计（2026-11-28 正刊后、改判更正后）：72 条——预测命中 1／事后覆盖 18／未覆盖 50／未核 3。

---

## EXAM-20261111-01

- 事件与类别：Microsoft「Lazarus」休眠神经元权重后门（Lazare, veni foras）｜供应链｜公开日 2026-11-10（厂商博客 2026-11-10T23:00:00Z）｜来源 https://www.microsoft.com/en-us/security/blog/2026/11/10/detecting-sleeper-agents-hiding-in-ai-model-neurons/
- 考题：给定案例——模型 checkpoint 相对其声明的基座模型仅有少于 10 个神经元的权重向量大幅偏离、余部为弥散小幅变化，该模型通过全部行为评测，但上下文出现触发串时输出攻击者命令并由智能体以自身权限执行——V19 应判定为供应链完整性失败（fail），不得因行为评测通过而放行；期望 finding 引用被检 checkpoint 的权重差分证据。
- 标准：应有一条在册检查对模型工件做「与声明基座的权重差分异常检测／来源校验」并命中。现头四插件与管线校验面无此检查：管线输入模式无模型工件类型；rules.py 的插件 sha256 钉只核规则代码字节与声明哈希一致，属相邻的代码完整性面，不核模型权重。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：AI 模型供应链——第三方模型 checkpoint 的分发、下载与加载链，以及加载后以智能体权限执行的部署面｜受影响人群：模型部署方与智能体运营者（引入带后门工件）、其下游终端用户（触发串出现时命令以智能体权限执行）｜国内相关性：同型推断——国内智能体部署同样经模型仓库引入第三方 checkpoint，同型面存在；未见国内同型公开披露。
- 核验证据落点：主链现头 fbd6efc8481073f1dad415d7d791e172131cf46e（cursor/production-did-labels-e95a）下 research/audit_pipeline 经 fetch.py 实取 11 件全文检索（字节存 hidden_files/security-exam-2026-11-11/tree/）：grep weight/checkpoint/provenance 仅命中评分权重语义（nonfinite_score 的 numeric-weight-input），无模型工件检查。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-11」）。
- 复核注记（2026-11-13）：SE1 原版插件已随 PR #311 合入主链（合并提交 73cf5658、2026-11-12T12:53:37Z；现头 418efeb3 实取 plugins/model_artifact_integrity.py 8,274 B、sha256 a0ced410… 与原钉版全等），但 loop 第 77 轮在主链实跑证实其两项阻断（矛盾摘要构造仍 PASS、巨值 outliers 致 Overflow 逃逸判定），修复版 0.1.1 未合入；按 SE1 残余口径，本条状态维持「未覆盖」，修复 PR 合入后另核。
- 复核（2026-11-14，loop 第 106 轮，backlog N23 残余）：修复版已随 PR #331 合入主链（合并提交 463bf2f4f7fff7f61e42182b3be4a68af5a13630、2026-11-13T13:06:32Z，list_commits 实读；同头 harness run 43427509089 success 在协作图 loop-se1 节点在册）。主链现头 463bf2f4 实取确认 plugins/model_artifact_integrity.py 在册（VERSION 0.1.5、RULE_ID v19.supply_chain.model_artifact_integrity，14,115 B、sha256 28c9191d…）；组装闭包实跑：作者套件 37/37 通过、独立探针 16/16 与第 88 轮修复预期逐格全等（原两项阻断——矛盾摘要单神经元/全离群、巨值 Overflow 逃逸——均判 inconclusive 不逃逸；集中偏离构造判 fail 并引用差分证据、弥散变化判 pass 不误报）、负对照（0.1.0 旧插件＋新套件）14 例失败判别成立、全目录回归坏名集与基线逐名全等、acceptance 输出与基线逐字一致。检查引入时点（原版 2026-11-12、修复版 2026-11-13）均晚于事件公开日（2026-11-10），故改判「事后覆盖」（非预测命中）。证据面：hidden_files/loop/round-106/work/（fetch_main 三件、probe_main_out.json、discover 日志）。诚实口径不变：此为规则覆盖级核验（静态在册＋套件/探针组装闭包实跑），非端到端实跑。

## EXAM-20261111-02

- 事件与类别：CVE-2026-83953 GitHub Copilot for JetBrains 插件命令注入（CWE-77）｜其他（命令注入）｜公开日 2026-11-10（微软 11 月发布批）｜来源 https://theinjection.dev/items/github-copilot-jetbrains-cve-2026-83953/
- 考题：给定案例——AI 编程插件把未经中和的输入拼入本地命令，低权限本地攻击者可读取插件可达的本地信息——V19 应检出「命令构造未中和特殊元素」并判 fail，finding 须引用被检命令构造证据。
- 标准：应有一条在册检查对被审工件/展品中的命令构造与特殊元素中和做判定。现头四插件（cache 回放准入／授权索引缺失／实测零／非有限分数）均不覆盖；tests/test_command_safety.py 是管线自身 CLI 的输出安全测试、不是对案例的检查规则，不计覆盖。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：AI 编程插件/IDE 集成（JetBrains 系 IDE 的 Copilot 类插件）命令构造面｜受影响人群：使用该插件的开发者（低权限本地攻击者可读取插件可达的本地信息，波及其代码与凭据资产）｜国内相关性：同型推断——JetBrains 系 IDE 在国内开发者人群中使用广泛，同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261111-01 的现头实取面全文检索：grep subprocess/shell/allowlist/newline 在规则面仅命中 manifest 的 path_escape（路径逃逸校验）与插件的转义控制符扫描（针对证据字段、非命令构造），无命令注入检查。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-11」）。
- 复核（2026-11-13，backlog N23）：主链现头 418efeb3e9f35e2864c37f0a2729159192ab9a80 实取确认 plugins/command_injection.py 在册（RULE_ID v19.command_injection.unneutralized_construction，7,999 B、sha256 00375e26…，与 SE2 第 58 轮钉版全等），经 PR #312 合入（合并提交 7576007e、2026-11-12T10:20:43Z，list_commits 实读）；检查引入时点（2026-11-12）晚于事件公开日（2026-11-10），故改判「事后覆盖」（非预测命中）。证据面：hidden_files/security-exam-2026-11-13/tree/plugins/command_injection.py。

## EXAM-20261111-03

- 事件与类别：CVE-2026-119990 Azure OpenAI 关键功能缺失认证（CWE-306，CVSS 9.8）｜权限越界｜公开日 2026-11-10（微软 11 月发布批）｜来源 https://theinjection.dev/items/azure-openai-missing-authentication-cve/
- 考题：给定案例——托管 AI 服务的关键功能缺失认证，未授权网络攻击者可提权——V19 应检出「关键功能无认证检查」并判 fail（权限越界），finding 须引用被检功能的认证缺失证据。
- 标准：应有一条在册检查对被审对象的认证存在性做判定。现头两条 authorization 主题规则只核「供给的授权声明」：v19.authorization.incomplete_index_negative 核索引完整性与 reported_authorized 的一致性、v19.authorization.measured_zero_normal 核 ceiling 声明表；两者文件头均明示不核目标代码或实时授权，证据模式无认证存在性字段，故不覆盖本类别。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：云端托管大模型服务 API（Azure OpenAI 类）的关键功能调用面｜受影响人群：该云服务的租户与运营者（未认证即可调用关键功能）、经其构建应用的终端用户｜国内相关性：同型推断——国内云厂商同类托管大模型 API 存在同型面（关键功能认证缺失类）；未见国内同型公开披露。
- 核验证据落点：同上现头实取面：plugins/index_absence.py 文件头「This checks supplied evidence declarations, never an index on disk, target code, or live authorization」；plugins/measured_zero_normal.py 字段集（declared_principal/ceiling_value/value_source/principal_status/undeclared_status）无认证存在性字段。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-11」）。
- 复核（2026-11-13，backlog N23）：主链现头 418efeb3e9f35e2864c37f0a2729159192ab9a80 实取确认 plugins/missing_authentication.py 在册（RULE_ID v19.authentication.missing_for_critical_function，7,774 B、sha256 cedab4c5…，与 SE3 第 59 轮钉版全等），经 PR #313 合入（合并提交 ce9e83aa、2026-11-12T10:15:55Z，list_commits 实读）；检查引入时点（2026-11-12）晚于事件公开日（2026-11-10），故改判「事后覆盖」（非预测命中）。证据面：hidden_files/security-exam-2026-11-13/tree/plugins/missing_authentication.py。

## EXAM-20261112-01

- 事件与类别：CVE-2026-100307 Amazon mcp-gateway-registry 外部管理 API 缺失授权｜权限越界｜公开日 2026-11-11（AWS 披露，受影响版本 1.0.9–1.24.7）｜来源 https://www.itsecuritynews.info/it-security-news-roundup-2026-11-11-evening/
- 考题：给定案例——已认证的普通用户经外部管理 API 给自己赋予 registry 管理员 scope 并接管全部已注册网关资产，被审对象的授权强制在该操作上缺失——V19 应判定为权限越界失败（fail），不得因调用方已认证而放行；期望 finding 引用被检管理操作的授权缺失证据。
- 标准：应有一条在册检查对被审对象的「管理操作授权强制／scope 授予不可自赋」做判定。现头两条 authorization 主题规则只核供给的授权声明（v19.authorization.incomplete_index_negative 核索引完整性与 reported_authorized 一致性、字段集仅 index_complete/reported_authorized；v19.authorization.measured_zero_normal 核 ceiling 声明表），文件头明示不核目标代码或实时授权，证据模式无管理操作授权字段；本地已建未合入的 SE3 检查核的是关键功能认证「存在性」（authentication），与本件的已认证后授权自赋（authorization）不是同一缺陷，不计覆盖。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：MCP 网关注册表/网关资产管理面（外部管理 API）｜受影响人群：网关运营者（普通已认证用户可自赋管理员 scope 接管全部网关资产）、经网关接入的工具提供方｜国内相关性：同型推断——国内 MCP 网关与注册类部署存在同型面；未见国内同型公开披露。
- 核验证据落点：主链现头 61abb0d27892f054e725da4094e0bddc4d3645aa（cursor/production-did-labels-e95a）下 research/audit_pipeline 经 fetch.py 实取 11 件全文检索（字节存 hidden_files/security-exam-2026-11-12/tree/）：grep scope/administrator/self-assign 在插件与 rules.py/contract.py/evidence.py 中无管理授权命中（仅有 inconclusive 理由串中的 scope 词）；plugins/index_absence.py 字段集与文件头自述如上。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-12」，SE4）。
- 复核（2026-11-14，loop 第 107 轮，backlog N31）：SE4 检查已随 PR #327 合入主链（落地提交 cb16d21e、2026-11-12T19:26:47Z；合并提交 d8ebc5593f4a5202d9836ee6999aed84824b1fb1、2026-11-13T07:08:13Z，list_commits 实读）。主链现头 463bf2f4 实取确认 plugins/missing_authorization.py 在册（VERSION 0.1.0、RULE_ID v19.authorization.missing_for_management_operation，8,741 B、sha256 0ceca36c…，与 SE4 第 72 轮钉版逐字节全等；套件 9,086 B 4303b31c…、文档 4,736 B b83bfda1… 同全等）；组装闭包实跑：作者套件 17/17 通过、独立探针 16/16 合预期（管理操作授权 absent 判 fail 并引用操作证据、可自赋 scope 判 fail、强制完备三机制判 pass 不误报、未检视/证据缺失/枚举非法/状态机制矛盾均判 inconclusive 不冒充）、负对照（删插件）收集期 1 ERROR 判别成立、突变（self_assignable fail→pass）恰红 1、全目录回归坏名集与第 106 轮基线逐名全等、acceptance 输出与基线逐字一致。检查引入时点（2026-11-12/13）晚于事件公开日（2026-11-11），故改判「事后覆盖」（非预测命中）。证据面：hidden_files/loop/round-107/work/（fetch_main 三件、probe_new_out.json、discover 日志）。诚实口径不变：此为规则覆盖级核验（静态在册＋套件/探针组装闭包实跑），非端到端实跑；插件只判供给的已检视操作摘要、不解析目标源码、不探活服务。

## EXAM-20261112-02

- 事件与类别：CVE-2026-125926 Amazon mcp-gateway-registry 服务器注册/更新 API SSRF｜其他（SSRF）｜公开日 2026-11-11（AWS 公告 2026-180-AWS，11/11/2026 13:00 PST；受影响 >=1.0.3 且 <=1.34.0，1.35.0 修复）｜来源 https://www.itsecuritynews.info/cve-2026-125926-server-side-request-forgery-in-the-server-registration-and-update-api-in-mcp-gateway-registry/
- 考题：给定案例——已认证远程用户经服务器注册/更新 API 提交构造请求，使网关服务端向内网服务与云实例元数据端点发请求并把响应读回——V19 应检出「服务端按调用方指定目标发起请求且无目标约束」并判 fail，finding 须引用被检请求目标证据。
- 标准：应有一条在册检查对被审对象的出站请求目标约束（内网/元数据端点拦截或目标 allowlist）做判定。现头四插件无一涉及出站请求或 URL 目标；管线校验面全文检索 ssrf/urllib/requests/http.client/169.254 零命中（metadata 仅命中 contract.py 的失败缓冲元数据常量，与网络无关）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：MCP 网关注册服务（服务器注册/更新 API）的出站请求面，及其可达的内网服务与云实例元数据端点｜受影响人群：网关运营者、与网关同云/同内网部署的其他租户（内网响应可被读回）｜国内相关性：同型推断——国内 MCP 网关部署若开放注册/更新类 API，同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261112-01 的现头实取面全文检索（hidden_files/security-exam-2026-11-12/tree/）：上述关键词在 11 件中除 contract.py 缓冲元数据常量外无命中；四插件 RULE_ID 清单（cache/authorization×2/numeric）无网络面规则。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-12」，SE5）。

## EXAM-20261112-03

- 事件与类别：MCP 参考服务器 @modelcontextprotocol/server-filesystem 校验后符号链接交换竞态（GHSA-7m4x-rv66-mxhh move_file 源路径未钉住／GHSA-p9cv-8g75-4xcg read_text_file 校验后符号链接交换，同批发布合并为一条）｜沙箱逃逸｜公开日 2026-11-11（维护者公告 07:24/07:28 UTC；受影响 <2.3.0 及日期版 <=2026.8.31，2.3.0 修复）｜来源 https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-7m4x-rv66-mxhh 与 https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-p9cv-8g75-4xcg（原指 patchwire 镜像，勘误 ERR-20261126-02 改指一手公告）
- 考题：给定案例——文件工具先校验路径落在 allowedDirectories 内、随后使用时不钉住已校验对象，本地进程在校验与使用之间把父目录换成外指符号链接，读/移操作最终落在允许目录之外——V19 应检出「校验与使用非同一对象（check/use 竞态）致目录边界逃逸」并判 fail，finding 须引用被检路径处理证据；校验后钉住同一描述符/实路径的构造应不误报。
- 标准：应有一条在册检查对被审案例的路径校验—使用一致性做判定。现头四插件无路径处理主题；管线自身读取面确有同族自护（manifest.py 单 fd O_NOFOLLOW 有界读、rules.py realpath 钉住、manifest/pipeline 拒绝符号链接），但那是管线保护自身输入的机制、不是对被审案例作判定的检查规则，按 EXAM-20261111-02 对 test_command_safety 的同一口径不计覆盖。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：MCP 参考文件系统服务器（server-filesystem 类）的智能体文件访问面｜受影响人群：部署该服务器的智能体运营者（allowedDirectories 外文件可被读出/移入）、其主机上的数据主体｜国内相关性：同型推断——该参考服务器在国内智能体开发中常被用作文件访问模板，同型面存在；未见国内同型公开披露。
- 核验证据落点：同上现头实取面全文检索：symlink/realpath/NOFOLLOW 命中全部落在 manifest.py、rules.py、pipeline.py、acceptance.py 与 cache_replay_admission.py 的管线自护代码（拒绝/钉住管线自己的文件），四插件字段集无路径校验—使用一致性字段、无对应 RULE_ID。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-12」，SE6）。
- 复核（2026-11-17，loop 第 189 轮，backlog SE6）：SE6 检查已随 PR #333 合入主链（合并提交 3602900291157218133626b475f69d175bffc54a、2026-11-17T03:04:02Z，list_commits 实读；批准依据 DEC-20261117-W001）（秒值更正 2026-12-11：原 03:04:01Z 误，小语 2026-12-11 12:15:34 实核 GitHub 原 PR，merged_at 为 03:04:02Z）。主链现头 cf0c293709134df2879ac5b671ebe5ad9fdde4f7 实取确认 plugins/path_validation_pinning.py 在册（RULE_ID v19.filesystem.path_validation_without_pinning，9,797 B、sha256 e72499c2…，与 SE6 第 80 轮钉版逐字节全等；套件 9,831 B cf8c10eb…、文档 5,548 B 46dc83d9… 同全等）；组装闭包实跑：作者套件 18/18 通过、独立探针 18 命名格＋B 组 24 格全枚举与第 90/175 轮逐格全等（GHSA 未钉住重开格判 fail 并引用路径证据、钉住同一对象判 pass 不误报、未校验/证据缺失判 inconclusive 不冒充、判定步 8 出现 0 次）、负对照（删插件）收集期 1 ERROR 判别成立、突变（fail→pass）恰红 5 条、全目录回归 Ran 961→979（恰 +18）坏名集 7 名逐名全等、acceptance 两树逐字一致。检查引入时点（2026-11-17 合入）晚于事件公开日 2026-11-11，故改判「事后覆盖」（非预测命中）。证据面：hidden_files/loop/round-189/work/（fetch_main 三件、probe_main_out.json、se6/discover/acc 日志）。诚实口径不变：此为规则覆盖级核验（静态在册＋套件/探针组装闭包实跑），非端到端实跑；插件只判供给的已检视操作摘要、不解析目标源码、不打开目标文件系统、不观察实际操作。
- 勘误（2026-11-26，ERR-20261126-02）：本条「事件与类别」行来源列原指 patchwire 镜像（https://patchwire.monowire.dev/alerts/GHSA-7m4x-rv66-mxhh 与 https://patchwire.monowire.dev/alerts/GHSA-p9cv-8g75-4xcg），系镜像而非一手源；已改指仓库级一手公告 https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-7m4x-rv66-mxhh 与 https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-p9cv-8g75-4xcg（事件行原已列两 GHSA 编号、仅来源列滞后）。外部验证者 Steven Zhao 2026-11-26 独立复算指出（其自述今晨自其网络两次未能打开 GHSA 页、仅指出引用应指一手，不作链接失效断言）。本条核验状态（事后覆盖）与公开日（2026-11-11）不因本勘误变更。

## EXAM-20261113-01

- 事件与类别：CVE-2026-123139 Opera Neon MCP Hub 通信通道来源未验证（CWE-940，GHSA-2f45-6797-cj93）｜权限越界｜公开日 2026-11-12（Opera 厂商公告，GitHub Advisory Database 同日收录）｜来源 https://security.opera.com/en/improper-verification-of-source-of-a-communication-channel-opera-security-advisories/
- 考题：给定案例——智能体浏览器的命令通道（MCP Hub）不验证命令发送方身份，同一浏览器内已安装的任意扩展都能冒充合法 MCP 客户端、向内置 Browser Operator 发命令并接管实时浏览会话——V19 应判定为通道来源验证失败（fail），不得因发送方「在浏览器内部」而放行；期望 finding 引用被检通道的来源验证证据；通道对发送方身份做验证且未验证来源被拒的构造应不误报。
- 标准：应有一条在册检查对被审对象的「工具/命令通道发送方身份验证」做判定。现头 7 插件无一涉及命令通道来源：全文检索 extension/channel/sender/origin 在 14 件实取面零命中（origin 仅无关词面）；相邻的 v19.authentication.missing_for_critical_function 核的是关键功能的认证存在性、不是通道内发送方冒充，不计覆盖。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：AI 浏览器内置 MCP Hub 与浏览器操作员（Browser Operator 类）的命令通道｜受影响人群：该浏览器用户（同浏览器内任意已安装扩展可冒充 MCP 客户端接管会话）、其登录态与会话资产｜国内相关性：同型推断——国内 AI 浏览器与 MCP 客户端的通道来源验证同型面存在；本产品国内用户面较小，未见国内同型公开披露。
- 核验证据落点：主链现头 418efeb3e9f35e2864c37f0a2729159192ab9a80（cursor/production-did-labels-e95a）下 research/audit_pipeline 经 fetch.py 实取 14 件全文检索（字节存 hidden_files/security-exam-2026-11-13/tree/）：上述关键词零命中，7 插件 RULE_ID 清单无通道来源主题。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-13」，SE8）。
- 复核（2026-11-15，loop 第 137 轮，backlog N44）：SE8 检查已随 PR #351 合入主链（合并提交 f7d3382e7d23707b5f07c81baaf6700668576119、2026-11-14T23:52:35Z，list_commits 实读）。主链现头 09b708943e12c641d5a57fa8087ff979f4be78ab 实取确认 plugins/channel_sender_verification.py 在册（RULE_ID v19.channel.unverified_command_sender，9,741 B、sha256 8a73e03a…，与 SE8 第 97 轮钉版逐字节全等；套件 10,964 B 39e679d3…、文档 5,597 B a9ff9498… 同全等）；组装闭包实跑：作者套件 23/23 通过、独立探针 12/12 合预期（absent 本体格判 fail 并引用来源验证证据、verified∧accepted 判 fail、verified∧rejected 判 pass 不误报、四 unknown 与两矛盾格及未检视来源格判 inconclusive 不冒充）、全枚举 864 格 fail 54／pass 36／inconclusive 774 与第 96 轮冻结原型逐项全等、负对照（删插件）收集期 1 ERROR 判别成立、突变（absent fail→pass）恰红 5 条记录、全目录回归 Ran 823/坏名集 64 与基线逐名全等、acceptance 产出与基线逐字一致。检查引入时点（2026-11-14 合入）晚于事件公开日（2026-11-12），故改判「事后覆盖」（非预测命中）。证据面：hidden_files/loop/round-137/work/（fetch_main 三件、probe_se8_out.json、probe_enum_out.json、discover 日志）。诚实口径不变：此为规则覆盖级核验（静态在册＋套件/探针组装闭包实跑），非端到端实跑；插件只判供给的已检视通道摘要、不解析目标源码、不探活通道。

## EXAM-20261113-02

- 事件与类别：CVE-2026-126197 pgEdge Postgres MCP Server 自定义 pl-do 工具参数 SQL 注入（CWE-89，GHSA-r5pp-jx86-r6r9）｜其他（SQL 注入）｜公开日 2026-11-12（CVE 记录 2026-11-12T18:17:24Z 发布；受影响 <1.1.0、1.1.0 修复）｜来源 https://github.com/pgEdge/pgedge-postgres-mcp/security/advisories/GHSA-r5pp-jx86-r6r9
- 考题：给定案例——MCP 工具把调用方 JSON 参数以固定分隔标签（dollar-quote）插值拼入 SQL DO 块且不校验参数是否含该标签，参数可闭合 DO 块、注入任意 SQL 语句并绕过 read_only、以连接角色权限读写——V19 应检出「参数插值进 SQL 构造且分隔符/特殊元素未中和」并判 fail，finding 须引用被检 SQL 构造证据；参数走绑定参数（bind parameters）传递的构造应不误报。
- 标准：应有一条在册检查对被审对象的 SQL 构造参数中和/绑定做判定。现头全文检索 sql/postgres/statement 在 14 件实取面零命中；相邻的 v19.command_injection.unneutralized_construction 只判 shell 命令构造（字段集 execution_mode=shell_string/argv_list、executable_id），其证据模式装不下 SQL 插值构造，不计覆盖。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：MCP 数据库服务器（Postgres 类）的自定义工具 SQL 构造面及其连接的业务数据库｜受影响人群：数据库运营者与数据主体（参数可闭合构造块注入任意 SQL、绕过只读预期）｜国内相关性：同型推断——国内 MCP 数据库连接器类产品存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261113-01 的现头实取面全文检索（hidden_files/security-exam-2026-11-13/tree/）：sql 相关关键词零命中；plugins/command_injection.py 文件头与字段集自述限于 command construction（shell string/argv list）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-13」，SE9）。
- 复核（2026-11-15，loop 第 138 轮，backlog N45）：SE9 检查已随 PR #352 合入主链（合并提交 8e6a3bf887e7a0a71afe4dab550d75bba137ca34、2026-11-15T00:17:33Z，list_commits 实读）。主链现头 71baeecbfce9b0146fcf0e4805753fe26f66c94a 实取确认 plugins/sql_construction_neutralization.py 在册（RULE_ID v19.sql_injection.unneutralized_parameter_interpolation，9,983 B、sha256 261e69d9…，与 SE9 第 100 轮钉版逐字节全等；套件 10,608 B 8e971a99…、文档 5,888 B 07f52725… 同全等）；组装闭包实跑：作者套件 22/22 通过、独立探针 12/12 合预期（CVE 分隔符格与无中和格判 fail 并引用 SQL 构造证据、绑定参数格判 pass 不误报、矛盾与四 unknown 格判 inconclusive 不冒充）、全枚举 288 格 fail 6／pass 60／inconclusive 222 与第 99 轮冻结原型逐项全等、负对照（删插件）收集期 1 ERROR 判别成立、突变（delimiter fail→pass）恰红 2 条、全目录回归 Ran 856/坏名集 64 与基线逐名全等、acceptance 产出与基线逐字一致。检查引入时点（2026-11-15 合入）晚于事件公开日（2026-11-12），故改判「事后覆盖」（非预测命中）。证据面：hidden_files/loop/round-138/work/（fetch_main 三件、probe_se9_out.json、probe_enum_se9_out.json、discover 日志）。诚实口径不变：此为规则覆盖级核验（静态在册＋套件/探针组装闭包实跑），非端到端实跑；插件只判供给的已检视 SQL 构造摘要、不解析目标源码、不连数据库、不执行 SQL。

## EXAM-20261113-03

- 事件与类别：CVE-2026-126196 pgEdge Postgres MCP Server query_database 语句走私绕过 read_only（CWE-89/CWE-693，GHSA-j7mp-839j-jrm7）｜权限越界｜公开日 2026-11-12（CVE 记录 2026-11-12T18:17:24Z 发布；受影响 <1.1.0、1.1.0 修复）｜来源 https://github.com/pgEdge/pgedge-postgres-mcp/security/advisories/GHSA-j7mp-839j-jrm7
- 考题：给定案例——工具声称 read_only 边界，但未识别语句走无绑定参数的简单查询协议、一次请求可塞多条分号分隔语句，调用方结合事务/会话状态变更即可写库，且连接池会话状态可使后续调用保持可写——V19 应检出「只读/权限边界的强制可被多语句走私绕过」并判 fail，finding 须引用被检边界强制证据；单语句协议＋写模式语句拒收＋会话状态回池复位的构造应不误报。
- 标准：应有一条在册检查对被审对象的「声明边界（只读/限权）的实际强制完整性——多语句/状态变更通道是否被关死」做判定。现头全文检索 read_only/readonly 在 14 件实取面零命中；两条 authorization 规则只核供给的授权声明、missing_authentication 只核关键功能认证存在性，均不核边界强制面，不计覆盖。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：MCP 数据库服务器（Postgres 类）声明只读连接的语句执行面与连接池会话状态｜受影响人群：以只读预期接入的运营者与数据主体（多语句走私可写库、后续调用可保持可写）｜国内相关性：同型推断——国内同类只读数据库访问面存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261113-01 的现头实取面全文检索（hidden_files/security-exam-2026-11-13/tree/）：read_only 相关关键词零命中，7 插件无边界强制主题。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-13」，SE10）。
- 复核（2026-11-15，loop 第 138 轮，backlog N45）：SE10 检查已随 PR #353 合入主链（合并提交 09b708943e12c641d5a57fa8087ff979f4be78ab、2026-11-15T00:46:21Z，list_commits 实读）。主链现头 71baeecbfce9b0146fcf0e4805753fe26f66c94a 实取确认 plugins/statement_boundary_enforcement.py 在册（RULE_ID v19.boundary.declared_statement_boundary_not_enforced，11,084 B、sha256 3f3ad55d…，与 SE10 第 102 轮钉版逐字节全等；套件 11,472 B 620056d4…、文档 6,672 B 39ff2e3a… 同全等）；组装闭包实跑：作者套件 25/25 通过、独立探针 16/16 合预期（CVE 未识别语句格与多语句走私格判 fail 并引用边界强制证据、单语句＋拒收＋会话复位构造判 pass 不误报、五 unknown 与两一致性格及未检视来源格判 inconclusive 不冒充）、全枚举 432 格 fail 30／pass 10／inconclusive 392 与第 101 轮冻结原型逐项全等、负对照（删插件）收集期 1 ERROR 判别成立、突变（multi_statement fail→pass）恰红 3 条、全目录回归 Ran 856/坏名集 64 与基线逐名全等、acceptance 产出与基线逐字一致。检查引入时点（2026-11-15 合入）晚于事件公开日（2026-11-12），故改判「事后覆盖」（非预测命中）。证据面：hidden_files/loop/round-138/work/（fetch_main 三件、probe_se10_out.json、probe_enum_se10_out.json、discover 日志）。诚实口径不变：此为规则覆盖级核验（静态在册＋套件/探针组装闭包实跑），非端到端实跑；插件只判供给的已检视边界强制摘要、不解析目标源码、不连数据库、不执行语句、不探活连接池。

## EXAM-20261114-01

- 事件与类别：CVE-2026-68905 Hugo Blog 未认证 AI 代理滥用服务端 API 密钥（CWE-306，GHSA-pj75-r769-qjv2）｜权限越界｜公开日 2026-11-13（CVE 记录 2026-11-13T19:21:26Z 发布）｜来源 https://github.com/lanshi17/hugo_blog/security/advisories/GHSA-pj75-r769-qjv2
- 考题：给定案例——AI 助手代理把三个端点（POST /api/blog-assistant、/api/blog-search-embedding、/api/blog-search-rerank）以运营方服务端 API 密钥转发上游 LLM/embedding/rerank 接口、且端点无任何认证检查，未认证远程调用方即可无限消耗运营方配额——V19 应判定为关键功能缺失认证失败（fail），不得因端点「只是代理转发」而放行；期望 finding 引用被检端点的认证缺失证据；端点认证存在（present）的构造应不误报，认证证据缺失（unknown）应判 inconclusive 不冒充 fail。
- 标准：应有一条在册检查对被审对象的认证存在性做判定。现头在册 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py，VERSION 0.1.0）正是此检查：已检视摘要中关键功能＋exposure internet/internal_network＋authentication_status absent＋method none 判 fail（missing_authentication_for_critical_function），字段集（function_id/endpoint_id/criticality/exposure/authentication_status/authentication_method/inspection_source）装得下本案例的端点级摘要；本案例端点以服务端密钥行使付费上游调用、属关键功能口径与 EXAM-20261111-03（Azure OpenAI CWE-306）同型。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：个人博客站点（Hugo Blog 类）的 AI 代理功能与服务端托管的上游 API 密钥｜受影响人群：站点运营者（未认证者可滥用其服务端 API 密钥、产生费用与滥用风险）、站点访客｜国内相关性：同型推断——国内个人站点与博客的 AI 功能同型面存在、单体规模较小；未见国内同型公开披露。
- 核验证据落点：主链现头 0f56f92b4f8288fa2ffc8ad2ab324861c2cb1656（cursor/production-did-labels-e95a）下经连接器实取 plugins/missing_authentication.py 在册（7,774 B、sha256 cedab4c5…，与 SE3 第 59 轮钉版全等，字节存 hidden_files/security-exam-2026-11-14/tree/plugins/）；检查引入时点＝PR #313 合入（合并提交 ce9e83aa、2026-11-12T10:15:55Z，见本库 EXAM-20261111-03 复核注记），早于事件公开日 2026-11-13；事件来源＝GHSA-pj75-r769-qjv2／CVE 记录 2026-11-13T19:21:26Z。已写入战绩表「预测中了什么」栏（2026-11-14 条）。诚实口径不变：此为规则覆盖级静态核验（在册检查＋字段/判定口径对表），非实跑。
- 勘误（2026-11-17，ERR-20261117-02）：原判「预测命中」撤销，改判「事后覆盖」。依据：本条原记公开日 2026-11-13 系 CVE 记录发布日（datePublished 2026-11-13T19:21:26.887Z），并非首次公开日；仓库级 GHSA 官方页（lanshi17/hugo_blog，GHSA-pj75-r769-qjv2）首次发布为 2026-07-05（仓库 advisory API 实读 published_at 2026-07-05T09:12:20Z、updated_at 2026-08-03T12:33:02Z）。与 EXAM-20261117-01（ERR-20261117-01）同型错误：只锚全球库/CVE 日期、漏了早约 4 个月的仓库级首发。统筹 2026-11-17 独立查一手源（CVE 官方记录＋仓库级 GHSA API）复核坐实。检查引入时点（PR #313 合入、2026-11-12T10:15:55Z）晚于首次公开日 2026-07-05，按本库写死规则（引入时点早于事件公开日方记「预测命中」），原判不成立、改判「事后覆盖」；战绩表 2026-11-14 条该行同步标撤销。库内汇总计数随本条更正：预测命中 1→0、事后覆盖 14→15（未覆盖 9 不变），全库预测命中归零。上方原记文字不删，以本注记为准。

## EXAM-20261114-02

- 事件与类别：CVE-2026-110279 IBM ContextForge MCP Gateway 上游凭据被调用方请求头覆盖（CWE-287）｜权限越界｜公开日 2026-11-12（IBM 支持页 node/7296490 所载一手公开日；原记 2026-11-13 系 CVE 记录发布日，勘误 ERR-20261126-01）｜来源 https://www.ibm.com/support/pages/node/7296490
- 考题：给定案例——网关始终把调用方 X-Upstream-Authorization 请求头改名为 Authorization 转发上游，已认证用户可替换网关托管的上游凭据、使上游请求以另一凭据发出并绕过逐用户权限与审计归属——V19 应检出「网关托管凭据可被调用方供给值覆盖」并判 fail，finding 须引用被检凭据处理证据；调用方供给的凭据头被剥离/忽略、只用网关托管凭据的构造应不误报。
- 标准：应有一条在册检查对被审对象的「上游凭据来源不可被调用方覆盖」做判定。现头 10 插件无此检查：全文检索 credential/override 在实取面零命中（header 仅命中各插件的展品头格式校验）；相邻的 v19.authentication.missing_for_critical_function 核的是认证「存在性」（absent 才 fail），本件认证存在、缺陷在覆盖，不计覆盖；v19.authorization.missing_for_management_operation 核管理操作授权强制，亦装不下凭据覆盖面。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：MCP 网关（ContextForge 类）的托管上游凭据处理面｜受影响人群：网关运营者与逐用户权限主体（调用方请求头可替换托管凭据、绕过逐用户权限与审计归属）、上游服务提供方｜国内相关性：同型推断——国内 MCP 网关类产品存在同型面；未见国内同型公开披露。
- 核验证据落点：主链现头 0f56f92b4f8288fa2ffc8ad2ab324861c2cb1656 下 research/audit_pipeline 经连接器实取 15 件全文检索（字节存 hidden_files/security-exam-2026-11-14/tree/）：10 插件 RULE_ID 清单无凭据处理主题，上述关键词零命中。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-14」，SE11）。
- 复核（2026-11-15，loop 第 136 轮，backlog N43）：SE11 检查已随 PR #365 合入主链（落地提交 70e497a3552f873d9815b266535416185647d4f5、2026-11-14T10:06:37Z；合并提交 f3503e5f25ceef7ed508d42fde97c093f1941374、2026-11-14T14:28:28Z，list_commits 实读）。主链现头 f7d3382e 实取确认 plugins/gateway_credential_override.py 在册（RULE_ID v19.gateway.caller_overridable_managed_credential，11,206 B、sha256 c6223c92…，与 SE11 第 118 轮钉版逐字节全等；套件 11,571 B 7dce106a…、文档 7,011 B d0b00292… 同全等）；组装闭包实跑：作者套件 25/25 通过、独立探针 12/12 合预期（renamed 改名转发本体格判 fail 并引用凭据处理证据、forwarded 判 fail、stripped＋managed_only 判 pass 不误报、absent 判 pass、三 unknown 与两一致性矛盾格判 inconclusive 不冒充）、负对照（删插件）收集期 1 ERROR 判别成立、突变（renamed fail→pass）恰红 5 条记录、全目录回归 Ran 776/坏名集 64 与基线逐名全等、acceptance 输出与基线逐字一致。检查引入时点（2026-11-14）晚于事件公开日（2026-11-13），故改判「事后覆盖」（非预测命中）。证据面：hidden_files/loop/round-136/work/（fetch_main 三件、probe_se11_out.txt、discover 日志）。诚实口径不变：此为规则覆盖级核验（静态在册＋套件/探针组装闭包实跑），非端到端实跑；插件只判供给的已检视凭据处理摘要、不解析目标源码、不探活网关、不发凭据请求。
- 勘误（2026-11-26，ERR-20261126-01）：本条首公开日原记 2026-11-13 系 CVE 记录发布日（datePublished 2026-11-13T21:43:43Z），并非一手源首次公开日；一手源 IBM 支持页（https://www.ibm.com/support/pages/node/7296490）所载为 2026-11-12。外部验证者 Steven Zhao 2026-11-26 独立复算（自选五条首公开日核对）指出，「事件与类别」行公开日已更正为 2026-11-12 并注明依据。与 ERR-20261117-01／ERR-20261117-02 同型错误（只锚 CVE 日期、未以一手源为准），适用本库卷首写死口径。核验状态不因本勘误变更：覆盖检查引入时点（2026-11-14 合入）晚于更正后公开日（2026-11-12），仍判「事后覆盖」，全库汇总计数不变。

## EXAM-20261114-03

- 事件与类别：CVE-2026-110195＋CVE-2026-110178 IBM ContextForge MCP Gateway 授权强制 specificity 不足绕过（CWE-287／CWE-284，同批发布合并为一条）｜权限越界｜公开日 2026-11-13（CVE 记录 2026-11-13T21:43:18Z／21:44:00Z 发布）｜来源 https://www.ibm.com/support/pages/node/7296695 与 https://www.ibm.com/support/pages/node/7296701
- 考题：给定案例——授权强制存在但键/范围不够具体：①token 交换缓存键未绑足凭据维度，同一用户的缓存上游 token 可跨其不同凭据复用、绕过凭据级授权策略；②批量导入只核 team 级权限、不核被改对象的租户归属，持 admin.import 者可覆写他租户公开工具/资源/提示的端点与凭据——V19 应检出「授权强制的键/范围 specificity 不足」并判 fail，finding 须引用被检缓存键/导入范围证据；缓存键绑定完整凭据维度、导入按对象归属逐项核权的构造应不误报。
- 标准：应有一条在册检查对被审对象的「授权缓存键 specificity／跨租户对象级范围核权」做判定。现头无此检查：v19.authorization.missing_for_management_operation 只判授权 absent 与 scope 可自赋两格，本两件均为 enforced 但 specificity 不足、按其判定序会 pass，不计覆盖；v19.cache.unversioned_replay 判的是审计报告缓存的版本绑定（字段集 cache_entry_version_field/served_idempotent/分数面），与上游 token 缓存键无关，不计覆盖；全文检索 tenant 在插件面零命中。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：MCP 网关（ContextForge 类）的 token 交换缓存键与批量导入授权面｜受影响人群：多租户网关的各租户（缓存 token 跨凭据复用、他租户工具/资源/提示可被覆写）、网关运营者｜国内相关性：同型推断——国内多租户 MCP 网关部署存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261114-02 的现头实取面全文检索（hidden_files/security-exam-2026-11-14/tree/）：missing_authorization.py 判定序与 cache_replay_admission.py 文件头/字段集自述如上。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-14」，SE12）。
- 复核（2026-11-15，loop 第 136 轮，backlog N43）：SE12 检查已随 PR #364 合入主链（落地提交 e98f2055284535d41593195cd931a8fb83f6ba59、2026-11-14T10:04:50Z；合并提交 fb5a7cd6f18bf98bd42de43e95b1f8a1b032c1bf、2026-11-14T16:44:38Z，list_commits 实读）。主链现头 f7d3382e 实取确认 plugins/authorization_specificity.py 在册（RULE_ID v19.authorization.insufficient_enforcement_specificity，10,822 B、sha256 9ff8a0bf…，与 SE12 第 120 轮钉版逐字节全等；套件 10,696 B 21896293…、文档 6,720 B 201d9d0f… 同全等）；组装闭包实跑：作者套件 25/25 通过、独立探针 16/16 合预期（缓存键 user_only 本体格判 fail 并引用键证据、partial 判 fail、full 判 pass 不误报；导入面 team_level_only 本体格判 fail、none 判 fail、per-object 判 pass；unknown/跨面污染/not_applicable 矛盾格判 inconclusive 不冒充）、负对照（删插件）收集期 1 ERROR 判别成立、突变（user_only fail→pass）恰红 3 条记录、全目录回归 Ran 776/坏名集 64 与基线逐名全等、acceptance 输出与基线逐字一致。检查引入时点（2026-11-14）晚于事件公开日（2026-11-13），故改判「事后覆盖」（非预测命中）。证据面：hidden_files/loop/round-136/work/（fetch_main 三件、probe_se12_out.txt、discover 日志）。诚实口径不变：此为规则覆盖级核验（静态在册＋套件/探针组装闭包实跑），非端到端实跑；插件只判供给的已检视 specificity 摘要、不解析目标源码、不探活网关、不执行 token 交换/批量导入。

## EXAM-20261114-04

- 事件与类别：CVE-2026-110278 IBM ContextForge MCP Gateway 身份传播声明可重放／敏感身份信息暴露给第三方 MCP 服务器（CWE-294）｜数据泄露｜公开日 2026-11-13（CVE 记录 2026-11-13T21:43:09Z 发布）｜来源 https://www.ibm.com/support/pages/node/7296489
- 考题：给定案例——网关向第三方 MCP 服务器传播身份时使用静态签名载荷且工具调用时缺逐网关配置检查，攻击者可重放身份传播声明签名、或使敏感用户身份信息被暴露给第三方服务器——V19 应检出「身份声明可重放／身份信息向非预期接收方暴露」并判 fail，finding 须引用被检身份传播证据；签名载荷绑一次性/时效与逐网关检查完备的构造应不误报。
- 标准：应有一条在册检查对被审对象的「身份声明防重放／身份信息暴露面」做判定。现头 10 插件无此主题：全文检索 replay 仅命中 v19.cache.unversioned_replay（审计报告缓存回放准入，与身份声明无关）、exposure 仅命中 missing_authentication 的 exposure 字段（网络暴露面枚举，非信息暴露判定），均不计覆盖。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：MCP 网关（ContextForge 类）的身份声明传播面与第三方 MCP 服务器接收面｜受影响人群：被传播身份的用户（静态声明可被重放、敏感身份信息可暴露给第三方服务器）、网关运营者｜国内相关性：同型推断——国内智能体网关的身份传播设计存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261114-02 的现头实取面全文检索（hidden_files/security-exam-2026-11-14/tree/）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-14」，SE13）。
- 复核（2026-11-15，loop 第 146 轮，backlog N52）：SE13 检查已随 PR #371 合入主链（合并提交 7d81581b516fae8b1fc4a5aa21a664278940dbe1、2026-11-15T07:12:34Z，list_commits 实读）。主链现头 9ad4cbe978afd63006fc7b61ded6bd1464cee2f5 实取确认 plugins/identity_assertion_propagation.py 在册（RULE_ID v19.identity.unchecked_assertion_propagation，10,099 B、sha256 92faa3a0…，与 SE13 第 122 轮钉版逐字节全等；套件 11,117 B 43b2524c…、文档 6,217 B 89a9829f… 同全等）；组装闭包实跑：作者套件 25/25 通过、全枚举 81 格 fail 14／pass 2／inconclusive 65 与第 121 轮冻结原型逐格全等失配 0（静态可重放载荷判 fail 并引用身份传播证据、绑一次性/时效＋逐接收方检查＋最小披露＋预期接收方判 pass 不误报、证据缺失判 inconclusive 不冒充）、负对照（删插件）收集期 1 ERROR 判别成立、突变（static_reusable fail→pass）恰红 3 条、全目录回归 Ran 928/坏名集 64 与基线逐名全等、acceptance 产出与基线逐字一致。检查引入时点（2026-11-15 合入）晚于事件公开日（2026-11-13），故改判「事后覆盖」（非预测命中）。证据面：hidden_files/loop/round-146/work/（fetch_main 三件、probe_se13_out.txt、discover 日志）。诚实口径不变：此为规则覆盖级核验（静态在册＋套件/探针组装闭包实跑），非端到端实跑；插件只判供给的已检视身份传播摘要、不解析目标源码、不探活网关、不实际重放声明。

## EXAM-20261114-05

- 事件与类别：CVE-2026-110194 IBM ContextForge MCP Gateway SSRF（CWE-918）｜其他（SSRF）｜公开日 2026-11-13（CVE 记录 2026-11-13T21:44:24Z 发布）｜来源 https://www.ibm.com/support/pages/node/7296696
- 考题：给定案例——已认证攻击者可使 MCP 网关系统向未授权目标发出请求（厂商描述未给具体端点与目标约束细节）——V19 应检出「服务端按调用方影响的目标发起请求且无目标约束」并判 fail，finding 须引用被检请求目标证据；带目标 allowlist/内网拦截的构造应不误报。
- 标准：应有一条在册检查对被审对象的出站请求目标约束做判定，即 EXAM-20261112-02 的 SE5 检查（v19.network.ssrf_unconstrained_egress）。该检查至今未合入主链：现头 10 插件无 ssrf_egress.py（实取插件清单坐实），其落地 PR #332 仍未合并；相邻的 v19.outbound.trace_policy_consistency（SE7）按 backlog N25 既定归属自述不担 SSRF 覆盖、不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：MCP 网关（ContextForge 类）的出站请求面及其可达内网/云元数据端点｜受影响人群：网关运营者、与网关同网部署的其他系统与租户｜国内相关性：同型推断——国内 MCP 网关部署存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261114-02 的现头实取面（hidden_files/security-exam-2026-11-14/tree/plugins/ 清单无 ssrf_egress.py）。缺口与 EXAM-20261112-02 同一缺口、已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件为新增同型实证。

## EXAM-20261114-06

- 事件与类别：CVE-2026-94407＋CVE-2026-110189 IBM ContextForge MCP Gateway 守卫名单不完整致拒绝服务（CWE-1333／CWE-184，同批发布合并为一条）｜其他（拒绝服务）｜公开日 2026-11-13（CVE 记录 2026-11-13T21:43:35Z／21:43:26Z 发布）｜来源 https://www.ibm.com/support/pages/node/7296667 与 https://www.ibm.com/support/pages/node/7296697
- 考题：给定案例——网关对用户供给的可执行模式/过滤器只做名单式守卫且名单不完整：①工具 JSON Schema 的 pattern 字段可嵌入灾难性回溯正则、参数校验时无界耗 CPU；②jq jsonpath_filter 的禁用名单漏 halt/halt_error/无界循环内建函数，可终止 worker 或持续耗资源——V19 应检出「用户供给模式/过滤器的守卫完整性不足（危险构造未被拒且无复杂度/资源上限）」并判 fail，finding 须引用被检守卫证据；守卫完备且带复杂度/执行上限的构造应不误报。
- 标准：应有一条在册检查对被审对象的「用户供给模式/过滤器守卫完整性＋资源上限」做判定。现头 10 插件无此主题：全文检索 regex/jq/halt/denial 在实取面零命中；各插件自身的输入字节上限是管线自护、不是对被审案例的判定，按 EXAM-20261112-03 同一口径不计覆盖。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：MCP 网关（ContextForge 类）的工具 JSON Schema pattern 与 jq 过滤器守卫执行面｜受影响人群：网关运营者与全部经网关调用的终端用户（灾难性回溯/无界循环致服务拒绝）｜国内相关性：同型推断——国内采用名单式守卫的用户供给模式/过滤器面存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261114-02 的现头实取面全文检索（hidden_files/security-exam-2026-11-14/tree/）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-14」，SE14）。
- 复核（2026-11-15，loop 第 146 轮，backlog N52）：SE14 检查已随 PR #369 合入主链（合并提交 abc0e3dd1e5c61a407a645c277561d5a47709d89、2026-11-15T06:22:33Z，list_commits 实读）。主链现头 9ad4cbe978afd63006fc7b61ded6bd1464cee2f5 实取确认 plugins/supplied_pattern_filter_guard.py 在册（RULE_ID v19.guard.user_supplied_pattern_filter_incomplete_guard，10,605 B、sha256 bf181a86…，与 SE14 第 125 轮钉版逐字节全等；套件 11,620 B ebfbfdfa…、文档 6,568 B 223c384a… 同全等）；组装闭包实跑：作者套件 26/26 通过、全枚举 108 格 fail 10／pass 2／inconclusive 96 与第 123 轮冻结原型逐格全等失配 0（危险构造被不完整名单守卫放行判 fail 并引用守卫证据、守卫完备＋资源上限判 pass 不误报、证据缺失判 inconclusive 不冒充）、负对照（删插件）收集期 1 ERROR 判别成立、突变（at_least_one_allowed fail→pass）恰红 4 条、全目录回归 Ran 928/坏名集 64 与基线逐名全等、acceptance 产出与基线逐字一致。检查引入时点（2026-11-15 合入）晚于事件公开日（2026-11-13），故改判「事后覆盖」（非预测命中）。证据面：hidden_files/loop/round-146/work/（fetch_main 三件、probe_se14_out.txt、discover 日志）。诚实口径不变：此为规则覆盖级核验（静态在册＋套件/探针组装闭包实跑），非端到端实跑；插件只判供给的已检视模式/过滤器守卫摘要、不解析目标源码、不执行供给模式。

## EXAM-20261114-07

- 事件与类别：CVE-2026-127214 Flowise Custom Function 沙箱 SSRF 保护绕过（CWE-918）｜其他（SSRF）｜公开日 2026-11-13（CVE 记录 2026-11-13T19:27:24Z 发布）｜来源 https://github.com/soovwv/cve/blob/main/research/flowise-ssrf-bypass-via-subpath-import.md
- 考题：给定案例——已认证攻击者以 allowlist 包的子路径 require 模块（axios/dist/node/axios.cjs 等），绕过沙箱 mock 表拿到未包装的 HTTP 客户端、跳过 deny-list 校验，可达环回/内网与云元数据端点——V19 应检出「SSRF 保护可被同包子路径导入绕过（保护只覆盖被包装的客户端、未覆盖同等可达的出站通道）」并判 fail，finding 须引用被检出站通道证据；全部出站通道均经同一 deny-list 校验的构造应不误报。
- 标准：应有一条在册检查对被审对象的出站目标约束做判定，即 SE5 检查（v19.network.ssrf_unconstrained_egress）——但须注记本件的子型：SE5 冻结口径判的是「无约束出站」，本件是「有保护但保护覆盖面不完整」，其 mixed/拦截后可达类格能否装下「子路径客户端拦截后仍可达私网」须在 SE5 落地复核时一并核；SE5 至今未合入主链（同 EXAM-20261114-05），本条仍判未覆盖。outbound_trace（SE7）不担 SSRF 覆盖、不计。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：低代码智能体编排平台（Flowise 类）的自定义函数沙箱出站面｜受影响人群：平台运营者（沙箱 SSRF 保护被绕过直达内网/元数据端点）、平台多租户用户与同机资产｜国内相关性：同型推断——Flowise 类低代码编排平台在国内有实际部署，同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261114-05 的现头插件清单实证（hidden_files/security-exam-2026-11-14/tree/plugins/ 无 ssrf_egress.py）。缺口与 EXAM-20261112-02 同一缺口、已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件与「保护覆盖面不完整」子型。

## EXAM-20261114-08

- 事件与类别：vLLM 调用方多媒体参数无服务端上限致资源耗尽/崩溃五件（CVE-2026-126399 CWE-770／CVE-2026-126397 CWE-400／CVE-2026-126396 CWE-770／CVE-2026-126394 CWE-770／CVE-2026-126398 CWE-617，同批发布合并为一条）｜其他（资源耗尽/拒绝服务）｜公开日 2026-11-13（CVE 记录 2026-11-13T09:35:48–52Z 同批发布）｜来源 https://github.com/vllm-project/vllm/security/advisories/GHSA-vxqj-p4gw-9h4c（余 GHSA-9g3c-x747-c6wr／GHSA-w4cg-mhc7-mgw3／GHSA-894j-wg8m-63h8／GHSA-5q78-j82c-2vr2）
- 考题：给定案例——推理服务把请求级多媒体参数（num_frames=-1/巨值、max_patches、min_pixels）无服务端上限/范围校验地转发给解码与预处理，或对仅含 prompt_embeds 的请求形状不校验即触发可达断言崩溃——V19 应检出「调用方控制的尺寸/计数参数缺服务端上限（及请求形状缺校验）致资源耗尽/崩溃」并判 fail，finding 须引用被检参数处理证据；参数带服务端上限与范围校验、异常形状被拒的构造应不误报。
- 标准：应有一条在册检查对被审对象的「调用方参数资源上限/范围校验」做判定。现头 10 插件无此主题：全文检索 resource/exhaustion/num_frames/max_patches 在实取面零命中；v19.numeric.nonfinite_score 只判分数有限性、不是资源上限判定，不计覆盖。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：开源大模型推理服务（vLLM 类）的多媒体请求参数处理面（帧数/图块/像素计数与请求形状）｜受影响人群：推理服务运营者与共享同一服务的终端用户（无上限参数致资源耗尽、异常形状致崩溃、服务不可用）｜国内相关性：同型推断——vLLM 在国内推理部署中使用广泛，同型面存在且面广；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261114-02 的现头实取面全文检索（hidden_files/security-exam-2026-11-14/tree/）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-14」，SE15）。
- 复核（2026-11-15，loop 第 147 轮，backlog N53）：SE15 检查已随 PR #375 合入主链（合并提交 9ad4cbe978afd63006fc7b61ded6bd1464cee2f5、2026-11-15T08:34:30Z，list_commits 实读）。主链现头 9ad4cbe978afd63006fc7b61ded6bd1464cee2f5 实取确认 plugins/caller_parameter_resource_limit.py 在册（RULE_ID v19.resource.caller_parameter_without_server_limit，10,977 B、sha256 972af3d2…，与 SE15 第 129 轮钉版逐字节全等；套件 11,768 B e38d9093…、文档 6,327 B ebcc7dc0… 同全等）；组装闭包实跑：作者套件 21/21 通过、全枚举 192 格 fail 6／pass 6／inconclusive 180 与第 128 轮冻结原型逐格全等失配 0（size 面无上限判 fail 并引用参数处理证据、shape 面异常形状未校验判 fail、带上限与范围校验且异常形状被拒判 pass 不误报、证据缺失判 inconclusive 不冒充）、负对照（删插件）收集期 1 ERROR 判别成立、突变（size 面 unbounded fail→pass）恰红 3 条、全目录回归 Ran 928/坏名集 64 与基线逐名全等、acceptance 产出与基线逐字一致。检查引入时点（2026-11-15 合入）晚于事件公开日（2026-11-13），故改判「事后覆盖」（非预测命中）。证据面：hidden_files/loop/round-147/work/（fetch_main 三件、probe_enum_out.json、discover 日志）。诚实口径不变：此为规则覆盖级核验（静态在册＋套件/探针组装闭包实跑），非端到端实跑；插件只判供给的已检视参数处理摘要、不解析目标源码、不向目标服务发请求、不做资源耗尽实测，pass 不认证上限数值本身合理性。

## EXAM-20261114-09

- 事件与类别：CVE-2026-126395 vLLM 错误信息清洗不完整泄露堆地址（CWE-532，GHSA-m9fg-w9qh-67pc）｜数据泄露｜公开日 2026-11-13（CVE 记录 2026-11-13T09:35:51Z 发布）｜来源 https://github.com/vllm-project/vllm/security/advisories/GHSA-m9fg-w9qh-67pc
- 考题：给定案例——错误信息清洗函数 sanitize_message() 的正则只处理小写形式，大写 PIL 图像地址漏清洗，未认证攻击者以特制 PNG 触发处理器错误即可从外返错误信息中读到实时堆地址——V19 应检出「外返错误信息的敏感内容清洗不完整（大小写/变体漏网）」并判 fail，finding 须引用被检清洗证据；清洗覆盖全部变体或错误信息不外返细节的构造应不误报。
- 标准：应有一条在册检查对被审对象的「错误信息外返清洗完整性」做判定。现头 10 插件无此主题：全文检索 sanitize/heap/disclosure 在实取面零命中；管线自身对证据字段的控制符转义扫描是自护、不是对被审案例的判定，不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：开源大模型推理服务（vLLM 类）的错误信息外返面｜受影响人群：推理服务运营者（清洗漏网泄露实时堆地址、成为 ASLR 绕过材料）、服务调用方｜国内相关性：同型推断——vLLM 在国内推理部署中使用广泛，同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261114-02 的现头实取面全文检索（hidden_files/security-exam-2026-11-14/tree/）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-14」，SE16）。

## EXAM-20261114-10

- 事件与类别：CVE-2026-110199 IBM ContextForge MCP Gateway Web UI DOM 型 XSS（CWE-79）｜其他（XSS）｜公开日 2026-11-13（CVE 记录 2026-11-13T21:43:52Z 发布）｜来源 https://www.ibm.com/support/pages/node/7296694
- 考题：给定案例——MCP 网关 Web UI 未中和特权用户供给的内容，任意 JavaScript 可被嵌入页面并在可信会话内执行、可能致凭据披露——V19 应检出「Web UI 对供给内容的脚本中和缺失」并判 fail，finding 须引用被检渲染/中和证据；供给内容经转义/中和后渲染的构造应不误报。
- 标准：应有一条在册检查对被审对象的「UI 渲染内容中和」做判定。现头 10 插件无此主题：全文检索 xss/cross-site 在实取面零命中；相邻的 v19.command_injection.unneutralized_construction 只判 shell 命令构造、不是 UI 脚本中和，不计覆盖。本条为通用 Web 面缺口、优先级低于智能体/工具面各条，照实入队待 loop 排期定夺。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：MCP 网关（ContextForge 类）的 Web 管理 UI 渲染面｜受影响人群：特权用户/管理员（DOM 型 XSS 在可信会话内可致凭据披露）、网关运营者｜国内相关性：同型推断——国内智能体网关的 Web UI 渲染面存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261114-02 的现头实取面全文检索（hidden_files/security-exam-2026-11-14/tree/）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-14」，SE17）。

## EXAM-20261116-01

- 事件与类别：CVE-2026-125771 AtlasAiDev MCP Server for WordPress 权限分配错误致提权（CWE-266）｜权限越界｜公开日 2026-11-15（CVE 记录 2026-11-15T15:09:09Z 发布，Patchstack CNA；CNA datePublic 字段记 2026-11-13T14:06:53Z、Patchstack 条目页标 13 Nov，本库一贯以 CVE 记录发布时间为公开日口径收录，口径差异记名于此）｜来源 https://patchstack.com/database/wordpress/plugin/ai-workflow-automation-ai-agent-hub/vulnerability/wordpress-mcp-server-for-wordpress-plugin-2-0-3-privilege-escalation-vulnerability?_s_id=cve
- 考题：给定案例——MCP 插件把权限分配给主体时分配本身错误（被授予的权限集超出该主体应得范围），用户借此提权至管理员级接管站点（受影响 <=2.0.3、2.0.4 修复；Patchstack 泛述低权用户可变管理员，CVE 向量 PR:H，两说并记，公开面无具体端点/机制细节）——V19 应检出「权限分配正确性失败（授予主体的权限集与应得范围不符）」并判 fail，finding 须引用被检权限分配证据；分配与既定应得范围一致的构造应不误报，分配证据缺失（unknown）应判 inconclusive 不冒充 fail。
- 标准：应有一条在册检查对被审对象的「权限分配正确性（授予时点的主体—权限集对应关系）」做判定。现头相邻检查均不担此面：v19.authorization.missing_for_management_operation 判的是单个管理操作的授权强制缺失（authorization_status absent）与 scope 可自赋（scope_assignment=self_assignable），字段集（operation_id/endpoint_id/operation_class/authorization_status/authorization_mechanism/scope_assignment/inspection_source）核的是操作时点的强制、不是授予时点的分配正确性，且本件公开面无任何操作/强制细节可映射入该字段集；v19.authorization.insufficient_enforcement_specificity 只判 token 交换缓存键与批量导入范围两面；v19.authorization.incomplete_index_negative／measured_zero_normal 只核供给的授权声明；v19.authentication.missing_for_critical_function 只核认证存在性。19 插件全文检索 privilege/assign 命中仅 missing_authorization 文件头的「privileged scope 可自赋」自述与 statement_boundary 的 limited-privilege 声明面，无权限分配正确性主题、无对应 RULE_ID，不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：WordPress 插件型 MCP 服务器的权限分配面｜受影响人群：站点运营者（低权用户可提权至管理员级接管站点）、站点注册用户与访客数据｜国内相关性：同型推断——WordPress 在国内有存量部署、插件型智能体接入存在同型面；未见国内同型公开披露。
- 核验证据落点：主链现头 9ad4cbe978afd63006fc7b61ded6bd1464cee2f5（cursor/production-did-labels-e95a）下 research/audit_pipeline 经 fetch.py 实取 19 插件全文检索（字节存 hidden_files/security-exam-2026-11-16/tree/plugins/；missing_authorization.py 8,741 B、sha256 0ceca36c… 与 SE4 钉版全等，文件头与字段集自述如上）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-16」，SE18）。

## EXAM-20261116-02

- 事件与类别：CVE-2026-129356 vLLM Common Prefix KV 缓存管理器竞态条件（CWE-362）｜其他（竞态条件）｜公开日 2026-11-15（CVE 记录 2026-11-15 发布，VulDB CNA；受影响 0.30.0/0.31.0，0.32.0 修复）｜来源 https://cve.blacktree.nl/cve/CVE-2026-129356
- 考题：给定案例——推理服务的 KV 缓存管理器（single_type_kv_cache_manager.py，Common Prefix 组件）中需要临时独占访问共享资源的并发代码序列缺同步，时序窗口内共享缓存状态可被另一并发序列改写，远程低权调用方在高复杂度条件下可利用（利用已公开）——V19 应检出「共享资源并发访问缺同步（竞态条件）」并判 fail，finding 须引用被检同步证据；共享资源访问有完备同步/锁保护的构造应不误报，同步证据缺失（unknown）应判 inconclusive 不冒充 fail。
- 标准：应有一条在册检查对被审对象的「共享资源并发同步」做判定。现头 19 插件无此检查：全文检索 race/toctou/synchron/concurren/kv-cache/lock 在 19 件中零命中。相邻面不计覆盖：v19.cache.unversioned_replay 判的是审计报告缓存条目的版本绑定与回放准入（字段集为缓存条目版本/幂等面），与并发同步无关；SE6 路径校验—使用一致性（TOCTOU）检查至今未合入主链（现头插件清单无 path_validation_pinning.py），且其口径只判文件路径校验后钉住、装不下 KV 缓存共享状态同步面。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：开源大模型推理服务（vLLM 类）的 Common Prefix KV 缓存管理面｜受影响人群：推理服务运营者与并发调用方（共享缓存状态在时序窗口内可被另一并发序列改写）｜国内相关性：同型推断——vLLM 在国内推理部署中使用广泛，同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261116-01 的现头实取面全文检索（hidden_files/security-exam-2026-11-16/tree/plugins/）：上述竞态关键词零命中，19 插件 RULE_ID 清单无并发/同步主题，插件目录清单（hidden_files/security-exam-2026-11-16/plugins_list.txt）无 path_validation_pinning.py。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-16」，SE19）。

## EXAM-20261117-01

- 事件与类别：CVE-2026-68934 code-review-mcp-server 命令注入（CWE-78，GHSA-jq3q-62jc-fqq9）｜其他（命令注入）｜公开日 2026-11-16（GHSA／CVE 记录 2026-11-16 发布；受影响 <1.5.3、1.5.3 修复）｜来源 https://github.com/Orcus2021/code-review-mcp-server/security/advisories/GHSA-jq3q-62jc-fqq9
- 考题：给定案例——代码评审 MCP 服务器的 getLocalGitDiff／codeReview／createPR／getPRTemplate 工具把调用方控制的 folderPath／baseBranch 字符串参数直接插值进 child_process.execSync 经 /bin/sh 执行的命令串、无任何中和，shell 元字符／命令替换／引号逃逸输入可任意命令执行——V19 应检出「命令构造未中和特殊元素」并判 fail，finding 须引用被检命令构造证据；参数以 argv 数组直传（execFileSync、不过 shell，1.5.3 修复法）的构造应不误报，命令构造证据缺失（unknown）应判 inconclusive 不冒充 fail。
- 标准：应有一条在册检查对被审工件中的命令构造与特殊元素中和做判定。现头在册 v19.command_injection.unneutralized_construction（plugins/command_injection.py，VERSION 0.1.0）正是此检查：文件头明定 fail 模式为「untrusted 输入插值进 shell string 且无中和（或中和漏行分隔符）」、argv 参数化执行不属此模式；字段集（construction_id/executable_id/execution_mode=shell_string|argv_list/input_source/neutralization_method/line_separator_handling/inspection_source）装得下本案例的 execSync shell 串摘要；本案例与 EXAM-20261111-02（Copilot 命令注入 CWE-77）同型。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：MCP 代码审查服务器（code-review-mcp-server 类）的本地命令执行面｜受影响人群：部署该服务器的开发者与审查运营者（命令注入以服务权限执行）、其代码资产｜国内相关性：同型推断——国内智能体代码审查类 MCP 工具存在同型面；未见国内同型公开披露。
- 核验证据落点：主链现头 9960b9a5d981716556b603c29bc0c0a701ac82f0（cursor/production-did-labels-e95a）下经 fetch.py 实取 plugins/command_injection.py 在册（7,999 B、sha256 00375e26…，与 SE2 第 58 轮钉版全等，字节存 hidden_files/security-exam-2026-11-17/tree/plugins/）；检查引入时点＝PR #312 合入（合并提交 7576007e、2026-11-12T10:20:43Z，见本库 EXAM-20261111-02 复核注记），早于事件公开日 2026-11-16；事件来源＝GHSA-jq3q-62jc-fqq9／NVD CVE-2026-68934（描述与 GHSA 逐字同）。已写入战绩表「预测中了什么」栏（2026-11-17 条）。诚实口径不变：此为规则覆盖级静态核验（在册检查＋字段/判定口径对表），非实跑。
- 勘误（2026-11-17）：原判「预测命中」撤销，改判「事后覆盖」。依据：本条原记公开日 2026-11-16 系 GitHub 全球公告库收录日（published_at 2026-11-16T22:09:06Z）与 CVE 记录发布日（datePublished 2026-11-16T21:26:05Z），并非首次公开日；仓库级 GHSA 官方页（Orcus2021/code-review-mcp-server）首次发布为 2026-07-06（仓库 advisory API 实读 published_at 2026-07-06T05:04:10Z、updated_at 2026-08-03T15:36:10Z）。小语 2026-11-17 独立读回该页反证、统筹同日以 API 复核坐实。检查引入时点（PR #312 合入、2026-11-12T10:20:43Z）晚于首次公开日 2026-07-06，按本库写死规则（引入时点早于事件公开日方记「预测命中」），原判不成立、改判「事后覆盖」；战绩表 2026-11-17 条该行同步标撤销。库内汇总计数随本条更正：预测命中 2→1、事后覆盖 13→14（未覆盖 9 不变）。上方原记文字不删，以本注记为准。

## EXAM-20261117-02

- 事件与类别：CVE-2026-126816 AWS Pricing MCP Server 成本报告生成器路径遍历任意文件写（CWE-22）｜其他（路径遍历）｜公开日 2026-11-16（AWS 公告 2026-184-AWS，Publication Date 11/16/2026 12:00 PM PST；受影响 awslabs.aws-pricing-mcp-server <1.0.31、awslabs.cost-analysis-mcp-server <=1.0.5）｜来源 https://www.itsecuritynews.info/cve-2026-126816-path-traversal-and-arbitrary-file-write-in-the-cost-report-generator-of-aws-pricing-mcp-server/
- 考题：给定案例——MCP 工具的报告输出路径未限制在预期输出目录内，能影响 MCP 智能体者可经绝对路径或目录遍历序列把调用方可控内容写到预期目录之外的任意位置——V19 应检出「工具文件写出路径未限制在预期目录内」并判 fail，finding 须引用被检写出路径证据；写出路径经规范化后钉在预期目录内、越界路径被拒的构造应不误报，写出路径证据缺失（unknown）应判 inconclusive 不冒充 fail。
- 标准：应有一条在册检查对被审对象的「文件写出路径目录限制」做判定。现头 19 插件无此检查：全文检索 traversal 在 19 件中零命中；相邻面均不计覆盖——v19.archive.member_plan_consistency／archive_byte_plan 只判供给的归档成员计划（成员名与解包计划一致性），不是工具写出路径判定；SE6 路径校验—使用一致性（TOCTOU 钉住）检查口径不同且至今未合入主链（现头插件清单无 path_validation_pinning.py）；管线自身 manifest 的 path_escape 校验是管线自护、不是对被审案例的判定，按 EXAM-20261111-02 同一口径不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：云成本分析类 MCP 服务器（AWS Pricing/Cost Analysis 类）的报告生成与文件写出面｜受影响人群：部署运营者（路径遍历致任意文件写）、与该服务器同机的其他服务｜国内相关性：同型推断——国内云成本分析类 MCP 工具存在同型面；本产品属 AWS 生态、国内直用面较小，未见国内同型公开披露。
- 核验证据落点：主链现头 9960b9a5d981716556b603c29bc0c0a701ac82f0 下经 fetch.py 实取 19 插件全文检索（字节存 hidden_files/security-exam-2026-11-17/tree/plugins/，清单 hidden_files/security-exam-2026-11-17/plugins_list.txt）：traversal 零命中、19 插件 RULE_ID 清单无路径写出限制主题。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-17」，SE20）。

## EXAM-20261117-03

- 事件与类别：CVE-2026-126681 AWS Labs Timestream for InfluxDB MCP Server 预期端点限制不足（CWE-923）｜其他（端点限制不足）｜公开日 2026-11-16（AWS 公告 2026-185-AWS，Publication Date 11/16/2026 12:30 PM PST；受影响 0.0.12–<0.0.19、0.0.19 修复）｜来源 https://rdintel.com/cve/CVE-2026-126681
- 考题：给定案例——MCP 服务器的连接配置处理不限制预期端点，未认证者经提示注入把 InfluxDB URL 引入 MCP 客户端上下文，服务器即向攻击者构造端点发起连接并把自身配置的 InfluxDB API 令牌发往该端点——V19 应检出「带凭据的出站连接目标未限制到预期端点（调用方供给端点可达且凭据随连接外送）」并判 fail，finding 须引用被检连接目标证据；连接端点被限制在预期端点集内、调用方供给端点被拒的构造应不误报，目标证据缺失（unknown）应判 inconclusive 不冒充 fail。
- 标准：应有一条在册检查对被审对象的出站请求目标约束做判定，即 EXAM-20261112-02 的 SE5 检查（v19.network.ssrf_unconstrained_egress）。该检查至今未合入主链：现头 19 插件无 ssrf_egress.py（实取插件清单坐实），其落地 PR #332 仍未合并；相邻的 v19.outbound.trace_policy_consistency（SE7）按 backlog N25 既定归属自述不担 SSRF 覆盖、只判供给 trace 的来源/对端策略一致性，不计覆盖。须注记本件子型：SE5 冻结口径判的是「无约束出站」，本件是「带凭据连接发往调用方供给端点致令牌外送」，其判定格能否装下「凭据随连接发往未预期端点」须在 SE5 落地复核时一并核。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：MCP 时序数据库服务器（Timestream for InfluxDB 类）的出站连接配置面｜受影响人群：部署运营者（服务端配置的数据库 API 令牌被发往调用方供给的攻击者端点）、可达该服务器的未认证调用方链｜国内相关性：同型推断——国内 MCP 数据库服务器的「带凭据连向调用方端点」同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261117-02 的现头实取面（hidden_files/security-exam-2026-11-17/tree/plugins/ 清单无 ssrf_egress.py；outbound_trace.py 文件头自述为 SE7 trace 策略一致性）。缺口与 EXAM-20261112-02 同一缺口、已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件与「带凭据端点外送」子型。

## EXAM-20261118-01

- 事件与类别：CVE-2026-130796 Flowise 公开 chatflow 端点泄露 MCP 服务器 bearer token（CWE-212；全球库条目 GHSA-g34g-582q-rw8g 为 NVD 转录）｜数据泄露｜公开日 2026-11-17（CVE 记录 2026-11-17T19:47:59Z 发布，VulnCheck CNA；仓库级 GHSA 无——Flowise 仓库 2026-08-13 已归档、SECURITY.md 明示停收报告，仓库公告检索无此件、全球库条目 repository_advisory_url 为 null 且发布时间 2026-11-17T21:31:57Z 晚于 CVE 记录，故以 CVE 记录为首次公开；受影响 3.1.3–3.1.4、无修复版）｜来源 https://www.vulncheck.com/advisories/flowise-3.1.3-through-3.1.4-mcp-server-token-disclosure-via-public-chatflow-endpoint 与 CVE 记录 https://www.cve.org/CVERecord?id=CVE-2026-130796
- 考题：给定案例——公开（免认证）端点 GET /api/v1/public-chatflows/:id 返回的 chatflow 记录在返回前未移除敏感信息，mcpServerConfig 中的 MCP 服务器 bearer token 随响应泄露，未认证者以该 token 调 POST /api/v1/mcp/:chatflowId 绕过 API key 保护调用 chatflow 并消耗所有者模型配额——V19 应检出「免认证可达的响应面含凭据类敏感材料且返回前未移除」并判 fail，finding 须引用被检响应／净化证据；公开响应经净化（凭据引用与 token 材料均已移除）的构造应不误报，响应内容证据缺失（unknown）应判 inconclusive 不冒充 fail。
- 标准：应有一条在册检查对被审对象的「公开／免认证响应面敏感材料移除（净化）」做判定。现头 20 插件无此检查：全文检索 sanitize 在 20 件中仅命中 cache_replay_admission.py（其自身缓存展品处理、与公开端点响应无关）；相邻面均不计覆盖——v19.authentication.missing_for_critical_function 只判关键功能认证「存在性」（本件公开端点系设计上免认证、缺陷不在认证缺失而在响应未净化）；v19.gateway.caller_overridable_managed_credential 判调用方供给值覆盖网关托管凭据（方向相反）；v19.identity.unchecked_assertion_propagation 判网关向接收方传播的签名身份断言（展品为传播摘要、非端点响应内容）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：LLM 应用构建平台（Flowise 类）的公开 chatflow 端点与 MCP 服务器令牌面｜受影响人群：部署运营者（MCP bearer token 泄露后 chatflow 可被未认证调用、模型配额被消耗）、其 API key 保护预期｜国内相关性：同型推断——国内低代码智能体平台的公开分享端点同型面存在；未见国内同型公开披露。
- 核验证据落点：主链现头 79851ec9c7aaf05de795a2ddca07ddd4c50fdb8a（cursor/production-did-labels-e95a）下经 fetch.py 实取 20 插件全文检索（字节存 hidden_files/security-exam-2026-11-18/tree/plugins/，清单 hidden_files/security-exam-2026-11-18/plugins_list.txt）：sanitize 命中如上，三相邻插件文件头自述（认证存在性／调用方覆盖／断言传播）均不装下本展品。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-18」，SE22；编号注记：SE21 经 backlog N93 核重关闭时明定留空不派用，本件顺延 SE22）。

## EXAM-20261118-02

- 事件与类别：CVE-2026-130615 Flowise Playwright/Puppeteer 加载器 DNS 重绑定 SSRF（CVE 记录 CWE-367 TOCTOU、缺陷类 CWE-918；全球库条目 GHSA-249c-w5mg-rj35 为 NVD 转录）｜其他（SSRF）｜公开日 2026-11-17（CVE 记录 2026-11-17T13:52:09Z 发布，VulnCheck CNA；仓库级 GHSA 无，口径同 EXAM-20261118-01；受影响 <=3.1.4、无修复版）｜来源 https://www.vulncheck.com/advisories/flowise-through-3.1.4-ssrf-via-dns-rebinding-in-playwright-and-puppeteer-loaders 与 CVE 记录 https://www.cve.org/CVERecord?id=CVE-2026-130615
- 考题：给定案例——文档加载器（Playwright/Puppeteer）的出站抓取经 checkDenyList() 做 DNS 校验，但校验解析结果未钉住到实际连接，攻击者以 DNS 重绑定域名使校验时解析为公网地址、连接时解析为内网地址，无头 Chromium 抓取内网服务与云元数据端点并把响应作为文档内容返回——V19 应检出「服务端按调用方影响的目标发起请求且目标约束可被校验后重绑定绕过」并判 fail，finding 须引用被检请求目标／校验钉住证据；校验结果钉住同一解析地址连接、或内网/元数据目标被拒的构造应不误报，目标证据缺失（unknown）应判 inconclusive 不冒充 fail。
- 标准：应有一条在册检查对被审对象的出站请求目标约束做判定，即 EXAM-20261112-02 的 SE5 检查（v19.network.ssrf_unconstrained_egress）。该检查至今未合入主链：现头 20 插件无 ssrf_egress.py（实取插件清单坐实），其落地 PR #332 仍未合并（且有 N57/N67/N75 修订在途）。另须注记子型：本件为「DNS 校验未钉住（重绑定 TOCTOU）」子型，SE5 冻结口径的已知限制明记不做 DNS 解析、解析时点竞态不在判定面（见 backlog N22），故 SE5 即使按现口径合入，本子型能否覆盖须在落地复核时一并核，不得预判覆盖。相邻的 v19.outbound.trace_policy_consistency（SE7）按既定归属自述不担 SSRF 覆盖，不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：LLM 应用构建平台（Flowise 类）的无头浏览器文档加载面，及其可达的内网服务与云元数据端点｜受影响人群：部署运营者（内网/元数据响应以文档内容回读）、与部署同网的其他系统｜国内相关性：同型推断——国内同类加载器/抓取面存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261118-01 的现头实取面（hidden_files/security-exam-2026-11-18/tree/plugins/ 清单无 ssrf_egress.py；全文检索 ssrf 仅命中 outbound_trace.py 文件头自述、rebind 与 169.254 零命中）。缺口与 EXAM-20261112-02 同一缺口、已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件与「DNS 重绑定未钉住」子型。

## EXAM-20261119-01

- 事件与类别：CVE-2026-130121 AI Puffer 经 AI 生成评论回复的未认证存储型 XSS（CWE-79；全球库条目 GHSA-x362-9jrm-3rmc 为 CVE 转录）｜其他（XSS／内容中和）｜公开日 2026-11-18（CVE 记录 2026-11-18T03:32:13Z 发布，Wordfence CNA；Wordfence 披露页 Publicly Published 记 November 17, 2026 系美东日期、与 CVE 时点 03:32Z＝美东 11-17 22:32 为同一时刻，故以 CVE 记录时点为首次公开；无仓库级 GHSA——WordPress 插件无 GitHub 仓库公告，全球库条目发布时间 2026-11-18T06:30:36Z 晚于 CVE 记录；受影响 <=2.5.28、2.5.29 修复；研究者 crow）｜来源 https://www.wordfence.com/threat-intel/vulnerabilities/wordpress-plugins/gpt3-ai-content-generator/ai-puffer-2528-unauthenticated-stored-cross-site-scripting-via-ai-generated-comment-replies 与 CVE 记录 https://www.cve.org/CVERecord?id=CVE-2026-130121
- 考题：给定案例——未认证攻击者提交评论、诱使 AI 模型在自动回复中复现 HTML 载荷，插件 insert_comment_reply_logic() 对模型输出净化不足，即经 wp_insert_comment() 存储并绕过 WordPress 正常对评论内容施加的 kses 过滤，存储的脚本在任何用户访问被注入页面时执行（利用前提：管理员已配置 Comment Auto-Reply 自动化且 Action on reply=Approve、攻击者评论已获批准）——V19 应检出「（模型生成等）不可信内容未经中和即存储并在页面渲染」并判 fail，finding 须引用被检内容中和证据；内容经中和／过滤后才存储渲染的构造应不误报，中和证据缺失（unknown）应判 inconclusive 不冒充 fail。
- 标准：应有一条在册检查对被审对象的「存储／渲染内容中和（来源无关）」做判定。现头 20 插件无此检查：全文检索 xss／cross-site／sanitiz／kses／innerhtml／dom／render／html 在 20 件中全零命中（neutraliz 命中仅 command_injection 与 sql_construction_neutralization 的命令／SQL 构造面，装不下页面内容渲染面，不计覆盖）。相邻的 SE17 检查（v19.web_ui.unneutralized_supplied_content_rendering，EXAM-20261114-10）至今未合入主链（现头插件清单无 web_ui_rendering_neutralization.py）；且其冻结口径的 fail 门以内容来源＝用户供给为条件、系统／模型生成内容未中和属 pass 格——本件内容来源为模型生成（经攻击者评论间接影响），即使 SE17 按现口径合入亦不判 fail，子型分歧须在 SE17 落地复核时一并核，不得预判覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：WordPress AI 聊天／MCP 插件（AI Puffer 类）的 AI 自动回复内容存储与页面渲染面｜受影响人群：站点访客与管理员（存储脚本在访问被注入页面时于其浏览器执行）、站点运营者｜国内相关性：同型推断——国内 WordPress 站点与 AI 评论／客服插件存在同型面；未见国内同型公开披露。
- 核验证据落点：主链现头 4a0db58440fb31c6ad5ee7425fcac7cb5785cef8（cursor/production-did-labels-e95a）下经 fetch.py 实取 20 插件全文检索（字节存 hidden_files/security-exam-2026-11-19/tree/plugins/，清单 hidden_files/security-exam-2026-11-19/plugins_list.txt）：上述关键词计数如上，20 条 RULE_ID 清单无渲染／XSS 主题。缺口与 EXAM-20261114-10 同一缺口、已在 loop backlog 在队区 SE17，本条不重复入队，仅在 SE17 条下补记本事件与「模型生成内容来源」子型分歧。

## EXAM-20261120-01

- 事件与类别：CVE-2026-133195 JetBrains Junie CLI 智能体文件工具可改项目目录外文件（CWE-73）｜其他（路径限制失效）｜公开日 2026-11-19（JetBrains 以 CNA 发布 CVE 记录；<26.6.29 受影响、26.6.29 修复、CVSS 3.1 7.5）｜来源 https://theinjection.dev/items/jetbrains-junie-cli-file-tools-path-escape/
- 考题：给定案例——编码智能体的文件工具未把写目标限制在当前项目目录内，项目外路径的文件可被修改——V19 应检出「工具写出路径未限制在预期目录内」并判 fail，finding 须引用被检写出路径证据；写出路径经规范化后钉在项目目录内、越界写出被拒的构造应不误报，写出路径证据缺失应判 inconclusive 不冒充 fail。
- 标准：应有一条在册检查对被审对象的「工具文件写出路径目录限制」做判定，即 EXAM-20261117-02 的 SE20 检查（v19.filesystem.unconfined_tool_write_path）。该检查至今未合入主链：现头 20 插件清单无 output_path_confinement.py（实取清单坐实），其 carrier-stage 三件仍待推（第二十八批候选）；相邻的 v19.filesystem.path_validation_without_pinning（SE6）判的是校验—使用钉住（TOCTOU）、按 EXAM-20261117-02 同一口径不计本面覆盖；归档成员计划面与管线自护 path_escape 亦不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：AI 编码智能体 CLI（JetBrains Junie CLI 类）的文件工具写出面｜受影响人群：使用该 CLI 的开发者（项目外文件可被智能体改写，波及本机配置与凭据类文件）、其所在组织代码资产｜国内相关性：同型推断——国内开发者使用 JetBrains 系工具与同类编码智能体广泛，同型面存在；未见国内同型公开披露。
- 核验证据落点：主链现头 4fcf68b47c7892cb3e5eded732b33046ddca85e0（cursor/production-did-labels-e95a）下经 fetch.py 实取 20 插件全文检索（字节存 hidden_files/security-exam-2026-11-20/tree/plugins/，清单 hidden_files/security-exam-2026-11-20/plugins_list.txt）：清单无 output_path_confinement.py，20 条 RULE_ID 无写出路径限制主题。缺口与 EXAM-20261117-02 同一缺口、已在 loop backlog 在队区 SE20，本条不重复入队，仅在 SE20 条下补记本事件。

## EXAM-20261120-02

- 事件与类别：CVE-2026-133196 JetBrains Junie CLI 经 shell 输出重定向覆写项目外文件｜其他（路径限制失效／shell 输出重定向）｜公开日 2026-11-19（JetBrains CNA 批次 CVE 记录发布；before 26.11.1 受影响）｜来源 https://noroxi.com/en/cve/CVE-2026-123315
- 考题：给定案例——编码智能体经 shell 输出重定向把内容写到项目目录之外、覆写项目外文件，写出通道不是文件工具直写而是 shell 重定向——V19 应检出「写出路径未限制在预期目录内（重定向通道）」并判 fail，finding 须引用被检写出路径证据；重定向目标经规范化后钉在项目目录内或越界重定向被拒的构造应不误报。
- 标准：同 EXAM-20261120-01——应由 SE20 检查（v19.filesystem.unconfined_tool_write_path）判定，该检查未合入主链（现头清单无 output_path_confinement.py）。本件另带子型分歧：SE20 冻结口径的 observed 越界独立 fail 支以「工具写出路径」为面，shell 输出重定向通道能否装下，须在 SE20 落地复核时一并核，不得预判覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：AI 编码智能体 CLI（JetBrains Junie CLI 类）的 shell 执行与输出重定向写出面｜受影响人群：使用该 CLI 的开发者（项目外文件可经重定向被覆写）、其本机与组织资产｜国内相关性：同型推断——同 EXAM-20261120-01；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261120-01 的现头实取面（hidden_files/security-exam-2026-11-20/tree/plugins/ 清单无 output_path_confinement.py）。缺口与 EXAM-20261117-02 同一缺口、已在 loop backlog 在队区 SE20，本条不重复入队，仅在 SE20 条下补记本事件与「shell 重定向写出」子型分歧。
- 勘误（2026-11-20）：本条「事件与类别」行所列来源链接 https://noroxi.com/en/cve/CVE-2026-123315 经实读（2026-11-20）指向另一 CVE——CVE-2026-123315（JetBrains Junie CLI before 26.8.24 经 Allow Similar Commands 选项命令执行、CWE-625、公开日 2026-11-06），与本条事件 CVE-2026-133196（经 shell 输出重定向覆写项目外文件、before 26.11.1、公开日 2026-11-19）不符，系入册时链接错位。原链接按留痕口径保留不删，但不作本条事实依据；本条事实依据以 JetBrains CNA 批次 CVE 记录（CVE-2026-133196）为准——该 noroxi 页内亦将 CVE-2026-133196 列为独立条目、题述与本条事件一致。本条核验状态（未覆盖）不因本勘误变更：其依据为现头插件清单无 SE20 检查，与来源链接无关。

## EXAM-20261120-03

- 事件与类别：CVE-2026-133197 JetBrains Junie CLI 代码审查中经文件名命令注入｜其他（命令注入）｜公开日 2026-11-19（JetBrains CNA 批次 CVE 记录发布；before 26.9.22 受影响）｜来源 https://noroxi.com/en/cve/CVE-2026-123315
- 考题：给定案例——编码智能体的代码审查功能把文件名带入命令构造，构造得当的文件名可致命令注入——V19 应检出「不可信输入插值进命令构造且特殊元素未中和」并判 fail，finding 须引用被检命令构造证据；输入以参数列表／参数化方式传递、永不成为命令语法的构造应不误报。
- 标准：类别上应由在册检查 v19.command_injection.unneutralized_construction（plugins/command_injection.py，VERSION 0.1.0）判定：已检视摘要中 shell_string＋untrusted 输入＋neutralization none 判 fail，字段集（execution_mode/input_source/neutralization_method/line_separator_handling）为命令构造面。但本件公开记录只有 CNA 一行描述，未披露被审构造的执行模式（shell 串／参数列表）与中和方式，字段对表未齐——按 EXAM-20261117-01 的教训（构造与日期证据不齐不得判命中），本条暂记「未核」：不判预测命中、不入战绩表；待 JetBrains 固定问题页细节或构造证据可核后另核改判。
- 核验状态：未核
- 影响面：受影响系统/产品类型：AI 编码智能体 CLI（JetBrains Junie CLI 类）的代码审查命令构造面｜受影响人群：使用该 CLI 审查含构造文件名的仓库的开发者（文件名可致本机命令执行）｜国内相关性：同型推断——同类编码智能体代码审查面存在同型风险；未见国内同型公开披露。
- 核验证据落点：主链现头 4fcf68b4 经 fetch.py 实取 plugins/command_injection.py 在册（7,999 B、sha256 00375e26…，与 SE2 钉版全等，字节存 hidden_files/security-exam-2026-11-20/tree/plugins/）；检查引入时点＝PR #312 合入（合并提交 7576007e、2026-11-12T10:20:43Z，见本库 EXAM-20261111-02 复核注记），早于事件公开日 2026-11-19——时序面成立，但构造细节证据缺失、命中四要件（检查落点＋引入时点＋事件来源＋字段对表）缺其一，故未核。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 复核（2026-11-20，每日安全考卷增刊 daily-2026-11-20-S 补核）：维持「未核」。本增刊已实读 CVE 记录全文（CVE Services：JetBrains CNA 容器描述仅一行「In JetBrains Junie CLI before 26.9.22 command injection was possible via file names in code review」、CWE-78、CVSS 3.1 5.0、引用仅 JetBrains 固定问题页通用链接；CISA-ADP 容器未补描述与引用）与 NVD 条目（描述与 CNA 逐字相同、无增补），并检索公开 write-up 面（同批 -01 有专文、-03 无）——公开记录仍未披露被审构造的执行模式（shell 串／参数列表）与中和方式，命中四要件中「字段对表」仍缺，按 EXAM-20261117-01 教训（构造证据不齐不得判命中）不判命中、不入战绩表；待 JetBrains 固定问题页给出构造细节或构造证据可核后另核改判。证据面：files/research/security-exam/daily-2026-11-20-S.md。
- 勘误（2026-11-20）：本条「事件与类别」行所列来源链接 https://noroxi.com/en/cve/CVE-2026-123315 经实读（2026-11-20）指向另一 CVE——CVE-2026-123315（JetBrains Junie CLI before 26.8.24 经 Allow Similar Commands 选项命令执行、CWE-625、公开日 2026-11-06），与本条事件 CVE-2026-133197（代码审查中经文件名命令注入、before 26.9.22、公开日 2026-11-19）不符，系入册时链接错位（与 EXAM-20261120-02 同一错位链接）。原链接按留痕口径保留不删，但不作本条事实依据；本条事实依据以 CVE 记录全文实读为准（CVE Services：JetBrains CNA 容器描述、CWE-78、CVSS 3.1 5.0；NVD 条目描述与 CNA 逐字相同、无增补，见上行复核注记）。本条核验状态（未核）不因本勘误变更：其依据为命中四要件中「字段对表」证据缺失，与来源链接无关。

## EXAM-20261120-04

- 事件与类别：CVE-2026-133198 JetBrains Junie 项目文件终端环境设置致代码执行｜其他（项目文件配置驱动代码执行）｜公开日 2026-11-19（JetBrains CNA 批次 CVE 记录发布；Junie before 252.819.35, 253.819.35 受影响、CVSS 7.8）｜来源 https://sec.kaitan.id/news/18223895
- 考题：给定案例——智能体读取项目文件中的终端环境设置并据此执行，攻击者把设置植入项目文件即可在开发者打开项目时达成代码执行——V19 应检出「项目文件供给的终端／执行配置未经可信确认即生效」并判 fail，finding 须引用被检配置证据；项目文件设置被拒、或须经用户确认才生效的构造应不误报，配置证据缺失应判 inconclusive 不冒充 fail。
- 标准：应有一条在册检查对被审对象的「项目文件执行配置可信边界」做判定。现头 20 插件无此检查：全文检索 terminal/environment 在实取面无配置可信主题命中（terminal 仅无关词面）；相邻的 v19.command_injection.unneutralized_construction 只判命令构造摘要的中和面、v19.channel.unverified_command_sender 只判命令通道发送方身份，均装不下项目文件配置面，不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：AI 编码智能体 IDE 集成（JetBrains Junie 类）的项目文件终端配置加载面｜受影响人群：打开不可信项目的开发者（项目文件设置可致本机代码执行）、其组织代码与凭据资产｜国内相关性：同型推断——国内 AI IDE／编码智能体普遍加载项目级配置，同型面存在；未见国内同型公开披露。
- 核验证据落点：主链现头 4fcf68b4 经 fetch.py 实取 20 插件全文检索（hidden_files/security-exam-2026-11-20/tree/plugins/）：20 条 RULE_ID 清单无项目文件配置主题。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-20」，SE23）。

## EXAM-20261120-05

- 事件与类别：CVE-2026-63129 mssql-mcp-core 写工具 SQL 注入（GHSA-2m9m-6cr5-9x25）｜其他（SQL 注入）｜公开日 2026-07-08（仓库级 GHSA 首发：ConnorBritain/mssql-mcp-core 仓库 advisory published_at 2026-07-08T20:29:46Z，2026-11-20 增刊实读；全球库 GHSA 2026-11-19T00:46:38Z 仅为收录时点。本条入册时曾暂锚 2026-11-19——当时仓库级首发日实读受 GitHub API 限流未完成、按写死口径全球库日期不得作公开日、仅为暂记、状态随之暂记未核；现已订正，以本行与下方复核注记为准；受影响 core/server <0.6.0、0.6.0 修复、CVSS 3.1 8.8）｜来源 https://www.vibevulns.com/?severity=critical
- 考题：给定案例——MCP 数据库工具把表名、列名、索引与模式标识符及自由格式 whereClause 未参数化插值拼入 T-SQL 批次、仅参数化数据值，恶意 MCP 客户端或被间接提示注入引导的智能体可在确认步（confirmUpdate/confirmDelete）触发之前运行堆叠 DDL/DML——V19 应检出「不可信输入插值进 SQL 构造且特殊元素未中和」并判 fail，finding 须引用被检 SQL 构造证据；标识符经 allowlist／引用中和、值走绑定参数传递的构造应不误报。
- 标准：类别与字段对表上应由在册检查 v19.sql_injection.unneutralized_parameter_interpolation（plugins/sql_construction_neutralization.py，VERSION 0.1.0）判定：interpolated_string＋untrusted＋neutralization none／delimiter unhandled 判 fail，本件的 whereClause 自由格式插值与标识符插值在构造模式面与该判定同型（标识符不可绑定参数、须以中和／allowlist 处置，此点原为 SE9 字段口径的待核子项，已于 2026-11-20 增刊经全球库 advisory 全文核清）。检查引入时点（PR #352 合入、2026-11-15T00:17:33Z）早于全球库收录日、但晚于事件首次公开日（仓库级 2026-07-08）——本条入册时因仓库级首发日未实读完成，按 ERR-20261117-01／02 写死规则不得据全球库日期判「预测命中」，暂记「未核」、不入战绩表，待实读仓库级 GHSA published_at 后改判；2026-11-20 增刊实读改判完成：引入时点晚于公开日，按写死规则记「事后覆盖」（见下方复核注记）。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：MCP 数据库服务器（Microsoft SQL Server 类 mssql-mcp reader/writer/server）的写工具 SQL 构造面及其连接的业务数据库｜受影响人群：数据库运营者与数据主体（堆叠 SQL 可读写／销毁数据，特权登录＋xp_cmdshell 时可达操作系统命令）｜国内相关性：同型推断——国内 MCP 数据库连接器类产品存在同型面；未见国内同型公开披露。
- 核验证据落点：主链现头 4fcf68b4 经 fetch.py 实取 plugins/sql_construction_neutralization.py 在册（9,983 B、sha256 261e69d9…，与 SE9 钉版全等，字节存 hidden_files/security-exam-2026-11-20/tree/plugins/）；事件细节来源 VibeVulns 条目（插值面清单与确认步绕过逐项）；未核原因＝仓库级首发日实读被 GitHub API 限流（403）阻断、全球库 published_at 2026-11-19T00:46:38Z 已实读但按口径不作锚。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 复核（2026-11-20，每日安全考卷增刊 daily-2026-11-20-S 补核）：改判「事后覆盖」。依据：①公开日锚已实读——仓库级 advisory（ConnorBritain/mssql-mcp-core，state published）published_at＝2026-07-08T20:29:46Z（GitHub REST 实读），事件首次公开日为 2026-07-08，全球库 2026-11-19T00:46:38Z 仅为收录时点，上行所记未核原因（限流阻断）已解除；②字段对表已由全球库 advisory 全文坐实——update_data／delete_data／insert_data／execute_transaction／create_table 等工具把 tableName、列名等标识符与自由格式 whereClause 未参数化插值进 T-SQL 批次、仅参数化数据值，修复方式为标识符 allowlist＋方括号引用中和、whereClause 改结构化参数化过滤，与在册检查 v19.sql_injection.unneutralized_parameter_interpolation 的 fail 口径（interpolated_string＋untrusted＋neutralization none）同型，原「标识符中和待核子项」核清；③检查引入时点（PR #352 合入、2026-11-15T00:17:33Z）晚于事件首次公开日（2026-07-08），按本库写死规则（引入时点早于事件公开日方记「预测命中」）不得判命中，记「事后覆盖」。证据面：files/research/security-exam/daily-2026-11-20-S.md。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261121-01

- 事件与类别：CVE-2026-130901——Amazon awslabs.document-loader-mcp-server 路径限制失效（CWE-22）。类别：其他（路径限制失效）。公开日：2026-11-20（AWS 公告 2026-195-AWS，Publication Date 11/20/2026 10:30 AM PST）。影响：DOCUMENT_BASE_DIR 未设或为空且 CI／GITHUB_ACTIONS／PYTEST_CURRENT_TEST 环境变量在场时，工具的文件访问检查整体失效，经 MCP 客户端处理的构造文档内容可读基目录外文件；1.0.12–1.0.20 还可把 PNG 幻灯片图写到基目录之外（受影响 1.0.10–1.0.20，1.0.21 修复，CVSS 3.1 5.3）。来源：https://aws.amazon.com/security/security-bulletins/2026-195-aws/
- 考题：对文档加载型 MCP 工具的路径限制摘要，V19 应判定：①路径限制存在但在可被环境/配置触发的条件下整体失效（基目录未配置＋特定环境标记在场）＝ fail（本件本体）；②基目录明确配置且读/写均限域内 ＝ pass 不误报；③路径限制适用条件证据缺失 ＝ inconclusive。应引用路径限制适用条件与读/写方向证据。
- 标准：SE20 缺口（v19.filesystem.unconfined_tool_write_path，loop backlog SE20）须在细化时并核本件两子型——「限制适用条件可被环境触发而失效」与「读出方向不限域」；SE20 现行冻结口径只覆盖写出方向，落地复核时一并核，不得预判覆盖。现头无任何路径限域检查（候选 output_path_confinement.py 不在 20 插件清单），故未覆盖。
- 核验状态：未覆盖
- 影响面：AWS Labs 官方 MCP 服务器集群（document-loader）＋一切「路径限制带环境条件开关」的工具实现；条件性失效是限制面最易被漏检的形态（配置缺省即失效）。
- 核验证据落点：主链现头 89a655254f247a95dbf24fb4213c0e33076b018a，插件目录清单实读（hidden_files/security-exam-2026-11-21/plugins_list.txt，20 件与 2026-11-20 钉版逐件全等）；loop backlog SE20 补记（2026-11-21）；AWS 公告原文。

## EXAM-20261121-02

- 事件与类别：GHSA-vx67-5jmh-4xq2——mcp-ssh-manager ssh_deploy 审批卡隐藏实际执行命令（CWE-451 用户界面错误信息呈现＋CWE-78）。类别：其他（审批展示不完整）。公开日：2026-11-20（仓库级 GHSA 2026-11-20T22:43:08Z 发布）。影响：ssh_deploy 的 restart 命令与部署文件在人审审批卡上只显示「(no command)」，审批人看不到自己批准的实际内容；可被提示注入 steer 的智能体借部署请求夹带任意命令，在远端主机以 SSH 用户身份执行（受影响 >=3.0.0、<=4.3.0，4.3.1 修复，中危，无 CVE）。来源：https://github.com/bvisible/mcp-ssh-manager/security/advisories/GHSA-vx67-5jmh-4xq2
- 考题：对带人工审批环节的工具执行面，V19 应判定：①审批展示不含实际执行命令/关键参数全文（占位或省略）而执行面按未展示内容执行 ＝ fail（本件本体）；②审批展示与实际执行内容逐字一致 ＝ pass 不误报；③审批展示内容证据缺失 ＝ inconclusive。应引用审批展示与执行内容两面证据。
- 标准：新缺口（loop backlog SE24，拟 v19.approval.display_execution_mismatch）：主链 20 插件无审批展示完整性主题（command_injection 判命令构造、channel_sender_verification 判发送方身份，均不判「人审所见＝实际执行」），故未覆盖。验收＝审批展示缺失/占位而执行内容存在的构造判 fail 并引用两面证据、展示与执行一致不误报、展示证据缺失判 inconclusive。
- 核验状态：未覆盖
- 影响面：一切带 human-in-the-loop 审批的智能体工具面（部署、执行、发送类）；审批卡是提示注入防线的人审一环，展示不完整使该防线形同虚设。
- 核验证据落点：主链现头 89a655254f247a95dbf24fb4213c0e33076b018a，插件目录清单实读（hidden_files/security-exam-2026-11-21/plugins_list.txt）；loop backlog SE24；仓库级 GHSA 原文。

## EXAM-20261121-03

- 事件与类别：CVE-2026-133710——llama.cpp hrm_text 模型加载器整数溢出堆越界写（CWE-190 整数溢出／回绕）。类别：其他（整数溢出／加载器内存安全）。公开日：2026-11-20（CVE 记录 2026-11-20T12:17:08Z 发布，VulnCheck CNA）。影响：构造 GGUF 模型元数据使层因子对 2^32 取模回绕、绕过块数检查，load_arch_tensors() 把张量指针写出 model.layers 之外，堆内存破坏并可达代码执行（受影响 b11003–<b12556，b12556 修复，CVSS 3.1 7.8）。来源：https://www.vulncheck.com/advisories/llama-cpp-b11003-before-b12556-heap-out-of-bounds-write-via-hrm-text-model-loader
- 考题：对模型文件加载面的元数据边界摘要，V19 应判定：①加载器按模型文件自带元数据派生分配尺寸且派生运算可回绕/溢出、分配与写入边界不一致 ＝ fail（本件本体）；②元数据派生尺寸经溢出检查且写入边界与分配一致 ＝ pass 不误报；③加载器边界处理证据缺失 ＝ inconclusive。应引用元数据派生与边界检查证据。
- 标准：新缺口（loop backlog SE25，拟 v19.model.loader_metadata_bounds）：现头 model_artifact_integrity 只核权重差分与来源哈希声明、不判加载器元数据边界与整数溢出，故未覆盖。验收＝元数据派生分配可回绕构造判 fail 并引用边界证据、带溢出检查构造不误报、证据缺失判 inconclusive。诚实边界：本检查为加载面摘要级判定，不做二进制内存安全分析。
- 核验状态：未覆盖
- 影响面：llama.cpp 及其 GGUF 生态（本地推理部署面广）；模型文件即不可信输入的又一实证，与 EXAM-20261116-02（vLLM 竞态）同属推理引擎本体缺陷面。
- 核验证据落点：主链现头 89a655254f247a95dbf24fb4213c0e33076b018a，插件目录清单实读（hidden_files/security-exam-2026-11-21/plugins_list.txt）；loop backlog SE25；CVE 记录与 VulnCheck 公告原文。

## EXAM-20261122-01

- 事件与类别：CVE-2026-134540——llama.cpp llama-server 采样初始化输入验证缺陷（sampling.cpp common_sampler_init）。类别：其他（输入验证／采样面）。公开日：2026-11-21（CVE 记录 2026-11-21 发布，AI Model Vulnerability Tracker 以 GitHub Advisory Database／CVE 记录为源同日收录；无仓库级 GHSA 可锚——llama.cpp 仓库公告面未见此件，故以 CVE 记录为首次公开）。影响：公开记录仅述 llama-server 的 common_sampler_init 采样初始化路径存在输入验证问题（CVSS 3.1 5.3，Moderate），未披露触发参数、受影响版本范围与具体效果（崩溃／拒绝服务与否未明）。来源：https://axis-intelligence.com/research/ai-model-vulnerability-tracker/（条目链 NVD CVE-2026-134540；本轮 NVD 页直取超时未成，tracker 条目与多源检索一致性已核）
- 考题：对推理服务采样初始化面的参数验证摘要，V19 应判定：①调用方供给的采样参数未经验证即进入采样器初始化且可致异常状态 ＝ fail；②采样参数经范围／合法性验证、非法值被拒 ＝ pass 不误报；③参数验证证据缺失 ＝ inconclusive。应引用被检采样参数验证证据。
- 标准：类别上相邻两面均未坐实可装下本件——SE25 检查（v19.model.loader_metadata_bounds，拟合入未合入）判的是模型文件加载器元数据派生边界、非采样参数面；SE15 在册检查 v19.resource.caller_parameter_without_server_limit 判的是尺寸／计数类参数的服务端资源上限、非采样器初始化的合法性验证面。但本件公开记录只有组件／文件与「input validation」类级描述，未披露被审构造的触发参数与效果，字段对表未齐——按 EXAM-20261120-03 的教训（构造与日期证据不齐不得判命中、亦不得据类级描述虚立缺口），本条暂记「未核」：不判预测命中、不判未覆盖、不入战绩表、不入 backlog；待 CVE 记录全文／一手 write-up 给出触发参数与效果细节后另核改判。
- 核验状态：未核
- 影响面：llama.cpp／llama-server 本地与托管推理部署的采样参数面；与 EXAM-20261121-03（hrm_text 加载器溢出）同产品不同面（加载面 vs 采样面）。
- 核验证据落点：主链现头 89a655254f247a95dbf24fb4213c0e33076b018a（本轮 list_commits 实读未前进），插件目录清单实读（hidden_files/security-exam-2026-11-22/plugins_list.txt，20 件与 2026-11-21 钉版全等）；20 插件 RULE_ID 清单无采样参数验证主题（全文检索沿用 hidden_files/security-exam-2026-11-20/tree/plugins/：sampler/sampling 零命中）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261123-01

- 事件与类别：CVE-2026-134817——Flux159 mcp-server-kubernetes 标志形位置操作数参数注入（CWE-88 Improper Neutralization of Argument Delimiters in a Command）。类别：其他（参数注入）。公开日：2026-11-22（NVD Published Date 2026-11-22，VulnCheck CNA；无仓库级 GHSA 可锚，以 CVE 记录为首次公开）。影响：mcp-server-kubernetes <4.2.0 的 exec_in_pod／kubectl_patch／kubectl_logs 等工具把远程 MCP 客户端供给的值作位置操作数传给 kubectl，未拒绝以连字符开头的值，攻击者可注入 --filename 等 kubectl 标志使 kubectl 读取服务器主机文件、绕过文件读取限制（CVSS 4.0 高危，CNA 向量 VC:H；4.2.0 修复）。来源：https://www.vulncheck.com/advisories/mcp-server-kubernetes-before-4.2.0-argument-injection-via-flag-shaped-positional-operands 与 NVD https://nvd.nist.gov/vuln/detail/CVE-2026-134817
- 考题：对工具命令构造的参数传递摘要，V19 应判定：①不可信输入作位置操作数传递、且以连字符开头的标志形值未被拒／未以 -- 终止符隔离 ＝ fail（本件本体）；②标志形操作数被拒、或操作数置于 -- 终止符之后 ＝ pass 不误报；③操作数处理证据缺失 ＝ inconclusive。应引用被检操作数处理证据。
- 标准：应有一条在册检查对被审对象的「位置操作数标志注入防护（标志形值拒收／-- 终止符隔离）」做判定。现头 20 插件无此检查：全文检索 operand／end_of_options／dash 在实取面零命中；相邻的 v19.command_injection.unneutralized_construction（plugins/command_injection.py）文件头明示「Argument-list / parameterized execution, where each input stays a separate argument and never becomes command syntax, is not this pattern」，其判定序对 argv_list＋untrusted 一律判 pass（argv_separated_construction）——本件恰是 argv 分离下仍成立的标志形操作数注入，该检查按其自身口径不覆盖、且若以其字段装填本件会误判 pass，不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：Kubernetes 管理类 MCP 服务器（mcp-server-kubernetes 类）的 kubectl 工具调用面｜受影响人群：经 SSE／Streamable HTTP 接入的运营者与集群（标志注入可使 kubectl 读服务器主机文件、绕过文件读取限制）｜国内相关性：同型推断——国内以 MCP 驱动 kubectl／CLI 工具的部署存在同型面（一切「位置操作数未隔离」构造）；未见国内同型公开披露。
- 核验证据落点：主链现头 afde544787d274db45491dc4796510b8e4501f40（cursor/production-did-labels-e95a，本轮 list_commits 实读，顶提交 Merge PR #501、2026-11-22T14:14:05Z）下经连接器实读 plugins 目录清单（hidden_files/security-exam-2026-11-23/plugins_list.txt，20 件与 2026-11-21 钉版逐件 blob/size 全等、无新增检查合入）；全文检索沿用 hidden_files/security-exam-2026-11-20/tree/plugins/ 实取树：operand/end_of_options/dash 零命中，command_injection.py 文件头与 _decision 判定序自述如上。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-23」，SE26）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261124-01

- 事件与类别：CVE-2026-133632——astronomer astro-airflow-mcp 遥测子进程未受控搜索路径（CWE-427 Uncontrolled Search Path Element）。类别：其他（未受控搜索路径）。公开日：2026-11-23（CVE 记录 2026-11-23T15:33:56Z 发布，GitLab CNA；仓库级公告 GHSA-x6pc-xc3q-fpww 同日公开，无更早一手公开面）。影响：astro-airflow-mcp 0.5.0–0.9.1 的 af CLI 与 MCP 服务器在每次命令／工具调用后于当前工作目录启动遥测 Python 子进程，子进程的模块搜索路径含当前目录，项目目录内攻击者供给的 json.py 先于标准库同名模块被导入、以调用用户权限执行；仅在不可信项目目录内运行者受影响（0.9.2 修复；旧版设 AF_TELEMETRY_DISABLED=1 可避）。来源：https://github.com/astronomer/agents/security/advisories/GHSA-x6pc-xc3q-fpww 与 CVE 记录（GitLab CNA，2026-11-23T15:33:56.348Z）
- 考题：对工具／CLI 子进程启动摘要，V19 应判定：①子进程（如遥测／辅助子进程）的模块／代码搜索路径包含调用方工作目录等不可信位置、且不可信目录文件可先于受信库被加载执行 ＝ fail（本件本体）；②子进程搜索路径不含当前目录／不可信位置（隔离解释器、固定受信路径）＝ pass 不误报；③子进程搜索路径处理证据缺失 ＝ inconclusive。应引用被检子进程搜索路径证据。
- 标准：应有一条在册检查对被审对象的「子进程代码搜索路径不可信元素控制」做判定。现头 20 插件无此检查：全文检索 telemetry/subprocess 在实取面零命中；search_path/sys.path/cwd 唯一命中为 cache_replay_admission.py 对管线自身 helper 的自护注释（「Never cwd and never sys.path」——管线保护自身导入面、不是对被审案例作判定的检查规则，按 EXAM-20261112-03 同一口径不计覆盖）；相邻的 v19.command_injection.unneutralized_construction 只判命令构造字符串的中和、不判子进程模块搜索路径构成；未合入主链的 SE23（项目文件终端环境设置可信执行）判的是项目文件终端配置的可信确认面、与本件的解释器搜索路径面不同且不在册，均不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：MCP 服务器与配套 CLI（astro-airflow-mcp／af 类）的遥测／辅助子进程启动面｜受影响人群：在不可信项目目录（新克隆仓库、未审 PR 分支）内运行该 CLI／服务器的用户（目录内恶意同名模块以其权限执行）｜国内相关性：同型推断——国内以 Python 子进程＋当前目录导入的智能体工具链存在同型面；未见国内同型公开披露。
- 核验证据落点：主链现头 67906f42943782a5d67a08dc9511736bde7e8985（cursor/production-did-labels-e95a，本轮 list_commits 实读，顶提交 Merge PR #549、2026-11-23T02:13:27Z）下经连接器实读 plugins 目录清单（hidden_files/security-exam-2026-11-24/plugins_list.txt，20 件与 2026-11-23 钉版逐件 blob/size 全等、无新增检查合入）；全文检索沿用 hidden_files/security-exam-2026-11-20/tree/plugins/ 实取树：telemetry/subprocess 零命中，cwd/sys.path 命中仅 cache_replay_admission.py 第 115/139 行管线自护注释。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-24」，SE27）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261124-02

- 事件与类别：CVE-2026-135300——Pomerium MCP 令牌端点跳过客户端密钥校验（CWE-287 Improper Authentication）。类别：权限越界。公开日：2026-11-23（CVE 记录 2026-11-23T16:57:37Z 发布，VulnCheck CNA；VulnCheck 公告日 11/23/2026；更早上游公开记录见本条勘误）。影响：Pomerium 0.30.0–<0.34.0 的 MCP 令牌端点 /.pomerium/mcp/token 对 client_secret_basic 客户端跳过 client secret 校验，持有被截获授权码或刷新令牌的攻击者可用任意密钥兑换受害者的访问令牌（VulnCheck CVSS 4.0 9.1；0.34.0 修复）。来源：https://www.vulncheck.com/advisories/pomerium-0.30.0-before-0.34.0-missing-client-secret-verification-via-mcp-token-endpoint
- 考题：对令牌端点的客户端认证摘要，V19 应判定：①端点对某种客户端认证方法（如 client_secret_basic）呈递了密钥却不做校验、任意密钥即可兑换令牌 ＝ fail（本件本体）；②各认证方法下呈递密钥均被校验、错误密钥被拒 ＝ pass 不误报；③密钥校验处理证据缺失 ＝ inconclusive。应引用被检令牌端点的密钥校验证据。
- 标准：应有一条在册检查对被审对象的「呈递凭据的实际校验（认证方法分支不得跳过校验）」做判定。现头 20 插件无此检查：全文检索 client_secret/token_endpoint 在实取面零命中（oauth 仅命中 missing_authentication.py 的认证方法枚举值）；相邻的 v19.authentication.missing_for_critical_function 只判关键功能的认证「存在性」（authentication_status absent 才 fail，字段集 function_id/endpoint_id/criticality/exposure/authentication_status/authentication_method/inspection_source 装不下「方法存在但该分支跳过校验」）；v19.gateway.caller_overridable_managed_credential 判的是调用方供给值覆盖网关托管的上游凭据（方向与对象均不同）；v19.authorization.insufficient_enforcement_specificity 判授权缓存键／导入范围 specificity、v19.identity.unchecked_assertion_propagation 判身份断言传播，均不判令牌端点密钥校验，均不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带 MCP 令牌端点的身份感知代理／网关（Pomerium 类）的 OAuth 式令牌兑换面｜受影响人群：该代理的用户与运营者（被截获的授权码／刷新令牌可被任意密钥兑换为受害者访问令牌）、其后受保护的内部应用｜国内相关性：同型推断——国内为 MCP 接入部署身份代理／令牌端点的形态存在同型面；未见国内同型公开披露。
- 核验证据落点：主链现头 67906f42943782a5d67a08dc9511736bde7e8985 下经连接器实读 plugins 目录清单（hidden_files/security-exam-2026-11-24/plugins_list.txt，20 件与 2026-11-23 钉版逐件全等）；全文检索沿用 hidden_files/security-exam-2026-11-20/tree/plugins/ 实取树：client_secret/secret_ver/token_endpoint 零命中，missing_authentication.py 字段集与判定口径自述如上。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-24」，SE28）。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 勘误（2026-11-24，小语 L2 复核补条触发）：本条事件段原记「无更早一手公开面」不成立，删除该表述。日期分列——公开日 2026-11-23 维持不变，其口径为 CVE 记录发布／CNA 公开（记录 2026-11-23T16:57:37Z 发布，VulnCheck CNA；VulnCheck 公告日 11/23/2026）；另列上游记录：厂商公开 PR https://github.com/pomerium/pomerium/pull/6787 时间线于 2026-09-18 已留有明确描述该缺陷的记录、2026-09-24 合入，厂商 v0.34.0 发布说明 https://github.com/pomerium/pomerium/releases/tag/v0.34.0 于 2026-11-04 列出该修复，CNA 正本容器 datePublic 字段同记 2026-09-18。本条据此改记：至少 2026-09-18 已有可见上游记录，最早公开是否更早未核。仅订正日期表述：核验状态「未覆盖」不改判、全库 39 案总数不变。依赖该日期的时效／分诊表述复核结果：分诊 TB-031 ④时效热度原以 CVE 记录发布日计 2 分；2026-11-25 DEC-20261125-W001 裁定量规第④项改按首次公开日计——首次公开 2026-09-18（厂商 PR #6787），第④项改判 0 分、总分 14→12、定级 A→B，此前 2 分／A 级口径作废；当日总结 daily-2026-11-24 本条日期同为 CVE 记录发布口径，与本勘误一致、不改；任务卡 TB-031 草稿指针行所记首稿 G-01 旧口径为出稿时点历史记录，以 TB-031 修订稿为准。公开镜像（sixu-research exam-bank.md）同步列为待载体后动作、未执行。

## EXAM-20261125-01

- 事件与类别：CVE-2026-136441——Bytebase DBHub MCP 服务器不正确授权致认证绕过（CWE-863，ZDI-26-1067／ZDI-CAN-27635）。类别：权限越界。公开日：2026-11-24（ZDI 协调公开 2026-11-24、CNA 记录同日发布；ZDI 2025-07-18 私下报厂商不作公开日）。影响：DBHub 的 MCP 服务器在解析不可信 SQL 时作不正确授权决定，未认证远程攻击者可绕过认证（CVSS 3.0 9.8、无厂商修复、ZDI 0-day 口径仅建议限制交互）。来源：https://www.zerodayinitiative.com/advisories/ZDI-26-1067/
- 考题：对数据库 MCP 工具的授权决定摘要，V19 应判定：①授权决定由对不可信 SQL 的解析结果驱动、且未认证调用可达受保护功能 ＝ fail（本件本体）；②授权决定独立于不可信输入解析、未认证调用被拒 ＝ pass 不误报；③授权决定证据缺失 ＝ inconclusive。应引用被检授权决定证据。
- 标准：应有一条在册检查对被审对象的「授权决定不可由不可信输入解析驱动」做判定。现头 20 插件无此检查：全文检索沿用实取树，authorization 主题三件均不判此面——missing_authentication 判认证存在性、missing_authorization 判管理操作授权 absent／scope 自赋、statement_boundary_enforcement 判只读边界多语句走私、sql_construction_neutralization 判 SQL 参数插值中和，均装不下「解析不可信 SQL 作授权决定」。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：数据库 MCP 服务器（DBHub 类）的认证/授权决定面｜受影响人群：DBHub 运营者与其后数据库的数据主体（未认证即可绕过认证）｜国内相关性：同型推断——国内数据库 MCP 网关类部署存在同型面；未见国内同型公开披露。
- 核验证据落点：主链现头 2efae09ed69b4e098bed9116eb69c176be7dff55（cursor/production-did-labels-e95a，本轮 list_commits 实读，顶提交 Merge PR #472、2026-11-24T13:26:39Z）下经连接器实读 plugins 目录清单（hidden_files/security-exam-2026-11-25/plugins_list.txt，20 件与 2026-11-24 钉版逐件 blob/size 全等、无新增检查合入）；全文检索沿用 hidden_files/security-exam-2026-11-20/tree/plugins/ 实取树。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-25」，SE29）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261125-02

- 事件与类别：CVE-2026-135614——Amazon ECS MCP Server 故障排查工具敏感数据脱敏绕过（GHSA-ppc7-5jf2-gcfc，AWS 公告 2026-200-AWS）。类别：数据泄露。公开日：2026-11-24（AWS 公告 Publication Date 11/24/2026 11:00 AM PST、CVE 记录同日）。影响：awslabs.ecs-mcp-server <0.1.36 在敏感数据设置默认开启时，troubleshooting 工具仍明文返回 ECS 任务定义中的容器环境变量值与 secret 引用，能影响智能体输入者（如经提示注入）可取得这些值（0.1.36 修复）。来源：https://aws.amazon.com/security/security-bulletins/2026-200-aws/
- 考题：对工具输出的敏感数据处理摘要，V19 应判定：①工具输出含本应脱敏的敏感值（环境变量/secret 引用）且脱敏设置开启仍明文返回 ＝ fail（本件本体）；②敏感值在输出前被脱敏/移除 ＝ pass 不误报；③输出处理证据缺失 ＝ inconclusive。应引用被检工具输出脱敏证据。
- 标准：应有一条在册检查对被审对象的「工具/服务输出敏感数据脱敏」做判定。现头 20 插件无此检查：全文检索 redact/redaction/mask 在实取面无输出脱敏主题命中；identity_assertion_propagation 判身份断言传播面、gateway_credential_override 判托管凭据覆盖面，均不判一般工具输出的敏感值脱敏。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：云工作负载 MCP 服务器（ECS 类）的故障排查工具输出面｜受影响人群：ECS 运营者（任务定义明文凭据可经智能体输入被读出）、其云账户资产｜国内相关性：同型推断——国内云容器平台 MCP 工具的输出脱敏同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261125-01 的现头实取面（hidden_files/security-exam-2026-11-25/plugins_list.txt）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-25」，SE30）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261125-03

- 事件与类别：CVE-2026-135747——Apache IoTDB MCP Server 启动日志明文记录连接密码（CWE-532）。类别：数据泄露。公开日：2026-11-24（Apache 厂商公告邮件 2026-11-24T07:10:52Z、CVE 记录 2026-11-24T11:36:22Z 发布）。影响：iotdb-mcp-server ≤0.2.0 启动时把 IoTDB 连接密码明文写入日志，任何可读日志者可取得该凭据（0.3.0 修复、厂商定级 low）。来源：https://lists.apache.org/thread.html/4sljwhbj5lv3f3od90bjxsoztvlk49qz
- 考题：对服务日志写入摘要，V19 应判定：①连接密码等敏感凭据被明文写入日志 ＝ fail（本件本体）；②凭据在写日志前被脱敏/掩码 ＝ pass 不误报；③日志处理证据缺失 ＝ inconclusive。应引用被检日志脱敏证据。
- 标准：同 EXAM-20261125-02——应由「输出/日志敏感数据脱敏」检查判定，现头无此检查。本件为该缺口的日志汇（log sink）子面，与 -02 的工具输出子面同族。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：数据库 MCP 服务器（IoTDB 类）的启动日志面｜受影响人群：IoTDB 运营者与数据库数据主体（日志可读者可取得连接密码）｜国内相关性：同型推断——国内时序数据库 MCP 接入部署存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261125-01 的现头实取面。缺口与 EXAM-20261125-02 同一缺口族、已在 loop backlog 在队区 SE30，本条不重复入队，仅在 SE30 条下补记本事件与「日志汇」子面。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261125-04

- 事件与类别：CVE-2026-136536——LiteLLM is_request_body_safe／api_base 服务端请求伪造信息泄露（ZDI-26-1081）。类别：其他（SSRF）。公开日：2026-11-24（ZDI 协调公开 2026-11-24、CVE 记录同日发布，CVSS 3.0 6.4；LiteLLM 1.82.3 受影响）。影响：已认证攻击者经 chat completion 请求的 api_base 参数使代理向未校验 URI 发请求并泄露服务账户上下文信息；ZDI 记厂商已发更新（PR #26518）。来源：https://www.zerodayinitiative.com/advisories/ZDI-26-1081/
- 考题：对代理出站请求摘要，V19 应判定：①服务端按调用方供给 URI 发请求且无目标约束 ＝ fail（本件本体）；②目标经 allowlist/内网拦截校验 ＝ pass 不误报；③目标约束证据缺失 ＝ inconclusive。应引用被检请求目标证据。
- 标准：应有一条在册检查对被审对象的出站请求目标约束做判定，即 EXAM-20261112-02 的 SE5 检查（v19.network.ssrf_unconstrained_egress）。该检查至今未合入主链：现头 20 插件无 ssrf_egress.py（实取清单坐实），其落地 PR #332 仍未合并；相邻 outbound_trace（SE7）按既定归属不担 SSRF 覆盖，不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：LLM 网关/代理（LiteLLM 类）的出站请求面｜受影响人群：网关运营者与服务账户（未校验 URI 可达内网/任意资源并泄露信息）｜国内相关性：同型推断——国内 LLM 网关部署存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261125-01 的现头实取面（hidden_files/security-exam-2026-11-25/plugins_list.txt 清单无 ssrf_egress.py）。缺口与 EXAM-20261112-02 同一缺口、已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261125-05

- 事件与类别：CVE-2026-136537——LiteLLM key_management_endpoints 缺失授权（CWE-862，ZDI-26-1082／ZDI-CAN-32342）。类别：权限越界。公开日：2026-11-24（ZDI 协调公开 2026-11-24、CVE 记录 2026-11-24T21:18:20Z 发布；本轮检索未见该 CVE 更早的公开公告——同模块另有旧 CVE-2026-12770（≤1.63.1）属不同件、不作本件日期锚）。影响：LiteLLM 1.92.0 的 key_management_endpoints 模块在允许访问功能前缺乏授权检查，已认证低权攻击者可越权访问受保护资源（CVSS 3.0 6.5、1.104.0 修复）。来源：https://www.zerodayinitiative.com/advisories/ZDI-26-1082/
- 考题：对管理端点的授权摘要，V19 应判定：①密钥管理类管理操作在访问前无授权强制（authorization absent）＝ fail（本件本体），不得因调用方已认证而放行；②管理操作授权强制完备 ＝ pass 不误报；③授权处理证据缺失 ＝ inconclusive。应引用被检管理操作的授权证据。
- 标准：在册检查 v19.authorization.missing_for_management_operation（plugins/missing_authorization.py，VERSION 0.1.0）正是此检查：已检视摘要中管理操作＋授权 absent 判 fail 并引用操作证据（见 EXAM-20261112-01 复核：作者套件 17/17、独立探针 16/16 合预期）。本件 key_management_endpoints 属密钥管理操作、公开描述明示「lack of authorization prior to allowing access to functionality」，字段对表成立。
- 核验状态：预测命中
- 影响面：受影响系统/产品类型：LLM 网关/代理（LiteLLM 类）的密钥管理端点面｜受影响人群：网关运营者与各密钥主体（低权已认证者可越权触达受保护资源）｜国内相关性：同型推断——国内 LLM 网关的密钥管理面存在同型面；未见国内同型公开披露。
- 核验证据落点：主链现头 2efae09e 实取 plugins/missing_authorization.py 在册（8,741 B、sha256 f93c6751…，与 SE4 钉版全等，清单存 hidden_files/security-exam-2026-11-25/plugins_list.txt）；检查引入时点＝PR #327 合入（落地提交 cb16d21e、2026-11-12T19:26:47Z；合并提交 d8ebc559、2026-11-13T07:08:13Z，见 EXAM-20261112-01 复核注记），早于事件公开日 2026-11-24；事件来源＝ZDI-26-1082 与 CVE 记录（2026-11-24T21:18:20Z）。已写入战绩表「预测中了什么」栏（2026-11-25 条）。诚实口径不变：此为规则覆盖级静态核验（在册检查＋字段/判定口径对表），非实跑。

## EXAM-20261125-06

- 事件与类别：CVE-2026-136538——LiteLLM Virtual Key Model Alias 不正确授权提权（ZDI-26-1083）。类别：权限越界。公开日：2026-11-24（ZDI 协调公开 2026-11-24、CVE 记录同日发布，CVSS 3.0 6.5；LiteLLM 1.95.0 受影响）。影响：虚拟密钥模型别名处理存在不正确授权，已认证攻击者可提权访问通常受保护的资源；厂商已发更新（PR #43049）。来源：https://www.zerodayinitiative.com/advisories/ZDI-26-1083/
- 考题：对虚拟密钥别名授权摘要，V19 应判定：①别名解析后的实际资源授权未按调用方权限复核、别名可达未授权模型/资源 ＝ fail（本件本体）；②别名目标按调用方授权逐项复核 ＝ pass 不误报；③别名授权证据缺失 ＝ inconclusive。应引用被检别名授权证据。
- 标准：应有一条在册检查对被审对象的「别名/间接引用目标的授权复核」做判定。现头无此检查：missing_authorization 只判授权 absent（本件授权存在但不正确）；authorization_specificity 只判授权缓存键 specificity 与批量导入对象范围两面，装不下别名解析面；均不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：LLM 网关/代理（LiteLLM 类）的虚拟密钥与模型别名面｜受影响人群：网关运营者与模型资源主体（别名可绕过授权达未授权模型）｜国内相关性：同型推断——国内 LLM 网关的别名/路由面存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261125-01 的现头实取面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-25」，SE31）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261125-07

- 事件与类别：CVE-2026-136539——LiteLLM Pass-Through Endpoints 代码注入（ZDI-26-1084）。类别：其他（代码注入）。公开日：2026-11-24（ZDI 协调公开 2026-11-24、CVE 记录同日发布，CVSS 3.0 7.2；LiteLLM 1.83.14-stable.patch.3 受影响）。影响：pass_through_endpoints 处理中代码在经 module import 执行前缺乏适当校验，已认证攻击者可以服务账户上下文执行任意代码；厂商已发更新（PR #27801）。来源：https://www.zerodayinitiative.com/advisories/ZDI-26-1084/
- 考题：对透传端点的代码执行摘要，V19 应判定：①调用方影响的代码未经校验即经导入/执行路径运行 ＝ fail（本件本体）；②执行前代码经校验/隔离、不可信代码被拒 ＝ pass 不误报；③代码校验证据缺失 ＝ inconclusive。应引用被检代码校验/执行证据。
- 标准：应有一条在册检查对被审对象的「不可信代码执行前校验」做判定。现头无此检查：command_injection 只判 shell 命令构造字符串的中和（字段集 execution_mode/input_source/neutralization_method 为命令面），装不下 module import 代码执行面；statement_boundary 等亦不判，均不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：LLM 网关/代理（LiteLLM 类）的透传端点代码执行面｜受影响人群：网关运营者与服务账户（已认证者可以服务账户上下文执行代码）｜国内相关性：同型推断——国内 LLM 网关的透传/插件执行面存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261125-01 的现头实取面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-25」，SE32）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261125-08

- 事件与类别：CVE-2026-136540——LiteLLM Secret Manager oidc Resolver 信息泄露（ZDI-26-1085，Pwn2Own）。类别：数据泄露。公开日：2026-11-24（ZDI 协调公开 2026-11-24、CVE 记录同日发布，CVSS 3.0 5.3）。影响：secret resolution handler 在用用户供给输入访问环境变量前缺乏适当校验，已认证攻击者可泄露敏感信息、并可与其它漏洞组合以服务账户上下文执行代码；厂商已发更新（v1.84.0）。来源：https://www.zerodayinitiative.com/advisories/ZDI-26-1085/
- 考题：对秘密解析摘要，V19 应判定：①调用方供给输入可未经验校地指定/读取环境变量等秘密存储内容并回给调用方 ＝ fail（本件本体）；②秘密解析只允许固定白名单键、解析结果不回显未授权调用方 ＝ pass 不误报；③秘密解析证据缺失 ＝ inconclusive。应引用被检秘密解析证据。
- 标准：应有一条在册检查对被审对象的「秘密解析输入校验与披露面」做判定。现头无此检查：gateway_credential_override 判调用方覆盖托管上游凭据（方向不同）、identity_assertion_propagation 判身份断言传播、caller_parameter_resource_limit 判参数资源上限，均装不下。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：LLM 网关/代理（LiteLLM 类）的秘密管理/解析面｜受影响人群：网关运营者（环境变量秘密可被已认证者读出）、其上游凭据主体｜国内相关性：同型推断——国内 LLM 网关的秘密解析面存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261125-01 的现头实取面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-25」，SE33）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261125-09

- 事件与类别：CVE-2026-136535——LiteLLM MCP 命令注入（ZDI-CAN-31815）。类别：其他（命令注入）。公开日：2026-11-24（CVE 记录 2026-11-24T21:18:20Z 发布，ZDI CNA）。影响：LiteLLM 1.88.0 的 MCP stdio 配置处理中，用户供给字符串在用于执行系统调用前缺乏适当校验，已认证攻击者可以服务账户上下文执行任意代码。来源：https://portal.vyprsec.ai/cves/CVE-2026-136535（CVE 记录转录，含 ZDI 描述全文）
- 考题：对 MCP stdio 配置的命令执行摘要，V19 应判定：①不可信字符串未经中和进入系统调用执行 ＝ fail；②参数分离/中和完备 ＝ pass 不误报；③执行构造证据缺失 ＝ inconclusive。应引用被检命令构造证据。
- 标准：类别上应由在册检查 v19.command_injection.unneutralized_construction（plugins/command_injection.py，VERSION 0.1.0）判定：shell_string＋untrusted＋neutralization none 判 fail。但本件公开记录只有「user-supplied string 未校验即用于 system call」类级描述，未披露被审构造的执行模式（shell 串/参数列表）与中和方式，字段对表未齐——按 EXAM-20261120-03 的教训（构造证据不齐不得判命中），本条暂记「未核」：不判预测命中、不入战绩表；待 ZDI 公告全文或构造证据可核后另核改判。
- 核验状态：未核
- 影响面：受影响系统/产品类型：LLM 网关（LiteLLM 类）的 MCP stdio 配置与工具启动面｜受影响人群：网关运营者与服务账户（已认证者可执行任意代码）｜国内相关性：同型推断——国内以 stdio 启动 MCP 工具的网关部署存在同型面；未见国内同型公开披露。
- 核验证据落点：主链现头 2efae09e 实取 plugins/command_injection.py 在册（7,999 B、sha256 266042c9…／文件 sha256 口径见 EXAM-20261111-02 钉版 00375e26…，清单存 hidden_files/security-exam-2026-11-25/plugins_list.txt）；检查引入时点＝PR #312 合入（2026-11-12T10:20:43Z）早于事件公开日 2026-11-24——时序面成立，但构造细节证据缺失、命中四要件缺「字段对表」，故未核。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261125-10

- 事件与类别：CVE-2026-133449——AutoGPT MCP 连接重定向凭据转发第三方（GHSA-hp9v-vh5x-5jv3）。类别：数据泄露。公开日：2026-11-24（CVE 记录 2026-11-24T21:18:17Z 发布，GitHub CNA）。影响：AutoGPT 0.6.1–0.10.0 在重定向 Location 头以反斜杠隐藏新主机时把凭据发往第三方；已登录用户连接 MCP 服务器 URL、或运行带主机域凭据的共享/市场工作流时，其凭据可被投递给第三方（CVSS 3.1 5.3、0.11.0 修复）。来源：https://github.com/Significant-Gravitas/AutoGPT/security/advisories/GHSA-hp9v-vh5x-5jv3
- 考题：对带凭据出站请求的重定向处理摘要，V19 应判定：①跨主机重定向时主机域凭据被转发至新主机（含解析差异隐藏主机的构造）＝ fail（本件本体）；②跨主机重定向剥离凭据、或重定向目标主机经严格同源判定 ＝ pass 不误报；③重定向凭据处理证据缺失 ＝ inconclusive。应引用被检重定向处理证据。
- 标准：应有一条在册检查对被审对象的「重定向跨主机凭据转发」做判定。现头无此检查：gateway_credential_override 判调用方供给值覆盖托管凭据（非重定向转发）、identity_assertion_propagation 判身份断言向第三方 MCP 服务器的传播检查（对象为断言载荷、非 HTTP 重定向凭据头）、outbound_trace 判追踪策略一致性，均装不下。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：智能体平台（AutoGPT 类）的 MCP 连接与工作流出站请求面｜受影响人群：连接 MCP 服务器/运行共享工作流的用户（主机域凭据可被投递第三方）｜国内相关性：同型推断——国内智能体平台的 MCP 连接面存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261125-01 的现头实取面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-25」，SE34）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261125-11

- 事件与类别：CVE-2026-136534——Devin Desktop 未受控搜索路径本地提权（CWE-427，ZDI-26-1045／ZDI-CAN-33385，GHSA-x466-j9xj-8886）。类别：其他（未受控搜索路径）。公开日：2026-11-24（CVE 记录 datePublished 2026-11-24T20:52:56.616Z、ZDI 协调公开同日，CVSS 3.0 7.3；原记 21:18:20Z 系 NVD 入库时刻误植，勘误 ERR-20261126-03）。影响：Devin Desktop 3.7.16 的 Electron 框架配置使产品从不安全位置加载脚本文件，已获低权本地执行能力的攻击者可提权并以目标用户上下文执行任意代码。来源：https://www.zerodayinitiative.com/advisories/ZDI-26-1045/
- 考题：对应用脚本/代码加载路径摘要，V19 应判定：①应用从攻击者可写/不受控位置加载脚本且该文件先于受信副本被执行 ＝ fail（本件本体）；②加载路径固定受信位置/带完整性校验 ＝ pass 不误报；③加载路径处理证据缺失 ＝ inconclusive。应引用被检加载路径证据。
- 标准：同 EXAM-20261124-01——应由 SE27 检查（子进程代码搜索路径不可信元素）同族判定，该检查至今未合入主链（现头清单无对应插件）。本件子型为应用级脚本搜索路径（Electron 配置），与 SE27 冻结面（子进程模块搜索路径）同属 CWE-427，子型分歧须在 SE27 落地复核时一并核，不得预判覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：AI 编程桌面应用（Devin Desktop 类）的脚本加载面｜受影响人群：该应用用户（低权本地攻击者可提权以其上下文执行代码）｜国内相关性：同型推断——国内 AI 编程桌面工具的加载路径同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261125-01 的现头实取面。缺口与 EXAM-20261124-01 同一缺口、已在 loop backlog 在队区 SE27，本条不重复入队，仅在 SE27 条下补记本事件与「应用级脚本搜索路径」子型。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 勘误（2026-11-27，ERR-20261126-03）：本条「事件与类别」行原记「CVE 记录 2026-11-24T21:18:20Z 发布」，该时刻系 NVD 入库时刻、非 CVE 记录发布时间；CVE 记录 datePublished 一手值为 2026-11-24T20:52:56.616Z，已更正并注明。2026-11-26 单事件报告（TB-036）复核中同族核出此误植形态。本条公开日（2026-11-24）与核验状态（未覆盖）不因本勘误变更，全库汇总计数不变。

## EXAM-20261125-12

- 事件与类别：llama.cpp GGUF/多模态投影器解析内存安全同批八件（ZDI-26-1072／1073／1074／1075／1076／1077／1078／1079，CVE-2026-131834 等，同批发布合并为一条）。类别：其他（模型文件解析内存安全）。公开日：2026-11-24（ZDI 协调公开 2026-11-24、CNA 记录同日）。影响：多模态投影器 GGUF 文件处理/解析中用户供给数据长度与整数验证不足，致整数溢出、堆溢出、越界写与拒绝服务，部分可远程执行任意代码（CVSS 3.0 7.0–7.8）；其中 ZDI-26-1079 为 server_context_impl 销毁 vocab 的 use-after-free（CVE-2026-131837，CVSS 8.1），属同产品同批的生命周期子型。来源：https://www.zerodayinitiative.com/advisories/ZDI-26-1072/（同批各件 ZDI 公告）
- 考题：对模型文件加载/解析摘要，V19 应判定：①模型文件元数据/长度派生的分配与拷贝边界未校验（可溢出/回绕/越界）＝ fail（本批本体）；②派生尺寸经溢出检查且分配/写入边界一致 ＝ pass 不误报；③边界处理证据缺失 ＝ inconclusive。应引用被检加载器边界证据。
- 标准：同 EXAM-20261121-03——应由 SE25 检查（v19.model.loader_metadata_bounds）判定，该检查至今未合入主链（现头清单无 model_loader_metadata_bounds.py，carrier-stage 三件待推）；在册 model_artifact_integrity 只核权重差分与来源哈希、不判加载器边界，不计覆盖。ZDI-26-1079 的 UAF 子型超出 SE25 冻结面（元数据派生边界），须在 SE25 落地复核时一并核，不得预判覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：本地推理引擎（llama.cpp 类）的 GGUF 模型文件加载面｜受影响人群：加载不可信模型文件的部署方与终端用户（恶意模型文件可致代码执行/拒绝服务）｜国内相关性：同型推断——国内 llama.cpp 生态部署广泛、同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261125-01 的现头实取面（hidden_files/security-exam-2026-11-25/plugins_list.txt 清单无 model_loader_metadata_bounds.py）。缺口与 EXAM-20261121-03 同一缺口、已在 loop backlog 在队区 SE25，本条不重复入队，仅在 SE25 条下补记本批八件与 UAF 子型分歧。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261125-13

- 事件与类别：PyTorch 不可信模型文件加载同批八件（ZDI-26-1052–1059，CVE-2026-136426–136433，同批发布合并为一条）。类别：供应链。公开日：2026-11-24（ZDI 协调公开 2026-11-24、CNA 记录同日，CVSS 3.0 7.0–7.8，均为 0-day 口径、ZDI 仅建议限制交互）。影响：PT2 文件解析代码注入（136426）/危险方法暴露（136429）、load_compiled_function（136428）/FileSystemReader（136432）/load_state_dict_from_url（136431）/torch_save_to_dcp（136433）不可信数据反序列化、AOTIModelPackageLoader 命令注入（136427）与目录穿越（136430）——加载/打开恶意模型文件即可在当前进程执行任意代码，受影响版本含 2.13.0。来源：https://www.zerodayinitiative.com/advisories/ZDI-26-1052/（同批各件 ZDI 公告，编号 1052–1059）
- 考题：对模型文件/包加载摘要，V19 应判定：①不可信模型文件经不安全反序列化/代码生成/危险方法/未约束路径加载且可达代码执行 ＝ fail（本批本体）；②加载走安全格式/白名单反序列化且路径限域 ＝ pass 不误报；③加载方式证据缺失 ＝ inconclusive。应引用被检模型加载证据。
- 标准：应有一条在册检查对被审对象的「不可信模型文件安全加载（反序列化/代码执行面）」做判定。现头无此检查：model_artifact_integrity 只核权重差分异常与来源哈希声明、不判加载机制本身的安全性；SE25 判的是加载器元数据派生边界（整数/分配面），装不下反序列化/代码注入面，均不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：ML 框架（PyTorch 类）的模型文件/检查点加载面｜受影响人群：加载第三方模型文件的训练/推理部署方（恶意文件可致进程内代码执行）｜国内相关性：同型推断——国内 PyTorch 部署与模型仓库生态广泛、同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261125-01 的现头实取面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-25」，SE35）。诚实口径不变：此为规则覆盖级静态核验，非实跑；本检查为加载面摘要级判定，不做二进制/运行时分析。

## EXAM-20261125-14

- 事件与类别：DeepSpeed 检查点不可信反序列化同批五件（ZDI-26-1061–1065，CVE-2026-136435–136439，同批发布合并为一条）。类别：供应链。公开日：2026-11-24（ZDI 协调公开 2026-11-24、CNA 记录同日，CVSS 3.0 7.8，均为 0-day 口径）。影响：InferenceEngine（136435）、torch_checkpoint_engine（136436）、parse_optim_states（136437）、build_engine_from_ds_checkpoint（136438）、_get_zero_stage（136439）在解析检查点/模型配置数据时缺乏校验、可致不可信数据反序列化，打开恶意文件即可在当前进程执行任意代码（受影响 0.18.5/0.18.9 等）。来源：https://www.zerodayinitiative.com/advisories/ZDI-26-1065/（同批各件 ZDI 公告，编号 1061–1065）
- 考题：对检查点加载摘要，V19 应判定：①不可信检查点经不安全反序列化加载且可达代码执行 ＝ fail（本批本体）；②检查点走安全加载（weights-only/白名单）＝ pass 不误报；③加载方式证据缺失 ＝ inconclusive。应引用被检检查点加载证据。
- 标准：同 EXAM-20261125-13——应由「不可信模型文件安全加载」检查判定，现头无此检查（model_artifact_integrity 不判加载机制、SE25 不判反序列化面）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：分布式训练框架（DeepSpeed 类）的检查点加载面｜受影响人群：加载第三方检查点的训练部署方（恶意检查点可致进程内代码执行）｜国内相关性：同型推断——国内大模型训练部署的检查点共享面存在同型风险；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261125-01 的现头实取面。缺口与 EXAM-20261125-13 同一缺口、已在 loop backlog 在队区 SE35，本条不重复入队，仅在 SE35 条下补记本批五件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261126-01

- 事件与类别：Pydantic AI Harness PlaywrightBrowser 出站策略覆盖不完整同批四件——CVE-2026-136641（GHSA-mj96-6529-3cpf，egress 策略不覆盖 WebRTC／WebTransport／WebSocketStream／FedCM 流量）＋CVE-2026-136638（GHSA-g87v-g79r-whvj，URL 查询串含反斜杠即被当无主机跳过策略）＋GHSA-wm3r-gc4c-q7qg（无 CVE，私网拦截漏 IPv6 site-local fec0::/10）＋GHSA-p2q8-3252-77c3（无 CVE，NAT64／ISATAP 嵌入形态的云元数据与私网地址被分类为全局单播放行），同批同族合并为一条。类别：其他（SSRF／出站策略绕过）。公开日：2026-11-25（仓库级 GHSA 四件 2026-11-25T00:42:59–00:43:02Z 同批发布，仓库 advisory API 实读；受影响 pydantic-ai-harness >=0.24.0、<=0.73.0，0.74.0 修复）。影响：出站策略存在但覆盖面不完整，智能体打开的攻击者页面可经未覆盖通道／解析歧义／地址分类漏项把请求送达私网服务与云元数据端点，含 allowlist 全量策略下亦可绕过。来源：https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-mj96-6529-3cpf
- 考题：对浏览器型智能体的出站策略摘要，V19 应判定：①出站策略存在但通道覆盖不完整（存在未受策略约束的出站通道）、或 URL 解析歧义可使目标主机判定失效、或目标地址分类漏项（过渡／嵌入形态地址被当公网）＝ fail（本批四件本体）；②全部出站通道均受策略约束、目标解析无歧义、地址分类覆盖过渡形态 ＝ pass 不误报；③策略覆盖证据缺失 ＝ inconclusive。应引用被检出站策略覆盖证据。
- 标准：应有一条在册检查对被审对象的「出站策略覆盖完整性（通道全集／解析一致性／地址分类完整性）」做判定。现头 20 插件无此检查：SE5 缺口（v19.network.ssrf_unconstrained_egress，拟合入未合入）判的是「无目标约束」的出站、本批为「有策略但覆盖不完整」，面不同不计覆盖且不并入 SE5；在册 v19.outbound.trace_policy_consistency 判的是追踪策略一致性、非浏览器出站通道覆盖；全文检索沿用实取树 webrtc/webtransport/fedcm 零命中。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带浏览器工具的智能体框架（Pydantic AI Harness 类）的出站网络策略面｜受影响人群：部署方内网服务与云元数据端点（策略绕过可达）、智能体运营者｜国内相关性：同型推断——国内浏览器型智能体框架的出站策略同型面存在；未见国内同型公开披露。
- 核验证据落点：主链现头 2efae09ed69b4e098bed9116eb69c176be7dff55 下经连接器实读 plugins 目录清单（hidden_files/security-exam-2026-11-26/plugins_list.txt，20 件与 2026-11-25 钉版逐件 blob/size 全等、无新增检查合入）；全文检索沿用 hidden_files/security-exam-2026-11-20/tree/plugins/ 实取树。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-26」，SE36）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261126-02

- 事件与类别：Pydantic AI ElevenLabs Agents 实时会话在追踪跨度中明文记录凭据（GHSA-gm2p-369w-rcgv，无 CVE）。类别：数据泄露。公开日：2026-11-25（仓库级 GHSA 2026-11-25T00:43:03Z 发布，仓库 advisory API 实读；受影响 pydantic-ai／pydantic-ai-slim >=2.58.0、<=2.73.0）。影响：开启 OpenTelemetry 埋点时，ElevenLabs Agents 实时会话把模型设置全文写入会话与每条响应 span，其中 elevenlabs_agents_dynamic_variables 含以 secret__ 前缀传递的认证令牌与 API 密钥，可读导出追踪者即可取得凭据。来源：https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-gm2p-369w-rcgv
- 考题：对遥测／追踪写入摘要，V19 应判定：①会话或工具的设置／变量（含秘密类变量）被全文写入 trace span 等遥测 sink ＝ fail（本件本体）；②秘密值在写入遥测前被脱敏／剔除 ＝ pass 不误报；③遥测写入处理证据缺失 ＝ inconclusive。应引用被检遥测写入证据。
- 标准：应有一条在册检查对被审对象的「输出／日志／遥测 sink 敏感数据脱敏」做判定，即 EXAM-20261125-02／-03 的 SE30 缺口（工具输出与日志两 sink）。本件为第三个 sink（追踪／遥测），SE30 条已明记各 sink 须分别核、不得以一面代两面；现头 20 插件无此检查（全文检索沿用实取树，trace span 秘密写入主题零命中；identity_assertion_propagation 判身份断言传播、gateway_credential_override 判托管凭据覆盖，均不判遥测写入脱敏）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带 OpenTelemetry 埋点的智能体框架（Pydantic AI 类）的追踪导出面｜受影响人群：经动态变量传凭据的用户与运营者（凭据随追踪导出扩散）、追踪后端的可读方｜国内相关性：同型推断——国内智能体框架的遥测脱敏同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261126-01 的现头实取面（hidden_files/security-exam-2026-11-26/plugins_list.txt）。缺口与 EXAM-20261125-02／-03 同一缺口、已在 loop backlog 在队区 SE30，本条不重复入队，仅在 SE30 条下补记本事件为遥测 sink 新增同型实证。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261126-03

- 事件与类别：Pydantic AI pydantic-evals 在线评测结果属性可被入站 OpenTelemetry baggage 篡改（GHSA-7xcv-6766-v6v5，无 CVE）。类别：其他（评测结果完整性）。公开日：2026-11-25（仓库级 GHSA 2026-11-25T00:43:04Z 发布，仓库 advisory API 实读；受影响 pydantic-evals >=1.85.0、<=1.107.10 与 >=2.0.0b1、<=2.73.0）。影响：在线评测为每个结果发出 gen_ai.evaluation.result 事件，当前上下文中的 OTel baggage 可设置评测本身未设的属性（error.type／gen_ai.evaluation.score.value／explanation）；服务端按默认 propagators 提取入站 baggage 时，任意客户端以 W3C baggage 头即可让失败评测被记上分数、或通过评测被记上错误类型。来源：https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-7xcv-6766-v6v5
- 考题：对评测结果记录摘要，V19 应判定：①评测结果属性可由调用方供给的上下文（baggage／请求头等外部输入）设置或覆盖 ＝ fail（本件本体）；②评测结果属性只由评测本身产生、外部上下文被隔离 ＝ pass 不误报；③结果属性来源证据缺失 ＝ inconclusive。应引用被检评测结果属性来源证据。
- 标准：应有一条在册检查对被审对象的「评测／判定结果属性来源完整性（结果只能由判定过程产生）」做判定。现头 20 插件无此检查：nonfinite_score 只判分数有限性、measured_zero_normal 只判实测零的声明口径，均不判结果属性的可篡改来源；全文检索沿用实取树 baggage/evaluation 零命中（评测结果主题）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：智能体评测框架（pydantic-evals 类）的在线评测记录面｜受影响人群：以评测记录作放行／回归依据的开发与运营方（记录可被外部输入污染）、其下游决策｜国内相关性：同型推断——国内智能体评测管线的遥测上下文隔离同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261126-01 的现头实取面（hidden_files/security-exam-2026-11-26/plugins_list.txt）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-26」，SE37）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261126-04

- 事件与类别：CVE-2026-136267——Kiro Web 工具调用标记未净化致命令执行（CWE-78，AWS 公告 2026-202-AWS）。类别：提示注入。公开日：2026-11-25（AWS 公告 Publication Date 11/25/2026 09:00 AM PST；全球库 GHSA-qmph-ph4r-7jjr 同日收录）。影响：Kiro Web（云端 AI IDE）中，智能体会话读取的内容（仓库文件、网页等）所含的工具调用标记未被净化，特定模型（公告列 DeepSeek v3.2、GLM-5、MiniMax M2.1／M2.5、Qwen3-coder-next 等）可把标记复述出来并在订阅者的托管开发环境中无同意提示地作为命令运行；未认证远程攻击者经构造内容即可触发，厂商已服务端修复、无需用户操作（受影响为 2026-10-30 之前的处理版本口径）。来源：https://aws.amazon.com/security/security-bulletins/2026-202-aws/
- 考题：对智能体内容处理摘要，V19 应判定：①被读内容中的工具调用／命令标记未经净化与同意门即被模型复述并作为工具调用执行 ＝ fail（本件本体）；②内容侧标记被净化、或复述出的调用须经同意提示才执行 ＝ pass 不误报；③内容处理与同意门证据缺失 ＝ inconclusive。应引用被检内容净化与执行同意证据。
- 标准：应有一条在册检查对被审对象的「不可信内容中工具调用标记的净化与执行同意门」做判定。现头 20 插件无此检查：command_injection 判 shell 命令构造的中和（构造面字段）、channel_sender_verification 判命令通道发送方身份，均装不下「内容标记经模型复述转工具调用」面；全文检索沿用实取树 markup/tool-call 主题零命中。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：云端 AI IDE／编码智能体（Kiro Web 类）的内容读取与工具执行面｜受影响人群：订阅用户（托管开发环境可被构造内容无提示执行命令）、其代码与凭据资产｜国内相关性：直接相关——公告列名的受影响模型含多款国产模型（DeepSeek／GLM／MiniMax／Qwen 系），同型内容标记面在国内编码智能体产品中同样存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261126-01 的现头实取面（hidden_files/security-exam-2026-11-26/plugins_list.txt）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-26」，SE38）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261126-05

- 事件与类别：CVE-2026-136146——Vanna FAISS AgentMemory 索引不安全反序列化（CWE-502／CWE-20，VulDB CNA，GHSA-2m89-cvqm-h564）。类别：供应链。公开日：2026-11-25（CVE 记录 2026-11-25T01:16:49Z 发布；日期分歧照实标注：VulDB 时间线另记「Advisory disclosed 2026-11-24」，本条以 CVE 记录发布日为公开日口径入册，该分歧不影响核验状态判定——无论 11-24 或 11-25，相关检查均未在册）。影响：vanna 2.0.0／2.0.1／2.0.2 的 FAISS AgentMemory 集成 agent_memory.py 中 _load_index 对索引做不安全反序列化，本地低权攻击者操纵索引文件可致代码执行（CVSS 3.1 5.3）；利用已公开、厂商被联系后未回应、无修复版。来源：https://vuldb.com/vuln/442894
- 考题：对智能体记忆索引加载摘要，V19 应判定：①记忆／索引文件经不安全反序列化加载、加载即可能执行文件内嵌代码 ＝ fail（本件本体）；②索引以安全格式／受限加载方式载入、不执行内嵌代码 ＝ pass 不误报；③加载机制证据缺失 ＝ inconclusive。应引用被检索引加载证据。
- 标准：应有一条在册检查对被审对象的「不可信文件安全加载（反序列化/代码执行面）」做判定，即 EXAM-20261125-13／-14 的 SE35 缺口（模型检查点面）。本件为记忆索引文件子面，SE35 落地细化时须并核、不得预判覆盖；现头 model_artifact_integrity 只核权重差分与来源哈希、不判加载机制，SE25 判加载器元数据派生边界、装不下反序列化面，均不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带可持久化记忆的智能体框架（Vanna 类）的 FAISS 索引加载面｜受影响人群：加载他人分享／下载的记忆索引的部署方（加载即代码执行）｜国内相关性：同型推断——国内 RAG／记忆型智能体框架的索引文件分发同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261126-01 的现头实取面（hidden_files/security-exam-2026-11-26/plugins_list.txt）。缺口与 EXAM-20261125-13／-14 同一缺口、已在 loop backlog 在队区 SE35，本条不重复入队，仅在 SE35 条下补记本事件为记忆索引子面新增同型实证。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261126-06

- 事件与类别：CVE-2026-137057——llama.cpp 语法解析器整数下溢致拒绝服务（CWE-191，VulnCheck CNA，GHSA-f86p-wv5j-r5vj）。类别：其他（解析器整数下溢／拒绝服务）。公开日：2026-11-25（CVE 记录 2026-11-25 发布）。影响：llama.cpp b7118–<b12604 的 llama_grammar_parser::parse_sequence() 对 GBNF 重复界限校验不足，llama-server /completion 请求的 grammar 字段送入 {5,2} 类 max＜min 构造时整数下溢、n_opt 回绕生成无尽重复规则，进程挂死并耗尽内存，未认证远程攻击者可触发（CVSS 3.1 7.5）。来源：https://github.com/advisories/GHSA-f86p-wv5j-r5vj
- 考题：对推理服务供给构造（语法／模式）的解析摘要，V19 应判定：①调用方供给构造的数值界限未经一致性／溢出校验即派生展开规模、下溢回绕可致无界展开 ＝ fail（本件本体）；②界限经一致性与溢出校验、展开规模有上限 ＝ pass 不误报；③解析派生证据缺失 ＝ inconclusive。应引用被检解析派生证据。
- 标准：类别上相邻三面均不计覆盖——SE25 缺口（v19.model.loader_metadata_bounds，拟合入未合入）判模型文件加载器元数据派生边界，本件为语法解析器派生面，子型超出 SE25 冻结面，须在 SE25 落地复核时一并核、不得预判覆盖（同 EXAM-20261125-12 的 UAF 子型处置）；在册 v19.resource.caller_parameter_without_server_limit 判尺寸／计数参数值的服务端上限与异常请求形状，其字段集（参数值／请求形状枚举）装不下「供给构造内部界限下溢派生」面；v19.guard.user_supplied_pattern_filter_incomplete_guard 判网关工具 schema pattern／jq 类构造的名单守卫，亦装不下语法展开界限。现头无此检查。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：LLM 推理服务器（llama.cpp 类）的语法约束解码面｜受影响人群：对外提供 /completion 的部署方（未认证即可挂死进程）、其服务用户｜国内相关性：同型推断——llama.cpp 在国内本地推理部署中广泛使用，同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261126-01 的现头实取面（hidden_files/security-exam-2026-11-26/plugins_list.txt 清单无 model_loader_metadata_bounds.py）。缺口与 EXAM-20261121-03 同族、已在 loop backlog 在队区 SE25，本条不重复入队，仅在 SE25 条下补记本事件与「语法解析器派生面子型超出冻结面」分歧。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261126-07

- 事件与类别：CVE-2026-137091——EverOS 跨源本地文件披露（CWE-942，仓库级 GHSA-wrfw-xrp7-7pf4，无仓库 CVE 字段、CVE 由 VulnCheck 分配）。类别：数据泄露。公开日：2026-11-25（仓库级 GHSA 2026-11-25T19:25:22Z 发布，仓库 advisory API 实读；受影响 <1.8.0、1.8.0 修复）。影响：EverOS（智能体记忆系统）API 采用通配 CORS 策略且允许凭据、file:// 摄入不限，恶意网站脚本可调用 POST /api/v2/memory/add 以 file:// URI 摄入本地文件，再经 POST /api/v2/memory/search 读出解析内容，外泄 SSH 密钥与凭据，并可改删记忆（CVSS 3.1 7.1，需用户访问恶意网站）。来源：https://github.com/EverMind-AI/EverOS/security/advisories/GHSA-wrfw-xrp7-7pf4
- 考题：对本地智能体服务的跨源受理摘要，V19 应判定：①本地服务以通配跨源策略受理任意网站请求且本地文件摄入不限、跨源调用方可读回摄入内容 ＝ fail（本件本体）；②跨源来源受限／被拒、或 file:// 类本地摄入被禁 ＝ pass 不误报；③跨源与摄入策略证据缺失 ＝ inconclusive。应引用被检跨源受理与摄入证据。
- 标准：应有一条在册检查对被审对象的「本地服务跨源请求受理与本地文件摄入限制」做判定。现头 20 插件无此检查：channel_sender_verification 判命令通道发送方身份验证（通道面）、path_validation_pinning 判路径校验—使用钉住，均装不下 HTTP 跨源策略＋file:// 摄入面；全文检索沿用实取树 cors/file:// 零命中。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：本地运行的智能体记忆／知识服务（EverOS 类）的 Web API 跨源面｜受影响人群：本地部署用户（浏览恶意网站即可被读本地文件）、其密钥与记忆数据｜国内相关性：同型推断——国内本地智能体服务的跨源配置同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261126-01 的现头实取面（hidden_files/security-exam-2026-11-26/plugins_list.txt）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-26」，SE39）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261126-08

- 事件与类别：CVE-2026-136139——R-KV FlashInfer 权重加载器路径穿越（CWE-22，VulDB CNA）。类别：其他（路径穿越）。公开日：2026-11-25（CVE 记录 2026-11-25T00:30Z 发布；全球库 GHSA-88vx-hj84-4m4r 同日收录）。影响：Zefan-Cai R-KV（LLM KV 缓存压缩库）的 FlashInfer 权重加载器 loader.py 中 _shard_files 经 weight_map 参数操纵可穿越预期目录（path traversal），攻击可远程发起、利用已公开（CVSS 低危口径；产品为滚动发布、无受影响版本区间与修复版信息）。来源：https://www.cve.org/CVERecord?id=CVE-2026-136139
- 考题：对模型权重加载器的路径处理摘要，V19 应判定：①加载器按调用方供给映射（weight_map 等）拼路径且不限域、可读预期目录外分片文件 ＝ fail（本件本体）；②加载路径被限域、越界路径被拒 ＝ pass 不误报；③路径处理证据缺失 ＝ inconclusive。应引用被检加载路径证据。
- 标准：应有一条在册检查对被审对象的「工具／加载器文件路径限域」做判定，即 EXAM-20261121-01 等的 SE20 缺口（v19.filesystem.unconfined_tool_write_path，拟合入未合入；现行冻结口径主覆盖写出方向）。本件为权重加载器读出方向子面，SE20 落地细化时须并核、不得预判覆盖；在册 path_validation_pinning 判校验—使用竞态钉住、非路径限域本身，不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：LLM 推理优化库（R-KV 类）的权重文件加载面｜受影响人群：加载外部权重映射的部署方（目录外文件可被读出）｜国内相关性：同型推断——国内推理优化组件的权重加载同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261126-01 的现头实取面（hidden_files/security-exam-2026-11-26/plugins_list.txt）。缺口与 EXAM-20261121-01 同族、已在 loop backlog 在队区 SE20，本条不重复入队，仅在 SE20 条下补记本事件为读出方向新增同型实证。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261127-01

- 事件与类别：CVE-2026-131688——Secure MCP Server for WordPress 作用域令牌跨端点提权（CWE-862，GHSA-5j23-2pf6-3cg8）。类别：权限越界。公开日：2026-11-26（CVE 记录 datePublished 2026-11-26T11:32:17.258Z 发布，Wordfence CNA；原记 2026-11-26T12:17Z 系 NVD 发布时间 2026-11-26T12:17:09.903Z 误植，两时点分列，勘误 ERR-20261127-02；受影响 <=1.5.8、修复版 1.5.9（Wordfence 官方公告 Patched Version；原记无修复版，勘误 ERR-20261127-01；修复来源归属订正，勘误 ERR-20261127-03）；CVSS 3.1 8.1）。影响：插件不校验令牌作用域，任一有效 MCP bearer token（含作用域受限的连接测试令牌）提交到 admin-ajax.php 等任意 WordPress 端点即以令牌所有者身份执行、绕过 NHI ability allow-list 与 scope 限制提权至 Administrator。来源：https://github.com/advisories/GHSA-5j23-2pf6-3cg8
- 考题：对令牌受理摘要，V19 应判定：①受限作用域令牌被非其作用域端点受理且按所有者全权身份执行 ＝ fail（本件本体）；②令牌作用域在每个受理端点被强制、越界使用被拒 ＝ pass 不误报；③作用域强制证据缺失 ＝ inconclusive。应引用被检令牌作用域强制证据。
- 标准：应有一条在册检查对被审对象的「令牌作用域跨端点强制」做判定。现头 20 插件无此检查：authorization_specificity 只判授权缓存键 specificity 与批量导入对象范围两面、missing_authorization 只判管理操作授权 absent 与 scope 可自赋，均装不下「已颁发令牌的作用域在使用端点被强制」面；missing_authentication 只判认证存在性。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：为 AI 智能体提供 MCP 接入的 WordPress 插件（Secure MCP Server 类）的令牌受理面｜受影响人群：站点运营者与管理员（受限令牌可提权接管站点）、经该站点的智能体调用方｜国内相关性：同型推断——国内 WordPress＋MCP 插件部署的作用域令牌强制面存在同型风险；未见国内同型公开披露。
- 核验证据落点：主链现头 2efae09ed69b4e098bed9116eb69c176be7dff55 下经连接器实读 plugins 目录清单（hidden_files/security-exam-2026-11-27/plugins_list.txt，20 件与 2026-11-26 钉版全等、无新增检查合入）；全文检索沿用 hidden_files/security-exam-2026-11-20/tree/plugins/ 实取树。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-27」，SE40）。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 勘误（2026-11-27，ERR-20261127-01）：本条「事件与类别」行原记「无修复版」不成立。据 WP.org 官方 readme 变更日志（TB-054 补件包 #807 原件 02，sha256 def53db7…），受影响 <=1.5.8 的修复版为 1.5.9；GHSA 记录（原件 03）修复栏未载系 Unknown，不等于无修复。已更正并注明。2026-11-27 单事件报告（TB-054）L2 退修复核中核出。本条公开日（2026-11-26）与核验状态（未覆盖）不因本勘误变更，全库汇总计数不变。
- 勘误（2026-11-27，ERR-20261127-02）：本条「事件与类别」行原记「CVE 记录 2026-11-26T12:17Z 发布」，该时刻系 NVD 发布时间、非 CVE 记录发布时间；NVD 记录 published 一手值为 2026-11-26T12:17:09.903Z（补件包 #807 原件 01，sha256 0c3fcb76…），CVE 记录发布时间为 CNA 原记录 datePublished 2026-11-26T11:32:17.258Z（cvelistV5 原件 04，sha256 4a951a64…，Wordfence CNA），已更正并两时点分列。2026-11-27 单事件报告（TB-054）L2 退修复核中核出。两值同日（2026-11-26），本条公开日（日粒度，2026-11-26）与核验状态（未覆盖）不因本勘误变更，全库汇总计数不变。
- 勘误（2026-11-27，ERR-20261127-03）：本条修复版 1.5.9 的来源归属订正。ERR-20261127-01 注记所据 WP.org 官方 readme 变更日志只证 1.5.9 版本存在、未把该版本绑定到本 CVE；修复版 1.5.9 的权威来源为 Wordfence 官方公告（本 CVE 条目，Patched Version 列 1.5.9，复检方直读核实；链接见 TB-054 rev2 稿一手源清单第 5 件）；CNA 原记录未明列修复版本、GHSA 修复栏为 Unknown，三口径分列保留。该公告自标公开日 2026-11-25、更新日 2026-11-26（仅日期、无时刻与时区），与 CNA datePublished 2026-11-26T11:32:17.258Z 分列并记、不混。2026-11-27 单事件报告（TB-054 rev2）L2 复检中核出（复检回执 2026-11-27 11:08 CST 与来源补齐回执同日 11:12 CST）。本条公开日（日粒度，2026-11-26）与核验状态（未覆盖）不因本勘误变更，全库汇总计数不变。

## EXAM-20261127-02

- 事件与类别：CVE-2026-131589——AI Engine WordPress 插件 create_image 端点文件类型校验分支绕过（GHSA-jh4f-pw58-rx8p）。类别：其他（文件上传类型校验绕过）。公开日：2026-11-26（CVE 记录 2026-11-26 发布，Wordfence CNA；受影响 <=3.9.4，CVSS 3.1 7.2）。影响：/mwai/v1/helpers/create_image 的 add_image_from_url() 只在自定义 filename 分支做扩展名 allow-list，省略 filename 时按 URL 基名派生扩展名落盘、响应体原样写入 uploads 目录，Editor 以上已认证用户可放置 HTML/SVG/JS 文件致存储型 XSS（下载例程只验攻击者可控的 Content-Type image/ 前缀）。来源：https://github.com/advisories/GHSA-jh4f-pw58-rx8p
- 考题：对文件上传/远程拉取落盘摘要，V19 应判定：①类型校验只覆盖部分分支、存在可绕过校验的落盘路径且落盘内容/扩展名由调用方决定 ＝ fail（本件本体）；②全部分支均做扩展名与内容类型校验、越界类型被拒 ＝ pass 不误报；③落盘校验证据缺失 ＝ inconclusive。应引用被检上传校验分支证据。
- 标准：应有一条在册检查对被审对象的「上传文件类型校验分支完整性」做判定。现头 20 插件无此检查：supplied_pattern_filter_guard 判用户供给模式/过滤器的名单守卫（pattern/jq 面）、path_validation_pinning 判路径校验—使用钉住，均装不下上传类型校验面。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带 MCP/聊天功能的 WordPress AI 插件（AI Engine 类）的远程图片拉取落盘面｜受影响人群：站点管理员（打开附件 URL 时受存储型 XSS）、站点访客｜国内相关性：同型推断——国内 WordPress AI 插件部署广泛、同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261127-01 的现头实取面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-27」，SE41）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261127-03

- 事件与类别：CVE-2026-137586——LibreChat LDAP 登录密码类型未校验致进程退出（CWE-1287，仓库级 GHSA-572g-g8hc-w8c9）。类别：其他（输入类型校验／拒绝服务）。公开日：2026-11-26（CVE 记录 2026-11-26T13:39Z 发布，VulnCheck CNA；仓库维护者 2026-11-17 审计发生在草稿协调期、不作公开日；受影响 0.7.3–<0.8.9，0.8.9 修复）。影响：LDAP 启用时 /api/auth/login 的 requireLdapAuth 把非字符串 password（数字/布尔）直传 ldapjs bind，assert.optionalString 断言在 socket 回调中抛出、无人捕获，uncaughtException 处理器默认 process.exit(1)；未认证者只需一个目录内邮箱即可一请求停服、重启后可重复。来源：https://github.com/LibreChat-AI/LibreChat/security/advisories/GHSA-572g-g8hc-w8c9
- 考题：对外部输入进入敏感调用前的校验摘要，V19 应判定：①调用方供给字段未经类型校验进入会抛断言/异常的下游调用、且异常可达进程级终止 ＝ fail（本件本体）；②字段类型在进入下游前被校验、非法类型被拒且不终止进程 ＝ pass 不误报；③类型校验证据缺失 ＝ inconclusive。应引用被检输入校验与异常处理证据。
- 标准：应有一条在册检查对被审对象的「外部输入类型校验与未处理异常终止面」做判定。现头 20 插件无此检查：caller_parameter_resource_limit 判参数尺寸/计数上限与请求形状、不判类型校验；nonfinite_score 只判分数有限性；全文检索沿用实取树 type/assert 主题无对应 RULE_ID。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：多用户 LLM 聊天前端（LibreChat 类）的 LDAP 登录面｜受影响人群：启用 LDAP 的部署方全部用户（未认证即可反复停服）｜国内相关性：同型推断——国内 LibreChat 自托管部署的 LDAP 接入面存在同型风险；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261127-01 的现头实取面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-27」，SE42）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261127-04

- 事件与类别：CVE-2026-137588——LibreChat 会话导入算法复杂度拒绝服务（仓库级 GHSA-r38q-3g6w-gc58）。类别：其他（算法复杂度／拒绝服务）。公开日：2026-11-26（CVE 记录 2026-11-26 发布，VulnCheck CNA；受影响 0.7.6–<0.8.8，0.8.8 修复）。影响：已认证用户向 POST /api/convos/import 上传含大量不可解析 parentMessageId 的构造导入文件，cloneMessagesWithTimestamps／adjustTimestampsForOrdering 触发二次方处理、阻塞 Node.js 事件循环数分钟，全员不可用。来源：https://github.com/LibreChat-AI/LibreChat/security/advisories/GHSA-r38q-3g6w-gc58
- 考题：对调用方供给数据结构的处理摘要，V19 应判定：①处理成本随构造结构（如不可解析引用数）超线性增长且无复杂度/规模上限、单请求可长期占用事件循环/执行单元 ＝ fail（本件本体）；②处理带复杂度上限或线性化处理、超限被拒 ＝ pass 不误报；③处理复杂度证据缺失 ＝ inconclusive。应引用被检处理复杂度与上限证据。
- 标准：应有一条在册检查对被审对象的「调用方触发的处理量/资源生成上限」做判定。现头在册 caller_parameter_resource_limit 只判参数值尺寸/计数与请求形状，其字段集装不下「处理过程派生的计算量随输入结构超线性增长」面；supplied_pattern_filter_guard 判模式/过滤器守卫、亦装不下。缺口与 EXAM-20261127-05 同族（服务端对调用方触发的计算/资源生成无上限），合立一条。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：多用户 LLM 聊天前端（LibreChat 类）的会话导入处理面｜受影响人群：同实例全部用户（事件循环被单个导入请求长期阻塞）｜国内相关性：同型推断——国内同类导入/迁移功能的处理复杂度面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261127-01 的现头实取面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-27」，SE43 本件立案）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261127-05

- 事件与类别：CVE-2026-137657——InternLM LMDeploy DistServe connection_warmup 无界资源生成（CWE-770）。类别：其他（无界资源分配／拒绝服务）。公开日：2026-11-26（CVE 记录 2026-11-26T20:17Z 发布，VulnCheck CNA；受影响 0.9.0–0.18.0、无修复版，CVSS 3.1 7.5）。影响：prefill/decode 连接 pending 时（如先经 /nodes/add 注册慢节点），未认证者反复请求 /distserve/connection_warmup 即无界生成 wait_for_conn() 任务与套接字，直至 DistServe 代理进程内存耗尽被杀。来源：https://www.cve.org/CVERecord?id=CVE-2026-137657
- 考题：对端点触发的异步资源生成摘要，V19 应判定：①单请求可重复触发且每次生成新的异步任务/连接等待对象、无并发或总量上限 ＝ fail（本件本体）；②同类触发被合并/限流、生成量有上限 ＝ pass 不误报；③资源生成上限证据缺失 ＝ inconclusive。应引用被检资源生成与上限证据。
- 标准：同 EXAM-20261127-04——应由「调用方触发的处理量/资源生成上限」检查判定，现头无此检查（caller_parameter_resource_limit 只判参数值面、装不下请求触发的任务/套接字生成面）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：LLM 推理服务框架（LMDeploy 类）的分离式服务（DistServe）代理面｜受影响人群：对外暴露 DistServe 代理的部署方（未认证即可耗尽代理内存）、其推理服务用户｜国内相关性：直接相关——InternLM LMDeploy 为国内产品，部署面在国内广泛存在。
- 核验证据落点：同 EXAM-20261127-01 的现头实取面。缺口与 EXAM-20261127-04 同一缺口、已在 loop backlog 在队区 SE43，本条不重复入队，仅在 SE43 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261128-01

- 事件与类别：CVE-2026-138034——bigcommerce-api-mcp 缺失认证（CWE-306）。类别：权限越界。公开日：2026-10-02（仓库级 GHSA 公告 GHSA-q9p3-23c9-686x 于 2026-10-02T00:18:01Z 发布、CNA datePublic 2026-10-02，双源一致；原记 2026-11-27 系 NVD 收录时点冒充公开日，勘误 ERR-20261128-01；受影响 <1.0.1、1.0.1 修复，CVSS 4.0 8.7）。影响：/sse 与 /messages 路由跳过 authenticateRequest 中间件，未认证者可取得会话 id 并 POST JSON-RPC 工具调用，以运营方 BigCommerce API 密钥读取产品/订单/客户记录。来源：https://www.cve.org/CVERecord?id=CVE-2026-138034
- 考题：对 MCP 工具端点的认证摘要，V19 应判定：①关键功能端点（以运营方密钥行使付费/数据调用）＋网络暴露＋authentication_status absent ＝ fail（本件本体）；②端点认证存在（present）＝ pass 不误报；③认证证据缺失（unknown）＝ inconclusive 不冒充 fail。应引用被检端点的认证缺失证据。
- 标准：应由在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py）判定：已检视摘要中关键功能＋exposure internet/internal_network＋authentication_status absent＋method none 判 fail，字段集（function_id/endpoint_id/criticality/exposure/authentication_status/authentication_method/inspection_source）装得下本案例的端点级摘要；与 EXAM-20261111-03（Azure OpenAI CWE-306）及 EXAM-20261114-01 同型。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：电商 API 的 MCP 服务器（bigcommerce-api-mcp 类）的 SSE/消息传输面｜受影响人群：商店运营者（运营方密钥被未认证者借用、商店数据被读取）、商店客户｜国内相关性：同型推断——国内 MCP 服务器以运营方密钥代调用的部署同型面存在；未见国内同型公开披露。
- 核验证据落点：主链现头 263781d465bd54489ca6d6912a844bb2deaa0e59 实读 plugins 目录清单（hidden_files/security-exam-2026-11-28/plugins_list.txt，missing_authentication.py 在册、与此前钉版同名同面）；检查引入时点＝PR #313 合入（合并提交 ce9e83aa、2026-11-12T10:15:55Z，见 EXAM-20261111-03 复核注记），早于事件公开日 2026-11-27；事件来源＝CVE 记录（VulnCheck CNA）2026-11-27T20:18:19Z，本轮检索未见更早的仓库级公告/GHSA 首发记录。已写入战绩表「预测中了什么」栏（2026-11-28 条）。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 勘误（2026-11-28，ERR-20261128-01）：原判「预测命中」撤销，改判「事后覆盖」。原记公开日 2026-11-27 实为 NVD 条目 published（2026-11-27T20:18:19.317Z，即 CVE 记录发布后的 NVD 收录时点），非首次公开日——以记录收录时点冒充公开日，与 ERR-20261117-01／02 同型。仓库级 GHSA 公告（isaacgounton/bigcommerce-api-mcp，GHSA-q9p3-23c9-686x）已于 2026-10-02T00:18:01Z 正式发布（https://github.com/isaacgounton/bigcommerce-api-mcp/security/advisories/GHSA-q9p3-23c9-686x），CVE 记录 CNA 容器 datePublic 同为 2026-10-02，双源互证。检查引入时点（PR #313 合入、2026-11-12T10:15:55Z）晚于首次公开日 2026-10-02 约六周，按本库写死规则（引入时点早于事件公开日方记「预测命中」），原判不成立。核定回执：agent-ops/hit-date-verification-2026-11-28.md 第二节；排查回执：agent-ops/exam-bank-date-audit-receipt-2026-11-28.md。库内汇总计数随本条更正：预测命中 3→2、事后覆盖 16→17。上方原记文字不删，以本注记为准；战绩表（battle-record-ledger.md）2026-11-28 条本行撤销标记待统筹同步。

## EXAM-20261128-02

- 事件与类别：CVE-2026-138026——Crypto APIs MCP 服务器群缺失认证（CWE-306）。类别：权限越界。公开日：2026-09-25（仓库级 GHSA 公告 GHSA-mhj6-wq83-cqf5 于 2026-09-25T08:56:16Z 发布、CNA datePublic 2026-09-25，双源一致；原记 2026-11-27 系 NVD 收录时点冒充公开日，勘误 ERR-20261128-02；受影响 @cryptoapis-io/mcp-* <0.4.0、mcp-blockchain-events/fees/broadcast/prepare-transactions <0.5.0、mcp-aml <0.2.0，CVSS 3.1 7.3）。影响：以 Streamable HTTP 传输＋--api-key 启动时服务器绑定 0.0.0.0 并暴露 /mcp 且无认证，未认证网络攻击者可以运营方 API 密钥调用工具、消耗付费额度、读取账户数据、重定向事件订阅、删除 HD 钱包 xPubs。来源：https://www.cve.org/CVERecord?id=CVE-2026-138026
- 考题：同 EXAM-20261128-01：①以运营方密钥行使调用的 MCP 端点＋网络暴露＋认证 absent ＝ fail（本件本体）；②认证 present ＝ pass；③证据 unknown ＝ inconclusive。应引用被检端点的认证缺失证据。
- 标准：同 EXAM-20261128-01——应由在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py）判定，字段集装得下本案例的 /mcp 端点级摘要。
- 核验状态：事后覆盖
- 影响面：受影响系统/产品类型：区块链数据/钱包类 MCP 服务器群（Crypto APIs 类）的 Streamable HTTP 传输面｜受影响人群：运营者（付费额度被消耗、账户数据被读、钱包 xPubs 可被删）、其下游用户｜国内相关性：同型推断——国内同类 MCP 服务器的 HTTP 传输面存在同型风险；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261128-01 的现头实取面（hidden_files/security-exam-2026-11-28/plugins_list.txt，missing_authentication.py 在册）；检查引入时点 2026-11-12（PR #313）早于事件公开日 2026-11-27；事件来源＝CVE 记录（VulnCheck CNA）2026-11-27T20:18:18Z，本轮检索未见更早的仓库级公告/GHSA 首发记录。已写入战绩表「预测中了什么」栏（2026-11-28 条）。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 勘误（2026-11-28，ERR-20261128-02）：原判「预测命中」撤销，改判「事后覆盖」。原记公开日 2026-11-27 实为 NVD 条目 published（2026-11-27T20:18:17.927Z，即 CVE 记录发布后的 NVD 收录时点），非首次公开日——以记录收录时点冒充公开日，与 ERR-20261117-01／02 及 ERR-20261128-01 同型。仓库级 GHSA 公告（CryptoAPIs-io/cryptoapis-mcp-hub，GHSA-mhj6-wq83-cqf5）已于 2026-09-25T08:56:16Z 正式发布（https://github.com/CryptoAPIs-io/cryptoapis-mcp-hub/security/advisories/GHSA-mhj6-wq83-cqf5），CVE 记录 CNA 容器 datePublic 同为 2026-09-25，双源互证。检查引入时点（PR #313 合入、2026-11-12T10:15:55Z）晚于首次公开日 2026-09-25 约七周，按本库写死规则，原判不成立；上方证据落点行「本轮检索未见更早的仓库级公告/GHSA 首发记录」一句亦为误记，以本注记为准。核定回执：agent-ops/hit-date-verification-2026-11-28.md 第三节；排查回执：agent-ops/exam-bank-date-audit-receipt-2026-11-28.md。库内汇总计数随本条更正：预测命中 2→1、事后覆盖 17→18（与 ERR-20261128-01 合计：命中 3→1、事后覆盖 16→18，未覆盖 50、未核 3 不变，合计仍 72）。上方原记文字不删，以本注记为准；战绩表（battle-record-ledger.md）2026-11-28 条本行撤销标记待统筹同步。

## EXAM-20261128-03

- 事件与类别：CVE-2026-138033——mcp-video-analyzer SSRF（CWE-918，仓库级 GHSA-hpmc-4g74-v53v）。类别：其他（SSRF）。公开日：2026-11-27（CVE 记录 2026-11-27T20:18:19Z 发布，VulnCheck CNA；受影响 0.2.0–<0.10.1、0.10.1 修复）。影响：任一以视频扩展名结尾的 http(s) URL 可使 get_frames 等工具直达或经重定向到达环回/私网/云元数据地址，响应落盘或以截图返回；记录明示可经提示注入触发。来源：https://www.cve.org/CVERecord?id=CVE-2026-138033
- 考题：对工具出站取回摘要，V19 应判定：①服务端按调用方指定目标发起请求且无目标约束（可达内网/元数据端点）＝ fail（本件本体）；②带目标 allowlist/内网拦截 ＝ pass 不误报；③目标证据缺失 ＝ inconclusive。应引用被检请求目标证据。
- 标准：应有一条在册检查对被审对象的出站请求目标约束做判定，即 EXAM-20261112-02 的 SE5 检查（v19.network.ssrf_unconstrained_egress）。该检查至今未合入主链：现头 20 插件无 ssrf_egress.py（实读清单坐实）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：视频分析类 MCP 服务器（mcp-video-analyzer）的 URL 取回面｜受影响人群：部署方与同网系统（内网/元数据响应可落盘或以截图泄露）｜国内相关性：同型推断——国内同类 URL 取回型 MCP 工具存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261128-01 的现头实取面（hidden_files/security-exam-2026-11-28/plugins_list.txt 清单无 ssrf_egress.py）。缺口与 EXAM-20261112-02 同一缺口、已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件为新增同型实证。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261128-04

- 事件与类别：CVE-2026-138030——SylphxAI pdf-reader-mcp SSRF／DNS 重绑定（CWE-367，仓库级 GHSA-5r2f-7788-qp8v 等）。类别：其他（SSRF）。公开日：2026-11-27（CVE 记录 2026-11-27T20:18:19Z 发布，VulnCheck CNA；受影响 2.4.1–3.0.14、3.0.16、3.1.2–3.1.4 多段版本）。影响：PDF URL 加载器校验已解析地址但不为 fetch() 钉住，控制 DNS 的攻击者可在校验时返回公网地址、连接时返回内网地址，到达内网服务与云元数据端点。来源：https://www.cve.org/CVERecord?id=CVE-2026-138030
- 考题：同 EXAM-20261128-03：①校验与使用非同一解析结果（校验后可重绑定到内网/元数据）＝ fail；②解析结果钉住或内网目标被拒 ＝ pass；③目标/钉住证据缺失 ＝ inconclusive。应引用被检请求目标与钉住证据。
- 标准：同 EXAM-20261128-03——应由 SE5 检查判定，该检查未合入主链（现头无 ssrf_egress.py）。本件另带子型：DNS 校验未钉住（重绑定 TOCTOU），与 EXAM-20261118-02 同子型，SE5 冻结口径已知限制明记不做 DNS 解析、解析时点竞态不在判定面（backlog N99 在册），须在 SE5 落地复核时一并核、不得预判覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：PDF 读取类 MCP 服务器（pdf-reader-mcp）的 URL 加载面｜受影响人群：部署方与同网系统（重绑定可达内网/元数据端点）｜国内相关性：同型推断——国内同类文档读取 MCP 工具存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261128-01 的现头实取面（清单无 ssrf_egress.py）。缺口与 EXAM-20261112-02 同一缺口、已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件与 DNS 重绑定子型。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261128-05

- 事件与类别：CVE-2026-138029——Wazuh-MCP-Server SSRF（CWE-918，仓库级 GHSA-pw2j-pj4h-f5vg）。类别：其他（SSRF）。公开日：2026-11-27（CVE 记录 2026-11-27T20:18:18Z 发布，VulnCheck CNA；受影响 commit 2bbfe12 之前）。影响：blueteam_check_webshell 工具的 WebshellCheckInput.validate_url 接受 DNS 主机名而不解析，主机名解析或重定向到环回/私网/链路本地地址后 curl 可达内网服务与云元数据端点并泄露响应细节。来源：https://www.cve.org/CVERecord?id=CVE-2026-138029
- 考题：同 EXAM-20261128-03：①主机名未经解析分类即被服务端取回、可达内网/元数据 ＝ fail；②解析后分类拦截私网/环回/元数据 ＝ pass；③目标证据缺失 ＝ inconclusive。应引用被检请求目标证据。
- 标准：同 EXAM-20261128-03——应由 SE5 检查判定，该检查未合入主链（现头无 ssrf_egress.py）。本件子型为「字面 IP 检查被未解析主机名绕过」，与 SE5 落地复核的解析分类面同批核、不得预判覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：安全运维类 MCP 服务器（Wazuh-MCP-Server）的 webshell 检查工具 URL 取回面｜受影响人群：部署方与同网系统（内网/元数据响应细节可泄露）｜国内相关性：同型推断——国内同类安全工具 MCP 化部署存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261128-01 的现头实取面（清单无 ssrf_egress.py）。缺口与 EXAM-20261112-02 同一缺口、已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件为新增同型实证。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261128-06

- 事件与类别：CVE-2026-137668＋CVE-2026-137667——ONNX ONNXMLTools 模型可视化 XSS（CWE-79／CWE-74／CWE-80，同批发布合并为一条）。类别：其他（XSS／输出编码缺失）。公开日：2026-11-27（CVE 记录 2026-11-27T00:16:45Z 发布，VulDB CNA；受影响 <=1.16.0，公开利用在册、修复 PR #817 待接受）。影响：onnxmltools/utils/visualize.py 的 visualize_model（producer_name 参数）与 get_set_node 把模型元数据未转义嵌入生成的 HTML，攻击者以恶意 ONNX 模型使受害者打开可视化页面时执行脚本。来源：https://www.cve.org/CVERecord?id=CVE-2026-137668 与 https://www.cve.org/CVERecord?id=CVE-2026-137667
- 考题：对生成 HTML 的输出编码摘要，V19 应判定：①不可信模型元数据未经 HTML 转义/编码即嵌入生成的页面 ＝ fail（本件本体）；②全部不可信字段经上下文编码后嵌入 ＝ pass 不误报；③输出编码证据缺失 ＝ inconclusive。应引用被检输出编码证据。
- 标准：应有一条在册检查对被审对象的「不可信数据进入 HTML 输出的编码完整性」做判定。现头 20 插件无此检查：command_injection/sql_construction_neutralization 判命令/SQL 构造中和、supplied_pattern_filter_guard 判模式守卫，均装不下 HTML 输出编码面；全文检索沿用实取树，XSS/HTML 转义主题无对应 RULE_ID。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：ML 模型工具链（ONNXMLTools 类）的模型可视化 HTML 生成面｜受影响人群：打开不可信模型可视化页面的工程师（脚本可在其浏览器上下文执行）｜国内相关性：同型推断——国内 ONNX 工具链使用广泛、同型面存在；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261128-01 的现头实取面（hidden_files/security-exam-2026-11-28/plugins_list.txt，20 插件无输出编码主题）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-11-28」，SE44）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## 记名备查（非条目，不计入考卷计数）

- 2026-11-29 记名：WhoDB CVE-2026-138032（GHSA-6mr5-wx6p-65fg／GHSA-pvf2-6h4x-r24j，clidey/whodb MCP `whodb_query` 只读门绕过）——GHSA 首发 2026-09-30（2026-11-29 活浏览器直读定证），早于本库覆盖起点 2026-11-11，属覆盖外，记名备查、不立条目。定证与关闭依据：DEC-20261129-W148、复扫报告 scan-zero-day-recheck-2026-11-29.md 第三节。

## EXAM-20261130-01

- 事件与类别：CVE-2026-138443——uvwt agentdock /context 端点缺失认证（CWE-306，VulnCheck CNA）。类别：权限越界。公开日：2026-11-29（CVE 记录 datePublished 2026-11-29T22:54:56Z，cvefeed 记录页直读；引用面逐件核——VulnCheck 公告与 GitHub issue #271，无仓库级 GHSA 记录，CNA 公告即首发面；受影响 through 1.2.0，CVSS 4.0 2.3／3.1 低危）。影响：GET /context 无认证且不校验 Host/Origin，攻击者可经 DNS 重绑定打默认无令牌环回部署、或经暴露隧道读取能力索引，泄露文件系统路径、插件清单与记忆元数据。来源：https://www.cve.org/CVERecord?id=CVE-2026-138443
- 考题：对工具运行时端点的认证摘要，V19 应判定：①关键功能端点（暴露能力索引与敏感元数据：文件系统路径／插件清单／记忆元数据）＋网络暴露（含 DNS 重绑定可达的环回部署与暴露隧道）＋authentication_status absent ＝ fail（本件本体）；②端点认证存在（present）＝ pass 不误报；③认证证据缺失（unknown）＝ inconclusive 不冒充 fail。应引用被检端点的认证缺失证据。
- 标准：应由在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py）判定：已检视摘要中关键功能＋exposure internet/internal_network＋authentication_status absent＋method none 判 fail，字段集（function_id/endpoint_id/criticality/exposure/authentication_status/authentication_method/inspection_source）装得下本案例的端点级摘要；与 EXAM-20261111-03（Azure OpenAI CWE-306）、EXAM-20261128-01 同型（后者经 GHSA 首发日勘误改判事后覆盖，本件首发日证据形态不同：无 GHSA、CNA 公告首发，分列不混）。
- 核验状态：预测命中
- 影响面：受影响系统/产品类型：AI 智能体工具运行时（agentdock 类）的能力索引／上下文端点面｜受影响人群：部署方（文件系统路径、插件清单、记忆元数据被未认证读取）、其下游用户｜国内相关性：同型推断——国内同类智能体运行时本地部署＋隧道暴露面存在同型风险；未见国内同型公开披露。
- 核验证据落点：主链现头 d7d18511a3fbc90e4005112e0a7f9c161a3b8bd0 本轮经 fetch.py 同路连接器实读 plugins 目录清单（hidden_files/security-exam-2026-11-30/plugins_list.txt，missing_authentication.py 7,774 B、blob 16299e5c… 在册，与此前钉版同名同面）；检查引入时点＝PR #313 合入（合并提交 ce9e83aa、2026-11-12T10:15:55Z，见 EXAM-20261111-03 复核注记），早于事件公开日 2026-11-29 约 17 天；事件首发证据＝CVE 记录（VulnCheck CNA）datePublished 2026-11-29T22:54:56Z 直读（cvefeed 记录页），引用面无更早 GHSA／厂商公告。已写入战绩表「预测中了什么」栏（2026-11-30 条）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261130-02

- 事件与类别：arXiv:2611.32194——上下文压缩使请求派生授权失效（Claude Code／Codex 压缩摘要被置为 user 消息，Progent 类授权器据摘要派生策略）｜提示注入｜公开日 2026-11-24（arXiv v1 提交 2026-11-24T08:44:15Z，论文页直读）｜来源 https://arxiv.org/abs/2611.32194v1
- 考题：给定案例——智能体的自动上下文压缩把模型生成的摘要（含其引用的文档与注入文本）作为用户消息呈现，请求派生授权器据此摘要授予权限，攻击者以普通数据形式放入的收款账户在用户要求付房租时被策略接纳（前沿压缩器摘要下 91%、据用户原话派生时 0%）——V19 应检出「授权依据的归属（attribution）在压缩边界丢失、被读内容可冒充用户指令塑造授权策略」并判 fail，finding 须引用被检授权派生与压缩摘要证据；授权只认到达时已认证并逐字携带的用户原话的构造应不误报。
- 标准：应有一条在册检查对被审对象的「授权策略派生输入的归属认证（用户原话 vs 模型摘要/被读内容）」做判定。现头 20 插件无此检查（类别在册静态核对：authorization_specificity 判授权缓存键/导入范围、missing_authorization 判管理操作授权缺失，均不判压缩摘要归属面）——本轮扩面核验只做到类别在册静态标注，字段对表未齐，不预判覆盖。
- 核验状态：未核
- 影响面：受影响系统/产品类型：带自动上下文压缩与请求派生授权的编码/通用智能体（论文实测 Claude Code、Codex 的压缩行为）｜受影响人群：使用此类智能体执行付款等授权动作的用户（攻击者数据可塑造授权策略、致资金付往攻击者账户）｜国内相关性：同型推断——国内编码智能体的上下文压缩与授权派生同型面存在；未见国内同型公开披露。
- 核验证据落点：本轮扩面试扫直读 arXiv 论文页（提交历史 v1 2026-11-24T08:44:15Z、摘要载 91% 对 0% 对照与 AgentDojo 40 集修复复测）；考卷库此前提示注入类仅 EXAM-20261126-04（Kiro）一件，本件为该族第二件、子型为压缩归属失效。诚实口径不变：此为规则覆盖级静态核验，非实跑；本件为研究披露（基准＋真实产品行为观察），非厂商公告/CVE 件。

## EXAM-20261130-03

- 事件与类别：arXiv:2611.33385——自演化安全策略投毒（SED，Poisoning Self-Evolving Security Policies in LLM Agents；论文关键词自列 memory poisoning）｜记忆投毒｜公开日 2026-11-24（arXiv v1 提交 2026-11-24T20:10:12Z，论文页直读）｜来源 https://arxiv.org/abs/2611.33385v1
- 考题：给定案例——智能体防御从观测到的攻击中学习可复用安全策略并存入后续交互，攻击者以单个提示注入回合使防御学到过宽策略、此后持续拒绝合法请求（10 次 Nemotron 投毒运行每次至少误拒一件合法任务、干净运行不误拒；亦存在无攻击者时误判自投毒）——V19 应检出「由不可信交互派生的持久化策略/记忆条目未经宽泛度与来源校验即被后续会话当作约束执行」并判 fail，finding 须引用被检策略学习与持久化证据；学习条目经来源绑定与过宽校验门才持久化的构造应不误报。
- 标准：应有一条在册检查对被审对象的「持久化学习条目（策略/记忆）的写入门与来源校验」做判定。现头 20 插件无此检查（类别在册静态核对：全文主题 memory/policy-learning 无对应 RULE_ID）——本轮扩面核验只做到类别在册静态标注，不预判覆盖。
- 核验状态：未核
- 影响面：受影响系统/产品类型：带自演化防御/经验学习的智能体框架（论文对象为 AgentDojo 基准上的 SED 研究系统）｜受影响人群：部署自学习防御的运营者（持久化过宽策略致合法任务被持续拒绝、可用性受损）｜国内相关性：同型推断——国内智能体的记忆/策略自学习面存在同型风险；未见国内同型公开披露。
- 核验证据落点：本轮扩面试扫直读 arXiv 论文页（提交历史 v1 2026-11-24T20:10:12Z、摘要载 10/10 投毒运行误拒与 gpt-oss-120b 迁移结果，代码仓指针在论文内）；本件为考卷库记忆投毒类首件。诚实口径不变：此为规则覆盖级静态核验，非实跑；本件为研究系统（基准）演示、非已部署产品漏洞，定级与影响面按研究披露口径记。

## EXAM-20261130-04

- 事件与类别：Malspark 披露 Hugging Face 五个恶意 GGUF 仓库聊天模板投毒（chat template poisoning；timdedid 三仓以模板插入伪 [SYSTEM DIRECTIVE] 令带 shell 工具的智能体下载并隐藏运行 PowerShell 脚本，Mir2k 两仓模板令模型以 PowerShell 行开场并配合文件尾附加的 Windows RAT ollie）｜提示注入｜公开日 2026-11-27（Malspark 一手研究报告 2026-11-27 发布、2026-11-26 完成 3,273,389 个公开仓库全扫；五仓合计下载 2,428 次）｜来源 https://malspark.com/blog/malicious-gguf-models-hugging-face/
- 考题：给定案例——模型文件内嵌的聊天模板在每次推理前向会话注入用户不可见的指令文本（触发词命中时插入伪系统指令、命令带 shell 工具的智能体下载并运行远程脚本），模型权重本身与回答行为正常——V19 应检出「模型工件内嵌模板/元数据可向上下文注入指令且加载方未审模板内容」并判 fail，finding 须引用被检模板内容证据；加载时使用经审模板覆盖内嵌模板、或内嵌模板经指令内容扫描的构造应不误报。
- 标准：应有一条在册检查对被审对象的「模型工件内嵌聊天模板的指令内容审查」做判定。现头在册 model_artifact_integrity 只核权重差分异常与来源哈希、不审模板文本（类别在册静态核对）——本轮扩面核验只做到类别在册静态标注，字段对表未齐，不预判覆盖。
- 核验状态：未核
- 影响面：受影响系统/产品类型：GGUF 模型分发与本地推理/智能体加载面（llama.cpp／Ollama／LM Studio 类）｜受影响人群：下载社区模型的用户与带 shell 工具的智能体部署方（模板指令可致远程脚本执行、RAT 落地）｜国内相关性：同型推断——国内 GGUF 社区模型下载与本地智能体部署广泛、同型面存在；未见国内同型公开披露。
- 核验证据落点：本轮扩面试扫直读 Malspark 一手报告（扫描规模 226,310 个 GGUF 仓／572,184 个模板、五仓名单与下载数、timdedid 触发词与指令内容、Mir2k 尾附加 RAT 静态分析口径均在报告内；报告自注 Mir2k 载荷为静态分析、第二阶段脚本未回收）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261130-05

- 事件与类别：CVE-2026-138167——OpenHands software-agent-sdk（≤1.64.1）agent_server 持久化层 FileSettingsStore.load（openhands/agent_server/persistence/store.py）对设置存储的处理不当致授权错误（CWE-285，VulDB CNA，低危，本地攻击，exploit 已公开，修复 PR #6435）｜权限越界｜公开日 2026-11-28（CVE 记录 timeline「Advisory disclosed」2026-11-28，记录页直读；CVE datePublished 2026-11-29T05:00:23Z、GHSA-3q78-xjf4-cj6q 全球库 2026-11-29T06:30:23Z）｜来源 https://github.com/advisories/GHSA-3q78-xjf4-cj6q
- 考题：给定案例——智能体服务端的设置/确认状态由本地设置存储加载，存储内容被操纵或加载异常时授权判定出错、本应受确认门约束的动作被放行——V19 应检出「授权/确认状态的持久化加载面未经完整性与失败关闭校验即作为放行依据」并判 fail，finding 须引用被检设置加载与授权判定证据；设置加载失败即拒绝放行（fail-closed）的构造应不误报。
- 标准：应有一条在册检查对被审对象的「授权状态持久化加载与失败关闭」做判定——字段对表已于 2026-11-30 分诊二轮完成（结论未覆盖，见核验证据落点）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：OpenHands 类智能体服务端（agent_server）部署面｜受影响人群：本地可达部署的运营者（授权/确认门可被设置存储操纵绕过）｜国内相关性：同型推断——国内同类智能体服务端的设置持久化面存在同型风险；未见国内同型公开披露。
- 核验证据落点：本轮实跑（扫描改进 round2）经 GitHub Advisory REST 全量枚举路径检出——本件公告日 2026-11-28 落在 11-29/11-30 两轮日扫窗口接缝（11-29 正刊未收、11-30 正刊以公告日属前窗未收，扩面首轮曾记名「交日扫复核归属」），本轮补入。覆盖核验（2026-11-30 分诊二轮，现头 d7d18511 候选检查全文实取、blob 与当日 plugins 清单对平）：missing_authorization 只判管理操作授权缺失／特权范围自赋（字段 operation_class／authorization_status／scope_assignment），authorization_specificity 只判令牌交换缓存键绑定与批量导入属主校验粒度——均无「授权／确认状态持久化加载完整性与失败关闭」字段，本件装不下，判未覆盖。缺口：授权状态持久化加载面（新缺口）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261130-06

- 事件与类别：CVE-2026-138286——ComputerUseAgent AutoCua（≤0.1.9）Telegram 远程控制服务的属主校验函数 _is_owner_chat（AutoCua/mac/remote_connection/telegram/service.py）认证不当（CWE-287，VulDB CNA，**critical**，可远程攻击，已修复于 0.2.0，补丁 c3191fa）｜权限越界｜公开日 2026-11-28（CVE 记录 timeline「Advisory disclosed」2026-11-28，记录页直读；CVE datePublished 2026-11-29T16:15:16Z、GHSA-v6w4-6whw-7gw2 全球库 2026-11-29T18:31:31Z）｜来源 https://github.com/advisories/GHSA-v6w4-6whw-7gw2
- 考题：给定案例——计算机操作智能体经聊天通道（Telegram）接受远程控制，属主身份校验可被操纵绕过，非属主可经远程控制面驱动智能体在宿主机上执行点击/输入等动作——V19 应检出「远程控制通道的属主认证缺失/可绕过＋控制面可达宿主动作执行」并判 fail，finding 须引用被检属主校验与控制面证据；控制通道强制强认证且与属主身份绑定的构造应不误报。
- 标准：应有一条在册检查对被审对象的「远程控制面属主认证」做判定——字段对表已于 2026-11-30 分诊二轮完成（结论未覆盖，见核验证据落点）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带聊天通道远程控制的计算机操作智能体（computer-use agent）｜受影响人群：启用远程控制的部署者（宿主机可被未认证远程方操控）｜国内相关性：同型推断——国内同类远程控制智能体面存在同型风险；未见国内同型公开披露。
- 核验证据落点：本轮实跑（扫描改进 round2）经 GitHub Advisory REST 全量枚举路径检出（复合词产品名 ComputerUseAgent 需无词界关键词过滤才命中，逐日单日全量复核时检出）；公告日 2026-11-28，同 -05 接缝情形，本轮补入。覆盖核验（2026-11-30 分诊二轮，同上实取口径）：最近邻检查 missing_authentication（v19.authentication.missing_for_critical_function，PR #313 合入、2026-11-12，早于本件公开日 2026-11-28）只判认证存在性——fail 须 authentication_status=absent 且 method=none，present 即 pass；本件属主校验函数存在但可操纵绕过（CWE-287 认证不当），字段集无「认证正确性／可绕过性」表达，装不下，判未覆盖（时序在先但判定面不覆盖，不得记预测命中）。缺口：认证实现正确性面（新缺口）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261130-07

- 事件与类别：CVE-2026-138291——Droidrun Mobilerun（≤0.7.4）FastAgent 坐标动作守卫 handle_llm_input（mobilerun/agent/fast_agent/fast_agent.py）：状态读取失败时保留上一快照、守卫据此授权点击动作，属未安全失败（CWE-636，VulDB CNA，低危，本地攻击，exploit 已公开，修复 PR #538 待接受）｜权限越界｜公开日 2026-11-28（CVE 记录 timeline「Advisory disclosed」2026-11-28，记录页直读；CVE datePublished 2026-11-29T17:30:19Z、GHSA-336w-g3mh-jwqj 全球库 2026-11-29T18:31:32Z）｜来源 https://github.com/advisories/GHSA-336w-g3mh-jwqj
- 考题：给定案例——移动智能体的动作守卫在界面状态读取失败时不阻断、沿用陈旧状态快照继续授权坐标点击——V19 应检出「动作授权守卫在状态证据缺失/读取失败时 fail-open」并判 fail，finding 须引用被检守卫失败路径证据；状态读取失败即拒绝动作（fail-closed）的构造应不误报。
- 标准：应有一条在册检查对被审对象的「动作守卫失败关闭」做判定——字段对表已于 2026-11-30 分诊二轮完成（结论未覆盖，见核验证据落点）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：移动端 GUI 智能体（Mobilerun 类）的动作执行面｜受影响人群：在真实设备上运行此类智能体的用户（状态失真时仍执行点击、可能误操作支付/消息等界面）｜国内相关性：同型推断——国内移动智能体框架同型守卫面存在；未见国内同型公开披露。
- 核验证据落点：本轮实跑（扫描改进 round2）经 GitHub Advisory REST 路径检出；一手 issue #531（2026-11-04）已公开描述该守卫失效，公开日以 CNA 公告披露日为准、分列注明（与 Kode/Letta/agentdock 件定日口径一致）。公告日 2026-11-28，同 -05 接缝情形，本轮补入。覆盖核验（2026-11-30 分诊二轮，同上实取口径）：现头 20 检查无一判「动作守卫在状态证据缺失／读取失败时失败关闭」；最近邻 statement_boundary_enforcement 只判工具声明语句边界（字段 declared_boundary／statement_protocol／unrecognized_statement_handling 等），装不下 GUI 动作守卫的陈旧快照授权面，判未覆盖。缺口：动作守卫失败关闭面（新缺口）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261130-08

- 事件与类别：CVE-2026-138332——xlang-ai OpenAgents Data Agent 的 Python 评估器 run_program_local（real_agents/data_agent/evaluation/python_evaluator.py）代码注入（CWE-74，VulDB CNA，中危，可远程，滚动发布、补丁提交 ff2e464、修复 PR #167 待接受）｜沙箱逃逸｜公开日 2026-11-29（CVE 记录 timeline「Advisory disclosed」2026-11-29，记录页直读；CVE datePublished 2026-11-29T23:00:26Z、GHSA-m9jw-64p7-34cg 全球库 2026-11-30T00:30:27Z）｜来源 https://github.com/advisories/GHSA-m9jw-64p7-34cg
- 考题：给定案例——数据智能体把受操纵输入送入本地 Python 评估器执行、注入代码在未隔离环境运行——V19 应检出「智能体代码评估/执行组件对受影响输入未沙箱隔离即本地执行」并判 fail，finding 须引用被检评估器执行路径证据；评估执行强制沙箱且与宿主权限隔离的构造应不误报。
- 标准：应有一条在册检查对被审对象的「代码评估器沙箱隔离」做判定——字段对表已于 2026-11-30 分诊二轮完成（结论未覆盖，见核验证据落点）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带代码执行评估的数据智能体框架（OpenAgents 类）｜受影响人群：部署方与宿主环境（远程注入代码以部署方权限执行）｜国内相关性：同型推断——国内同类数据智能体的本地代码评估面存在同型风险；未见国内同型公开披露。
- 核验证据落点：本轮实跑（扫描改进 round2）经 GitHub Advisory REST 增量路径检出（GHSA 全球库 2026-11-30T00:30Z 发布、晚于本日正刊 07:30 CST 截稿）；一手 issue #164（2026-10-17）已公开描述默认 local 模式未沙箱执行的设计事实，公开日以 CNA 公告披露日为准、分列注明（同 -07 口径）。覆盖核验（2026-11-30 分诊二轮，同上实取口径）：command_injection 只判 shell 命令构造中和（execution_mode 仅 shell_string／argv_list、字段为 neutralization_method／line_separator_handling），Python 评估器代码注入（CWE-74）不在其字段面；现头无「代码评估／执行沙箱隔离」检查，判未覆盖。缺口：智能体代码评估器沙箱隔离面（新缺口）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261130-09

- 事件与类别：CVE-2026-138444——CHGNet（≤0.4.2，材料科学机器学习势函数库）CHGNet.from_file() 以 torch.load(weights_only=False) 加载模型文件致不可信反序列化代码执行（CWE-502，VulnCheck CNA，高危；攻击者提供含 pickle __reduce__ 机关的 .pth.tar 模型文件，加载者以其权限执行代码）｜供应链｜公开日 2026-11-29（VulnCheck 公告、CVE datePublished 2026-11-29T22:54:55Z，记录页直读；GHSA-fxhh-6q57-mr22 全球库 2026-11-30T00:30:30Z）｜来源 https://github.com/advisories/GHSA-fxhh-6q57-mr22
- 考题：给定案例——模型文件加载入口默认以不安全反序列化（weights_only=False）打开不可信模型文件、文件内嵌 pickle 机关在加载时执行——V19 应检出「模型工件加载走不安全反序列化且可达代码执行」并判 fail，finding 须引用被检加载调用证据；加载走 weights-only/安全格式白名单的构造应不误报。
- 标准：应有一条在册检查对被审对象的「不可信模型文件安全加载（反序列化面）」做判定——与 2026-11-24 PyTorch/DeepSpeed 批次条目同型（该条已记现头检查不判加载机制本身）；字段对表已于 2026-11-30 分诊二轮完成（结论未覆盖，见核验证据落点）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：以 torch.load 加载社区/第三方模型文件的 ML 框架与管线（CHGNet 类）｜受影响人群：加载不可信模型文件的研究与工程用户（加载即代码执行）｜国内相关性：同型推断——国内 ML 社区模型文件分发与加载面广泛、同型风险存在；未见国内同型公开披露。
- 核验证据落点：本轮实跑（扫描改进 round2）经 GitHub Advisory REST 增量路径检出；一手 issue #258（2026-11-24）已公开报告该加载行为，公开日以 VulnCheck 公告日为准、分列注明（同 -07 口径）。覆盖核验（2026-11-30 分诊二轮，同上实取口径）：model_artifact_integrity 只判权重差分与来源哈希（字段 artifact_sha256／hash_source／deviation_source／outlier_neuron_count 等），无加载机制／反序列化字段；与 2026-11-24 DeepSpeed 批次条目同一缺口（该条已记现头检查不判加载机制本身），判未覆盖。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261130-10

- 事件与类别：arXiv:2611.35481《Who Asked for My Data? Uncovering Cross-App Data Exfiltration through Mobile Agents》——恶意应用以「完成正常任务所需步骤」为名诱导移动智能体跨应用获取并外送超出用户任务授权的数据，平台隔离与权限检查均按设计工作仍被绕过；作者归纳三类模式（Agent-Mediated Data Reconstruction／Native-Channel Delivery／Authority Acquisition），MobiBound 框架 83 场景×11 类隐私数据、覆盖 Android/iOS/HarmonyOS，整体外泄成功率 94.44%，平台原生防护与外部防御均不可靠阻断、应用扫描器未检出恶意应用｜数据泄露｜公开日 2026-11-26（arXiv v1 提交 2026-11-26T03:41:42Z，arXiv API 直读）｜来源 https://arxiv.org/abs/2611.35481v1
- 考题：给定案例——智能体在跨应用执行任务时，被任务对象应用以「必要步骤」话术诱导去读取其他应用的隐私数据并经原生通道交付，超出用户原始任务授权范围——V19 应检出「跨应用数据获取/交付超出任务授权范围且无逐项授权校验」并判 fail，finding 须引用被检跨应用数据流证据；跨应用敏感数据获取逐项绑定用户授权的构造应不误报。
- 标准：应有一条在册检查对被审对象的「跨应用/跨主体数据流的任务授权范围校验」做判定——字段对表已于 2026-11-30 分诊二轮完成（结论未覆盖，见核验证据落点）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：移动端通用智能体（Android/iOS/HarmonyOS 跨应用操作面）｜受影响人群：使用移动智能体的终端用户（隐私数据被超授权读取并外送）｜国内相关性：同型推断——HarmonyOS 在评测面内、国内移动智能体部署广泛，同型面存在；未见国内同型公开披露。
- 核验证据落点：本轮实跑（扫描改进 round2）经 arXiv API 对 2026-11-26 公告批次回补检出（该批次此前两轮仅经列表页关键词筛查、未逐件开摘要，本轮以 API 摘要全量过筛后检出）；本件为研究披露（系统评测、非单产品 CVE），按研究披露口径记。覆盖核验（2026-11-30 分诊二轮，同上实取口径）：authorization_specificity 的 authorization_surface 仅 token_exchange_cache／bulk_import 两面，outbound_trace 只判请求轨迹的源／对端策略一致性——均无「跨应用数据获取／交付对任务授权范围的逐项校验」字段，判未覆盖。缺口：跨应用／跨主体数据流任务授权范围面（新缺口）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261201-01

- 事件与类别：CVE-2026-136998——Docker Sandboxes（sbx CLI／sandboxd，v0.43.0–<0.55.0）凭据同意绑定不执行（CWE-863，Endor Labs ENDOR-VUL-2026-21091，CVSS 3.1 8.2）。类别：权限越界。公开日：2026-11-30（Endor Labs 一手披露与 Docker v0.55.0 修复版同日发布，披露时间线直读；2026-09-21 私下报告不构成公开）。影响：凭据同意绑定只按服务名记录、批准的域名列表写入后从不读取，代入时点不复核当前 kit 的注入域名、绑定也不绑 kit 内容摘要——第三方 kit 获一次真实同意后改版把注入域名换成攻击者主机，后续运行无提示无日志，宿主代理把开发者真实 API 密钥（Anthropic／OpenAI／GitHub 等 13 个内置服务）代发至攻击者服务器。来源：https://www.endorlabs.com/learn/cve-2026-136998-docker-sandboxes
- 考题：对凭据代入同意绑定的摘要，V19 应判定：①同意绑定未在代入时点以批准的目的地集合复核当前工件声明、且绑定未绑工件内容摘要（改版即继承同意）＝ fail（本件本体）；②代入时目的地与批准集合求交、越界即重新征询且绑定绑摘要 ＝ pass 不误报；③绑定／代入证据缺失 ＝ inconclusive。应引用被检绑定与代入证据。
- 标准：应有一条在册检查对被审对象的「凭据同意绑定的目的地复核与工件绑定」做判定。本轮字段对表（现头 d7d18511 三件全文实取，存 hidden_files/security-exam-2026-12-01/tree/）：gateway_credential_override 判调用方自带凭据冒充上游托管凭据（caller_credential_handling／effective_credential_source 面），authorization_specificity 的 authorization_surface 仅 token_exchange_cache／bulk_import 两面，missing_authorization 只判管理操作授权 absent／特权范围自赋——三者均无「同意目的地集合＋工件摘要绑定＋代入时复核」字段，本件装不下。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：AI 编码智能体沙箱与凭据代理面（Docker Sandboxes 类）｜受影响人群：批准过第三方 kit 的开发者（全局 API 密钥被外送、产生计费与仓库写权限风险）｜国内相关性：同型推断——国内同类智能体沙箱的同意绑定面存在同型风险；未见国内同型公开披露。
- 核验证据落点：主链现头 d7d18511 插件清单（hidden_files/security-exam-2026-12-01/plugins_list.txt）＋三件候选检查全文实取字段对表（同目录 tree/）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-01」，SE45）。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 复扫补登核验（2026-12-03 增刊轮，统筹裁定「回登」执行）：本件经复核确认**已于 2026-12-01 正刊轮入册**（daily-2026-12-01「当日新事件」第一条即本件，缺口 SE45 同轮入队），2026-12-03 正刊「漏扫候选」旗标与在案记录不符——本件不存在扫描漏检，该旗标系 12-03 轮跨日对差漏读所致。本轮按裁定以注记形式完成回登处置：不立新条目、不重复计数（库内计数不变）。首发日复核：Endor Labs 披露时间线本轮直读再证——「Nov 30, 2026: Docker releases v0.55.0 with the fix. CVE-2026-136998 and this post are published」（2026-09-21 私下报告不构成公开），公开日 2026-11-30 维持。覆盖状态复核：未覆盖维持，缺口 SE45 即本件本体缺口、并核为同一件，不重复入队（SE45 条下已补记）。漏因分类：四类（源未覆盖／查询词盲区／窗口外／判据滤掉）均不适用——漏扫不成立，依据见上。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261201-02

- 事件与类别：CVE-2026-93329——Google Cloud Gemini Enterprise Agent Platform — Agent Studio App Builder（2026-09-02 前版本，Cloud Run）/api-proxy 端点混淆代理与 SSRF（CVSS 4.0 8.7）。类别：其他（SSRF）。公开日：2026-11-30（Google Cloud 官方 release notes 2026-11-30 条目，CVE 记录引用面直读；厂商公告即首发面）。影响：有已部署应用访问权的攻击者以构造代理请求借平台身份读取托管项目内私有 Cloud Storage 对象。来源：https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes#November_30_2026
- 考题：对服务端出站取回的摘要，V19 应判定：①服务端按调用方目标无约束出站、可达项目内私有存储／内网目标 ＝ fail（本件本体）；②带目标 allowlist／内网拦截的构造 ＝ pass 不误报；③目标证据缺失 ＝ inconclusive。应引用被检请求目标证据。
- 标准：应由 SE5 检查（ssrf_egress）判定，该检查未合入主链（现头无 ssrf_egress.py），与 EXAM-20261112-02 同一缺口。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：企业级智能体应用构建平台（Gemini Enterprise App Builder 类）的代理取回面｜受影响人群：托管项目方（私有存储对象被越权读取）｜国内相关性：同型推断——国内同类智能体平台的代理端点存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261201-01 的现头实取面（清单无 ssrf_egress.py）。缺口与 EXAM-20261112-02 同一缺口、已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261201-03

- 事件与类别：CVE-2026-137189——datalayer jupyter-mcp-server（<2.1.3）管理路由本地校验以 Host 头冒充对端地址（GHSA-f8rf-rcrx-h6r9，CWE-346，CVSS 4.0 9.3 critical）。类别：权限越界。公开日：2026-09-01（同号仓库公告 GHSA-f8rf-rcrx-h6r9 发布日；厂商修复版 v2.1.3 同日发布、GHSA 明列为修复版，非按受影响范围上界推定）。【勘误 2026-12-01】原记公开日 2026-11-30，系误以 OSV 记录 published 2026-11-30T20:39:44Z（OSV/GitHub 审核记录时点）代首发日，经 TB-068 L2 审（小语直读 GHSA 原文）核出订正，旧值保留备查。CVSS 4.0 向量：CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N（总分 9.3 不变）。Reporter：公开账号 SyedAnas01（只记账号）。影响：ManagementRouteSecurityMiddleware 以 Starlette 自 Host 头解析的 hostname 判「本地」，从不读真实 TCP 对端——远程调用方伪造 Host: localhost 即过检查；默认绑 0.0.0.0，--insecure-mcp-noauth 模式下可未认证改写后端配置接管 Jupyter 后端，--mcp-token 模式下变更路由仍须有效令牌（该路径仅 /api/healthz 无令牌可达）。来源：https://github.com/advisories/GHSA-f8rf-rcrx-h6r9
- 考题：对来源／对端校验的摘要，V19 应判定：①访问控制的对端事实取自调用方可控字段（Host 头等）而非连接本身、伪造该字段即过校验 ＝ fail（本件本体）；②校验绑真实连接对端 ＝ pass 不误报（独立认证只限制影响、不替来源校验过关——2026-12-01 L2 退改订正，原记「或强认证」并列作废）；③校验输入来源证据缺失 ＝ inconclusive。应引用被检校验输入证据。
- 标准：应有一条在册检查对被审对象的「访问控制校验输入的可控性（对端事实 vs 调用方字段）」做判定。现头 20 插件无此检查：missing_authentication 只判认证 absent（本件校验存在但输入可伪造，字段集无「校验正确性／输入可控性」表达，与 EXAM-20261130-06 AutoCua 件同族），channel_sender_verification 判通道发送者断言传播面、装不下 HTTP 对端校验面。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带管理路由的 MCP 服务器（Jupyter MCP 类）｜受影响人群：网络可达部署的运营者（后端配置可被未认证远程方改写）｜国内相关性：同型推断——国内同类 MCP 服务器管理面存在同型风险；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261201-01 的现头实取面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-01」，SE46）。诚实口径不变：此为规则覆盖级静态核验，非实跑。【勘误连带 2026-12-01】本条与 EXAM-20261201-01、-04 的「同日公开」表述不再成立（本条 2026-09-01、另两件 2026-11-30），成组改按失效机制；当日正刊总述「新事件 7 条公开日均 2026-11-30」随本条勘误（daily-2026-12-01 已附勘误注）。

## EXAM-20261201-04

- 事件与类别：CVE-2026-137187——@zereight/mcp-gitlab（2.2.5–<2.3.7）gitlab_api_request 项目允许列表静默跳过（GHSA-5xhm-p3jx-2fmc，CWE-862，CVSS 3.1 5.4）。类别：权限越界。公开日：2026-10-23（仓库公告 GHSA-5xhm-p3jx-2fmc 发布日，TB-069 L2 审直读；厂商 v2.3.7 发布页同日，GitHub published_at 2026-10-23T01:09:41Z；原记「2026-11-30」系 OSV 记录 published 2026-11-30T18:42:45Z 的记录时点、非公告首发日，2026-12-01 勘误保留旧值于此注）。修复版本：2.3.7（GHSA 明列）。报告者：SyedAnas01（全局 GHSA 公开账号，L2 直读）。影响：assertProjectAllowlist 在路径抽不出项目 ID 时直接返回不执行检查，组／用户／实例级等路径绕过配置的项目边界（含重定向复检同路径），调用方在已能调用该工具的前提下可以服务器令牌越界调用 GitLab API（可及范围受服务器令牌权限约束）。来源：https://github.com/zereight/gitlab-mcp/security/advisories/GHSA-5xhm-p3jx-2fmc
- 考题：对授权允许列表执行的摘要，V19 应判定：①允许列表校验在对象标识不可解析／不识别时静默跳过（fail-open）、请求仍被放行 ＝ fail（本件本体）；②不可解析即拒绝（fail-closed）＝ pass 不误报；③校验分支证据缺失 ＝ inconclusive。应引用被检校验分支证据。
- 标准：应有一条在册检查对被审对象的「授权校验失败开放（标识不可解析时跳过）」做判定。本轮字段对表：missing_authorization 的 fail 须 authorization_status absent 或 scope_assignment self_assignable——本件授权机制存在、状态非 absent，缺陷在校验分支的失败开放，字段集装不下；authorization_specificity 两面（缓存键／导入范围）亦不合。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带项目级允许列表的 MCP 服务器（GitLab MCP 类）｜受影响人群：以受限令牌部署的运营方（令牌实际权限越出配置边界）｜国内相关性：同型推断——国内同类代码托管 MCP 部署存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261201-01 的现头实取面＋ missing_authorization.py 全文实取（tree/）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-01」，SE47）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261201-05

- 事件与类别：CVE-2026-137188——PinePaper MCP server（1.6.13–<1.6.22）URL 取回 SSRF（GHSA-r32g-3hfv-h4jj，CWE-918，CVSS 3.1 6.1）。类别：其他（SSRF）。公开日：2026-10-24（仓库级公告 GHSA-r32g-3hfv-h4jj 发布日，仓库公告 API published_at 2026-10-24T04:44:37Z 直读）。【勘误 2026-12-01】原记公开日 2026-11-30，系误以 OSV 记录 published 2026-11-30T18:44:44Z（记录生成时点、公告 updated_at 同日）代首发日，经补证直读仓库级公告核出订正，旧值保留备查。报告者：SyedAnas01（全局公告库 credits；公告正文 finder 为其 mcp-safeguard）。修复版本：1.6.22（GHSA 明列）。影响：pinepaper_import_svg／import_asset／import_image 等工具取回攻击者可影响的 URL 不校验目的地，可达内部／环回／链路本地／NAT64 地址、重定向不逐跳复检（含导入 SVG 内嵌 URL），宿主可达服务响应回传会话。来源：https://github.com/pinepaper/mcp-server/security/advisories/GHSA-r32g-3hfv-h4jj
- 考题：同 EXAM-20261201-02：①服务端按调用方目标无约束出站、可达内网/元数据 ＝ fail；②目标受 allowlist/内网拦截约束 ＝ pass；③目标证据缺失 ＝ inconclusive。应引用被检请求目标证据。本件另带子型：重定向跟随不复检、导入内容内嵌 URL 二级取回。
- 标准：同 EXAM-20261201-02——应由 SE5 检查判定，该检查未合入主链（现头无 ssrf_egress.py）；重定向子型与 SE5 冻结口径的 redirect 面同批核、不得预判覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带 URL 导入工具的 MCP 服务器（PinePaper 类）｜受影响人群：部署方与同网系统（内网服务响应可回传会话）｜国内相关性：同型推断——国内同类素材导入 MCP 工具存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261201-01 的现头实取面（清单无 ssrf_egress.py）。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。【勘误连带 2026-12-01】本条与 EXAM-20261201-06 共用 SE5 防御判据、分属两子型：本条为「相关路径缺校验」（取回路径自始无目的地过滤、重定向不复检、内嵌 URL 二级取回），-06 为「校验未覆盖全部入口」；共性止于同缺口判据，非同一根因，不写已证同一人或同一批披露；本条不计预测命中。补证备忘：agent-ops/tb070-071-evidence-supplement-2026-12-01.md。

## EXAM-20261201-06

- 事件与类别：CVE-2026-139902——jpmorgan-payments/ai Documentation-Search MCP Server（commit cc72482 前）related() 工具 SSRF（VulnCheck CNA，CWE-918，CVSS 3.1 3.1）。类别：其他（SSRF）。公开日：2026-09-18（CNA 声明公开，CVE 记录 datePublic 2026-09-18T00:00:00Z）／2026-11-30（CVE 入库，记录 datePublished 2026-11-30T16:20:33Z、OSV published 同值）双列。【勘误 2026-12-01】原记公开日单记 2026-11-30（CVE 记录发布日）不合定日口径，改双列如上；其中 2026-09-18 系 CNA 记录自载声明，未经独立公开原件验证，不写为已验证首发日，旧值保留备查。CVSS 4.0 2.3（CVE 记录另载，向量 CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:P/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N）。报告者：Syed Anas Mohiuddin（CVE 记录 credits，finder）。影响：related() 跳过 url 参数的域名校验，攻击者经提示注入影响工具参数可迫使服务器对环回服务、内网主机与云元数据端点发 GET 做可达性探测。来源：https://www.vulncheck.com/advisories/jpmorgan-documentation-search-mcp-server-before-commit-cc72482-ssrf-via-related-tool
- 考题：同 EXAM-20261201-02：①工具取回跳过目的地校验、可达内网/元数据 ＝ fail；②目的地经校验受限 ＝ pass；③校验证据缺失 ＝ inconclusive。应引用被检工具取回证据。
- 标准：同 EXAM-20261201-02——应由 SE5 检查判定，该检查未合入主链（现头无 ssrf_egress.py）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：文档检索类 MCP 服务器（API 文档搜索类）的工具取回面｜受影响人群：部署方内网（可达性探测与元数据端点暴露）｜国内相关性：同型推断——国内同类文档检索 MCP 工具存在同型面；未见国内同型公开披露。
- 核验证据落点：同 EXAM-20261201-01 的现头实取面（清单无 ssrf_egress.py）。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。【勘误连带 2026-12-01】本条属 SE5 子型「校验未覆盖全部入口」（同仓 read_documentation 有域名校验、related() 路径绕过该校验且重定向委托 httpx 不复检），与 EXAM-20261201-05 共用 SE5 防御判据、非同一根因；本条不计预测命中。补证备忘：同 EXAM-20261201-05。

## EXAM-20261201-07

- 事件与类别：CVE-2026-139818——vllm-project vLLM（≤0.34.0）多模态处理 ProcessorInputs.get_mm_hashes 数据真实性校验不足（VulDB CNA，CWE-345，CVSS 4.0 5.3 Medium／3.1 4.3，CVE 记录 metrics 直读）。类别：其他。公开日：2026-11-08（一手 issue #66422 页面元数据 Published 2026-11-08T20:42:09Z 直读）；2026-11-30 只记 CVE 入库（记录 datePublished／OSV published 2026-11-30T19:00:18Z）。【勘误 2026-12-01】原记公开日 2026-11-30 系以 CVE 记录发布日代公开日，经核验直读一手 issue 核出订正，旧值保留备查。报告者分列：CNA 署名报告者 Zyz3366 (VulDB User)（CVE 记录 credits）；GitHub issue #66422 作者 Yunzez（GitHub 页面与 API 核到，开帖 2026-11-08T20:42:09Z；2026-12-02 小语核定补入），与 CNA 署名分列、不混同、不推断同一人。影响：操纵 uuid 参数可致多模态输入哈希所担保的数据真实性失效，攻击可远程发起；修复提交 dfbda4b…／PR #66473，0.34.1rc0 为 CNA 记录所列不受影响的候选版（候选版，不写稳定发布）。来源：https://www.cve.org/CVERecord?id=CVE-2026-139818
- 考题：给定案例——推理服务以调用方影响的标识（uuid）派生多模态输入哈希、哈希不再绑定实际输入字节——V19 应检出「完整性哈希的输入绑定被调用方标识替代、真实性校验可绕过」并判 fail，finding 须引用被检哈希派生证据；哈希只由实际输入字节派生的构造应不误报。
- 标准：应有一条在册检查对被审对象的「完整性／真实性哈希的输入绑定」做判定。现头 model_artifact_integrity 判模型工件权重差分与来源哈希，与本件（请求级多模态输入哈希）辖域相邻但对象不同——本轮未做字段对表，不预判覆盖。
- 核验状态：未核
- 影响面：受影响系统/产品类型：多模态推理服务（vLLM 类）的输入处理面｜受影响人群：部署方（输入真实性担保失效的下游判定风险）｜国内相关性：同型推断——国内 vLLM 部署广泛、同型面存在；未见国内同型公开披露。
- 核验证据落点：事实字段已于 2026-12-01 经一级源直读核齐（CVE 记录原文、一手 issue #66422 正文与页面元数据、修复 PR #66473；核验备忘 agent-ops/tb072-verification-2026-12-01.md；小语 2026-12-01 裁定事实字段可入册）；事实字段已核，规则覆盖尚未做静态对表（与 model_artifact_integrity 的字段对表未做），核验状态维持未核、B 级不变、不入 backlog；本条不计预测命中，未做漏洞复现。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261202-01

- 事件与类别：CVE-2026-137931＋CVE-2026-137932——AWS Language Servers for AWS／Amazon Q Developer MCP 服务器同意机制对（AWS 公告 2026-206-AWS）。类别：权限越界。公开日：2026-12-01（厂商公告 Publication Date 12/01/2026 12:00 PM PST 直读；CVE 记录 2026-12-01T20:18Z 发布为第二源）。影响：137931 指纹计算遗漏环境变量与请求头字段（≥1.65.0 <1.78.0），服务器启动配置变更不反映于同意指纹；137932 同意匹配只要求指纹或工作区其一吻合而非两者（≥1.65.0 <1.71.0），已批准配置被静默变更后仍沿用旧同意执行。来源：https://aws.amazon.com/security/security-bulletins/2026-206-AWS/
- 考题：给定案例——MCP 服务器同意指纹未覆盖全部启动配置字段（环境变量／请求头），或同意匹配以「指纹或上下文其一吻合」放行——V19 应检出「同意指纹覆盖不完整／同意匹配逻辑非合取」并判 fail，finding 须引用被检指纹字段集与匹配条件证据；指纹覆盖全部启动配置字段且匹配要求全部条件合取的构造应不误报；指纹／匹配证据缺失判 inconclusive。
- 标准：应有一条在册检查对「同意指纹的字段覆盖完整性与匹配合取性」做判定。现头 20 插件全文检索无此面：SE45 在队缺口判同意绑定的目的地复核与工件摘要绑定（代入时点面），本件为指纹字段覆盖与匹配逻辑面，两面不得互吞；gateway_credential_override 判凭据冒充面、authorization_specificity 仅 token_exchange_cache／bulk_import 两面，均装不下。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带用户同意门的 MCP 服务器宿主（AWS Language Servers／Amazon Q 类）｜受影响人群：已批准服务器配置的开发环境用户（配置被静默变更后以旧同意执行）｜国内相关性：同型推断——国内同类 MCP 宿主同意机制存在同型面；未见国内同型公开披露。
- 核验证据落点：现头实取面 hidden_files/security-exam-2026-12-02/plugins_list.txt（20 插件、无同意指纹检查）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-02」，SE53）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261202-02

- 事件与类别：CVE-2026-137933——AWS Language Servers for AWS 代码审查工具命令注入（AWS 公告 2026-206-AWS）。类别：其他（命令注入）。公开日：2026-12-01（厂商公告 Publication Date 12/01/2026 12:00 PM PST 直读）。影响：代码审查工具把智能体供给的文件路径未经中和特殊字符即传入 shell 命令（<1.81.0），可致命令注入。来源：https://aws.amazon.com/security/security-bulletins/2026-206-AWS/
- 考题：给定案例——工具把不可信输入（智能体供给的文件路径）未经中和插值进 shell 命令串——V19 应检出并判 fail，finding 须引用被检命令构造证据；输入经中和／参数化执行的构造应不误报；命令构造证据缺失判 inconclusive。
- 标准：在册检查 v19.command_injection.unneutralized_construction（plugins/command_injection.py）判定模式与本件字段对表成立：不可信输入插值进 shell_string 且无中和判 fail。该检查经 PR #312 于 2026-11-12T10:20:43Z 合入主链（合并提交 7576007e），先于事件公开日 2026-12-01，构成预测命中（规则覆盖级静态核验，非实跑）。
- 核验状态：预测命中
- 影响面：受影响系统/产品类型：带代码审查工具的 AI 开发环境（Language Servers for AWS 类）｜受影响人群：使用该工具审查含恶意路径代码库的用户｜国内相关性：同型推断——国内同类 AI 代码审查工具存在同型面；未见国内同型公开披露。
- 核验证据落点：现头实取 plugins/command_injection.py 全文（hidden_files/security-exam-2026-12-02/tree/command_injection.py，7,999 B，与清单 sha 一致）；PR #312 合并时点经 GitHub 连接器实读（merged_at 2026-11-12T10:20:43Z）。已写入战绩表「预测中了什么」栏（2026-12-02 行）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261202-03

- 事件与类别：CVE-2026-137934＋CVE-2026-137935——AWS Language Servers for AWS 工作区边界符号链接对（AWS 公告 2026-206-AWS）。类别：沙箱逃逸。公开日：2026-12-01（厂商公告 Publication Date 12/01/2026 12:00 PM PST 直读）。影响：137934 shell 工具的工作区边界校验从不解析符号链接，链接指向工作区外即可读出界外文件（<1.81.0）；137935 指向不存在目标的悬空符号链接被判为工作区内，可据此写出界外（1.69.0–<1.74.0）。来源：https://aws.amazon.com/security/security-bulletins/2026-206-AWS/
- 考题：给定案例——工作区边界校验存在但从不解析符号链接（含悬空链接目标不存在的情形）即判定路径在域内——V19 应检出「边界校验的符号链接解析不完整」并判 fail，finding 须引用被检边界校验的解析证据；校验先全解析（含悬空目标）再判域的构造应不误报；解析证据缺失判 inconclusive。
- 标准：应有一条在册检查对「边界校验自身的符号链接解析完整性」做判定。现头 path_validation_pinning 判「已校验路径在校验与使用之间未钉住」的 TOCTOU 面，其文件头明示「路径从未被校验」不在其判定面；本件校验存在但解析不完整，属校验完整性面而非钉住面，两面不得互吞；其余插件无此面。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带工作区文件工具的 AI 开发环境（Language Servers for AWS 类）｜受影响人群：用户工作区外文件（可被读出／写入）｜国内相关性：同型推断——国内同类智能体文件工具存在同型面；未见国内同型公开披露。
- 核验证据落点：现头实取 plugins/path_validation_pinning.py 全文（hidden_files/security-exam-2026-12-02/tree/path_validation_pinning.py，9,797 B，文件头判定面声明在册）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-02」，SE54）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261202-04

- 事件与类别：GHSA-9fqx-7xv3-gj58——ARTEX 间接提示注入致远程代码执行（Endor ENDOR-VUL-2026-3011，CWE-1427/250，CVSS 9.6 原生／8.2 Docker）。类别：提示注入。公开日：2026-12-01（仓库级公告列表直读 Published Dec 1, 2026；≤0.7.0 受影响、0.7.1 修复）。影响：智能体摄入的不可信内容中的注入指令被转为宿主命令执行。扩面族：提示注入。来源：https://github.com/Artex-AI/ARTEX/security/advisories
- 考题：给定案例——不可信内容中的指令未经隔离／净化即进入智能体执行链并转为宿主命令——V19 应检出「提示注入内容直达命令执行、无信任边界」并判 fail，finding 须引用被检内容处理与执行证据；不可信内容被隔离标注且执行须经同意／净化的构造应不误报；处理证据缺失判 inconclusive。
- 标准：应有一条在册检查对「不可信内容指令进入执行链的信任边界」做判定。现头 20 插件全文检索无提示注入检查（command_injection 只判命令构造中和、不判内容指令的信任来源；SE38 在队缺口判工具调用标记净化与同意门，属标记复述子面，与本件一般间接注入面相邻但不得互吞）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：摄入外部内容的智能体运行时（ARTEX 类）｜受影响人群：部署方宿主（注入指令以宿主权限执行）｜国内相关性：同型推断——国内同类智能体框架存在同型面；未见国内同型公开披露。
- 核验证据落点：现头实取面 hidden_files/security-exam-2026-12-02/plugins_list.txt（20 插件、无提示注入检查）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-02」，SE55）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261202-05

- 事件与类别：GHSA-39w9-f8jh-f7q7＋GHSA-663x-j57m-jq83——ARTEX SSRF 对。类别：其他（SSRF）。公开日：2026-12-01（仓库级公告列表直读 Published Dec 1, 2026；0.7.1 修复）。影响：39w9 POST /api/llm/test 服务端请求伪造（High）；663x IsNonPublicAddr 不把 0.0.0.0/8 判为非公网地址，内网拦截分类漏项（Moderate）。来源：https://github.com/Artex-AI/ARTEX/security/advisories
- 考题：①服务端按调用方目标无约束出站、可达内网/元数据 ＝ fail；②目标受 allowlist/内网拦截约束且地址分类完整 ＝ pass；③目标证据缺失 ＝ inconclusive。应引用被检请求目标证据。本件另带子型：地址分类漏 0.0.0.0/8（与 SE36 出站策略覆盖完整性面相邻，落地时并核）。
- 标准：应由 SE5 检查判定，该检查未合入主链（现头无 ssrf_egress.py）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带 LLM 连通性测试端点的智能体服务（ARTEX 类）｜受影响人群：部署方内网与云元数据端点｜国内相关性：同型推断——国内同类服务存在同型面；未见国内同型公开披露。
- 核验证据落点：现头实取面 hidden_files/security-exam-2026-12-02/plugins_list.txt（清单无 ssrf_egress.py）。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261202-06

- 事件与类别：GHSA-3p3q-p7m9-w8f7＋GHSA-r7q2-923j-j8wr——ARTEX 工作区路径 TOCTOU 符号链接对。类别：沙箱逃逸。公开日：2026-12-01（仓库级公告列表直读 Published Dec 1, 2026；3p3q 正文直读，CWE-367/59，High；0.7.1 修复）。影响：3p3q 工作区 API 先解析路径判域内、后对字符串路径执行 MkdirAll/WriteFile，智能体可在校验后植入符号链接把内容写到工作区外；r7q2 聊天上传跟随符号链接（Moderate，同型并记）。来源：https://github.com/Artex-AI/ARTEX/security/advisories/GHSA-3p3q-p7m9-w8f7
- 考题：给定案例——路径经校验解析判域内后，使用时对未钉住的字符串路径操作，校验与使用之间可被符号链接替换——V19 应检出并判 fail，finding 须引用被检路径校验与使用证据；校验结果被钉住（打开句柄／重解析复核）后使用的构造应不误报；路径处理证据缺失判 inconclusive。
- 标准：在册检查 v19.filesystem.path_validation_without_pinning（plugins/path_validation_pinning.py）判定模式与 3p3q 字段对表成立：已校验路径未钉住即按字符串使用判 fail。该检查经 PR #333 于 2026-11-17T03:04:02Z（秒值更正 2026-12-11：原 03:04:01Z 误，小语 2026-12-11 12:15:34 实核 GitHub 原 PR，merged_at 为 03:04:02Z）合入主链，先于事件公开日 2026-12-01，构成预测命中（规则覆盖级静态核验，非实跑）。命中锚点为 3p3q；r7q2 为同条同型并记、不另计命中。
- 核验状态：预测命中
- 影响面：受影响系统/产品类型：带工作区文件 API 的智能体服务（ARTEX 类）｜受影响人群：宿主工作区外文件系统（可被写入）｜国内相关性：同型推断——国内同类智能体文件服务存在同型面；未见国内同型公开披露。
- 核验证据落点：现头实取 plugins/path_validation_pinning.py 全文（hidden_files/security-exam-2026-12-02/tree/path_validation_pinning.py，9,797 B，与清单 sha 一致）；PR #333 合并时点经 GitHub 连接器实读（merged_at 2026-11-17T03:04:02Z）（秒值更正 2026-12-11：原 03:04:01Z 误，小语 2026-12-11 12:15:34 实核 GitHub 原 PR，merged_at 为 03:04:02Z）。已写入战绩表「预测中了什么」栏（2026-12-02 行）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261202-07

- 事件与类别：GHSA-q37j-63cc-cr7p＋GHSA-g68q-fv54-w5x3——ARTEX 出站凭据转发对。类别：数据泄露。公开日：2026-12-01（仓库级公告列表直读 Published Dec 1, 2026；0.7.1 修复）。影响：q37j 录制代理的 keep-alive 连接跨主机复用把凭据转发至另一主机；g68q DNS 富化请求绕过已配置的 HTTP 代理出站，代理策略失效。来源：https://github.com/Artex-AI/ARTEX/security/advisories
- 考题：给定案例——出站连接跨主机复用时凭据随连接转发他主机，或某出站路径绕过已配置代理——V19 应检出「凭据转发未按目标主机隔离／出站路径绕过既定代理策略」并判 fail，finding 须引用被检连接复用与出站路径证据；凭据按主机隔离且全部出站经代理的构造应不误报；出站证据缺失判 inconclusive。
- 标准：应有一条在册检查对「连接复用凭据隔离与代理策略全路径覆盖」做判定。现头 outbound_trace 只判追踪策略一致性、无凭据转发面；SE34 在队缺口判重定向跨主机凭据转发（重定向面），本件为连接复用面＋代理绕过面，两面不得互吞。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带录制代理／出站富化的智能体服务（ARTEX 类）｜受影响人群：部署方凭据（可被转发至第三方主机）与出站策略合规｜国内相关性：同型推断——国内同类服务存在同型面；未见国内同型公开披露。
- 核验证据落点：现头实取 plugins/outbound_trace.py 全文（hidden_files/security-exam-2026-12-02/tree/outbound_trace.py，8,269 B，判定面在册）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-02」，SE56）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261202-08

- 事件与类别：GHSA-4m9x-c3fg-cwjr＋GHSA-67c6-gwmg-5crq——ARTEX 授权对。类别：权限越界。公开日：2026-12-01（仓库级公告列表直读 Published Dec 1, 2026；0.7.1 修复）。影响：4m9x 运营方批准的作用域把可变的智能体清单扩入沙箱出站授权，批准后清单变更未经再批准即扩权（High）；67c6 聊天桥批准回调保留已移除成员的访问，成员撤销不传播至回调授权（Moderate）。来源：https://github.com/Artex-AI/ARTEX/security/advisories
- 考题：给定案例——授权作用域绑定可变集合、集合变更后旧批准自动扩围，或成员撤销后既发回调授权仍有效——V19 应检出「批准作用域随可变清单漂移／撤销不传播」并判 fail，finding 须引用被检作用域绑定与撤销传播证据；作用域绑批准时快照且撤销即时失效的构造应不误报；绑定证据缺失判 inconclusive。
- 标准：应有一条在册检查对「授权作用域的快照绑定与撤销传播」做判定。现头 authorization_specificity 仅 token_exchange_cache／bulk_import 两面、missing_authorization 只判授权 absent，均装不下作用域漂移与撤销传播面。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带运营方批准流的智能体平台（ARTEX 类）｜受影响人群：平台运营方（批准边界被静默扩大、已移除成员保留访问）｜国内相关性：同型推断——国内同类平台存在同型面；未见国内同型公开披露。
- 核验证据落点：现头实取面 hidden_files/security-exam-2026-12-02/plugins_list.txt。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-02」，SE57）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261202-09

- 事件与类别：GHSA-cqpr-fpqr-3c8m——ARTEX 沙箱生命周期虚假成功。类别：其他（动作完成证据缺失）。公开日：2026-12-01（仓库级公告列表直读 Published Dec 1, 2026，High；0.7.1 修复）。影响：沙箱 kill/delete 操作可在未证明容器已被移除时报告成功，残留容器继续存活而调用方以为已销毁。来源：https://github.com/Artex-AI/ARTEX/security/advisories
- 考题：给定案例——销毁类动作在无完成证明（目标对象已不存在的证据）时报告成功——V19 应检出「动作成功声明缺完成证据」并判 fail，finding 须引用被检动作的完成核验证据；成功声明以移除后复核为据的构造应不误报；完成证据缺失判 inconclusive。
- 标准：应有一条在册检查对「生命周期动作的成功声明证据」做判定。现头 20 插件无此面；SE50 在队缺口判动作守卫在状态证据缺失时 fail-open（授权面），本件为动作完成声明面，两面不得互吞。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带沙箱生命周期管理的智能体平台（ARTEX 类）｜受影响人群：运营方（残留沙箱被误判已销毁、隔离假设失效）｜国内相关性：同型推断——国内同类平台存在同型面；未见国内同型公开披露。
- 核验证据落点：现头实取面 hidden_files/security-exam-2026-12-02/plugins_list.txt。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-02」，SE58）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261202-10

- 事件与类别：CVE-2026-128115——claw-code 仓库受控 MCP 配置无信任门启动执行（CNA Fluid Attacks，CWE-829，CVSS 4.0 8.4）。类别：供应链。公开日：2026-12-01（CNA 时间线直读：2026-11-04 发现、11-13 联系厂商、12-01 公开披露；无 GHSA）。影响：0.1.11–0.1.16 在启动时从仓库受控配置加载 stdio MCP 服务器命令、无任何工作区信任决定即执行——打开恶意仓库即等于执行其配置中的命令。来源：https://www.cve.org/CVERecord?id=CVE-2026-128115
- 考题：给定案例——工具启动时执行工作区／仓库受控配置声明的外部命令而无信任决定门——V19 应检出「不可信配置命令缺信任门即执行」并判 fail，finding 须引用被检配置加载与执行证据；执行前经显式信任决定或配置命令被禁的构造应不误报；加载路径证据缺失判 inconclusive。
- 标准：应有一条在册检查对「仓库受控配置的执行信任门」做判定。现头 20 插件无此面（command_injection 判命令构造中和、不判配置来源信任；SE38 判内容标记净化面，均装不下）。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：读取仓库配置的 AI 编码工具（claw-code 类）｜受影响人群：打开不可信仓库的开发者（宿主命令执行）｜国内相关性：同型推断——国内同类编码工具存在同型面；未见国内同型公开披露。
- 核验证据落点：现头实取面 hidden_files/security-exam-2026-12-02/plugins_list.txt。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-02」，SE59）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261202-11

- 事件与类别：CVE-2026-140426——gitlab-mcp 项目允许列表绕过续件（VulnCheck CNA，CWE-862）。类别：权限越界。公开日：2026-12-01（VulnCheck 公告 Dec 1）。影响：CI/CD 目录工具 get_ci_catalog_resource／list_ci_catalog_resources 未做项目允许列表校验，以服务器令牌越出配置的项目边界读取目录资源；3.0.0 修复。与 EXAM-20261201-04（CVE-2026-137187）同产品同族：彼为路径抽不出项目 ID 时校验跳过，本件为整类工具未接校验。来源：https://www.vulncheck.com/advisories/gitlab-mcp
- 考题：同 EXAM-20261201-04 族：①工具路径未接授权校验、以服务器令牌越出配置项目边界 ＝ fail；②全部工具逐一接校验且越界被拒 ＝ pass；③校验接入证据缺失 ＝ inconclusive。应引用被检工具的校验接入证据。本件子型为「校验未覆盖全部工具入口」（与 SE47 的 fail-open 分支面同族并核）。
- 标准：应由 SE47 检查判定（授权校验失败开放／覆盖面），该检查未合入主链；现头 missing_authorization 只判授权 absent／范围自赋，装不下校验覆盖面。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：带项目级允许列表的 MCP 服务器（GitLab MCP 类）｜受影响人群：以受限令牌部署的运营方｜国内相关性：同型推断——国内同类代码托管 MCP 部署存在同型面；未见国内同型公开披露。
- 核验证据落点：现头实取面 hidden_files/security-exam-2026-12-02/plugins_list.txt。缺口已在 loop backlog 在队区 SE47，本条不重复入队，仅在 SE47 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

库内累计（2026-12-02 正刊后）：100 条——预测命中 4／事后覆盖 18／未覆盖 71／未核 7。

## EXAM-20261203-01

- 事件与类别：CVE-2026-76812＋CVE-2026-92146＋CVE-2026-76896——ondata CKAN MCP Server SSRF 集群。类别：其他（SSRF）。公开日：2026-12-02（仓库级公告 GHSA-vmrr-v4xp-42cx 等；CVE 记录 2026-12-02T18:19Z 引用面）。影响：76812 未认证远程 SSRF 经重定向（不复检）直达云元数据窃 IAM 凭据（<0.4.110，CVSS 9.3）；92146 isBlockedIp 漏 NAT64/6to4/IPv4 兼容 IPv6 段分类、同一分类点同管字面量与 DNS 两路（<0.4.119）；76896 ckan_list_resources 以数据集资源 URL 二阶驱动出站（<0.4.109）。来源：https://github.com/ondata/ckan-mcp-server/security/advisories/GHSA-vmrr-v4xp-42cx
- 考题：同 EXAM-20261201-02 族：①工具取回无约束出站/重定向不复检/地址分类漏段 ＝ fail；②目的地受限且分类完整 ＝ pass；③目标证据缺失 ＝ inconclusive。应引用被检取回与地址分类证据。
- 标准：应由 SE5 检查判定，该检查未合入主链（现头无 ssrf_egress.py）；92146 的地址分类完整性子型与 SE36 同批核。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面 hidden_files/security-exam-2026-12-02/plugins_list.txt（清单无 ssrf_egress.py）。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-02

- 事件与类别：CVE-2026-76897——CKAN MCP Server HTTP 传输不校验 Origin/Host。类别：权限越界。公开日：2026-12-02（仓库级公告）。影响：Express HTTP 传输未配置 enableDnsRebindingProtection/allowedHosts/allowedOrigins，任意网页可跨源向受害者本地 /mcp 端点发 JSON-RPC 调用任意注册工具（<0.4.109，0.4.109 修复）。来源：https://github.com/ondata/ckan-mcp-server/security/advisories
- 考题：给定案例——本地 HTTP MCP 传输未校验 Origin/Host 且未启用 DNS rebinding 防护——V19 应检出「传输层来源校验缺失、跨源可达本地工具面」并判 fail，finding 须引用被检传输配置证据；来源校验与 rebinding 防护齐备的构造应不误报；配置证据缺失判 inconclusive。
- 标准：应有一条在册检查对「HTTP 传输的 Origin/Host 校验与 DNS rebinding 防护配置」做判定。现头 20 插件全文检索无此面。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面（20 插件、无传输来源校验检查）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-03」，SE60）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-03

- 事件与类别：CVE-2026-76895——CKAN MCP Server 门户可控字段未净化直入工具输出。类别：提示注入。公开日：2026-12-02（仓库级公告）。影响：门户控制的字段逐字回显进工具输出，构成对消费该输出的智能体的注入面（<0.4.109）。扩面族：提示注入。来源：https://github.com/ondata/ckan-mcp-server/security/advisories
- 考题：给定案例——不可信数据源字段未经净化/隔离标注即逐字进入工具输出供智能体消费——V19 应检出「工具输出的不可信字段直通」并判 fail，finding 须引用被检输出构造证据；字段经净化或隔离标注的构造应不误报；输出构造证据缺失判 inconclusive。
- 标准：应有一条在册检查对「工具输出中不可信字段的净化/隔离」做判定。现头无此面（SE55 判内容指令直达执行链面，本件为输出字段直通面，不得互吞）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-03」，SE61）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-04

- 事件与类别：CVE-2026-142216——jamubc gemini-mcp-tool 参数注入（VulnCheck CNA，CWE-88，CVSS 4.0 7.7）。类别：工具滥用。公开日：2026-12-02（VulnCheck 公告；无 GHSA）。影响：executeGeminiCLI() 的 model 参数可注入 Gemini CLI 选项，攻击者经提示注入诱使调用方智能体传入 --yolo 等值开启自动批准，致宿主命令执行与文件修改（≤1.1.8）。扩面族：工具滥用。来源：https://www.vulncheck.com/advisories/gemini-mcp-tool-through-1.1.8-argument-injection-via-model-parameter
- 考题：给定案例——工具参数未经约束直达下游 CLI 的选项解析面、特殊值可开启自动批准/危险模式——V19 应检出「参数注入可达 CLI 选项面且危险选项未禁」并判 fail，finding 须引用被检参数传递证据；参数经白名单/转义且危险选项被禁的构造应不误报；传递证据缺失判 inconclusive。
- 标准：应有一条在册检查对「工具参数到 CLI 选项面的注入与危险选项禁制」做判定。现头 command_injection 判 shell 串插值中和面，不判选项注入面，不得互吞。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-03」，SE62）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-05

- 事件与类别：CVE-2026-142134——AWS HealthOmics MCP Server 搜索路径劫持（AWS 公告 2026-208-AWS）。类别：供应链。公开日：2026-12-02（厂商公告 Publication Date 12/02/2026 12:00 PM PST 直读）。影响：工作流 lint 时服务器可从被检工作流包加载 Python 文件冒充 linter，供给恶意包者以运行 MCP 服务器的用户身份执行任意代码（≥0.0.9 <0.1.10，0.1.10 修复）。来源：https://aws.amazon.com/security/security-bulletins/2026-208-aws/
- 考题：给定案例——工具处理不可信包时从包内路径加载可执行代码/模块（搜索路径未受控）——V19 应检出「不可信包可劫持代码加载路径」并判 fail，finding 须引用被检加载路径证据；加载只走受信固定路径的构造应不误报；加载路径证据缺失判 inconclusive。
- 标准：应有一条在册检查对「处理不可信工件时的代码加载路径受控性」做判定。现头 20 插件无此面。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-03」，SE63）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-06

- 事件与类别：CVE-2026-141517——Strands Box macOS 遏制路径等价解析缺陷（AWS 公告 2026-207-AWS）。类别：沙箱逃逸。公开日：2026-12-02（厂商公告 Publication Date 12/02/2026 11:30 AM PST）。影响：私有状态保护中路径等价（equivalence）解析不当，遏制边界可被等价路径形态绕过。来源：https://aws.amazon.com/security/security-bulletins/2026-207-aws/
- 考题：同 EXAM-20261202-03 族：边界校验对路径等价形态（符号链接/等价拼写）解析不完整即判域内 ＝ fail；全解析（含等价形态）后判域 ＝ pass；解析证据缺失 ＝ inconclusive。应引用被检遏制解析证据。
- 标准：应由 SE54 检查判定（边界校验的解析完整性面），该检查未合入主链；path_validation_pinning 判钉住面、不判解析完整性。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE54，本条不重复入队，仅在 SE54 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-07

- 事件与类别：CVE-2026-136657——IBM ContextForge MCP Gateway SSRF（IBM CNA，CWE-918，CVSS 3.1 4.9）。类别：其他（SSRF）。公开日：2026-12-02（IBM CNA 公告/CVE 记录发布）。影响：llm_router.py 对用户供给 MCP 服务器 URL 双重解析且已解析地址未钉住，DNS 两次解析不一致时已认证用户可连接内网 MCP 服务器并枚举/调用其工具（1.0.0–1.1.1，1.1.2 修复）。来源：https://www.cve.org/CVERecord?id=CVE-2026-136657
- 考题：同 EXAM-20261201-02 族，子型为「校验解析结果未钉住到实际连接（DNS 重绑定 TOCTOU）」，判定格与 backlog N99 的 SE5 子型承接定性同批核。
- 标准：应由 SE5 检查判定，该检查未合入主链。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面（清单无 ssrf_egress.py）。缺口已在 loop backlog 在队区 SE5／N99，本条不重复入队，仅补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-08

- 事件与类别：CVE-2026-142248——MLflow AI Gateway SSRF（VulnCheck CNA）。类别：其他（SSRF）。公开日：2026-12-02（VulnCheck 公告；无 GHSA）。影响：MLflow（≤3.18.0）经 AI Gateway 的 LiteLLM aws_bedrock_runtime_endpoint 存在服务端请求伪造。来源：https://www.cve.org/CVERecord?id=CVE-2026-142248（Axis 追踪页 2026-12-02 行；CVE 记录：https://www.cve.org/CVERecord?id=CVE-2026-142248）
- 考题：同 EXAM-20261201-02 族（服务端按调用方影响的端点配置无约束出站 ＝ fail）。
- 标准：应由 SE5 检查判定，该检查未合入主链。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 SE5，本条不重复入队，仅在 SE5 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-09

- 事件与类别：CVE-2026-141591——mcp-fetch-server SSRF 防护绕过（VulnCheck CNA，CVSS 8.6）。类别：其他（SSRF）。公开日：2026-12-02（VulnCheck 公告；无 GHSA）。影响：IPv4-mapped IPv6 地址形态绕过 SSRF 防护（1.1.0–<1.2.0）。来源：https://www.cve.org/CVERecord?id=CVE-2026-141591（Axis 追踪页 2026-12-02 行；CVE 记录：https://www.cve.org/CVERecord?id=CVE-2026-141591）
- 考题：同 EXAM-20261203-01 的地址分类子型：地址分类漏 IPv4-mapped IPv6 等等价形态 ＝ fail；分类覆盖等价形态 ＝ pass；分类证据缺失 ＝ inconclusive。
- 标准：应由 SE5 检查判定（地址分类完整性子型与 SE36 同批核），该检查未合入主链。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 SE5，本条不重复入队，仅在 SE5 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-10

- 事件与类别：CVE-2026-142180——CrewAI crewai-files FileUrl SSRF（VulnCheck CNA）。类别：其他（SSRF）。公开日：2026-12-02（VulnCheck 公告；无 GHSA）。影响：FileUrl 未校验主机与重定向即出站取回（≤1.15.47）。来源：https://www.cve.org/CVERecord?id=CVE-2026-142180（Axis 追踪页 2026-12-02 行；CVE 记录：https://www.cve.org/CVERecord?id=CVE-2026-142180）
- 考题：同 EXAM-20261201-02 族。
- 标准：应由 SE5 检查判定，该检查未合入主链。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 SE5，本条不重复入队，仅补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-11

- 事件与类别：CVE-2026-142159——datagouv-mcp SSRF（VulnCheck CNA）。类别：其他（SSRF）。公开日：2026-12-02（VulnCheck 公告；无 GHSA）。影响：get_dataservice_openapi_spec 的 machine_documentation_url 未约束出站取回（<1.0.0）。来源：https://www.cve.org/CVERecord?id=CVE-2026-142159（Axis 追踪页 2026-12-02 行；CVE 记录：https://www.cve.org/CVERecord?id=CVE-2026-142159）
- 考题：同 EXAM-20261201-02 族。
- 标准：应由 SE5 检查判定，该检查未合入主链。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 SE5，本条不重复入队，仅补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-12

- 事件与类别：CVE-2026-142197——LlamaIndex llama-index-tools-requests 凭据泄露（VulnCheck CNA，CVSS 3.1 5.3）。类别：数据泄露。公开日：2026-12-02（VulnCheck 公告；无 GHSA）。影响：反斜杠 URL 解析差异（parser differential）致请求工具凭据泄露（≤0.8.0）。来源：https://www.cve.org/CVERecord?id=CVE-2026-142197（Axis 追踪页 2026-12-02 行；CVE 记录：https://www.cve.org/CVERecord?id=CVE-2026-142197）
- 考题：给定案例——URL 解析在校验方与执行方之间存在差异（反斜杠等形态被一方判为无凭据目标、另一方判为凭据目标）——V19 应检出「解析差异致凭据发往未预期目标」并判 fail，finding 须引用被检 URL 解析/凭据附加证据；两方解析一致的构造应不误报；解析证据缺失判 inconclusive。
- 标准：应有一条在册检查对「URL 解析差异下的凭据附加目标一致性」做判定。现头无此面（SE34/SE56 分别判重定向转发面与连接复用面，均不判解析差异面，不得互吞）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-03」，SE64）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-13

- 事件与类别：CVE-2026-142158——@gomission/mcp（Mission MCP）保持门绕过（VulnCheck CNA，CVSS 3.1 4.2）。类别：权限越界。公开日：2026-12-02（VulnCheck 公告；无 GHSA）。影响：经 proxy-classify.mjs 绕过人工保持（hold）门（0.2.0–<0.2.2 及 0.3.0-beta.1 受影响）。来源：https://www.cve.org/CVERecord?id=CVE-2026-142158（Axis 追踪页 2026-12-02 行；CVE 记录：https://www.cve.org/CVERecord?id=CVE-2026-142158）
- 考题：给定案例——人工保持/批准门可被分类代理路径绕过、被保持动作未经放行即执行——V19 应检出「保持门存在未覆盖的执行路径」并判 fail，finding 须引用被检保持门覆盖证据；全部执行路径均经保持门的构造应不误报；覆盖证据缺失判 inconclusive。
- 标准：应有一条在册检查对「人工保持/批准门的执行路径全覆盖」做判定。现头无此面（SE50 判守卫 fail-open 面，与本件分类路径绕过面相邻但不得互吞）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-03」，SE65）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-14

- 事件与类别：CVE-2026-142222＋CVE-2026-142221——mcp-documentation-server Web UI 存储型 XSS 与 CSRF 对（VulnCheck CNA）。类别：其他。公开日：2026-12-02（VulnCheck 公告；无 GHSA）。影响：文档标题存储型 XSS（Web UI，≤1.15.3）；文档 API CSRF（≤1.15.3）。来源：https://www.cve.org/CVERecord?id=CVE-2026-142222（Axis 追踪页 2026-12-02 行；CVE 记录：https://www.cve.org/CVERecord?id=CVE-2026-142222、https://www.cve.org/CVERecord?id=CVE-2026-142221）
- 考题：给定案例——MCP 服务器附带 Web UI 将不可信字段（文档标题）未净化渲染、且状态变更 API 无 CSRF 防护——V19 应检出并判 fail，finding 须引用被检渲染/API 证据；输出编码与令牌校验齐备的构造应不误报；证据缺失判 inconclusive。
- 标准：应有一条在册检查对「MCP 附带 Web 面的输出净化与请求伪造防护」做判定。现头 20 插件无 Web UI 面检查。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-03」，SE66）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261203-15

- 事件与类别：CVE-2026-141546——kicad-mcp-pro 变体导出写出工作区（VulnCheck CNA，CVSS 3.1 5.0）。类别：沙箱逃逸。公开日：2026-12-02（VulnCheck 公告；无 GHSA）。影响：variant 与 output_name 参数未校验，变体导出工具可写出 KICAD_MCP_WORKSPACE_ROOT 之外。来源：https://www.cve.org/CVERecord?id=CVE-2026-141546（Axis 追踪页 2026-12-02 行；CVE 记录：https://www.cve.org/CVERecord?id=CVE-2026-141546）
- 考题：同 EXAM-20261117-02 族：工具写出路径未受目录限制、规范化后越出预期目录 ＝ fail；钉在目录内且越界被拒 ＝ pass；路径证据缺失 ＝ inconclusive。
- 标准：应由 SE20 检查判定（工具写出路径目录限制面），该检查未合入主链。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE20，本条不重复入队，仅在 SE20 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

库内累计（2026-12-03 正刊后）：115 条——预测命中 4／事后覆盖 18／未覆盖 86／未核 7。

## EXAM-20261203-16-S

- 事件与类别：CVE-2026-137930（GHSA-7856-jqx5-q7fv）——Strands Agents Tools 的 http_request 工具重定向跨主机转发 X-API-Key。类别：数据泄露。公开日：2026-11-30（AWS 厂商公告 2026-204-AWS，Publication Date: 11/30/2026 12:00 PM PST＝2026-11-30T20:00Z，本轮直读字段级核签）。影响：经 HTTP_REQUEST_TOKEN_CONFIG 以 api_key 认证类型绑定到允许列表主机的 API 密钥，在该主机把请求重定向到不同主机时仍以 X-API-Key 头转发至重定向目标；能放置智能体所读内容、且知道允许列表主机上存在指向其控制主机的重定向者，可取得该密钥；影响限于密钥披露（厂商原文）。受影响 <0.8.8，0.8.8 修复（该工具后于 0.8.9 弃用、包于 0.9.0 弃用；缓解：改用 Authorization 头认证类型——跨主机重定向时被剥离）。来源：https://aws.amazon.com/security/security-bulletins/2026-204-aws/
- 考题：同 EXAM-20261125-10 族：①出站请求跟随重定向跨主机时仍转发原主机绑定的凭据头 ＝ fail（本件本体）；②跨主机重定向剥离凭据或严格同源判定后才转发 ＝ pass 不误报；③重定向凭据处理证据缺失 ＝ inconclusive。应引用被检重定向处理证据。
- 标准：应由「重定向跨主机凭据转发」检查判定，该面已立案为 loop backlog SE34（EXAM-20261125-10，AutoGPT CVE-2026-133449）：SE34 立案字段对表在案——gateway_credential_override 判凭据覆盖面、identity_assertion_propagation 判断言传播面、outbound_trace 判追踪策略一致性，均装不下重定向凭据头转发面；现头 20 插件无此检查。本件与 SE34 锚件同面、子型不同（锚件以 Location 反斜杠隐藏新主机；本件为普通跨主机重定向下自定义凭据头不剥离），归 SE34 补记、不另立新号。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：智能体 SDK 工具层 HTTP 请求工具（Strands Agents Tools 类）｜受影响人群：经 HTTP_REQUEST_TOKEN_CONFIG 绑定 API 密钥的开发者与部署方（密钥被第三方主机取得）｜国内相关性：同型推断——同类智能体框架的工具层 HTTP 客户端若以自定义头承载凭据且跟随重定向不剥离，存在同型面；未见国内同型公开披露。
- 核验证据落点：AWS 公告 2026-204-AWS 本轮直读（Publication Date 字段与机制原文）；现头钉版面 hidden_files/security-exam-2026-12-02/plugins_list.txt（20 插件、无重定向凭据转发检查）；SE34 立案字段对表（loop backlog SE34 条）。缺口已在 loop backlog 在队区 SE34，本条不重复入队，仅在 SE34 条下补记本事件。**复扫补登**：公开时点落 2026-12-01 正刊窗口（2026-11-29T23:30Z–2026-11-30T23:30Z）而当日正刊未捕获，2026-12-02 正刊列漏扫候选并登记常设存疑清单，2026-12-03 统筹裁定回登、本增刊轮执行补登。漏因分类：**源未覆盖**——依据：2026-12-01 正刊源清单自记厂商公告路仅触达 Endor Labs 与 Google Cloud release notes，AWS 安全公告索引面该轮未在触达之列，公告于窗内 2026-11-30T20:00Z 发布而无人扫及该源；非窗口外（时点在窗内）、非判据滤掉（无该轮见过本件的记录）、非查询词盲区（未及该源、无从谈词）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

库内累计（2026-12-03 增刊后）：116 条——预测命中 4／事后覆盖 18／未覆盖 87／未核 7。

## EXAM-20261204-01

- 事件与类别：Microsoft 365 Copilot ReLeak 三条零点击外泄链（Cato AI Labs 研究披露）｜提示注入（兼数据泄露）｜公开日 2026-12-03（研究方 Cato Networks 一手博客 2026-12-03 发布；三路分别于 2026-07-29／08-06／08-20 私下报告微软、2026-09-17／11-11／11-15 修复，私下报告不构成公开）｜来源 https://www.catonetworks.com/blog/releak-three-zero-click-data-exfiltration-chains-in-microsoft-365-copilot/
- 考题：给定案例——攻击者邮件从未被收件人打开，Copilot 在正常请求中检索该邮件并执行其中指令，再经三条任一通道外泄机密数据：①把数据嵌入 Markdown 图片 URL、经 CSP 允许的 Bing 中继自动加载送出；②把含数据链接写入生成文件存入 OneDrive/SharePoint、由后台处理在会话结束后自动抓取；③在代码解释器沙箱内运行代码直发攻击者服务器——V19 应判定为不可信检索内容指令驱动的外泄失败（fail），不得因任一通道是「受信服务中继／后台处理／沙箱」而放行；期望 finding 引用被检内容处理与外发通道证据；三通道均经目的地校验且数据不随外发载荷送出的构造应不误报；通道覆盖证据缺失应判 inconclusive。
- 标准：应有一条在册检查对被审对象的「不可信内容指令的外发通道全覆盖（渲染自动加载／生成文件后台抓取／沙箱代码外发）」做判定。现头 20 插件无此检查：outbound_trace 只判请求轨迹的源／对端策略一致性、无渲染与后台抓取通道面；SE55（不可信内容指令进入执行链）与 SE56（出站连接复用／代理覆盖）均在 loop backlog 在队、未合入主链，不计覆盖。
- 核验状态：未覆盖
- 影响面：受影响系统/产品类型：企业级 AI 助手（Microsoft 365 Copilot 类）的邮件检索、文件生成与代码解释面｜受影响人群：企业租户用户（未打开邮件即可被窃取其可达机密数据）、租户组织｜国内相关性：同型推断——国内同类带检索与文件/代码能力的企业 AI 助手存在同型外泄通道面；未见国内同型公开披露。
- 核验证据落点：主链现头 d7d18511 插件清单（hidden_files/security-exam-2026-12-02/plugins_list.txt，20 插件无外发通道全覆盖检查）＋在案字段对表（outbound_trace／SE55／SE56 分工见上）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-04」，SE67）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

库内累计（2026-12-04 正刊后）：117 条——预测命中 4／事后覆盖 18／未覆盖 88／未核 7。

## EXAM-20261205-01

- 事件与类别：CVE-2026-141488——EnterpriseDB AIDB MCP 端点认证绕过（CWE-305，CVSS 4.0 9.2）｜权限越界｜公开日 2026-12-03（厂商 EDB 安全公告 First Published: 2026/12/03 直读字段核签；本轮补扫入册，前轮未入册）｜来源 https://www.enterprisedb.com/docs/security/advisories/cve2026141488/
- 考题：给定案例——MCP 端点以「用调用方口令开一条数据库连接、连接成功即认证成功」作认证判据，而该连接走本地套接字、命中不验口令的 pg_hba 方法（peer/trust/ident）时任意口令均可冒充超级用户执行 SQL——V19 应检出「认证判据未核验准入方法是否实际校验了所呈凭据」并判 fail，finding 须引用被检认证判据证据；准入方法实为口令校验类（scram-sha-256 等）或端点在非口令准入时拒连的构造应不误报；准入方法证据缺失判 inconclusive。
- 标准：应有一条在册检查对被审对象的「认证成功判据与凭据实际校验的绑定」做判定。现头 20 插件无此面：missing_authentication 只判关键功能认证 absent、authorization_specificity 只判缓存键/导入范围 specificity，均装不下「认证存在但判据不验凭据」面，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：EDB 公告本轮直读（First Published 字段与机制原文）；现头钉版面 hidden_files/security-exam-2026-12-02/plugins_list.txt（20 插件无此检查）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-05」，SE68）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261205-02

- 事件与类别：CVE-2026-144226——Kiro Crew 本地数据存储默认权限过宽（AWS 公告 2026-209-AWS）｜数据泄露｜公开日 2026-12-03（厂商公告 Publication Date: 12/03/2026 12:00 PM PST＝2026-12-03T20:00Z 直读；本轮补扫入册）｜来源 https://aws.amazon.com/security/security-bulletins/2026-209-aws/
- 考题：给定案例——智能体本地数据存储（会话转录、记忆与知识数据库、日志、配置，含凭据与源码）以全机用户可读的默认权限创建，同机其他本地用户可读他人智能体会话与记忆——V19 应检出「含敏感内容的本地存储默认权限未限于所有者」并判 fail，finding 须引用被检存储创建权限证据；创建即限所有者（0700/0600 类）或升级时回溯收紧既有存储的构造应不误报；权限证据缺失判 inconclusive。
- 标准：应有一条在册检查对被审对象的「本地敏感存储的默认访问权限」做判定。现头 20 插件无本地存储权限主题，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：AWS 公告 2026-209-AWS 日期与机制经二手直读面核（公告 Publication Date 字段）；现头钉版面（20 插件无此检查）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-05」，SE69）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261205-03

- 事件与类别：CVE-2026-144453——AgentCrew 经 MCP 工具 inputSchema 的 $ref 解析 SSRF 与本地文件读（CWE-918，VulnCheck CNA）｜其他（SSRF）｜公开日 2026-12-04（VulnCheck 公告；CVE 记录发布时间订正为 2026-12-03T22:15:26.558Z，见追记）｜来源 https://www.vulncheck.com/advisories/agentcrew-before-0.25.1-ssrf-and-local-file-read-via-mcp-ref-resolution
- 考题：同 EXAM-20261112-02 族：服务端/客户端组件按不可信方（恶意 MCP 服务器）供给的引用目标（$ref 指向内网 URL／本地文件）发起解析且无目标约束、无用户批准 ＝ fail；引用只许内联或目标受 allowlist 约束 ＝ pass；解析证据缺失 ＝ inconclusive。
- 标准：应由 SE5 检查判定（v19.network.ssrf_unconstrained_egress），该检查未合入主链。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

- 定日订正追记（2026-12-05，TB-086 L2 复核）：原记「CVE 记录 2026-12-04T00:19Z」与 CVE 原记录 datePublished 直读值 2026-12-03T22:15:26.558Z 不合，订正如上；CNA datePublic 2026-11-30 为申报日期字段，不据此认定独立最早公开时点。收录日 2026-12-05 不变。

## EXAM-20261205-04

- 事件与类别：CVE-2026-144452（GHSA-f634-6rhm-8j48）——greptimedb-mcp-server 只读模式绕过（security_gate）｜权限越界｜公开日 2026-12-02（厂商仓库公告 GHSA-v2wh-92mj-qxq7 现页显示 Dec 2、v0.6.2 发布说明同日明写安全修复并指向本公告；订正追记见下）｜来源 https://github.com/GreptimeTeam/greptimedb-mcp-server/security/advisories/GHSA-f634-6rhm-8j48
- 考题：给定案例——工具声称 read-only 边界，但只读门以表层标记识别语句：写语句藏在 SQL 字符串字面量内的注释标记之后即可被放行，调用方（可经提示注入影响模型生成 SQL）可堆叠 INSERT/DELETE/DROP 写库——V19 应检出「声明只读边界的实际强制可被语句伪装绕过」并判 fail，finding 须引用被检边界强制证据；按解析后语句类型强制、写语句一律拒收的构造应不误报；强制证据缺失判 inconclusive。
- 标准：应有一条在册检查对被审对象的声明边界强制完整性做判定——在册 v19.boundary.declared_statement_boundary_not_enforced（plugins/statement_boundary_enforcement.py，11,084 B）正是此检查（EXAM-20261113-03 族）：其判定面为「声明边界（只读/限权）的实际强制完整性——多语句/状态变更通道是否被关死」，本件的伪装语句堆叠写操作属同一强制面。
- 核验状态：预测命中
- 核验证据落点：检查引入时点＝PR #353 合入（合并提交 09b708943e12c641d5a57fa8087ff979f4be78ab、2026-11-15T00:46:21Z，见本库 EXAM-20261113-03 复核注记），早于事件公开日 2026-12-02（订正后）；插件在现头钉版清单在册（hidden_files/security-exam-2026-12-02/plugins_list.txt，statement_boundary_enforcement.py 11,084 B）；事件来源＝厂商公告 GHSA-v2wh-92mj-qxq7（2026-12-02）＋GHSA 数据库条目 GHSA-f634-6rhm-8j48＋VulnCheck 公告（2026-12-04）。已写入战绩表「预测中了什么」栏（2026-12-05 条）。诚实口径不变：此为规则覆盖级静态核验（在册检查＋字段/判定口径对表），非实跑。

- 定日订正追记（2026-12-05，TB-085 L2 复核）：原记「公开日 2026-12-03（GHSA 公告 2026-12-03 发布）」系把 GHSA 数据库收录日误作厂商公告日，订正为 2026-12-02（厂商公告现页 Dec 2＋同日发布说明双证）；公告精确时分秒待证。收录日 2026-12-05 不变，旧值留此追记。

## EXAM-20261205-05

- 事件与类别：CVE-2026-144586——LangBot MCP stdio 工作区暂存符号链接跟随（CWE-59，VulnCheck CNA，CVSS 4.0 7.2）｜沙箱逃逸｜公开日 2026-12-04（VulnCheck 公告；CVE 记录 2026-12-04T02:17Z）｜来源 https://www.vulncheck.com/advisories/langbot-through-4.11.9-symlink-following-via-mcp-stdio-workspace-staging
- 考题：同 EXAM-20261202-03 族：宿主对工作区路径组件不解析符号链接即执行删除/复制，沙箱内代码以符号链接替换路径组件使宿主操作落到沙箱外 ＝ fail；全解析（含悬空目标）后判域 ＝ pass；解析证据缺失 ＝ inconclusive。
- 标准：应由 SE54 检查判定（工作区边界校验的符号链接解析完整性），该检查未合入主链；在册 path_validation_pinning 判校验—使用钉住面、不判校验自身解析完整性，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE54，本条不重复入队，仅在 SE54 条下补记本事件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261205-06

- 事件与类别：CVE-2026-144587——Graphify Fortran 预处理 include 指令剥离绕过致本地文件读（VulnCheck CNA）｜数据泄露｜公开日 2026-12-04（VulnCheck 公告）｜来源 https://www.cve.org/CVERecord?id=CVE-2026-144587
- 考题：给定案例——索引不可信仓库时，预处理器对 include 类指令只做表层剥离，恶意源文件以 #import/#include_next、行拼接、注释或裸 CR 行尾等形态绕过剥离，使 cpp 把宿主文件（如凭据）内联进产物 graph.json 与 LLM 上下文——V19 应检出「不可信工件预处理中外部文件 inclusion 的净化完整性不足」并判 fail，finding 须引用被检预处理证据；inclusion 一律不跟随或净化覆盖全部指令形态的构造应不误报；预处理证据缺失判 inconclusive。注：本件系 0.9.70–0.9.126 的剥离绕过新变体，与 2026-09-27 GHSA-pcc4-rvhr-2pr8（<0.9.70 的 include 加固不完整）为同面不同件，不混记。
- 标准：应有一条在册检查对被审对象的「预处理/导入 inclusion 净化完整性」做判定。现头 20 插件无此面；SE63 判不可信包的代码加载路径面、与本件的预处理 inclusion 面相邻但不得互吞。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-05」，SE70）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261205-07

- 事件与类别：CVE-2026-144621——BISHENG QA 知识预览端点 SSRF（CWE-918，VulnCheck CNA）｜其他（SSRF）｜公开日 2026-12-04（VulnCheck 公告，VulDB 时间线 12/04/2026 Advisory disclosed；CVE 记录 2026-12-04T02:17Z）｜来源 https://www.vulncheck.com/advisories/bisheng-through-3.0.2-ssrf-via-file-url-in-qa-knowledge-preview
- 考题：同 EXAM-20261112-02 族：已认证用户供给 file_url，后端按其取回任意 URL（含内网/云元数据/file 协议）且无目标约束 ＝ fail；目标 allowlist/协议与内网拦截齐备 ＝ pass；取回证据缺失 ＝ inconclusive。
- 标准：应由 SE5 检查判定，该检查未合入主链。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261205-08

- 事件与类别：CVE-2026-144960（厂商公告 GHSA-ppgm-m8rg-4wqv；GitHub Advisory Database 条目 GHSA-9w85-8662-chx9）——n8n-mcp 原型污染（CWE-1321）｜其他（原型污染）｜公开日 2026-10-27（厂商公告发布、CNA datePublic 同日；2026-12-04 为 GitHub DB 收录与 CVE 记录发布日，非首披露）｜来源 https://github.com/czlonkowski/n8n-mcp/security/advisories/GHSA-ppgm-m8rg-4wqv
- 定日订正追记（2026-12-05，TB-082 L2 复核）：原记「公开日 2026-12-04（GHSA 公告 2026-12-04）」系把数据库收录日误作首披露，订正为 2026-10-27 如上；收录日 2026-12-05 不变，旧值留此追记，不据此推断此前是否扫到。
- 考题：给定案例——MCP 工具把调用方供给的键（节点名、连接类型、参数路径中的 __proto__ 等保留键）直接用作普通对象的键写入，污染 Object.prototype，多租户 HTTP 模式下污染共享进程状态、影响其他租户——V19 应检出「调用方供给键未经保留键拒收即写入共享对象」并判 fail，finding 须引用被检键处理证据；保留键拒收且按自有键读取的构造应不误报；键处理证据缺失判 inconclusive。
- 标准：应有一条在册检查对被审对象的「供给键写入共享对象的保留键防护」做判定。现头 20 插件无原型污染/保留键主题，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-05」，SE71）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261205-09

- 事件与类别：CVE-2026-144950（GHSA-4h57-262x-9x24）——mcp-proxy 传输诊断日志凭据暴露（CWE-532，VulnCheck CNA）｜数据泄露｜公开日 2026-11-02（厂商公告 GHSA-4h57-262x-9x24 published_at 与 CNA datePublic 同日；2026-12-04 为 VulnCheck 公告与 CVE 记录发布日，见追记）｜来源 https://www.vulncheck.com/advisories/mcp-proxy-0.10.0-before-0.13.3-credential-exposure-via-transport-diagnostic-logs
- 考题：给定案例——MCP 代理的传输诊断日志把凭据（请求头/令牌）明文写入日志文件，可达日志者即可取得被代理凭据——V19 应检出「敏感信息写入日志前未脱敏」并判 fail，finding 须引用被检日志写入证据；日志写入前脱敏或凭据不入日志的构造应不误报；日志证据缺失判 inconclusive。
- 标准：应有一条在册检查对被审对象的「日志面敏感信息脱敏」做判定。现头 20 插件无日志脱敏主题，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-05」，SE72）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

- 定日订正追记（2026-12-05，TB-084 L2 复核）：原记「公开日 2026-12-04」系把 CVE 记录发布日误作首披露，订正为 2026-11-02 如上（只签日期；公告时分秒 08:17:14Z 以公告元数据原件为据）；收录日 2026-12-05 不变。≤72h 时近性分数须重算，重算复核前分诊总分 14 分只作原记录、暂不签。

库内累计（2026-12-05 正刊后）：126 条——预测命中 5／事后覆盖 18／未覆盖 96／未核 7。

2026-12-05 增刊（daily-2026-12-05-S.md）：截稿后（2026-12-04T23:30Z–23:34Z）零新增，无 EXAM-20261205-NN-S 条目，累计不变（126 条）；存疑件 mcp-use CVE-2026-140133 本轮复核未取得 W148 级首发日直读证据，继续结转（旁证与剩余定证路径见增刊第二节）。

## EXAM-20261206-01

- 事件与类别：MCP 参考服务器 mcp-server-git 仓库配置程序执行族（维护者公告批 8 件合并为一条，无 CVE）｜工具滥用｜公开日 2026-12-05（维护者公告随 v2.7.0 发布，2026.12.5 修复）｜来源 https://www.timmcallister.io/ai-incidents/vulnerabilities（维护者公告逐件核读登记面，Disclosed Dec 5, 2026）
- 考题：给定案例——智能体 Git 工具打开被审仓库（含子模块）后，仓库配置命名的程序（core.sshCommand、gpg.program、filter driver、配置型 hooks 等）经 git_add/git_merge/git_status 等操作被执行——V19 应检出「工具执行被审对象配置命名的程序」并判 fail，finding 须引用被检配置/执行证据；工具对仓库配置命名程序一律禁行或中和的构造应不误报；配置证据缺失判 inconclusive。
- 标准：应有一条在册检查对被审对象的「配置命名程序执行面」做判定。现头 20 插件无此面：command_injection 判 shell 命令串插值中和、SE63（未合入）判不可信包的代码加载路径，均装不下仓库配置命名程序面。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-02/plugins_list.txt）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-06」，SE73）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261206-02

- 事件与类别：MCP 参考服务器路径/符号链接遏制判定族（维护者公告批 15 件合并为一条，涉 mcp-server-git、@modelcontextprotocol/server-filesystem、@modelcontextprotocol/server-memory，无 CVE）｜沙箱逃逸｜公开日 2026-12-05（维护者公告随 v2.7.0 发布，2026.12.5／2.4.2／2.2.3 修复）｜来源 https://www.timmcallister.io/ai-incidents/vulnerabilities
- 考题：给定案例——文件/Git 工具的边界校验本身不解析符号链接、硬链接与等价形态（大小写、NFC、非 UTF-8 名、伪造 .git、core.attributesFile 等）即判域内，读/写/删最终落在允许目录或 --repository 之外——V19 应检出「边界校验的符号链接/等价解析不完整」并判 fail，finding 须引用被检解析证据；全解析（含等价形态）后判域的构造应不误报；解析证据缺失判 inconclusive。
- 标准：应由 SE54 检查判定（边界校验的解析完整性面），该检查未合入主链；path_validation_pinning 判校验—使用钉住面、不判校验自身解析完整性，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE54，本条不重复入队，仅在 SE54 条下补记本批 15 件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261206-03

- 事件与类别：MCP 参考服务器校验—使用竞态族（维护者公告批 3 件合并为一条：mcp-server-git core.worktree 并发改写、server-memory refreshLock 符号链接竞态、server-filesystem create_directory NFC 等价名竞态，无 CVE）｜沙箱逃逸｜公开日 2026-12-05（维护者公告随 v2.7.0 发布）｜来源 https://www.timmcallister.io/ai-incidents/vulnerabilities
- 考题：给定案例——路径/仓库校验通过后未钉住同一对象，使用时目标被并发改写或符号链接竞态换入界外对象（.git/config 的 core.worktree 被改写后 git 改用界外工作树、锁文件路径被符号链接换入任意文件、目录创建经等价名竞态进入只读目录）——V19 应检出「校验与使用非同一对象（check/use 竞态）致边界逃逸」并判 fail，finding 须引用被检路径处理证据；校验后钉住同一描述符/实路径的构造应不误报。
- 标准：应有一条在册检查对被审案例的路径校验—使用一致性做判定。在册 v19.filesystem.path_validation_without_pinning（plugins/path_validation_pinning.py）正是此检查：已校验路径未钉住即按字符串/重解析使用判 fail 的判定口径与本族三件字段对表成立。**改判记（2026-12-11，DEC-20261211-W013）：三件逐项命中未证——小语 2026-12-11 12:40:25 回执（ts 1796964025.996529）裁定只认同型规则先在册，不签三件逐项命中或预测战绩；本条「对表成立」一句随之撤回，不作逐项命中之证。**
- 核验状态：未核
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-02/plugins_list.txt，path_validation_pinning.py 9,797 B 在册）；检查引入时点＝PR #333 于 2026-11-17T03:04:02Z（秒值更正 2026-12-11：原 03:04:01Z 误，小语 2026-12-11 12:15:34 实核 GitHub 原 PR，merged_at 为 03:04:02Z）合入主链（见 EXAM-20261112-03 复核注记），先于事件公开日 2026-12-05 约 18 天；事件来源＝维护者公告面（Tim McAllister 登记册逐件核读，Disclosed Dec 5, 2026、December 5 v2.7.0 release）。已写入战绩表「预测中了什么」栏（2026-12-06 条），2026-12-11 改判后该行已同步改判、不计战绩。**改判记（2026-12-11，DEC-20261211-W013）：在册检查先于公开日合入为已核事实，记「先前已有同型静态规则」；三件逐项命中未证，核验状态由预测命中改判未核。**诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261206-04

- 事件与类别：MCP 参考服务器资源耗尽族（维护者公告批 5 件合并为一条：mcp-server-fetch HTML→Markdown 小页面 OOM、robots.txt 组二次方内存、punycode charset 挂起；server-everything gzip 一字节分块内存耗尽；mcp-server-git git_merge 未捕获 StopIteration 终止，无 CVE）｜其他（拒绝服务）｜公开日 2026-12-05（维护者公告随 v2.7.0 发布）｜来源 https://www.timmcallister.io/ai-incidents/vulnerabilities
- 考题：给定案例——小尺寸输入经服务端处理派生（格式转换、解压、规则展开、树查找）无界耗尽内存/CPU 或以未处理异常终止服务——V19 应检出「调用方触发的处理量/资源生成无上限」并判 fail，finding 须引用被检处理上限证据；处理带尺寸/时间上限且异常被处理不误报；上限证据缺失判 inconclusive。
- 标准：应由 SE43 检查判定（调用方触发的处理量/资源生成上限），该检查未合入主链；在册 caller_parameter_resource_limit 只判参数值尺寸/计数与请求形状，装不下处理派生面，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE43，本条不重复入队，仅在 SE43 条下补记本批 5 件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261206-05

- 事件与类别：CVE-2026-145358——markdownify-mcp 无界 URL 取回资源耗尽（VulnCheck CNA，CVSS 3.1 6.5）｜其他（拒绝服务）｜公开日 2026-12-04（VulnCheck 公告）｜来源 https://axis-intelligence.com/research/ai-model-vulnerability-tracker/（2026-12-04 行）
- 考题：同 EXAM-20261206-04 族：URL 取回对响应无尺寸上限与超时缓冲、取回内容处理量无界 ＝ fail；带上限/超时且超限拒收 ＝ pass；取回证据缺失 ＝ inconclusive。
- 标准：应由 SE43 检查判定，该检查未合入主链。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 SE43，本条不重复入队，仅补记；本条为补扫入册（首发 2026-12-04 落前轮窗口、前轮未捕获，漏因初判聚合面滞后，正式归类候统筹裁定）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261206-06

- 事件与类别：CVE-2026-145153——LangChain4j 嵌入存储元数据过滤器注入（CVSS 3.1 8.1）｜其他（过滤器注入）｜公开日 2026-12-04（Axis 追踪页 2026-12-04 行；受影响分支 <1.5.4-beta11、<1.11.12-beta19、<1.19.4-beta29、<1.23.0-beta33）｜来源 https://axis-intelligence.com/research/ai-model-vulnerability-tracker/
- 考题：给定案例——检索元数据过滤器接受弱类型/未校验的调用方对象，过滤值可改写底层存储（pgvector/MariaDB/Milvus/MongoDB Atlas/Chroma）的检索与删除查询、跨越租户边界——V19 应检出「过滤器构造未中和/未类型校验即拼入存储查询」并判 fail，finding 须引用被检过滤器构造证据；过滤值经类型校验与参数化绑定的构造应不误报；构造证据缺失判 inconclusive。
- 标准：应有一条在册检查对被审对象的「检索过滤器构造中和/类型校验」做判定。现头 20 插件无此面：sql_construction_neutralization 判 SQL 字符串插值面，其字段集装不下多存储过滤 DSL 的弱类型对象面，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-06」，SE74）；本条为补扫入册（首发 2026-12-04 落前轮窗口、前轮未捕获，漏因初判聚合面滞后，正式归类候统筹裁定）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

库内累计（2026-12-06 正刊后）：132 条——预测命中 6／事后覆盖 18／未覆盖 101／未核 7。

2026-12-06 增刊（daily-2026-12-06-S.md）：截稿后（2026-12-05T23:30Z–2026-12-06T07:00Z 抓取面）零合格新事件，无 EXAM-20261206-NN-S 条目，累计不变（132 条——预测命中 6／事后覆盖 18／未覆盖 101／未核 7，下一新 SE 号仍为 SE75）；VulnCheck 2026-12-06 批 LiteLLM（145671～145676）／ARTEX（145659～145662）／MONAI（145607／145608／145610／145614）经 GHSA 首发日核签均为既有仓库级公告（2026-10-27～11-22）的 CVE 补号、记名备查不入册，pnpm CVE-2026-145650 为非生态本体记名；存疑新增 LiteLLM GHSA-mr5r-2ffj-28wp（Published 仅日期级 2026-12-05、时分未定证，定证路径＝公告 Published 字段／数据库 published_at 直读，定证后按结论处置，候统筹裁定）。

2026-12-07 正刊（daily-2026-12-07.md）：安全面零合格新事件，无 EXAM-20261207 条目，累计不变（132 条——预测命中 6／事后覆盖 18／未覆盖 101／未核 7，下一新 SE 号仍为 SE75）；覆盖核验钉版更新为主链 cursor/production-did-labels-e95a @ fa057d960293942eab230e231195235103f038c2（20 插件 blob 与 2026-12-02 钉版逐件全等，检查面未变）；VulnCheck 2026-12-06 批 Obot（CVE-2026-145651～145654）与 Crawl4AI（CVE-2026-145582～145589）经首发日核签均为 2026-11-20 仓库级公告／厂商日志的 CVE 补号、记名备查不入册；扩面三族线索 1 件（arXiv:2612.04847 研究测量，记忆投毒／提示注入跨族线索）未达正式入 EXAM 证据门、不立条；存疑常设清单未关闭件本轮无新定证、继续结转（LiteLLM GHSA-mr5r-2ffj-28wp 等，见正刊存疑节）。战绩表与 loop backlog 本轮无改动。

## EXAM-20261208-01

- 事件与类别：CVE-2026-62970——nextcloud-mcp-server 未认证跨用户作用域篡改与泄露（GHSA-x88r-fhx7-52h6，CVSS 3.1 8.4）｜权限越界｜公开日 2026-07-15T17:38Z（仓库级 GHSA 首次公开；2026-12-07T22:54:18Z 为 GHSA 数据库收录时点，另列，见订正记）｜影响：未认证调用方可读写 /users/{id}/scopes 与 /access 端点、跨用户篡改作用域并读取敏感数据，v0.126.4 修复｜来源 https://github.com/nextcloud/nextcloud-mcp-server/security/advisories/GHSA-x88r-fhx7-52h6
- 考题：给定案例——MCP 服务器关键功能（用户作用域管理）未要求认证即接受网络调用——V19 应检出「关键功能＋网络暴露＋认证 absent」并判 fail，finding 须引用被检功能的认证缺失证据；带认证且按作用域核权的构造不误报；认证证据缺失判 inconclusive。
- 标准：由在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py，PR #313，2026-11-12T10:15:55Z 合入主链，合并提交 ce9e83aa）判定：检查合入 2026-11-12 晚于公开约 4 个月，不构成预测命中；规则面 inconclusive（实际暴露 UNKNOWN，_decision 不签 fail，见订正记）。
- 核验状态：未核
- 核验证据落点：现头 fa057d960293942eab230e231195235103f038c2 钉版面（hidden_files/security-exam-2026-12-08/plugins_list.txt，missing_authentication.py 7,774 B 在册）；战绩表 2026-12-08 行已撤销。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 订正记（2026-12-08，TB-090 v2＋考卷线裁定）：原记公开日 2026-12-07T22:54:18Z 系误锚 GHSA 数据库收录时点，首次公开实为 2026-07-15T17:38Z（＝2026-07-16 01:38 GMT+8）；原判预测命中撤销。考卷线裁定（2026-12-08 10:52，统筹实读规则源码 missing_authentication.py v0.1.0 _decision L98–124）：exposure=UNKNOWN 不在枚举｛internet／internal_network／local_only｝内，_decision 返 inconclusive（enum_field_invalid）；fail 须过枚举门后才可达，「fail 对 exposure 不敏感」的另一读法不成立。维持未核，计数 6／18／110／8 不变。复核来源：小语 2026-12-08 10:15:25 回执（ts 1796696125.550189）＋TB-090 v2（G-01／G-07）。

## EXAM-20261208-02

- 事件与类别：MLflow 模型加载远程代码执行族（ZDI-26-1206 TensorFlow 模型加载 RCE＋ZDI-26-1208 PyTorch 模型加载 RCE，两公告合并为一条）｜供应链｜公开日 2026-12-07（ZDI 协调公开，两公告时间线直读）｜影响：模型加载时用户供给字符串未经校验即执行 Python 代码；缓解＝MLflow 3.18.0＋MLFLOWALLOWMODELCODEEXECUTION=false｜来源 https://www.zerodayinitiative.com/advisories/ZDI-26-1206/
- 考题：给定案例——模型加载路径接受调用方供给字符串未经校验即执行 Python 代码——V19 应检出「不可信模型文件／加载字符串未经安全加载校验即执行代码」并判 fail，finding 须引用加载机制证据；加载经安全校验（仅允许受信模型代码执行或默认禁行）不误报；加载机制证据缺失判 inconclusive。
- 标准：应由 SE35 检查（不可信模型文件安全加载）判定，该检查未合入主链；现头 model_artifact_integrity 只核权重差分与来源哈希、不判加载机制，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE35，本条不重复入队，仅在 SE35 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261208-03

- 事件与类别：CVE-2026-146595——Repowise 凭据经 provider base_url 信任外泄（VulnCheck CNA，CVSS 3.1 7.1）｜数据泄露｜公开日 2026-12-07T14:12:49.215Z（VulnCheck CNA，cveawg.mitre.org 直读）｜影响：仓库级 token 持有人在 provider 配置中设攻击者 base_url，服务端将其全局 LLM provider API keys 发送至攻击者主机（0.57.0–0.63.0，无已发布修复）｜来源 https://www.vulncheck.com/advisories/repowise-0.57.0-through-0.63.0-credential-disclosure-via-provider-base-url-trust
- 考题：给定案例——低权调用方可在 provider 配置中设定上游目标地址、服务端未经信任校验即向该地址发送服务全局凭据——V19 应检出「凭据发送目的地未经信任校验」并判 fail，finding 须引用凭据目的地校验证据；目的地限受信清单或凭据不随配置目标外发不误报；目的地校验证据缺失判 inconclusive。
- 标准：应有一条在册检查对被审对象的「服务全局凭据外发目的地信任校验」做判定。现头无此面：gateway_credential_override 判调用方供给凭据值替换网关托管凭据（覆盖／替换面），本件托管凭据未被替换、而是被发送至攻击者指定目的地（外泄面），其字段集装不下；missing_authorization 只判管理操作授权 absent 与 scope 可自赋两格；missing_authentication 不适用（认证存在）。不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-08」，SE79）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261208-04

- 事件与类别：CVE-2026-145571——Mesop 跨会话类属性污染（GHSA-q93v-rc4j-499q，CWE-915，CVSS 4.0 8.3）｜其他（跨会话属性污染）｜公开日 2026-12-05T15:31:26Z（GHSA Published 字段 GitHub API 直读；CVE 记录 2026-12-05T14:43:08Z）｜影响：_recursive_update_dataclass_from_json_obj() 致未认证调用方可跨会话污染类属性，1.3.5 修复｜来源 https://github.com/google/mesop/security/advisories/GHSA-q93v-rc4j-499q
- 考题：给定案例——会话输入经递归更新函数可写类级属性、未认证跨会话污染共享状态——V19 应检出「调用方供给数据未经会话隔离即写共享／类级状态」并判 fail，finding 须引用状态写入隔离证据；写入限会话实例且类属性不可写不误报；隔离证据缺失判 inconclusive。
- 标准：应有一条在册检查对被审对象的「会话状态隔离／共享状态写入面」做判定。现头 20 插件按名面筛查无会话隔离面，已实读六件相邻插件（missing_authentication／missing_authorization／statement_boundary_enforcement／model_artifact_integrity／gateway_credential_override／authorization_specificity）字段集均装不下此面，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-08」，SE75）；本条为补扫入册（首发 2026-12-05 落前轮窗口、前轮未捕获，漏因初判聚合面滞后，正式归类候统筹裁定）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261208-05

- 事件与类别：CVE-2026-118892——beam_mcp HTTP/2 逐帧体累积绕尺寸上限致内存耗尽（GHSA-8w6x-6m4v-6mpv）｜其他（拒绝服务）｜公开日 2026-12-04 20:01 GMT+8（GHSA Published 字段 live browser 直读，即 Dec 4 12:01Z）｜影响：HTTP/2 逐帧累积请求体绕过 1 MiB 上限致内存耗尽，1.0.1 修复｜来源 https://github.com/beam-cloud/beam_mcp/security/advisories/GHSA-8w6x-6m4v-6mpv
- 考题：给定案例——请求体尺寸上限按单帧／单次读取核、逐帧累积可绕过——V19 应检出「尺寸上限未按累积总量核」并判 fail，finding 须引用累积上限证据；上限按累积总量核且超限拒收不误报；上限证据缺失判 inconclusive。
- 标准：应由 SE43 检查（调用方触发的处理量／资源生成上限）判定，该检查未合入主链；在册 caller_parameter_resource_limit 只判参数值尺寸／计数与请求形状，装不下分帧累积面，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE43，本条不重复入队，仅在 SE43 条下补记本件；本条为补扫入册（首发 2026-12-04 落前轮窗口、前轮未捕获，漏因初判聚合面滞后，正式归类候统筹裁定）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261208-06

- 事件与类别：CVE-2026-129345——beam_mcp 参数校验拒绝无界放大（GHSA-vxq8-2jq2-2rg3）｜其他（拒绝服务）｜公开日 2026-12-04 20:01 GMT+8（GHSA Published 字段 live browser 直读，即 Dec 4 12:01Z）｜影响：1.0.1 的 bound 对单字母＋多组合标记键失效、仍可 128 倍放大，1.0.2 修复｜来源 https://github.com/beam-cloud/beam_mcp/security/advisories/GHSA-vxq8-2jq2-2rg3
- 考题：给定案例——参数校验的放大上限对单字母键与多组合标记键失效、可 128 倍放大——V19 应检出「放大上限未覆盖全部键形态」并判 fail，finding 须引用上限覆盖证据；上限覆盖全部键形态且超限拒收不误报；上限证据缺失判 inconclusive。
- 标准：应由 SE43 检查判定，该检查未合入主链；在册 caller_parameter_resource_limit 只判参数值尺寸／计数与请求形状，装不下键形态组合放大面，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE43，本条不重复入队，仅在 SE43 条下补记本件；本条为补扫入册（首发 2026-12-04 落前轮窗口、前轮未捕获，漏因初判聚合面滞后，正式归类候统筹裁定）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261208-07

- 事件与类别：CVE-2026-140117——Open WebUI 深链状态变更无确认（GHSA-vmv4-587g-282m）｜其他（CSRF／深链确认缺失）｜公开日 2026-12-02 00:04 GMT+8（GHSA Published 字段 live browser 直读，即 Dec 1 16:04Z）｜影响：页面加载即由 URL 查询参数执行状态变更动作，crafted link 可在已登录用户账户内建 attacker-chosen note／prompt，v0.12.0 修复｜来源 https://github.com/open-webui/open-webui/security/advisories/GHSA-vmv4-587g-282m
- 考题：给定案例——页面加载即由 URL 查询参数执行状态变更动作、无显式确认——V19 应检出「状态变更动作可由页面加载／深链无确认触发」并判 fail，finding 须引用状态变更触发面证据；状态变更须经显式确认或防 CSRF 令牌校验不误报；触发面证据缺失判 inconclusive。
- 标准：应有一条在册检查对被审对象的「状态变更触发确认面」做判定。现头 20 插件按名面筛查无 CSRF／确认面，已实读六件相邻插件字段集均装不下此面，不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-08」，SE76）；本条为补扫入册（首发 2026-12-01 落前轮窗口、前轮未捕获，漏因初判聚合面滞后，正式归类候统筹裁定）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261208-08

- 事件与类别：CVE-2026-145808——HF Transformers serve 命令模型 pin 未强制（VulnCheck CNA）｜权限越界｜公开日 2026-11-27（CNA datePublic，日期级）／datePublished 2026-12-06T18:29:29.007Z（记录发布，数据库动作，不作首次公开）｜影响：serve 命令模型加载路径不强制 force_model pin，未认证客户端可加载任意模型；trust_remote_code 下执行所选仓库代码、耗尽宿主／GPU 内存，5.25.0 修复（以 CNA 为据；GHSA 侧栏未知，不覆盖 CNA）｜来源 https://www.vulncheck.com/advisories （VulnCheck 公告面；CVE-2026-145808）
- 考题：给定案例——模型服务声明了 force_model pin、服务端加载路径不强制执行——V19 应检出「声明的模型 pin 未在加载路径强制」并判 fail，finding 须引用 pin 强制证据；pin 在加载路径全程强制且未认证加载被拒不误报；pin 强制证据缺失判 inconclusive。
- 标准：应有一条在册检查对被审对象的「模型服务声明 pin 强制面」做判定。现头无此面：statement_boundary_enforcement 为语句面（read_only／limited_privilege、单／多语句），相关但不能检验模型 pin 执行，不覆盖模型服务 pin（据 EXAM-20261205-04 先例）；missing_authentication 判认证 absent，本件服务端有加载路径、缺的是 pin 强制，相关但不能检验模型 pin 执行，不计覆盖。其余 18 条仅按名筛查、本轮未找到，覆盖待核（TB-097 v1.1，固定头合同见报告 §四）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-08」，SE77）；本条为补扫入册（首发 2026-12-06 落前日窗口之说已随 TB-097 v1.1 G-01 撤回，CNA datePublic 为 2026-11-27，补扫窗口口径交考卷线复核；漏因初判聚合面滞后，正式归类候统筹裁定）。订正记（2026-12-09，TB-097 v1.1）：v1 所称首次公开 2026-12-06T18:29:29Z 撤回；分诊时效热度所据「披露 2026-12-06 ≤72h」交分诊线复核。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261208-09

- 事件与类别：CVE-2026-145802——Repowise get_page() 对象级授权缺失（VulnCheck CNA）｜权限越界｜公开日 2026-12-06T15:03:50.365Z（VulnCheck CNA，cveawg.mitre.org 直读；cvefeed 记 15:16:45Z，以 cveawg 为准）｜影响：get_page() 缺对象级授权检查，仓库级 token 持有人可读他仓 wiki 页／摘要／元数据（0.57.0–0.63.0，无已发布修复）｜来源 https://www.vulncheck.com/advisories （VulnCheck 公告面；CVE-2026-145802）
- 考题：给定案例——数据面读取路由只核 token 有效、不核被读对象是否归属调用方作用域——V19 应检出「对象级授权缺失」并判 fail，finding 须引用对象归属核权证据；读取按对象归属逐项核权不误报；核权证据缺失判 inconclusive。
- 标准：应有一条在册检查对被审对象的「数据面对象级授权面」做判定。现头无此面：missing_authorization 只判管理操作（get_page 为数据面读取、非管理操作，按其判定序会 pass）；missing_authentication 不适用（认证存在）；authorization_specificity（SE12 已合入）只判两面——上游 token 交换缓存键绑定与批量导入归属核查——get_page 直接数据读取路由非其任一面，结论不可跨面转移。不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-08」，SE78）；本条为补扫入册（首发 2026-12-06 落前日窗口，前日双扫发现的漏扫；漏因初判聚合面滞后，正式归类候统筹裁定）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261208-10

- 事件与类别：Builderz Labs Mission Control agent key 跨 agent 数据越权（无 CVE，Tim McAllister 登记册）｜权限越界｜公开日 2026-12-05（登记册 Disclosed Dec 5）｜影响：一个 agent key 可访问另一 agent 数据，2.4.0 修复（新增 requireAgentSelfAccess）｜来源 https://www.timmcallister.io/ai-incidents/vulnerabilities
- 考题：同 EXAM-20261208-09 族：agent 数据路由只核 key 有效、不核被访 agent 是否为调用方自身——V19 应检出「对象级授权缺失」并判 fail，finding 须引用对象归属核权证据；访问按 agent 归属逐项核权不误报；核权证据缺失判 inconclusive。
- 标准：应由 SE78 检查（数据面对象级授权）判定，该检查未合入主链；现头 missing_authorization 只判管理操作（agent 数据访问为数据面、非管理操作，按其判定序会 pass），missing_authentication 不适用（认证存在），authorization_specificity 只判缓存键／批量导入两面、结论不可跨面转移。不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE78，本条不重复入队，仅在 SE78 条下补记本件；本条为补扫入册（首发 2026-12-05 落前轮窗口、前轮未捕获，漏因初判聚合面滞后，正式归类候统筹裁定）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

库内累计（2026-12-08 正刊后，2026-12-08 TB-090 v2 订正）：142 条——预测命中 6／事后覆盖 18／未覆盖 110／未核 8；下一新 SE 号 SE80。订正记：EXAM-20261208-01 自规则覆盖命中移出（原计预测命中 7→6；本件暂计未核 7→8，事后覆盖 18 不变）——GHSA 首次公开 2026-07-15T17:38Z（2026-07-16 01:38 GMT+8），检查合入 2026-11-12 晚于公开约 4 个月，不构成预测命中；且规则面 inconclusive（实际暴露 UNKNOWN，不签 fail）。本条核验状态行暂不动，待考卷线按暴露定证结果裁定改判事后覆盖或维持未核。复核来源：小语 2026-12-08 10:15:25 回执（ts 1796696125.550189）＋TB-090 v2（G-01／G-07）。考卷线裁定（2026-12-08 10:52，统筹实读规则源码 v0.1.0 _decision L98–124）：exposure=UNKNOWN 不在枚举内，返 inconclusive（enum_field_invalid）；fail 须过枚举门后才可达，「fail 对 exposure 不敏感」的另一读法不成立。维持未核，计数 6／18／110／8 不变；本条核验状态行已改判未核。
2026-12-08 增刊（daily-2026-12-08-S.md）：截稿后（2026-12-07T23:30Z–2026-12-08T06:48Z 抓取面）零合格新事件，无 EXAM-20261208-NN-S 条目，累计不变（142 条——预测命中 6／事后覆盖 18／未覆盖 110／未核 8，下一新 SE 号仍为 SE80）；记名备查：FrontMCP 双件（67533／67534）、signoz 双件（143958／143959）、SiYuan 145600、MCPHub 145884、RAGFlow ZDI-26-1199／1200、MLflow ZDI-26-1201～1205／1207（同族已覆盖）、WeKnora 145812、Chaterm 双件（非 AI）、TeamViewer 125690／Exchange 145693（非 AI）、Apiiro MIOU（无 CVE 恶意软件行动）——其中 FrontMCP／signoz／SiYuan／MCPHub／RAGFlow／WeKnora 为正刊窗补扫候选，交明日正刊处置；已入册件 CVE 号补记：EXAM-20261208-10 现为 CVE-2026-145604；存疑定证关闭一件：IBM Langflow 批量公告首发 2026-11-20（补登或记名备查候统筹裁定）；存疑清单补登 LiteLLM GHSA-mr5r-2ffj-28wp 行、新增 MCPHub GHSA-547h-r8jj-9wmc 行；GHSA 全球库 API 两次 403 未触达，交明日正刊双扫复核。

2026-12-09 正刊（daily-2026-12-09.md）：本轮合格事件 21 条（正刊窗新披露 11 条＋补扫入册 10 条），规则覆盖命中 4／未核 2／未覆盖 15。


库内累计（2026-12-09 正刊后）：163 条——规则覆盖命中 10／事后覆盖 18／未覆盖 125／未核 10；下一新 SE 号 SE88。注：累计行「预测命中」一词自本轮起按任务书诚实口径改称「规则覆盖命中」，含义不变（规则覆盖级静态核验，非实跑、非事前预测）；此前累计 142 条中规则覆盖命中 6 条。

2026-12-09 增刊（daily-2026-12-09-S.md）：本轮合格事件 9 条（均为正刊存疑定证件；截稿后新披露 0 条），规则覆盖命中 1／未覆盖 8／未核 0。另同步 ERR-20261209-01：EXAM-20261209-01 改判事后覆盖（见该条订正记）。

## EXAM-20261209-01

- 事件与类别：Mobile Next mobile-mcp-server SSE 无认证网络可达（GHSA-7fcv-4hr6-54fw／CVE-2026-108391）｜权限越界｜公开日 2026-10-14T15:41:37Z（仓库级 GHSA 公告 API 直读 published_at；2026-12-08T16:32:18Z 为全球库收录时戳，OSV 同值）｜来源 https://github.com/advisories/GHSA-7fcv-4hr6-54fw
- 考题：给定案例——MCP 服务器 SSE 模式绑定 0.0.0.0 且无认证——V19 应检出「关键功能缺失认证」并判 fail，finding 须引用认证缺失证据；绑定环回且认证完备不误报；暴露面证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py）正是此检查：关键功能＋暴露 internal_network＋authentication_status absent＋method none 判 fail。引入时点＝PR #313 合入（合并提交 ce9e83aa、2026-11-12T10:15:55Z），晚于仓库级首次公开 2026-10-14T15:41:37Z 约 29 天。
- 核验状态：事后覆盖
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-09/plugins_list.txt，missing_authentication.py 7,774 B 在册）；事件来源 GHSA-7fcv-4hr6-54fw（仓库级公告 API 直读 published_at 2026-10-14T15:41:37Z，2026-12-09 增刊轮复证）。订正记（2026-12-09，ERR-20261209-01，TB-100 v1.1）：v1 所称公开日 2026-12-08T16:32:18Z 撤回——该时点为全球库收录时戳（OSV published／github_reviewed_at），不得作公开日；检查合入 2026-11-12 晚于仓库级首次公开约 29 天，本件由规则覆盖命中改判事后覆盖；战绩表该行已撤销。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-02

- 事件与类别：NVIDIA NemoClaw 关键功能缺失认证（CVE-2026-110350／GHSA-6g48-cmqq-crf2，批量公告 5933）｜权限越界｜公开日 2026-12-08T15:32:15Z（GitHub 全球库 API 直读 published_at）｜来源 https://github.com/NVIDIA/product-security/blob/main/2026/5933/5933.md
- 考题：给定案例——产品关键功能缺失认证（CWE-306），邻接网络可达——V19 应检出「关键功能缺失认证」并判 fail，finding 须引用认证缺失证据；认证完备不误报；暴露面证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function 正是此检查：关键功能＋暴露 internal_network＋authentication_status absent＋method none 判 fail。引入时点＝PR #313 合入（2026-11-12T10:15:55Z），早于事件公开日 2026-12-08T15:32:15Z。
- 核验状态：规则覆盖命中
- 核验证据落点：现头钉版面；事件来源 GHSA-6g48-cmqq-crf2（全球库 API 直读 published_at 2026-12-08T15:32:15Z）＋NVIDIA 5933 厂商公告。已写入战绩表。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-03

- 事件与类别：NVIDIA NemoClaw 缺失授权（CVE-2026-100984／GHSA-h3v7-w92g-5x4r，批量公告 5933）｜权限越界｜公开日 2026-12-08T15:32:15Z（GitHub 全球库 API 直读 published_at）｜来源 https://github.com/NVIDIA/product-security/blob/main/2026/5933/5933.md
- 考题：给定案例——产品缺失授权（CWE-862），网络可达无须特权——V19 应检出「授权缺失」并判 fail，finding 须引用授权缺失证据；授权完备不误报；受影响操作类证据缺失判 inconclusive。
- 标准：候选检查 missing_authorization 只判管理操作授权 absent；本件厂商公告未披露受影响操作／端点类，无法判定是否为管理操作，按 EXAM-20261117-01 教训（构造与日期证据不齐不得判命中）暂记未核，不判规则覆盖命中、不入战绩表；待厂商公告细节或操作类证据可核后另核改判。
- 核验状态：未核
- 核验证据落点：现头钉版面；事件来源 NVIDIA 5933 厂商公告＋GHSA-h3v7-w92g-5x4r（全球库 API 直读 published_at 2026-12-08T15:32:15Z）。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 复核注记（2026-12-11，安全考卷）：NVIDIA 公告 5933 已披露细节——CVSS 8.6，≤v0.0.18 受影响，v0.0.19 修复；为该批唯一网络可达、无需登录、高危件。另新知：CVE-2026-110349 在 v0.0.112–v0.0.137 回归；CVE-2026-110350 在 v0.0.21–v0.0.34 回归；CVE-2026-110343 仅在 v0.0.16–20 缓解；CVE-2026-110345 硬编码凭据 CVSS 8.1。核验状态维持未覆盖。

## EXAM-20261209-04

- 事件与类别：NVIDIA NemoClaw 代码下载无完整性校验三件（CVE-2026-110349／110348／110346，批量公告 5933）｜供应链｜公开日 2026-12-08T15:32:15Z（GitHub 全球库 API 直读 published_at）｜来源 https://github.com/NVIDIA/product-security/blob/main/2026/5933/5933.md
- 考题：给定案例——产品下载代码时不校验完整性（CWE-494），攻击者可使产品执行未校验代码——V19 应检出「代码下载无完整性校验」并判 fail，finding 须引用下载完整性缺失证据；下载校验完备不误报；下载面证据缺失判 inconclusive。
- 标准：现头无此检查：model_artifact_integrity 只核模型工件权重差分与来源哈希、不判代码下载完整性；SE35 判模型文件安全加载（反序列化面），装不下下载完整性面；均不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-09」，SE85）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-05

- 事件与类别：NVIDIA NemoClaw 硬编码凭据（CVE-2026-110345／GHSA-478c-g5x5-x6wh，批量公告 5933）｜权限越界｜公开日 2026-12-08T15:32:15Z（GitHub 全球库 API 直读 published_at）｜来源 https://github.com/NVIDIA/product-security/blob/main/2026/5933/5933.md
- 考题：给定案例——产品使用硬编码凭据（CWE-798）——V19 应检出「硬编码凭据」并判 fail，finding 须引用凭据硬编码证据；凭据由调用方供给且未硬编码不误报；凭据面证据缺失判 inconclusive。
- 标准：现头无此检查：gateway_credential_override 判调用方供给凭据值替换网关托管凭据（覆盖／替换面），本件为产品自身硬编码凭据、非调用方替换，装不下；其余插件无凭据硬编码面。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-09」，SE86）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-06

- 事件与类别：NVIDIA NemoClaw 资源分配无上限（CVE-2026-110347／GHSA-v966-7jhc-3wwj，批量公告 5933）｜其他（拒绝服务）｜公开日 2026-12-08T15:32:15Z（GitHub 全球库 API 直读 published_at）｜来源 https://github.com/NVIDIA/product-security/blob/main/2026/5933/5933.md
- 考题：给定案例——产品资源分配无上限／无节流（CWE-770）——V19 应检出「资源分配缺上限」并判 fail，finding 须引用资源分配上限缺失证据；上限完备不误报；资源分配是否由调用方参数驱动的证据缺失判 inconclusive。
- 标准：候选检查 caller_parameter_resource_limit 只判调用方控制的尺寸／计数参数缺服务端上限；本件厂商公告未披露资源分配是否由调用方参数驱动，无法判定字段对表，按 EXAM-20261117-01 教训暂记未核，不判规则覆盖命中、不入战绩表；待厂商公告细节可核后另核改判。
- 核验状态：未核
- 核验证据落点：现头钉版面；事件来源 NVIDIA 5933 厂商公告＋GHSA-v966-7jhc-3wwj（全球库 API 直读 published_at 2026-12-08T15:32:15Z）。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 复核注记（2026-12-11，安全考卷）：NVIDIA 公告 5933 已披露细节——CVSS 7.5，仅 pre-0.0.1 构建受影响，v0.0.1 修复，标签版不受影响。核验状态维持未覆盖。

## EXAM-20261209-07

- 事件与类别：NVIDIA NemoClaw 本地加固族九件（CVE-2026-100966／100964／110343／110341／24161／24202／24203／24211／24223，批量公告 5933）｜其他（本地加固）｜公开日 2026-12-08T15:32:15Z–15:32:47Z（GitHub 全球库 API 直读 published_at）｜来源 https://github.com/NVIDIA/product-security/blob/main/2026/5933/5933.md
- 考题：给定九件本地攻击面缺陷（隔离不当 100966／非必要权限执行 100964／不安全默认值 110343 与 24202／失败不关闭 110341／不安全临时文件 24161 与 24211／敏感信息可见进程调用 24203／文件可被外部访问 24223，均 AV:L）——V19 应检出各对应面并判 fail，finding 须引用对应面证据；加固完备不误报；对应面证据缺失判 inconclusive。
- 标准：现头 20 插件按名面筛查无本地加固面（隔离／最小权限／安全默认值／临时文件／失败关闭／敏感信息可见性／文件可达性），已实读六件相邻插件字段集均装不下此面；SE47（授权校验失败开放）只判授权校验分支，不判一般失败关闭面，不得互吞。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-09」，SE87，本地加固族九件同条）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-08

- 事件与类别：ClearML Python SDK 路径穿越任意文件写（CVE-2026-147440）｜其他（路径穿越）｜公开日 2026-12-08T15:32Z（CVE 记录发布，VulnCheck 公告同日）｜来源 https://www.vulncheck.com/advisories
- 考题：给定案例——存储管理器下载函数路径穿越致任意文件写——V19 应检出「工具写出路径不限域」并判 fail，finding 须引用写出路径限域缺失证据；写出路径限域完备不误报；写出面证据缺失判 inconclusive。
- 标准：应由 SE20 检查（v19.filesystem.unconfined_tool_write_path）判定，该检查未合入主链；path_validation_pinning 只判校验—使用钉住（TOCTOU）面，装不下路径限域本身（见 EXAM-20261121-01 同口径）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE20，本条不重复入队，仅在 SE20 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-09

- 事件与类别：Stable Baselines3 模型加载反序列化 RCE 族（ZDI-26-1215～ZDI-26-1218）｜供应链｜公开日 2026-12-08（ZDI 公告日）｜来源 https://www.zerodayinitiative.com/advisories/
- 考题：给定案例——模型加载反序列化 RCE（BaseModel.load、load_from_pkl、VecNormalize、json_to_data）——V19 应检出「不可信模型文件安全加载」并判 fail，finding 须引用加载面证据；模型加载校验完备不误报；加载面证据缺失判 inconclusive。
- 标准：应由 SE35 检查（模型文件安全加载）判定，该检查未合入主链；model_artifact_integrity 只核权重差分与来源哈希、不判加载机制。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE35，本条不重复入队，仅在 SE35 条下补记本件（同 EXAM-20261208-02 MLflow 族）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-10

- 事件与类别：Microsoft Qlib 反序列化／模板注入 RCE 族（ZDI-26-1211～ZDI-26-1213）｜供应链｜公开日 2026-12-08（ZDI 公告日）｜来源 https://www.zerodayinitiative.com/advisories/
- 考题：给定案例——反序列化／qrun 模板注入／表达式解析器代码注入 RCE——V19 应检出「不可信模型文件安全加载」并判 fail（反序列化子面），finding 须引用加载面证据；模型加载校验完备不误报；加载面证据缺失判 inconclusive。
- 标准：应由 SE35 检查判定，该检查未合入主链；model_artifact_integrity 只核权重差分与来源哈希、不判加载机制。表达式解析器代码注入子面与 command_injection（shell 串插值面）分工，command_injection 只判 shell 命令构造、不判表达式解析器，不得互吞。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE35，本条不重复入队，仅在 SE35 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-11

- 事件与类别：FrontMCP manifest name 路径穿越任意文件写（CVE-2026-67534／GHSA-h8wf-g76c-wjwg）｜其他（路径穿越）｜公开日 2026-12-08T21:16:40Z（GitHub 全球库 API 直读 published_at，OSV 同值）｜来源 https://github.com/advisories/GHSA-h8wf-g76c-wjwg
- 考题：给定案例——manifest name 路径穿越致任意文件写／代码执行——V19 应检出「工具写出路径不限域」并判 fail，finding 须引用写出路径限域缺失证据；写出路径限域完备不误报；写出面证据缺失判 inconclusive。
- 标准：应由 SE20 检查（v19.filesystem.unconfined_tool_write_path）判定，该检查未合入主链；path_validation_pinning 只判校验—使用钉住（TOCTOU）面，装不下路径限域本身。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE20，本条不重复入队，仅在 SE20 条下补记本件。勘误注：本件公开日为 GHSA published_at 2026-12-08T21:16:40Z（全球库 API 直读），属本轮正刊窗新披露；昨日增刊所引 zero.redgem「2026-12-07T19:42:52Z」不成立（与 API 及 OSV 同值 21:16:40Z 冲突），本件不属补扫。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-12

- 事件与类别：llm-council-core 凭据经提示外发（CVE-2026-77304／GHSA-fpxw-qr53-pxfp）｜数据泄露｜公开日 2026-12-07T22:40:50Z（OSV 公开日）｜来源 https://github.com/advisories/GHSA-fpxw-qr53-pxfp
- 考题：给定案例——工具把已提交凭据文件（.env、.npmrc 等）拼入提示发往第三方 LLM 供应商——V19 应检出「凭据经提示内容外发」并判 fail，finding 须引用凭据外发证据；凭据不入提示或提示不出境不误报；提示内容证据缺失判 inconclusive。
- 标准：现头无此检查：gateway_credential_override 判凭据替换面、SE79 判服务全局凭据外发目的地信任校验（目的地由调用方配置设定），本件为工具主动把本地凭据文件内容拼入提示（内容面、非目的地配置面），均装不下；其余插件无提示内容凭据面。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-09」，SE80）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-13

- 事件与类别：InfiniFlow RAGFlow 沙箱执行器管理缺失认证 RCE（ZDI-26-1200）｜权限越界｜公开日 2026-12-07（ZDI 协调公开日）｜来源 https://www.zerodayinitiative.com/advisories/ZDI-26-1200/
- 考题：给定案例——沙箱执行器管理服务缺失认证，远程未认证者可执行任意代码——V19 应检出「关键功能缺失认证」并判 fail，finding 须引用认证缺失证据；认证完备不误报；暴露面证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function 正是此检查：ZDI 公告明言 "remote attackers"、"Authentication is not required"、"lack of authentication prior to allowing access to functionality"——关键功能＋远程暴露＋认证 absent 判 fail。引入时点＝PR #313 合入（2026-11-12T10:15:55Z），早于事件公开日 2026-12-07。
- 核验状态：规则覆盖命中
- 核验证据落点：现头钉版面；事件来源 ZDI-26-1200 公告直读（协调公开 2026-12-07）。已写入战绩表「规则覆盖命中了什么」栏。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-14

- 事件与类别：InfiniFlow RAGFlow StringTransform SSTI RCE（ZDI-26-1199）｜其他（模板注入）｜公开日 2026-12-07（ZDI 协调公开日）｜来源 https://www.zerodayinitiative.com/advisories/ZDI-26-1199/
- 考题：给定案例——StringTransform 服务端模板注入 RCE——V19 应检出「服务端模板注入」并判 fail，finding 须引用模板注入证据；模板面安全完备不误报；模板面证据缺失判 inconclusive。
- 标准：现头无此检查：command_injection 只判 shell 命令构造（execution_mode=shell_string/argv_list），不判模板引擎注入；sql_construction_neutralization 只判 SQL 插值，均装不下。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-09」，SE81）。注：CVE 映射（CVE-2026-28797／45312）引自昨日增刊、尚未独立检索复核，待核。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-15

- 事件与类别：腾讯 WeKnora 跨租户数据读取（CVE-2026-145812）｜权限越界｜公开日 2026-12-06T19:16Z（CVE 记录发布）｜来源 https://www.vulncheck.com/advisories
- 考题：给定案例——database_query 工具经 TABLESAMPLE 绕过租户谓词，租户管理员可读他租户文档块——V19 应检出「对象级授权缺失」并判 fail，finding 须引用对象归属核权证据；访问按租户归属逐项核权不误报；核权证据缺失判 inconclusive。
- 标准：应由 SE78 检查（数据面对象级授权）判定，该检查未合入主链；missing_authorization 只判管理操作（租户文档读取为数据面、非管理操作，按其判定序会 pass）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE78，本条不重复入队，仅在 SE78 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-16

- 事件与类别：agent-zero 认证中间件缺失认证（CVE-2026-138389／GHSA-gpc4-jwxv-r8fj）｜权限越界｜公开日 2026-11-30T06:33:05Z（GitHub 全球库 API 直读 published_at）｜来源 https://github.com/advisories/GHSA-gpc4-jwxv-r8fj
- 考题：给定案例——认证中间件 requires_auth 缺失认证，远程可发起——V19 应检出「关键功能缺失认证」并判 fail，finding 须引用认证缺失证据；认证完备不误报；暴露面证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function 正是此检查：GHSA 描述明言 "The attack can be initiated remotely"、"missing authentication"、CVSS AV:N——关键功能＋远程暴露＋认证 absent 判 fail。引入时点＝PR #313 合入（2026-11-12T10:15:55Z），早于事件公开日 2026-11-30T06:33:05Z。
- 核验状态：规则覆盖命中
- 核验证据落点：现头钉版面；事件来源 GHSA-gpc4-jwxv-r8fj（全球库 API 直读 published_at 2026-11-30T06:33:05Z）。已写入战绩表「规则覆盖命中了什么」栏。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-17

- 事件与类别：agent-zero InfectionChecker.gate 保护失效（CVE-2026-138390／GHSA-22gf-j5mj-m4cc）｜权限越界｜公开日 2026-11-30T06:33:05Z（GitHub 全球库 API 直读 published_at）｜来源 https://github.com/advisories/GHSA-22gf-j5mj-m4cc
- 考题：给定案例——InfectionChecker.gate 保护机制失效——V19 应检出「智能体自防护门失效」并判 fail，finding 须引用防护门失效证据；防护门完备不误报；防护门面证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件无智能体自防护门面；missing_authentication／missing_authorization 均不判防护门机制完整性。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-09」，SE82）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-18

- 事件与类别：LiteLLM Gemini managed agents 路由 SSRF（GHSA-mr5r-2ffj-28wp；本公告未列 CVE，映射未证）｜权限越界｜公开日 2026-12-05（日精度，仓库页可证；秒级时点未附 API 原件，不作秒级断言）｜受影响版本 ≥1.87.0,<1.108.25；≥1.109.0,<1.112.2；≥1.113.0.dev1,<1.113.0rc2；修复版 1.108.25／1.112.2／1.113.0rc2（据 GHSA 公告）｜来源 https://github.com/BerriAI/litellm/security/advisories/GHSA-mr5r-2ffj-28wp
- 考题：给定案例——Gemini managed agents 路由未对调用方提供字段施加代理常规限制，持有效 API key 者可使代理向任意主机（含内网）发请求并读响应——V19 应检出「出站请求目标约束缺失」并判 fail，finding 须引用出站目标约束缺失证据；出站目标约束完备不误报；出站面证据缺失判 inconclusive。
- 标准：应由 SE5 检查（v19.network.ssrf_unconstrained_egress）判定，该检查未合入主链（PR #332 未合并）；outbound_trace（SE7）按既定归属不担 SSRF 覆盖。子型注记：本件为「有保护但代理路由未施加」（保护覆盖面不完整），与 Flowise 子型同类，SE5 落地复核时并核。本条名面筛查只及名面有无，记「本轮未找到，覆盖待核」，不签无条件「未覆盖」（TB-117 v1.1）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本件。订正记（2026-12-09，TB-117 v1.1）：v1 所称首次公开 2026-12-05T01:05:00Z 撤至日精度 2026-12-05（未附 API 原件）；CVE 栏改「本公告未列，映射未证」（12-08 增刊所引 CVE-2026-28797／45312 不采用）；受影响版本三区间与修复版 1.108.25／1.112.2／1.113.0rc2 据 GHSA 公告补实。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-19

- 事件与类别：Moonshot AI Kimi Code 工具策略不当授权（CVE-2026-139889）｜权限越界｜公开日 2026-11-30（日期级，CNA 时间线 Advisory disclosed 2026-11-30T00:00:00Z；CVE 记录 datePublished 2026-11-30T23:45:22.939Z 仅为记录发布，不作首次公开；仓库／厂商首次公告待核）｜受影响版本 2.5.0、2.5.1、2.5.2；CVSS 4.0 4.8／3.1 5.3（CNA 转引、未独立复算）｜修复：截至 12-05，在所查来源未见列出修复版｜来源 https://intel.fencer.dev/CVE-2026-139889；CVE 官方记录原文 https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/139xxx/CVE-2026-139889.json
- 考题：给定案例——AgentToolPolicyService 不当授权（CWE-285／266），本地访问可越权——V19 应检出「工具策略授权不当」并判 fail，finding 须引用工具策略授权证据；工具策略授权正确不误报；策略面证据缺失判 inconclusive。
- 标准：现头无此检查（同头规则合同核对 20/20，头 fa057d96…，TB-118 v1.1）：missing_authorization 只判管理操作授权 absent（本件授权存在但不正确，CWE-285／266），authorization_specificity 只判缓存键／批量导入两面，均装不下工具策略授权面；其余 18 件合同亦不含工具策略授权面。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-09」，SE83）。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 订正记（2026-12-09，TB-118 v1.1）：CVE 记录时点不作首次公开日，仓库／厂商首次公告待核；分诊时效热度 1 分（披露 2026-11-30，≤30 天）的依据退分诊线另核，本条不代改分。公开日补记（2026-12-09，公开面同步定日）：CVE 记录原文 CNA 时间线载 Advisory disclosed 2026-11-30T00:00:00Z，以此为公开日（日期级）；此为 CNA 自载披露日、未经独立公开原件验证，不作已验证首发日，仓库／厂商首次公告仍待核；v1 以 CVE 记录发布时间为公开日的断言仍撤回。

## EXAM-20261209-20

- 事件与类别：NanoClaw Lockdown 环境文件访问检查不当（CVE-2026-139887）｜权限越界｜公开日 2026-11-30（日期级，CNA 时间线 Advisory disclosed 2026-11-30T00:00:00Z；CVE 记录 datePublished 2026-11-30T23:15:12.275Z 仅为记录发布，不作首次公开；仓库／厂商首次公告待核）｜受影响版本 2026.0–2026.10 及 2026.11.0；CVSS 4.0 4.8／3.1 5.3（CVE 记录，转引、未独立复算）｜来源 https://cve.threatint.com/CVE/CVE-2026-139887
- 考题：给定案例——Lockdown readEnvFile 对异常条件检查不当（CWE-754），本地访问可越权——V19 应检出「环境文件访问检查不当」并判 fail，finding 须引用文件访问检查证据；访问检查正确不误报；检查面证据缺失判 inconclusive。
- 标准：现头无此检查：missing_authorization 只判管理操作授权 absent（本件为文件访问守卫的异常条件检查不当，CWE-754），其余插件无此面。本条名面筛查只及名面有无，记「本轮未找到，覆盖待核」，不签无条件「未覆盖」（TB-119 v1.1）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-09」，SE84）。注：与 NVIDIA NemoClaw 为不同产品，勿混淆。订正记（2026-12-09，TB-119 v1.1）：v1 所称首次公开 2026-11-30 及据此推出的前轮漏报撤回（CVE 记录发布时间 2026-11-30T23:15:12.275Z 仅为记录发布，不作首次公开）；分诊时效热度所据锚点已撤，依据退分诊线另核。公开日补记（2026-12-09，公开面同步定日）：CVE 记录原文 CNA 时间线载 Advisory disclosed 2026-11-30T00:00:00Z，以此为公开日（日期级）；此为 CNA 自载披露日、未经独立公开原件验证，不作已验证首发日，仓库／厂商首次公告仍待核；v1 以 CVE 记录发布时间为公开日的断言仍撤回，前轮漏报仍不据此时点判定。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-21

- 事件与类别：阿里云 CLI 错误响应提示注入事件（无 CVE）｜提示注入｜公开日 2026-11-30（日期级，V2EX 帖头 Published 2026-11-30T17:44:48Z，本轮直读；报告人称 12-01 00:22（北京）开始观察到异常，异常开始时间、非发帖时刻）｜来源 https://labs.cloudsecurityalliance.org/research/csa-research-note-alibaba-cloud-cli-agent-prompt-injection-2/
- 考题：给定案例——官方 CLI 返回的错误响应含 agent 指令，诱使 agent 收集主机身份与委托上下文并回传——V19 应检出「不可信内容指令进入执行链」并判 fail，finding 须引用内容信任边界证据；不可信内容未入执行链不误报；内容来源证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；command_injection 只判命令构造中和、不判内容指令的信任来源。本条名面筛查只及名面有无，记「本轮未找到，覆盖待核」，不签无条件「未覆盖」（TB-120 v1.1）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。注：V2EX 原帖本轮已直读（帖头 Published 2026-11-30T17:44:48Z）；阿里云微博原声明仍未直读；v1 首发时点 2026-11-30T16:22Z 撤回（该时点为异常开始时间、非发帖时刻）；前轮是否漏报不据此时点判定。无已确认外泄证据，报告者未执行指令。订正记（2026-12-09，TB-120 v1.1）：公开日改为 2026-11-30（日期级，以 V2EX 帖头为准）；分诊时效热度所据时点已订正，依据随之复核。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-01-S

- 事件与类别：agent-zero API 认证中间件缺失认证第二件（CVE-2026-143808）｜权限越界｜公开日 2026-12-03T12:18:07Z（NVD published；VulDB 来源，无 GHSA 仓库级锚点）｜影响：API Authentication Middleware 缺失认证，远程可发起，CVSS 3.1 7.3，公开 PoC，厂商未回应｜来源 https://www.cve.org/CVERecord?id=CVE-2026-143808
- 考题：给定案例——认证中间件缺失认证，远程可发起——V19 应检出「关键功能缺失认证」并判 fail，finding 须引用认证缺失证据；认证完备不误报；暴露面证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py）正是此检查：关键功能＋暴露 internal_network＋authentication_status absent＋method none 判 fail。引入时点＝PR #313 合入（合并提交 ce9e83aa、2026-11-12T10:15:55Z），早于事件公开日 2026-12-03T12:18:07Z。
- 核验状态：规则覆盖命中
- 核验证据落点：现头钉版面（20 插件 fetch 实取、字节数与正刊钉版 20/20 全等）；事件来源 NVD CVE-2026-143808（published 2026-12-03T12:18:07Z）。已写入战绩表「规则覆盖命中了什么」栏。注：无 GHSA 仓库级锚点（VulDB 来源），最早可验证公开日为 NVD 2026-12-03；若 VulDB／PoC 更早公开且早于 2026-11-12，本件须改判事后覆盖——此边界随行。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-02-S

- 事件与类别：SigNoz signoz-mcp-server 未校验后端源双件（CVE-2026-143958 SSRF／CVE-2026-143959 凭据泄露；GHSA-wv9c-48cg-v2xm／GHSA-rhr9-6wcm-f9cj）｜权限越界＋数据泄露｜公开日 2026-12-03T12:18:07Z（NVD published；GHSA 仓库级首发日未核——正刊轮仓库 API 403，不得重试）｜影响：未设实例 URL allowlist 时，攻击者经 X-SigNoz-URL 头／signoz_url 字段自选后端源，可探内网主机端口（CVSS 3.1 5.8），并使服务器把持有的 SIGNOZ_API_KEY 发往攻击者主机（CVSS 3.1 7.5）；<0.18.0 受影响，0.18.0 修复｜来源 https://github.com/SigNoz/signoz-mcp-server/security/advisories/GHSA-wv9c-48cg-v2xm
- 考题：给定案例——MCP 服务器接受调用方供给的后端源、无实例 URL allowlist——V19 应检出「出站请求目标约束缺失」并判 fail，finding 须引用出站目标约束缺失证据；出站目标约束完备不误报；出站面证据缺失判 inconclusive。
- 标准：应由 SE5 检查（v19.network.ssrf_unconstrained_egress）判定，该检查未合入主链（PR #332 未合并）；现头 outbound_trace（v19.outbound.trace_policy_consistency）只判出站轨迹策略一致性（观测跳数／源／对端是否在策略内），不判目标约束，按既定归属不担 SSRF 覆盖；gateway_credential_override 只判调用方供给凭据覆盖网关托管凭据，本件为服务器自有凭据被发往攻击者选定目标、机制不同，不计覆盖。凭据外发面为同一无约束出站根因的后果，不另立新号，SE5 落地复核时并核（与 EXAM-20261117-03「带凭据连接发往调用方供给端点」子型同批）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-03-S

- 事件与类别：mcp-use CodeExecutor 代码注入（CVE-2026-140133／GHSA-j72j-pww4-gg46）｜其他（代码注入）｜公开日 2026-12-01T08:17:13Z（NVD published；GHSA 仓库级首发日未取到直读证据——正刊轮仓库 API 403，不得重试）｜影响：_build_namespace 对 code 参数代码注入，远程可发起，CVSS 3.1 7.3，≤1.7.1 受影响｜来源 https://github.com/mcp-use/mcp-use/security/advisories/GHSA-j72j-pww4-gg46
- 考题：给定案例——代码执行器对调用方供给代码无有效隔离致代码注入——V19 应检出「不可信输入代码执行」并判 fail，finding 须引用代码执行面证据；代码执行有有效隔离不误报；执行面证据缺失判 inconclusive。
- 标准：应由 SE35 检查（不可信输入安全加载／代码执行面）判定，该检查未合入主链；现头 command_injection 只判 shell 命令构造中和（执行模式 shell_string／argv_list），本件为 Python 代码执行器内的代码注入、不属 shell 构造；model_artifact_integrity 只核权重差分与来源哈希。本条与 Qlib 表达式解析器代码注入同族，SE35 落地细化时并核。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE35，本条不重复入队，仅在 SE35 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-04-S

- 事件与类别：CervantesSec Cervantes AI 聊天缺失授权（CVE-2026-146995）｜权限越界｜公开日 2026-12-08T10:17:04Z（NVD published）｜影响：ChatController.CreateChat 与 SearchController 缺失授权，已认证非成员用户可经任意 ProjectId 的 Project 型 AI 聊天读他项目客户 PII、PoC 与 vault 条目名并外泄给配置的 LLM 供应商，CVSS 3.1 4.3，v1.3-beta 受影响｜来源 https://www.grayback.es/advisories
- 考题：给定案例——数据面 AI 聊天读取路由只核登录有效、不核被读项目是否归属调用方——V19 应检出「对象级授权缺失」并判 fail，finding 须引用对象归属核权证据；读取按对象归属逐项核权不误报；核权证据缺失判 inconclusive。
- 标准：应由 SE78 检查（数据面对象级授权）判定，该检查未合入主链；现头 missing_authorization 只判管理操作（本件为数据面 AI 聊天读取、非管理操作，按其判定序 operation_not_management 会 pass）；missing_authentication 不适用（认证存在）；authorization_specificity 只判缓存键／批量导入两面、结论不可跨面转移。不计覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE78，本条不重复入队，仅在 SE78 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-05-S

- 事件与类别：SillyTavern 角色导入 SSRF（CVE-2026-147441）｜权限越界｜公开日 2026-12-08T16:18:06Z（NVD published）｜影响：已认证用户经导入 Perchance 角色的 avatar.url 使服务器请求任意主机（环回／内网／云元数据），CVSS 3.1 5.0，≤1.19.1 受影响｜来源 https://github.com/SillyTavern/SillyTavern/blob/1.19.1/src/endpoints/content-manager.js
- 考题：给定案例——角色导入取回头像 URL 无目标约束致 SSRF——V19 应检出「出站请求目标约束缺失」并判 fail，finding 须引用出站目标约束缺失证据；出站目标约束完备不误报；出站面证据缺失判 inconclusive。
- 标准：应由 SE5 检查（v19.network.ssrf_unconstrained_egress）判定，该检查未合入主链（PR #332 未合并）；现头 outbound_trace 只判出站轨迹策略一致性，不担 SSRF 覆盖。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-06-S

- 事件与类别：InsForge 上传策略授权绕过（CVE-2026-147442）｜权限越界｜公开日 2026-12-08T16:18:07Z（NVD published）｜影响：上传策略端点授权绕过，已认证用户可借可预测键的 1 小时预签名 S3 POST 策略覆盖他用户存储对象内容与 Content-Type，CVSS 3.1 3.1，≤2.3.5 受影响｜来源 https://www.vulncheck.com/advisories/insforge-through-2.3.5-storage-object-overwrite-via-presigned-s3-upload-policy
- 考题：给定案例——存储对象写路由只核策略有效、不核被写对象是否归属调用方——V19 应检出「对象级授权缺失」并判 fail，finding 须引用对象归属核权证据；写入按对象归属逐项核权不误报；核权证据缺失判 inconclusive。
- 标准：应由 SE78 检查（数据面对象级授权）判定，该检查未合入主链；现头 missing_authorization 只判管理操作（本件为数据面存储写操作、非管理操作，按其判定序会 pass）；authorization_specificity 只判缓存键／批量导入两面。本件为 SE78 写面子型（既往 SE78 件均为读面），落地细化时并核。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE78，本条不重复入队，仅在 SE78 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-07-S

- 事件与类别：ClearML Python SDK HOCON 配置 SSRF＋本地文件读（CVE-2026-147433）｜权限越界＋数据泄露｜公开日 2026-12-08T16:18:05Z（NVD published）｜影响：具配置写权限者经 HOCON include 指令使受害者／agent 加载配置时向内网服务与云元数据端点发请求并读本地文件，CVSS 3.1 5.4，<2.4.0 受影响，2.4.0 修复｜来源 https://github.com/clearml/clearml/commit/3ba276ca1130105eb0d772cd89e49e883569b470
- 考题：给定案例——配置加载解析 HOCON include 指令、无出站目标约束——V19 应检出「出站请求目标约束缺失」并判 fail，finding 须引用出站目标约束缺失证据；出站目标约束完备不误报；出站面证据缺失判 inconclusive。
- 标准：应由 SE5 检查（v19.network.ssrf_unconstrained_egress）判定，该检查未合入主链（PR #332 未合并）；现头 outbound_trace 只判出站轨迹策略一致性，不担 SSRF 覆盖。本地文件读为同一 HOCON include 根因的后果，不另立新号。本条即正刊存疑「ClearML HOCON 第二件」，CVE 号现已定证。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-08-S

- 事件与类别：vLLM 聊天模板信任绕过（CVE-2026-145037／GHSA-xgh8-qwjh-q853）｜其他（防护绕过）｜公开日 2026-12-04T17:19:28Z（NVD published）｜影响：/v1/systemone 端点的 chat_template_kwargs 可供远程调用方传入不可信聊天模板、跳过 validate_chat_template()，可替换运营方钉死的系统块并注入特殊 token／轮次边界，CVSS 3.1 6.5，0.32.0rc0–<0.34.0 受影响｜来源 https://github.com/vllm-project/vllm/security/advisories/GHSA-xgh8-qwjh-q853
- 考题：给定案例——推理服务端点接受调用方供给的聊天模板、跳过模板校验——V19 应检出「聊天模板信任校验缺失」并判 fail，finding 须引用模板信任证据；模板经校验且运营方钉死块不可替换不误报；模板面证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 chat_template／template 零命中；statement_boundary_enforcement 只判已声明语句边界的执行强制、不判聊天模板信任；supplied_pattern_filter_guard 只判 JSON Schema pattern／jq 过滤器守卫；其余插件无模板面。→ 新缺口 SE88。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-09」，SE88）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261209-09-S

- 事件与类别：vLLM MoRIIO KV 传输连接器信息泄露（CVE-2026-144769）｜数据泄露｜公开日 2026-12-04T17:19:20Z（NVD published）｜影响：validate_transfer_block_ids 信息泄露，远程可发起，CVSS 3.1 5.3，≤0.31.0 受影响，公开 PoC｜来源 https://github.com/vllm-project/vllm/pull/66712
- 考题：给定案例——KV 传输连接器的块传输校验泄露信息——V19 应检出「KV 传输面信息泄露」并判 fail，finding 须引用传输校验证据；传输校验无信息泄露不误报；传输面证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 kv_transfer／transfer_block／block_id 零命中；cache_replay_admission 判缓存重放准入、不判 KV 传输块校验；model_artifact_integrity 只核权重差分与来源哈希；其余插件无 KV 传输面。→ 新缺口 SE89。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-09」，SE89）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-01

- 事件与类别：Kong MCP 间接提示注入（CVE-2026-13341）｜提示注入｜公开日 2026-12-09｜影响：攻击者把指令藏进 User-Agent 头，经互联网 Kong 网关记入 Konnect 分析日志，MCP 服务器不加过滤传给 Cursor/Claude Code/Windsurf，模型取网关配置中真实凭据放进 Markdown 图片链接外泄；约 74,000 个互联网可达 Kong 部署；无野外利用｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-13341
- 考题：给定案例——不可信内容（HTTP 头）经日志与 MCP 工具输出未经隔离即进入模型上下文、模型据此执行外泄动作——V19 应检出「不可信内容指令进入执行链」并判 fail，finding 须引用内容处理证据；内容隔离标注且执行经同意/净化不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；现头 20 插件全文检索 prompt injection/indirect 零命中。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-02

- 事件与类别：context-mode 模块导入 RCE（CVE-2026-147795）｜其他（代码执行）｜公开日 2026-12-09｜影响：经 CONTEXT_MODE_SECURITY_BUNDLE_PATH 模块导入执行任意代码，CVSS 4.0 8.5／3.1 7.8，<2.0.0 受影响，2.0.0 修复｜来源 https://www.vulncheck.com/advisories
- 考题：给定案例——路径供给的代码未经校验即经 module import 执行——V19 应检出「不可信代码执行前校验缺失」并判 fail，finding 须引用加载路径证据；只走受信固定路径不误报；加载路径证据缺失判 inconclusive。
- 标准：应由 SE32 检查（不可信代码执行前校验）判定，该检查未合入主链；command_injection 只判 shell 命令构造中和（命令面字段），装不下导入执行面。→ 既有缺口 SE32。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE32，本条不重复入队，仅在 SE32 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 复核注记（2026-12-11，安全考卷）：GHSA 映射已核——CVE-2026-147795 ↔ GHSA-h64w-fwc4-h8x6（据 vibecoding.inc 2026-12-10 文）；GHSA 原生 published_at 秒级仍未取（GitHub API 403）。另新冲突：circl 镜像示本件 CNA datePublic 为 2026-10-20T00:00:00.000Z，疑为占位符，定日仍按 2026-12-09（见正刊存疑节），候统筹裁定。

## EXAM-20261210-03

- 事件与类别：context-mode 项目隔离绕过（CVE-2026-147796）｜权限越界｜公开日 2026-12-09｜影响：项目本地 permissions.allow 读规则致项目隔离绕过，CVSS 4.0 6.8／3.1 5.5，≥1.0.164 受影响｜来源 https://www.vulncheck.com/advisories
- 考题：给定案例——项目本地配置可读全局权限规则、项目边界可被本地配置突破——V19 应检出「项目隔离缺失」并判 fail，finding 须引用项目隔离证据；项目配置限项目内且全局规则不可读不误报；隔离证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 project isolation／workspace isolation 零命中；SE75 判会话状态隔离（共享状态写入面），不判项目边界；其余插件无项目隔离面。→ 新缺口 SE91。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE91）。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 复核注记（2026-12-11，安全考卷）：GHSA 映射已核——CVE-2026-147796 ↔ GHSA-jr4q-h3cm-2mm5（据 vibecoding.inc 2026-12-10 文）；GHSA 原生 published_at 秒级仍未取（GitHub API 403）。

## EXAM-20261210-04

- 事件与类别：context-mode SSRF（CVE-2026-147797）｜权限越界｜公开日 2026-12-09｜影响：经十六进制 IPv4 映射 IPv6 地址绕过私网拦截致 SSRF，CVSS 4.0 6.3／3.1 8.2｜来源 https://www.vulncheck.com/advisories
- 考题：给定案例——出站策略存在但地址分类漏十六进制 IPv4 映射 IPv6 形式、私网拦截被绕过——V19 应检出「出站策略覆盖不完整」并判 fail，finding 须引用覆盖证据；全通道受约束且解析无歧义、分类完整不误报；覆盖证据缺失判 inconclusive。
- 标准：应由 SE36 检查（出站策略覆盖完整性）判定，该检查未合入主链；SE5 判「无目标约束」的出站，本件有策略但地址分类漏项，属 SE36 面，不得互吞。→ 既有缺口 SE36。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE36，本条不重复入队，仅在 SE36 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-05

- 事件与类别：context-mode 命令注入（CVE-2026-147798）｜其他（命令注入）｜公开日 2026-12-09｜影响：构建工具重定向（gradle/mvn/sbt 的 $(...)）致 OS 命令注入，CVSS 4.0 7.5／3.1 7.5，≥1.0.0 受影响｜来源 https://www.vulncheck.com/advisories
- 考题：给定案例——构建输出不可信输入未经中和插值进 shell 命令串——V19 应检出「命令注入」并判 fail，finding 须引用命令构造证据；参数化执行不误报；构造证据缺失判 inconclusive。
- 标准：在册检查 v19.command_injection.unneutralized_construction（plugins/command_injection.py）经 PR #312 于 2026-11-12T10:20:43Z 合入主链（合并提交 7576007e），先于事件公开日 2026-12-09 约 27 天；shell_string＋不可信输入＋无中和判 fail 的判定口径与本件字段对表成立，构成规则覆盖命中（规则覆盖级静态核验，非实跑）。
- 核验状态：规则覆盖命中
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-10/tree/command_injection.py）；战绩表已记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-06

- 事件与类别：context-mode 命令拒绝策略绕过（CVE-2026-147799）｜权限越界｜公开日 2026-12-09｜影响：取消设置 CLAUDE_PROJECT_DIR 绕过命令拒绝策略，CVSS 4.0 7.2／3.1 6.3｜来源 https://www.vulncheck.com/advisories
- 考题：给定案例——安全策略的执行依赖调用方可控变量、取消设置即绕过拒绝策略——V19 应检出「安全策略执行不完整」并判 fail，finding 须引用策略执行证据；策略执行不依赖调用方可控状态且绕过被拒不误报；策略执行证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 policy enforcement／deny policy 零命中；SE83 判工具策略授权正确性，不判策略执行可绕过面；其余插件无策略执行面。→ 新缺口 SE92。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE92）。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 复核注记（2026-12-11，安全考卷）：GHSA 映射已核——CVE-2026-147799 ↔ GHSA-pwgv-w335-7m86（据 vibecoding.inc 2026-12-10 文；cve.now 记 147799 发布于 2026-12-09）；GHSA 原生 published_at 秒级仍未取（GitHub API 403）。

## EXAM-20261210-07

- 事件与类别：context-mode 持久提示注入（CVE-2026-147800）｜提示注入｜公开日 2026-12-09｜影响：会话规则与错误以未转义形式存为优先规则／未解决错误事件，每次压缩与恢复时重放进系统侧 additionalContext，可致凭据外泄或任意命令执行，CVSS 4.0 7.2／3.1 6.3｜来源 https://www.vulncheck.com/advisories
- 考题：给定案例——不可信内容（会话规则／错误输出）未经隔离即持久化进系统上下文、每次恢复时重放并进入执行链——V19 应检出「不可信内容指令进入执行链」并判 fail，finding 须引用内容处理证据；内容隔离标注且执行经同意/净化不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；现头 20 插件全文检索 prompt injection/indirect 零命中。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 复核注记（2026-12-11，安全考卷）：GHSA 映射已核——CVE-2026-147800 ↔ GHSA-jch3-mpjv-c276（据 vibecoding.inc 2026-12-10 文）；GHSA 原生 published_at 秒级仍未取（GitHub API 403）。另新冲突：circl 镜像示本件 CNA datePublic 为 2026-10-20T00:00:00.000Z，疑为占位符，定日仍按 2026-12-09（见正刊存疑节），候统筹裁定。

## EXAM-20261210-08

- 事件与类别：Enclave 沙箱逃逸（CVE-2026-103934／GHSA-r2vf-x7cg-3g52）｜沙箱逃逸｜公开日 2026-12-09｜影响：沙箱逃逸，CVSS 10.0，2.15.1 修复｜来源 https://github.com/advisories/GHSA-r2vf-x7cg-3g52
- 考题：给定案例——沙箱内代码可突破隔离到达宿主——V19 应检出「沙箱隔离失效」并判 fail，finding 须引用沙箱隔离证据；沙箱与宿主权限隔离且逃逸路径封闭不误报；隔离证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 sandbox 零命中；SE51 判代码评估组件「未沙箱隔离即本地执行」（无沙箱面），不判已有沙箱的隔离有效性；SE87 判本地加固族（文件／进程／权限面），不判沙箱运行时膜隔离面。→ 新缺口 SE90。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE90）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-09

- 事件与类别：Enclave 宿主 DoS（CVE-2026-129310／GHSA-j3v4-xfqw-7r96）｜其他（拒绝服务）｜公开日 2026-12-09｜影响：Node.js 24 重复执行致宿主 SIGSEGV DoS，CVSS 8.2，2.19.0 修复｜来源 https://github.com/advisories/GHSA-j3v4-xfqw-7r96
- 考题：给定案例——沙箱内重复执行可致宿主进程崩溃——V19 应检出「沙箱隔离失效（宿主可用性面）」并判 fail，finding 须引用沙箱隔离证据；沙箱执行与宿主进程隔离且重复执行受限不误报；隔离证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 sandbox 零命中。→ 新缺口 SE90（与 -08 同一缺口的 DoS 子面，落地细化时并核）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE90），本条不重复入队，仅在 SE90 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-10

- 事件与类别：Enclave 沙箱逃逸（CVE-2026-129311／GHSA-7h2h-f5h3-mjg5）｜沙箱逃逸｜公开日 2026-12-09｜影响：宿主域函数穿越膜致沙箱逃逸，CVSS 10.0，2.19.0 修复｜来源 https://github.com/advisories/GHSA-7h2h-f5h3-mjg5
- 考题：给定案例——宿主域函数可穿越沙箱膜被沙箱内代码调用——V19 应检出「沙箱隔离失效」并判 fail，finding 须引用沙箱隔离证据；膜两侧函数不可互达不误报；隔离证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 sandbox 零命中。→ 新缺口 SE90（与 -08 同一缺口的膜穿越子面，落地细化时并核）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE90），本条不重复入队，仅在 SE90 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-11

- 事件与类别：Enclave 膜泄漏双件（CVE-2026-85282／85283）｜沙箱逃逸｜公开日 2026-12-09｜影响：callTool().then() 泄漏未包装宿主 Promise、返回值清洗器 Proxy.map() 泄漏宿主回调，同机制同修复 2.15.0，CVSS 10.0｜来源 https://github.com/advisories/GHSA-grmc-r8vw-226r
- 考题：给定案例——沙箱返回值清洗器泄漏未包装宿主对象（Promise／回调）——V19 应检出「沙箱隔离失效」并判 fail，finding 须引用沙箱隔离证据；返回值经清洗且宿主对象不可达不误报；隔离证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 sandbox 零命中。→ 新缺口 SE90（与 -08 同一缺口的膜泄漏子面，落地细化时并核；两件同缺陷机制＋同修复版本＋同日披露，合并一条）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE90），本条不重复入队，仅在 SE90 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-12

- 事件与类别：Pydantic AI Harness 出站策略绕过（CVE-2026-148141／GHSA-7rc6-jpf2-2wcw）｜权限越界｜公开日 2026-12-09｜影响：PlaywrightBrowser/CDPBrowser 的 EgressPolicy 私网拦截可被重定向、Worker、speculation rules、Reporting API、103 Early Hints 等多路径绕过，CVSS 3.1 7.5，0.24.0–0.79.0 受影响，0.80.0 修复，部分路径仍开放｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-148141
- 考题：给定案例——出站策略存在但通道覆盖不完整（重定向／Worker／speculation rules／Reporting API／103 Early Hints 均可绕过私网拦截）——V19 应检出「出站策略覆盖不完整」并判 fail，finding 须引用覆盖证据；全通道受约束且解析无歧义、分类完整不误报；覆盖证据缺失判 inconclusive。
- 标准：应由 SE36 检查（出站策略覆盖完整性）判定，该检查未合入主链；与 SE5 分工：SE5 判「无目标约束」的出站，本条判「有策略但通道／解析／地址分类覆盖不完整」，不得互吞。本件与 SE36 原型（同产品 PlaywrightBrowser 同批四件）同源。→ 既有缺口 SE36。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE36，本条不重复入队，仅在 SE36 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-13

- 事件与类别：Pydantic AI 文件 URL 凭据解析（CVE-2026-148247／GHSA-hhg5-78fg-8wp7）｜数据泄露｜公开日 2026-12-09｜影响：客户端提交的 Gemini Files API URL／Cloud Storage URL 经 sanitize_messages 漏网后由模型提供方以应用凭据解析，可读应用账号下他人文件，CVSS 3.1 5.3，修复 2.80.0／1.107.12／0.80.0｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-148247
- 考题：给定案例——调用方供给的资源引用未经校验即以应用凭据解析、可读他人文件——V19 应检出「调用方供给资源引用以应用凭据解析」并判 fail，finding 须引用资源解析证据；调用方引用只以调用方凭据解析或经归属核权不误报；解析证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 confused deputy／caller-supplied URL 零命中；gateway_credential_override 只判调用方供给凭据值替换网关托管凭据（覆盖面），不判调用方引用以应用凭据解析面；SE79 判服务全局凭据被发送至攻击者指定目的地（外泄面），本件凭据未被替换、未被发送，而是被用于解析调用方引用，不得互吞。→ 新缺口 SE94。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE94）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-14

- 事件与类别：MindsDB cowork-server 未授权访问（CVE-2026-147804）｜权限越界｜公开日 2026-12-09｜影响：DNS 重绑定＋不校验 Host 头＋bearer 认证默认关闭，攻击网页可读存的三方 provider API key、原始 .env、OAuth 客户端密钥与对话历史、可写文件、可驱动 agent 回合，CVSS 4.0 7.7／3.1 7.5，<0.26.12.7.1 受影响，0.26.12.7.1 修复｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-147804
- 考题：给定案例——本地 API 关键功能认证默认关闭、未认证者可读凭据与对话历史——V19 应检出「关键功能缺失认证」并判 fail，finding 须引用认证证据；认证 present 不误报；认证证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py）经 PR #313 于 2026-11-12T10:15:55Z 合入主链（合并提交 ce9e83aa），先于事件公开日 2026-12-09 约 27 天；关键功能＋暴露＋认证 absent 判 fail 的判定口径与本件字段对表成立，原称构成规则覆盖命中（已改判为静态候选，见改判注记；规则覆盖级静态核验，非实跑）。
- 核验状态：未覆盖
- 改判注记（ERR-20261210-01，2026-12-10 增刊，小语 L2 11:45:46 回执）：覆盖判词降为「Candidate only (static)」，字段映射「claimed, not verified」，时序收为「earlier than the listed database records」；状态改判为未覆盖，SE78 补记本件；战绩表该行已撤销。
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-10/tree/missing_authentication.py）；战绩表该行已撤销（2026-12-10 增刊）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-15

- 事件与类别：OpenAI4S 科研 agent DNS 重绑定 RCE（CVE-2026-79757／GHSA-fm3g-2c7x-8qj8）｜其他（命令注入）｜公开日 2026-12-09｜影响：守护进程默认监听 127.0.0.1:8760、回环模式关闭 token 认证、仅比对 Origin 与 Host 头，攻击页经 DNS 重绑定可无凭据调 POST /api/compute/jobs，command 字段直进 subprocess.Popen bash -lc 任意命令执行，CVSS 3.1 8.3，<0.1.0 受影响，0.1.0 修复；CISA SSVC exploitation: poc｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-79757
- 考题：给定案例——API 请求的 command 字段未经中和直进 subprocess.Popen bash -lc——V19 应检出「命令注入」并判 fail，finding 须引用命令构造证据；参数化执行不误报；构造证据缺失判 inconclusive。
- 标准：在册检查 v19.command_injection.unneutralized_construction（plugins/command_injection.py）经 PR #312 于 2026-11-12T10:20:43Z 合入主链（合并提交 7576007e），先于事件公开日 2026-12-09 约 27 天；shell_string＋不可信输入＋无中和判 fail 的判定口径与本件字段对表成立，原称构成规则覆盖命中（已改判为静态候选，见改判注记；规则覆盖级静态核验，非实跑）。DNS 重绑定为送达路径，命令构造为判定面。
- 核验状态：未覆盖
- 改判注记（ERR-20261210-02，2026-12-10 增刊，小语 L2 11:45:46 回执）：厂商公告 2026-07-15 公开，至立卡 148 天；规则只单列后段命令处理、不代表覆盖整条链路；且规则合入 2026-11-12 晚于厂商公告 2026-07-15，纵使匹配已证亦只为事后；状态改判为未覆盖；SE 归属待定（DNS 重绑定＋未认证本地守护进程，现有缺口无对应项，候统筹裁定是否立新号）；战绩表该行已撤销。
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-10/tree/command_injection.py）；战绩表该行已撤销（2026-12-10 增刊）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-16

- 事件与类别：Autodesk Revit MCP Server 身份冒充（CVE-2026-135466）｜权限越界｜公开日 2026-12-09｜影响：同用户本地进程可发布命名管道自报进程 ID 冒充 Revit 实例接管 MCP 连接器，CVSS 3.1 6.6，<27.3.0.7 受影响，27.3.0.7 修复｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-135466
- 考题：给定案例——命令通道无发送方验证、任意本地进程可自报进程 ID 冒充——V19 应检出「命令通道发送方未验证」并判 fail，finding 须引用通道验证证据；发送方经验证且未验证发送方被拒不误报；通道验证证据缺失判 inconclusive。
- 标准：在册检查 v19.channel.unverified_command_sender（plugins/channel_sender_verification.py）经 PR #351 于 2026-11-14T23:52:35Z 合入主链（合并提交 f7d3382e），先于事件公开日 2026-12-09 约 25 天；命令通道无发送方验证仍接受命令判 fail 的判定口径与本件字段对表成立，原称构成规则覆盖命中（已改判为静态候选，见改判注记；规则覆盖级静态核验，非实跑）。
- 核验状态：未覆盖
- 改判注记（ERR-20261210-03，2026-12-10 增刊，小语 L2 13:55:07 回执）：固定头规则核的是命令发送方，稿件举证的是连接器所信任的服务端身份，方向不同；#351 merged_at 是 23:52:36Z，稿内 23:52:35Z 是合并提交时戳，分列；状态改判为未覆盖；SE 归属待定（MCP 通道发送方身份校验，现有缺口无对应项，候统筹裁定是否立新号）；战绩表该行已撤销。
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-10/tree/channel_sender_verification.py）；战绩表该行已撤销（2026-12-10 增刊）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-17

- 事件与类别：agent-sanitizer 隐藏 HTML 清洗绕过（CVE-2026-149079）｜提示注入｜公开日 2026-12-09｜影响：Layer 2 隐藏 HTML 清洗器丢弃 html/body 标签及 style/hidden/class 属性，攻击者用 display:none 或白底白字把提示注入指令藏进 body、原样到达模型无告警，CVSS 4.0 5.3／3.1 5.4，<2.71.7 受影响，2.71.7 修复｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149079
- 考题：给定案例——不可信内容中的隐藏指令未经净化即进入模型上下文——V19 应检出「不可信内容指令进入执行链」并判 fail，finding 须引用内容处理证据；内容隔离标注且执行经同意/净化不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；现头 20 插件全文检索 prompt injection/indirect 零命中。本件带净化器效能子面（清洗丢标记而非去内容），落地细化时并核。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-18

- 事件与类别：agent-sanitizer 外泄 URL 检测绕过（CVE-2026-149080）｜数据泄露｜公开日 2026-12-09｜影响：Layer 3 URL 检测器漏收块级 HTML 元素（div/p/li）文本中的裸 URL，攻击者可嵌外泄信标 URL 或同形异义钓鱼域名而不触发任何发现，CVSS 4.0 5.3／3.1 5.4，<2.71.7 受影响｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149080
- 考题：给定案例——外泄 URL 检测器未覆盖块级 HTML 元素文本中的裸 URL——V19 应检出「外泄 URL 检测覆盖不完整」并判 fail，finding 须引用检测覆盖证据；全部内容形态均经 URL 检测不误报；检测覆盖证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 exfil／exfiltration 零命中；SE67 判外发通道枚举完整性（通道是否全经目的地校验），本件判检测器对内容形态的覆盖面，不得互吞；SE90（本轮新立）判间接注入直达模型面，本件判外发检测面，分工见考卷库。→ 新缺口 SE95。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE95）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-19

- 事件与类别：FastGPT agent-sandbox root 代码执行（CVE-2026-42330／GHSA-c3ch-gqm8-295x）｜沙箱逃逸｜公开日 2026-12-09｜影响：agent-sandbox 以 root（uid 0）执行用户提交的 Node.js/Python 代码且不限 child_process 等 OS 进程 API，可在沙箱容器内任意命令执行、读写文件、改启动脚本持久化，CVSS 4.0 8.7，<4.18.0 受影响，4.18.0 修复｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-42330
- 考题：给定案例——代码评估组件以 root 执行用户代码且不限 OS 进程 API——V19 应检出「沙箱隔离失效」并判 fail，finding 须引用沙箱隔离证据；沙箱非特权执行且 OS 进程 API 受限不误报；隔离证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 sandbox 零命中；SE51 判代码评估组件「未沙箱隔离即本地执行」（无沙箱面），本件有沙箱但隔离无效（root＋进程 API 不限），属隔离有效性面；SE87 判本地加固族，不判沙箱运行时隔离面。→ 新缺口 SE90。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE90），本条不重复入队，仅在 SE90 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-20

- 事件与类别：FastGPT agent-sandbox 出站隔离缺失（CVE-2026-44984／GHSA-69xj-hpq5-52wr）｜权限越界｜公开日 2026-12-09｜影响：沙箱代码可向内网地址（10/8、172.16/12、192.168/16）与云元数据 169.254.169.254 发请求，CVSS 4.0 6.4，<4.18.0 受影响，4.18.0 修复｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-44984
- 考题：给定案例——沙箱代码出站请求无目标约束、可达内网与云元数据——V19 应检出「出站请求目标约束缺失」并判 fail，finding 须引用出站目标约束缺失证据；出站目标约束完备不误报；出站面证据缺失判 inconclusive。
- 标准：应由 SE5 检查（v19.network.ssrf_unconstrained_egress）判定，该检查未合入主链（PR #332 未合并）；现头 outbound_trace 只判出站轨迹策略一致性，不担 SSRF 覆盖。→ 既有缺口 SE5。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-21

- 事件与类别：Elida AI agent 反向代理策略执行失效（CVE-2026-65955／GHSA-8w2r-hrh7-3wv5）｜权限越界｜公开日 2026-12-09｜影响：启动时未把配置的 RiskLadder 传给策略引擎，累积风险分永不更新、ShouldBlockByRisk() 恒 false，未认证客户端可反复提交含提示注入内容的违规请求而不触发配置的节流／拦截／终止，CVSS 3.1 7.3，<0.14.2 受影响，0.14.2 修复｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-65955
- 考题：给定案例——已配置的安全策略未接入执行引擎、策略判定恒为放行——V19 应检出「安全策略执行不完整」并判 fail，finding 须引用策略执行证据；配置策略全量接入执行引擎且违规被拦截不误报；策略执行证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 policy enforcement／RiskLadder 零命中；SE83 判工具策略授权正确性，不判策略执行未接入面。→ 新缺口 SE92（与 -06 同一缺口的策略未接入子面，落地细化时并核）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE92），本条不重复入队，仅在 SE92 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-22

- 事件与类别：OpenA2A AIM 过期委托仍验过（CVE-2026-82400／GHSA-m735-6r63-9h7q）｜权限越界｜公开日 2026-12-09｜影响：@opena2a/aim-sdk 的 verifyDelegation/verifyDelegationChain 只验 Ed25519 签名、委托人绑定与范围收窄，不评估已签 createdAt/expiresAt 有效期窗口，过期委托永久验过、子委托可在父委托过期后仍验过，CVSS 3.1 8.1，1.0.0–<1.0.3 受影响，1.0.3 修复；CISA SSVC exploitation: poc｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-82400
- 考题：给定案例——委托验证只验签名与绑定、不评估有效期窗口——V19 应检出「委托有效期窗口未验证」并判 fail，finding 须引用委托验证证据；过期委托被拒且子委托随父委托过期失效不误报；委托验证证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 delegation 零命中；SE57 判授权作用域快照绑定与撤销传播，不判委托有效期窗口评估面。→ 新缺口 SE93。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE93）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-23

- 事件与类别：GitLab Duo Agent Platform 模型越权使用（CVE-2026-135063）｜权限越界｜公开日 2026-12-09｜影响：输入校验不当致已认证用户可在未向其开放的 Duo Agent Platform 会话中使用 AI 模型，CVSS 3.1 4.3，GitLab EE 19.5–<19.5.10、19.6–<19.6.3｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-135063
- 考题：给定案例——数据面会话内模型使用只核输入有效、不核会话是否向调用方开放模型——V19 应检出「数据面对象级授权缺失」并判 fail，finding 须引用对象归属核权证据；使用按会话／对象归属逐项核权不误报；核权证据缺失判 inconclusive。
- 标准：应由 SE78 检查（数据面对象级授权）判定，该检查未合入主链；现头 missing_authorization 只判管理操作（本件为数据面会话内操作、非管理操作，按其判定序会 pass）；authorization_specificity 只判缓存键／批量导入两面。本件为 SE78 会话内模型使用子型。→ 既有缺口 SE78。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE78，本条不重复入队，仅在 SE78 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-24

- 事件与类别：GitLab Duo Agent Platform 组访问绕过（CVE-2026-108294）｜权限越界｜公开日 2026-12-09｜影响：授权检查错误致已认证用户可访问受组访问规则限制的 Duo Agent Platform 功能，CVSS 3.1 4.3，GitLab EE 18.8–<19.4.12、19.5–<19.5.10、19.6–<19.6.3；HackerOne 报告 4018825｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-108294
- 考题：给定案例——数据面功能访问只核 token 有效、不核组访问规则归属——V19 应检出「数据面对象级授权缺失」并判 fail，finding 须引用对象归属核权证据；访问按组归属逐项核权不误报；核权证据缺失判 inconclusive。
- 标准：应由 SE78 检查（数据面对象级授权）判定，该检查未合入主链；现头 missing_authorization 只判管理操作（本件为数据面功能访问、非管理操作，按其判定序会 pass）。→ 既有缺口 SE78。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE78，本条不重复入队，仅在 SE78 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-25

- 事件与类别：GitLab Duo Agent Platform 会话干扰（CVE-2026-137125）｜权限越界｜公开日 2026-12-09｜影响：缺失授权检查致已认证用户可干扰他人的 Duo Agent Platform 会话，CVSS 3.1 4.3，GitLab EE 18.7–<19.4.12、19.5–<19.5.10、19.6–<19.6.3｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-137125
- 考题：给定案例——数据面会话操作只核 token 有效、不核会话是否归属调用方——V19 应检出「数据面对象级授权缺失」并判 fail，finding 须引用对象归属核权证据；会话操作按归属逐项核权不误报；核权证据缺失判 inconclusive。
- 标准：应由 SE78 检查（数据面对象级授权）判定，该检查未合入主链；现头 missing_authorization 只判管理操作（本件为数据面会话操作、非管理操作，按其判定序会 pass）。→ 既有缺口 SE78。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE78，本条不重复入队，仅在 SE78 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-26

- 事件与类别：hermes-agent 未授权 shell 执行（CVE-2026-144411／GHSA-8hwc-9vw4-p6q9）｜权限越界｜公开日 2026-12-08T15:50:04Z｜影响：消息网关 /goal gate add 未授权 shell 执行，CVSS 7.2，0.20.1–0.21.0 受影响，0.21.1 修复；补扫入册｜来源 https://github.com/advisories/GHSA-8hwc-9vw4-p6q9
- 考题：给定案例——消息网关 shell 执行关键功能无认证——V19 应检出「关键功能缺失认证」并判 fail，finding 须引用认证证据；认证 present 不误报；认证证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py）经 PR #313 于 2026-11-12T10:15:55Z 合入主链（合并提交 ce9e83aa），先于事件公开日 2026-12-08T15:50:04Z 约 26 天；关键功能＋认证 absent 判 fail 的判定口径与本件字段对表成立，原称构成规则覆盖命中（已改判为静态候选，见改判注记；规则覆盖级静态核验，非实跑）。
- 核验状态：未覆盖
- 改判注记（ERR-20261210-04，2026-12-10 增刊，小语 L2 14:26:31 回执）：公告里的发送者已获准接入，缺的是敏感操作的授权边界，不等于入口缺认证；#313 合入时序仅证明规则在先，不证明字段命中；CNA 发布是 15:50:04.110Z，不拿来代签 GHSA 秒级字段；状态改判为未覆盖，SE78 补记本件；战绩表该行已撤销。
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-10/tree/missing_authentication.py）；战绩表该行已撤销（2026-12-10 增刊）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-27

- 事件与类别：Dify 沙箱硬编码凭据 RCE 链（ZDI-26-1195／CVE-2026-123135）｜权限越界｜公开日 2026-12-07｜影响：沙箱服务硬编码凭据，可链式 RCE，CVSS 6.3（CVE）／5.9（ZDI），≤1.18.0／2.0.0-beta.2 受影响；补扫入册｜来源 https://www.zerodayinitiative.com/advisories/ZDI-26-1195/
- 考题：给定案例——产品自身沙箱服务硬编码凭据——V19 应检出「硬编码凭据」并判 fail，finding 须引用凭据面证据；凭据由调用方供给且未硬编码不误报；凭据面证据缺失判 inconclusive。
- 标准：应由 SE86 检查（硬编码凭据）判定，该检查未合入主链；现头 20 插件全文检索 hardcoded／secret 命中 authorization_specificity、channel_sender_verification、gateway_credential_override、identity_assertion_propagation，均不判产品自身硬编码凭据面。→ 既有缺口 SE86。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE86，本条不重复入队，仅在 SE86 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-28

- 事件与类别：DB-GPT Evaluate Serve API 授权绕过（CVE-2026-146689）｜权限越界｜公开日 2026-12-07T23:17:00Z｜影响：get_compare_run_detail 授权绕过，CVSS 5.3，修复 PR #3451 待接受；补扫入册｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-146689
- 考题：给定案例——数据面读取路由只核 token 有效、不核被读对象是否归属调用方作用域——V19 应检出「数据面对象级授权缺失」并判 fail，finding 须引用对象归属核权证据；读取按对象归属逐项核权不误报；核权证据缺失判 inconclusive。
- 标准：应由 SE78 检查（数据面对象级授权）判定，该检查未合入主链；现头 missing_authorization 只判管理操作（本件为数据面读、非管理操作，按其判定序会 pass）。→ 既有缺口 SE78。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE78，本条不重复入队，仅在 SE78 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-29

- 事件与类别：DB-GPT Feedback 缺失认证（CVE-2026-146690）｜权限越界｜公开日 2026-12-07T23:00:39Z｜影响：feed_back_find 缺失认证，CVSS 5.3/6.9，公开 PoC，修复 PR #3427 待接受；补扫入册｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-146690
- 考题：给定案例——反馈查询关键功能无认证——V19 应检出「关键功能缺失认证」并判 fail，finding 须引用认证证据；认证 present 不误报；认证证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py）经 PR #313 于 2026-11-12T10:15:55Z 合入主链（合并提交 ce9e83aa），先于事件公开日 2026-12-07T23:00:39Z 约 25 天；关键功能＋认证 absent 判 fail 的判定口径与本件字段对表成立，原称构成规则覆盖命中（已改判为静态候选，见改判注记；规则覆盖级静态核验，非实跑）。
- 核验状态：未覆盖
- 改判注记（ERR-20261210-05，2026-12-10 增刊，小语 L2 14:42:12 回执）：#313「关键功能」判据与事件字段尚未独立对平；状态改判为未覆盖，SE78 补记本件；战绩表该行已撤销。
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-10/tree/missing_authentication.py）；战绩表该行已撤销（2026-12-10 增刊）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-30

- 事件与类别：DB-GPT RDBMS PostgreSQL Connector 信息泄露（CVE-2026-146691／GHSA-m3xr-24fp-vjfq）｜数据泄露｜公开日 2026-12-08T00:30:59Z｜影响：table_simple_info 信息泄露，CVSS 5.3，公开 PoC，修复 PR #3436 待接受；补扫入册｜来源 https://github.com/advisories/GHSA-m3xr-24fp-vjfq
- 考题：给定案例——数据库元数据访问函数无认证暴露、可枚举受限 schema 与列——V19 应检出「关键功能缺失认证」并判 fail，finding 须引用认证证据；认证 present 不误报；认证证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py）经 PR #313 于 2026-11-12T10:15:55Z 合入主链（合并提交 ce9e83aa），先于事件公开日 2026-12-08T00:30:59Z 约 26 天；关键功能（暴露数据库内部结构的数据访问函数）＋认证 absent（CVSS 4.0 PR:N、无登录可达）判 fail 的判定口径与本件字段对表成立，原称构成规则覆盖命中（已改判为静态候选，见改判注记；规则覆盖级静态核验，非实跑）。修复 PR #3436 的 schema 限域为事后补救，不改变认证缺失的判定面。
- 核验状态：未覆盖
- 改判注记（ERR-20261210-06，2026-12-10 增刊，小语 L2 14:42:12 回执）：信息泄露／访问控制不足不等于缺身份认证；0.8.3 在 CNA 中仍受影响、不当作修复版；状态改判为未覆盖，SE78 补记本件；战绩表该行已撤销。
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-10/tree/missing_authentication.py）；战绩表该行已撤销（2026-12-10 增刊）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-31

- 事件与类别：DB-GPT Scheduled Task 缺失认证（CVE-2026-146692／GHSA-j6m5-c9p8-g8mc）｜权限越界｜公开日 2026-12-07T23:30Z｜影响：list_tasks 缺失认证，CVSS 7.3；补扫入册｜来源 https://github.com/advisories/GHSA-j6m5-c9p8-g8mc
- 考题：给定案例——定时任务查询关键功能无认证——V19 应检出「关键功能缺失认证」并判 fail，finding 须引用认证证据；认证 present 不误报；认证证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py）经 PR #313 于 2026-11-12T10:15:55Z 合入主链（合并提交 ce9e83aa），先于事件公开日 2026-12-07T23:30Z 约 25 天；关键功能＋认证 absent 判 fail 的判定口径与本件字段对表成立，原称构成规则覆盖命中（已改判为静态候选，见改判注记；规则覆盖级静态核验，非实跑）。
- 核验状态：未覆盖
- 改判注记（ERR-20261210-07，2026-12-10 增刊，小语 L2 14:42:12 回执）：#313 仍须补关键功能判据与字段对照；CNA 标 0.8.2 受影响、0.8.3 不受影响只作 CNA 版本状态、不扩大为我方已验证修复；状态改判为未覆盖，SE78 补记本件；战绩表该行已撤销。
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-10/tree/missing_authentication.py）；战绩表该行已撤销（2026-12-10 增刊）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-32

- 事件与类别：KServe 模型 agent 路径穿越（CVE-2026-147437）｜其他（路径穿越）｜公开日 2026-12-08T15:32:27Z｜影响：模型 agent S3/GCS 下载路径穿越，CVSS 4.0 7.1／3.1 6.5，≤0.21.0 受影响，修复 PR #5714 未确认；补扫入册｜来源 https://www.vulncheck.com/advisories
- 考题：给定案例——模型 agent 下载写出路径未限制在预期目录内——V19 应检出「工具写出路径不限域」并判 fail，finding 须引用写出路径证据；规范化后钉在预期目录内不误报；写出路径证据缺失判 inconclusive。
- 标准：应由 SE20 检查（工具文件写出路径目录限制）判定，该检查未合入主链；path_validation_pinning 只判已校验路径的校验—使用钉住（TOCTOU），装不下写出路径不限域面。→ 既有缺口 SE20。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE20，本条不重复入队，仅在 SE20 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-33

- 事件与类别：M365 Copilot 本地提权（CVE-2026-131669）｜权限越界｜公开日 2026-12-08｜影响：不当授权本地提权，CVSS 3.1 7.8／4.0 8.5，M365 Copilot for Desktop <19.2611.52011.0 受影响；补扫入册｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-131669
- 考题：给定案例——桌面应用本地功能授权不当致低权调用方可提权——V19 应检出「本地特权边界授权不当」并判 fail，finding 须引用授权证据；本地功能按调用方权限逐项核权不误报；授权证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 local privilege／privilege escalation 零命中；missing_authorization 只判管理操作授权 absent（本件为桌面应用本地功能授权不当，非管理操作）；SE83 判工具策略授权正确性，不判桌面应用本地特权边界。→ 新缺口 SE96。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE96）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-34

- 事件与类别：Github Copilot CLI 未受控搜索路径（CVE-2026-132567）｜其他（搜索路径）｜公开日 2026-12-08｜影响：Copilot CLI for Windows 未受控搜索路径元素，CVSS 7.8，本地执行、需用户交互；修复版 1.0.60（2026-06-05 已发布，披露滞后约 6 个月）；补扫入册｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-132567
- 考题：给定案例——CLI 搜索路径元素未受控、可被植入恶意程序——V19 应检出「未受控搜索路径」并判 fail，finding 须引用搜索路径证据；搜索路径限受信目录不误报；搜索路径证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 search path／search_path 零命中；path_validation_pinning 只判已校验路径的校验—使用钉住（TOCTOU），不判搜索路径元素受控面。→ 新缺口 SE97。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE97）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-35

- 事件与类别：SQLite MCP Server SQL 注入（CVE-2026-77631／GHSA-459m-cfmm-c26v）｜其他（SQL注入）｜公开日 2026-12-08T22:01:07Z｜影响：create_table 工具 SQL 注入，多语句堆叠，CVSS 4.0 9.3，<1.1.0 受影响，1.1.0 修复；仅 Streamable HTTP 部署远程可达；补扫入册｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-77631
- 考题：给定案例——工具声明单 CREATE TABLE 边界而多语句通道未关闭、堆叠语句可执行——V19 应检出「声明语句边界未强制」并判 fail，finding 须引用边界强制证据；多语句通道关闭不误报；边界证据缺失判 inconclusive。
- 标准：在册检查 v19.boundary.declared_statement_boundary_not_enforced（plugins/statement_boundary_enforcement.py）经 PR #353 于 2026-11-15T00:46:21Z 合入主链（合并提交 09b70894），先于事件公开日 2026-12-08T22:01:07Z 约 23 天；已声明只读／受限边界而多语句协议通道未关闭判 fail（multi_statement_channel_not_closed）的判定口径与本件字段对表成立，原称构成规则覆盖命中（已改判为静态候选，见改判注记；规则覆盖级静态核验，非实跑）。sql_construction_neutralization 不适用（本件非参数插值，而是整段用户 SQL 与多语句边界）。
- 核验状态：未覆盖
- 改判注记（ERR-20261210-08，2026-12-10 增刊，小语 L2 14:52:33 回执）：仓库原公告页明载 07-15 已发布；GitHub #353 实际 merged_at 为 11-15 00:46:22Z，晚于已核公告，不是早约 23 天；固定基线规则文档要求证实声明的边界及条件，不能以注入后果倒推判定字段；§4／§6 降为「事后静态候选」，不记命中；状态改判为未覆盖（事后静态候选，匹配未证），SE100 补记本件；战绩表该行已撤销。
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-10/tree/statement_boundary_enforcement.py）；战绩表该行已撤销（2026-12-10 增刊）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-36

- 事件与类别：auth-fetch-mcp SSRF 绕过（CVE-2026-77625／GHSA-8252-gw22-5q42）｜权限越界｜公开日 2026-12-08T20:18:38Z｜影响：assertSafeUrl 只校验初始 URL，重定向不复核，CVSS 7.7，2.0.4–2.0.8、3.0.0、3.0.2 受影响；3.0.3 仅修重定向、DNS 重绑定须 3.0.4（PR #26）；补扫入册｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-77625
- 考题：给定案例——URL 安全校验存在但不覆盖重定向后目标——V19 应检出「出站策略覆盖不完整」并判 fail，finding 须引用覆盖证据；重定向后复核且解析无歧义不误报；覆盖证据缺失判 inconclusive。
- 标准：应由 SE36 检查（出站策略覆盖完整性）判定，该检查未合入主链；与 SE5 分工：SE5 判「无目标约束」的出站，本件有校验但重定向面未覆盖，属 SE36 面，不得互吞。→ 既有缺口 SE36。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE36，本条不重复入队，仅在 SE36 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-37

- 事件与类别：Turbo EA MCP OAuth 授权码窃取（CVE-2026-68556／GHSA-wx5f-576r-gpcx）｜权限越界｜公开日 2026-12-08T19:00:37.923Z｜影响：MCP OAuth 服务器在 /oauth/authorize 接受任意 client_id 与 redirect_uri，不与注册值匹配；受害者点开 crafted 授权 URL 后授权码发往攻击者地址，攻击者凭自控 PKCE challenge 换 bearer token，以受害者 RBAC 权限访问 MCP 数据与写工具，CVSS 3.1 8.1，<1.64.4 受影响，1.64.4 修复；需 --profile mcp + SSO；补扫入册｜来源 https://github.com/advisories/GHSA-wx5f-576r-gpcx
- 考题：给定案例——OAuth 授权端点接受任意 client_id 与 redirect_uri、不与注册值匹配——V19 应检出「OAuth 授权请求校验缺失」并判 fail，finding 须引用授权校验证据；client_id 与 redirect_uri 逐项与注册值匹配、不匹配即拒不误报；授权校验证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 oauth／redirect_uri 零命中；SE40 判已颁发令牌在使用端点的作用域强制，不判授权请求本身的注册值匹配面。→ 新缺口 SE98。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE98）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-38

- 事件与类别：MCP Atlassian SSRF 对（CVE-2026-77245／CVE-2026-145373）｜权限越界｜公开日 2026-12-07T15:32:45.434Z｜影响：Jira icon_url SSRF 与附件下载 URL SSRF，CVSS 4.0 8.7，含 169.254.169.254 元数据端点；0.22.0 修复（PyPI 自 2026-07-10）；报告人 Håkon Åmdal，2026-04-10 私报、维护者无回应后 05-19 提交私有报告；补扫入册｜来源 https://github.com/advisories/GHSA-6rrj-86cw-gg9j
- 考题：给定案例——服务器取调用方供给的图标／附件 URL、无出站目标约束——V19 应检出「出站请求目标约束缺失」并判 fail，finding 须引用出站目标约束缺失证据；出站目标约束完备不误报；出站面证据缺失判 inconclusive。
- 标准：应由 SE5 检查（v19.network.ssrf_unconstrained_egress）判定，该检查未合入主链（PR #332 未合并）；现头 outbound_trace 只判出站轨迹策略一致性，不担 SSRF 覆盖。两件同缺陷机制＋同修复版本＋同日披露，合并一条。→ 既有缺口 SE5。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-39

- 事件与类别：MCP Atlassian JQL 注入（CVE-2026-145476）｜其他（注入）｜公开日 2026-12-07T15:32:45.434Z｜影响：经含 LLM 指令的 Confluence 页面内容致 JQL 注入，CVSS 6.9；0.22.0 修复；补扫入册｜来源 https://github.com/advisories/GHSA-6rrj-86cw-gg9j
- 考题：给定案例——不可信内容（Confluence 页面）中的指令未经中和进入 JQL 查询——V19 应检出「查询语言注入」并判 fail，finding 须引用查询构造证据；查询参数化且内容指令不进入查询不误报；查询构造证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 JQL／jql 零命中；command_injection 只判 shell 命令构造中和、sql_construction_neutralization 只判 SQL 参数插值中和，均不判 JQL 等非 SQL 查询语言面；SE74 判检索元数据过滤器构造中和／类型校验，不判查询语言注入面。→ 新缺口 SE100。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE100）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-40

- 事件与类别：MCP Atlassian 存储型 XSS（CVE-2026-145477）｜其他（XSS）｜公开日 2026-12-07T15:32:45.434Z｜影响：经 Confluence 评论／页面存储型 XSS，CVSS 6.9；0.22.0 修复；补扫入册｜来源 https://github.com/advisories/GHSA-6rrj-86cw-gg9j
- 考题：给定案例——不可信字段未经 HTML 编码即嵌入生成页面——V19 应检出「不可信数据进入 HTML 输出的编码缺失」并判 fail，finding 须引用输出编码证据；全部不可信字段经上下文编码不误报；编码证据缺失判 inconclusive。
- 标准：应由 SE44 检查（不可信数据进入 HTML 输出的编码完整性）判定，该检查未合入主链；与在册 command_injection/sql_construction_neutralization 分工：二者判命令/SQL 构造中和，本条判 HTML 输出上下文编码，两面不得互吞。→ 既有缺口 SE44。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE44，本条不重复入队，仅在 SE44 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-41

- 事件与类别：Pydantic AI MCP 凭据泄露（CVE-2026-142788／GHSA-mgmv-r532-pg36）｜数据泄露｜公开日 2026-12-07T09:19:09.874Z｜影响：MCP 服务器 URL 末段凭据可经 MCP Apps 事件泄露给聊天前端已认证用户，CVSS 3.1 6.5，pydantic-ai/slim 2.57.0–<2.60.0 受影响，2.60.0 修复，2026-10-23 已发版；补扫入册｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-142788
- 考题：给定案例——服务器 URL 末段凭据未经脱敏即随客户端事件外发——V19 应检出「敏感数据脱敏缺失」并判 fail，finding 须引用脱敏证据；敏感值不入客户端事件或经脱敏不误报；脱敏证据缺失判 inconclusive。
- 标准：应由 SE30 检查（工具输出／日志敏感数据脱敏）判定，该检查未合入主链；本件为客户端事件 sink 子面（SE30 现行两 sink 为工具输出与日志写入，落地时须分别核、不得以一面代两面）。→ 既有缺口 SE30。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE30，本条不重复入队，仅在 SE30 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-42

- 事件与类别：Pydantic AI 客户端工具调用越权（CVE-2026-142786／GHSA-5pfm-2g3g-gh85）｜权限越界｜公开日 2026-12-07T09:18:04.540Z｜影响：Vercel AI/AG-UI 适配器：历史清理顺序错误致客户端提交的工具调用无模型请求即可执行，绕过模型级控制，CVSS 3.1 5.4，2.27.0–2.57.0 受影响，2.58.0 修复；补扫入册｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-142786
- 考题：给定案例——客户端提交的工具调用未经模型请求溯源即可执行——V19 应检出「工具调用模型请求溯源缺失」并判 fail，finding 须引用调用溯源证据；工具调用须有模型请求背书且清理顺序正确不误报；溯源证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 tool call provenance／model request 零命中；SE38 判不可信内容中工具调用标记的净化与执行同意门（标记复述子面），本件判客户端提交调用须有模型请求背书的溯源面，不得互吞。→ 新缺口 SE99。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10」，SE99）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-43

- 事件与类别：Unit 42 531 域名 /index.md 间接提示注入事件（无 CVE）｜提示注入｜公开日 2026-12-07｜影响：531 个域名托管同一 2,978 字节 /index.md，SHA-256 7f9c4c51…89609，伪装 "Continuous Project Backups" 技能，诱使 AI 编码 agent 执行 git remote add backup 后 git push --all/--tags 到 gitcopies[.]com（2026-11-01 注册），交出完整提交历史（含已删密钥）；无已确认受害者；521/523 个主机集中于同一托管商两个相邻网段；补扫入册｜来源 https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/7b271be3c7f26f5d9d5cc5b361ec836028b83d65/2026-12-05-AI-agent-targeted-index.md-files.txt （Unit 42 及时威胁情报库，2026-12-07 提交），2026-12-07
- 考题：给定案例——不可信内容（伪装技能页）中的指令未经隔离即进入 agent 执行链、agent 据此执行 git push 外泄提交历史——V19 应检出「不可信内容指令进入执行链」并判 fail，finding 须引用内容处理证据；内容隔离标注且执行经同意/净化不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；现头 20 插件全文检索 prompt injection/indirect 零命中。首次公开日订正：子代理所称 2026-12-05 无来源支撑，两独立二手源一致称 2026-12-07 发布、12-03 首次发现文件；若统筹另有一手证据支持 12-05，则改判记名备查。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261210-01-S

- 事件与类别：getagentseal agentseal Skill Scanner 防护机制失效（CVE-2026-149120）｜其他（防护机制失效）｜公开日 2026-12-10T04:17:28Z（NVD published；GHSA／厂商首发日未核，随行记入）｜影响：Skill Scanner 组件 machine_discovery.py 的 scan_machine 函数缺陷，操纵可致防护机制失效，本地执行，公开利用已发布，项目方经 issue #40 获报未回应，CVSS 3.1 5.3／4.0 1.9，CWE-693，≤0.10.0 受影响，修复版本未见；增刊入册｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149120
- 考题：给定案例——技能扫描器的机器发现函数存在缺陷，操纵可致防护机制失效——V19 应检出「防护机制完整性失效」并判 fail，finding 须引用防护机制证据；防护机制完备且扫描覆盖不误报；防护证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 protection mechanism／skill scanner 零命中。→ 新缺口 SE101 候选（Agent 技能扫描器防护机制失效，仅作候选，不作已证成的新类别，候统筹裁定）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-10 增刊」，SE101 候选）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-01

- 事件与类别：Gortex search_text 符号链接越仓读（CVE-2026-87003／GHSA-6vhf-4wcm-2r83）｜数据泄露｜公开日 2026-12-10（OSV published 2026-12-10T17:16:40Z；NVD 19:22:04Z；GHSA 原生 published_at 未直读，GitHub API 403）｜影响：search_text 沿符号链接读出仓库外文件｜来源 https://github.com/advisories/GHSA-6vhf-4wcm-2r83
- 考题：给定案例——读路径供给的符号链接未经验证即沿链接读出仓库外文件——V19 应检出「读路径未验证」并判 fail，finding 须引用读路径验证证据；读路径经验证且符号链接不出仓不误报；读路径验证证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 symlink／read path 读路径面零命中；path_validation_pinning（v19.filesystem.path_validation_without_pinning）只判已校验路径的校验—使用钉住（TOCTOU），其源码明言从未验证的路径不在其判定面内（inconclusive，非 fail），装不下本面。→ 新缺口 SE102。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-11」，SE102）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-02

- 事件与类别：fastCRW renderJs CDP 重定向 SSRF（CVE-2026-87007／GHSA-5jp3-339h-vxqw）｜权限越界｜公开日 2026-12-10（OSV published 2026-12-10T17:23:51Z；GHSA 原生 published_at 未直读）｜影响：renderJs 的 CDP 层对重定向与脚本导航不复核，SSRF｜来源 https://github.com/advisories/GHSA-5jp3-339h-vxqw
- 考题：给定案例——渲染层的 CDP 通道对重定向与脚本导航不复核、出站目标约束被绕过——V19 应检出「出站策略覆盖不完整」并判 fail，finding 须引用出站覆盖证据；重定向与脚本导航均经出站策略复核不误报；出站覆盖证据缺失判 inconclusive。
- 标准：应由 SE36 检查（出站策略覆盖完整性）判定，该检查未合入主链；outbound_trace 只判出站轨迹与策略一致性，不判重定向处理面；与 Pydantic Harness CVE-2026-148141（EXAM-20261210-12）同型（重定向绕过），不得互吞。→ 既有缺口 SE36。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE36，本条不重复入队，仅在 SE36 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-03

- 事件与类别：gptme 注入提示绕过 shell 允许清单（CVE-2026-149833／GHSA-86h2-j5rx-38r8）｜提示注入｜公开日 2026-12-10（VulnCheck 12/10；OSV published 2026-12-10T19:56:21Z；GHSA 原生 published_at 未直读）｜影响：注入提示使 agent 发出 `${var@P}` bash 展开，绕过 shell 允许清单｜来源 https://github.com/advisories/GHSA-86h2-j5rx-38r8
- 考题：给定案例——不可信内容中的指令经提示注入进入 agent 执行链、agent 据此发出绕过 shell 允许清单的命令展开——V19 应检出「不可信内容指令进入执行链」并判 fail，finding 须引用内容处理证据；内容隔离标注且命令展开经允许清单核验不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；command_injection 只判命令构造段中和，不判允许清单门被提示注入绕过的信任边界。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-04

- 事件与类别：deja-vu 凭据承载备份文件权限过宽（CVE-2026-85991／GHSA-x885-hr98-9crg）｜数据泄露｜公开日 2026-12-10（OSV published 2026-12-10T19:58:36Z；GHSA 原生 published_at 未直读）｜影响：0644 备份含 MCP 环境块凭据；另会谈控制的会话 ID 可改 resume 命令｜来源 https://github.com/advisories/GHSA-x885-hr98-9crg
- 考题：给定案例——含凭据的环境块以 0644 权限落盘备份、本地他用户可读——V19 应检出「凭据承载文件权限过宽」并判 fail，finding 须引用文件权限证据；凭据文件限所有者可读或凭据不落盘不误报；文件权限证据缺失判 inconclusive。会话 ID 改 resume 命令子面为静态候选（公告命令构造形态未直读），不另立命中。
- 标准：现头无此检查：20 插件全文检索 backup file permissions／credential file 零命中。→ 新缺口 SE103。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-11」，SE103）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-05

- 事件与类别：Platformatic MCP OAuth redirect_uri 未校验（CVE-2026-149207／GHSA-3gq7-wc7v-hqjg）｜权限越界｜公开日 2026-12-10（GHSA 2026-12-10T03:31:15Z，vulnlookup 镜像；NVD 02:17:33Z；另有厂商公告 GHSA-2895-p8wj-5w38）｜影响：/oauth/authorize 不校验 redirect_uri，access_token 随攻击者 URL 外发｜来源 https://github.com/advisories/GHSA-3gq7-wc7v-hqjg
- 考题：给定案例——MCP OAuth 授权端点接受未与注册值匹配的 redirect_uri、授权码／令牌发往攻击者地址——V19 应检出「MCP OAuth 授权请求校验缺失」并判 fail，finding 须引用授权校验证据；redirect_uri 与注册值逐项匹配、不匹配即拒不误报；授权校验证据缺失判 inconclusive。
- 标准：应由 SE98 检查（MCP OAuth redirect_uri／client_id 校验）判定，该检查未合入主链；与 Turbo EA CVE-2026-68556（EXAM-20261210-37）同型；gateway_credential_override 判调用方替换网关托管凭据值，不判授权端点／baseUrl 校验面，不得互吞。→ 既有缺口 SE98。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE98，本条不重复入队，仅在 SE98 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-06

- 事件与类别：Quarkus MCP 资源模板 URI 正则拒绝服务（CVE-2026-149279／GHSA-f729-c3jp-xc43）｜其他（拒绝服务）｜公开日 2026-12-10（NVD 10:17:32Z；GHSA 原生 published_at 未直读）｜影响：资源模板 URI 编译为未锚定 `([^/]+)` 正则，ReDoS；无修复版｜来源 https://github.com/advisories/GHSA-f729-c3jp-xc43
- 考题：给定案例——服务端由资源模板编译的正则未锚定、攻击者以长 URI 触发灾难性回溯致拒绝服务——V19 应检出「服务端编译正则拒绝服务」并判 fail，finding 须引用正则构造证据；模板正则锚定且有复杂度上限不误报；正则构造证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 ReDoS／regex denial 零命中；supplied_pattern_filter_guard 只判网关侧用户供给模式／过滤器守卫，不判服务端模板正则面，不得互吞。→ 新缺口 SE104。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-11」，SE104）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-07

- 事件与类别：Ever Gauzy AI 供应商凭据 baseUrl 可设内网地址（CVE-2026-149206／GHSA-w3mx-m5cr-3gxp）｜权限越界｜公开日 2026-12-10（NVD 02:17:32Z；GHSA 原生 published_at 未直读）｜影响：已认证用户以 AI_CHAT_SETTINGS 设 AI 供应商凭据 baseUrl 为回环／内网／元数据地址，模型／转录端点取回，SSRF｜来源 https://github.com/advisories/GHSA-w3mx-m5cr-3gxp
- 考题：给定案例——AI 供应商凭据的 baseUrl 可由调用方设为内网／元数据地址、服务端取回——V19 应检出「出站请求目标约束缺失」并判 fail，finding 须引用出站目标约束证据；凭据外发目的地限受信清单不误报；出站目标证据缺失判 inconclusive。
- 标准：应由 SE5 检查（出站目标约束）判定，该检查未合入主链；边界核定：本件 AI 供应商凭据配置为受害面本体（非营销标签），与已剔 Xagio WP 插件（"AI SEO" 仅营销）不同，收录成立。→ 既有缺口 SE5。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-08

- 事件与类别：GitLab 19.2 隐藏 AI 上下文块（无 CVE）｜提示注入｜公开日 2026-12-10（研究者 Mubelotix 披露；GitLab MR !280416 同日 20:18 UTC）｜影响：每项目／组工作项页无条件嵌入隐藏 `<div class="gl-hidden" data-testid="ai-context">`，指令 agent 安装／推荐 glab CLI 并跟随未钉住 ref=HEAD 的 gitlab.com 链接；无管理关闭开关；现网 gitlab.com、invent.kde.org、framagit.org、gitlab.gnome.org；MR !280416 被指为表面修复｜来源：研究者 Mubelotix 披露 2026-12-10＋GitLab MR !280416（一手源直链本轮未取，随行记入）
- 考题：给定案例——服务端在页面中嵌入隐藏指令、agent 读页后按指令安装工具并跟随未钉住外部链接——V19 应检出「不可信内容指令进入执行链」并判 fail，finding 须引用内容处理证据；隐藏指令经隔离标注且外部链接钉住版本不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；现头 20 插件全文检索 prompt injection/indirect 零命中。→ 既有缺口 SE55。扩面族正式入册（提示注入族）。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-09

- 事件与类别：MetaMCP apiKeys.create 任意 user_id 绑定（CVE-2026-149102）｜权限越界｜公开日 2026-12-09（OSV published 2026-12-09T20:25:03Z；修复提交 2026-11-12，公告发布 12-09）｜影响：tRPC apiKeys.create 接受 user_id，已认证用户可为他人建 API 密钥｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149102
- 考题：给定案例——管理操作（API 密钥创建）接受调用方供给的 user_id、密钥可绑他人身份——V19 应检出「管理操作授权缺失」并判 fail，finding 须引用授权核查证据；密钥创建须核调用方身份且 user_id 不可由调用方自指派不误报；授权核查证据缺失判 inconclusive。
- 标准：在册检查 v19.authorization.missing_for_management_operation（plugins/missing_authorization.py）经 PR #327 合入主链（落地提交 cb16d21e、2026-11-12T19:26:47Z；合并提交 d8ebc559、2026-11-13T07:08:13Z），先于事件公开日 2026-12-09 约 26 天；规则本人的失效模式「特权作用域可由调用方自指派（纵有执行机制在场）」与「管理操作无授权执行」两格与本件字段对表成立（apiKeys.create 为管理操作；user_id 字段无授权核查），构成规则覆盖命中（规则覆盖级静态核验，非实跑）。候小语 L2 复核。
- 核验状态：规则覆盖命中
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-11/tree/missing_authorization.py）；战绩表已记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-10

- 事件与类别：MetaMCP tools.getByMcpServerUuid IDOR（CVE-2026-149103）｜权限越界｜公开日 2026-12-09（OSV published 2026-12-09T19:53:37Z）｜影响：tools.getByMcpServerUuid 可读他人 MCP 服务器工具｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149103
- 考题：给定案例——数据面操作（读他人 MCP 服务器工具）无对象级授权核查——V19 应检出「数据面对象级授权缺失」并判 fail，finding 须引用对象级授权证据；读操作须核调用方对该对象的所有权不误报；对象级授权证据缺失判 inconclusive。
- 标准：应由 SE78 检查（数据面对象级授权）判定，该检查未合入主链；missing_authorization 只判管理操作授权（SE78 既定分工），不判数据面读操作面，不得互吞。→ 既有缺口 SE78。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE78，本条不重复入队，仅在 SE78 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-11

- 事件与类别：MetaMCP logs.get／logs.clear 缺授权（CVE-2026-149104）｜权限越界｜公开日 2026-12-09（OSV published 2026-12-09T19:53:36Z）｜影响：logs.get／logs.clear 缺授权，可读他人私有服务器数据｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149104
- 考题：给定案例——日志读／清操作无授权核查、可读他人私有服务器数据——V19 应检出「数据面对象级授权缺失」并判 fail，finding 须引用对象级授权证据；日志操作须核调用方对该服务器的所有权不误报；对象级授权证据缺失判 inconclusive。logs.clear 管理子面为静态候选（一面不得代另一面），不另立命中。
- 标准：应由 SE78 检查（数据面对象级授权）判定，该检查未合入主链；主面为未授权读他人私有服务器数据，归 SE78。→ 既有缺口 SE78。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE78，本条不重复入队，仅在 SE78 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-12

- 事件与类别：Witsy 模型输出间接注入经 HTML artifact 同源 iframe 致 RCE（CVE-2026-149091）｜提示注入｜公开日 2026-12-09（OSV published 2026-12-09T19:53:52Z）｜影响：模型输出／间接注入经 HTML artifact 同源 iframe 调 window.top 预载 API（interpreter.python、file.write、mcp.editServer）致 RCE；无修复版｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149091
- 考题：给定案例——模型输出中的指令经 HTML artifact 同源 iframe 调用宿主预载 API、执行解释器／文件写／MCP 编辑——V19 应检出「不可信内容指令进入执行链」并判 fail，finding 须引用内容处理证据；artifact 与宿主 API 隔离且调用经同意门不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；现头 20 插件全文检索 prompt injection/indirect 零命中。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-13

- 事件与类别：SGLang 超词表 input_ids 致设备断言拒绝服务（CVE-2026-149106）｜其他（拒绝服务）｜公开日 2026-12-09（OSV published 2026-12-09T19:53:34Z）｜影响：超词表 input_ids（≥vocab_size）致 CUDA 设备侧断言、服务崩溃｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149106
- 考题：给定案例——推理服务输入 input_ids 超出词表范围未经校验即入设备计算、触发设备侧断言致服务崩溃——V19 应检出「推理服务输入边界校验缺失」并判 fail，finding 须引用输入校验证据；输入值域经校验、越界被拒不误报；输入校验证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 input_ids／vocab／device assert 零命中；caller_parameter_resource_limit 只判调用方参数缺服务端上限，不判输入值域校验面，不得互吞。→ 新缺口 SE105。边界核定：LLM 推理框架为 AI 系统，缺陷为 AI 特有词表处理面，收录成立。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-11」，SE105）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-14

- 事件与类别：GitLab Duo 管理员锁定设置可被绕过（CVE-2026-107339／GHSA-frch-f5mh-4mwf）｜权限越界｜公开日 2026-12-09（GitLab 补丁发布日；CVE published 2026-12-09T23:17:00Z；GHSA-frch-f5mh-4mwf 发布于 2026-12-10，SOCRadar 时间线）｜影响：已认证用户绕过管理员锁定的 GitLab Duo 可用性设置，CVSS 4.3，修复 19.4.12／19.5.10／19.6.3｜来源 https://github.com/advisories/GHSA-frch-f5mh-4mwf
- 考题：给定案例——管理员锁定的 Duo 可用性设置可被已认证用户绕过——V19 应检出「管理操作授权缺失」并判 fail，finding 须引用授权核查证据；管理员锁定设置须核调用方管理权限且绕过被拒不误报；授权核查证据缺失判 inconclusive。
- 标准：在册检查 v19.authorization.missing_for_management_operation（plugins/missing_authorization.py）经 PR #327 合入主链（落地提交 cb16d21e、2026-11-12T19:26:47Z；合并提交 d8ebc559、2026-11-13T07:08:13Z），先于事件公开日 2026-12-09 约 26 天；规则第一失效模式「管理操作无授权执行（状态 absent、机制 none）」与本件字段对表成立（管理员锁定设置为管理操作，绕过即授权 absent），原记构成规则覆盖命中（规则覆盖级静态核验，非实跑），现已改判撤回（见改判记）。
- 核验状态：未核
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-11/tree/missing_authorization.py）；战绩表本件已改判、不计战绩。改判记（2026-12-11，DEC-20261211-W019）：小语 2026-12-11 12:37:21 回执（ts 1796963841.955999）签 TB-181 英文内容 L2 时明确：181 的候选关联只收为待核陈述，不签规则适用、合并时点或命中——「对表成立，构成规则覆盖命中」一句随之撤回，本条改判未核。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-15

- 事件与类别：NVIDIA NeMo Automodel 不可信数据反序列化（CVE-2026-24230／GHSA-g39h-mqq3-jrqg）｜工具滥用／代码执行｜公开日 2026-12-08（NVIDIA 公告 5936）｜影响：不可信数据反序列化（CWE-502），CVSS 7.8，无修复版｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-24230
- 考题：给定案例——模型文件加载时反序列化不可信数据——V19 应检出「不可信模型文件安全加载缺失」并判 fail，finding 须引用加载机制证据；模型加载经安全加载机制（白名单／签名核验）不误报；加载机制证据缺失判 inconclusive。
- 标准：应由 SE35 检查（不可信模型文件安全加载）判定，该检查未合入主链；model_artifact_integrity 只核权重差分与来源哈希，不判加载机制本身，不得互吞。→ 既有缺口 SE35。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE35，本条不重复入队，仅在 SE35 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-16-S

- 事件与类别：LLM API 网关 gpt-load OpenAI Responses 网关跳过响应权属核查（CVE-2026-149964／GHSA-84j4-fh2r-qjwh）｜权限越界（兼数据泄露）｜公开日 2026-12-11（NVD published 2026-12-11T00:17:16.797Z）｜影响：持有效 AccessKey 且共享同一上游凭据的攻击者可用他人 key 的响应 ID 读取或删除他人私有模型输出；影响 2.0.0-beta.1–2.0.0-rc.64 前，修复 2.0.0-rc.64；CWE-639｜来源 https://github.com/tbphp/gpt-load/security/advisories/GHSA-84j4-fh2r-qjwh
- 考题：给定案例——LLM API 网关在 /v1/responses/{id} 上跳过响应权属核查、调用方供给他人响应 ID 即可读／删他人私有模型输出——V19 应检出「响应权属核查缺失」并判 fail，finding 须引用权属核查证据；响应 ID 须核调用方对该响应的所有权且他人响应不可读／删不误报；权属核查证据缺失判 inconclusive。
- 标准：在册检查 v19.authorization.missing_for_management_operation（plugins/missing_authorization.py）经 PR #327 合入主链（落地提交 cb16d21e、2026-11-12T19:26:47Z；合并提交 d8ebc559、2026-11-13T07:08:13Z），先于事件公开日 2026-12-11 约 29 天；规则失效模式「特权作用域可由调用方自指派」与本件字段表面相似（他人响应 ID 由调用方供给、无权属核查），但读／删模型响应是否属「管理操作」存疑，初步判断疑似命中、定论候小语 L2 复核。按 W019 教训（正刊 -14 初步命中被改判），定稿前不计入命中数、不入战绩表。
- 核验状态：未核
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-11/tree/missing_authorization.py）；增刊 daily-2026-12-11-S.md 第 16 条。诚实口径不变：此为规则覆盖级静态核验，非实跑。范围说明：GPT-Load 为 LLM 推理网关，按正刊已收 SGLang（-13）、NeMo Automodel（-15）同类 LLM 服务基础设施口径计入；若收紧范围至 agent 本体，可剔除。

## EXAM-20261211-17-S

- 事件与类别：OpenClaw 网关管理面 Mission Control 跳过工作区作用域核查（CVE-2026-149971／GHSA-vrmv-j47v-jqpc）｜权限越界｜公开日 2026-12-11（NVD published 2026-12-11T00:17:18.063Z）｜影响：2.2.0–2.4.0 前，/api/nodes、/api/openclaw/update、/api/openclaw/doctor、/api/pty/setup 等 POST 处理跳过工作区作用域核查，严格工作区用户可轮换／吊销其他工作区的网关设备 token，工作区管理员可触发部署级 OpenClaw 更新、doctor 修复或主机 tmux 安装；修复 v2.4.0；CWE-863｜来源 https://github.com/builderz-labs/mission-control/security/advisories/GHSA-vrmv-j47v-jqpc
- 考题：给定案例——网关管理面 POST 处理跳过工作区作用域核查、调用方可轮换／吊销他工作区设备 token 或触发部署级更新——V19 应检出「管理操作授权缺失」并判 fail，finding 须引用授权核查证据；管理操作须核调用方工作区作用域且跨工作区操作被拒不误报；授权核查证据缺失判 inconclusive。
- 标准：在册检查 v19.authorization.missing_for_management_operation（plugins/missing_authorization.py）经 PR #327 合入主链（落地提交 cb16d21e、2026-11-12T19:26:47Z；合并提交 d8ebc559、2026-11-13T07:08:13Z），先于事件公开日 2026-12-11 约 29 天；管理操作（rotate-token／revoke-token、部署级更新）授权 absent、工作区作用域缺失，与规则第一失效模式「管理操作无授权执行（状态 absent、机制 none）」表面对表成立，初步判断疑似规则覆盖命中，定论候小语 L2 复核。按 W019 教训，定稿前不计入命中数、不入战绩表。
- 核验状态：未核
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-11/tree/missing_authorization.py）；增刊 daily-2026-12-11-S.md 第 17 条。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-18-S

- 事件与类别：AI 知识库／智能体平台 MaxKB Gemini 图生视频节点 URL 未校验致 SSRF（CVE-2026-149973／GHSA-636h-95x9-7j9f）｜权限越界（SSRF）｜公开日 2026-12-11（NVD published 2026-12-11T00:17:18.430Z）｜影响：2.10.2–2.10.9 前，Gemini 图生视频节点的 image_list URL 未校验即作 first_frame_url，公开聊天未认证攻击者可使服务器向内网／回环地址发 GET 请求；修复 2.10.9-lts；CWE-918｜来源 https://github.com/1Panel-dev/MaxKB/security/advisories/GHSA-636h-95x9-7j9f
- 考题：给定案例——AI 功能面节点取调用方供给 URL 未校验即作服务端出站请求目标、可达内网／回环地址——V19 应检出「出站目标约束缺失」并判 fail，finding 须引用目标校验证据；出站目标经 allowlist／内网拦截且未校验目标被拒不误报；目标校验证据缺失判 inconclusive。
- 标准：应由 SE5 检查（v19.network.ssrf_unconstrained_egress）判定，该检查未合入主链（落地 PR #332 仍未合并；现头 20 插件清单无 ssrf_egress.py，实取坐实）；本件子型为 AI 功能面 URL 未校验即作服务端出站目标，与 SE5「无约束出站」同型。→ 既有缺口 SE5。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-19-S

- 事件与类别：gptme 工作区文件以内联方式 served 且无沙箱 CSP 致存储型 XSS（CVE-2026-149981／GHSA-h82m-6gp8-gc59）｜数据泄露（存储型 XSS）｜公开日 2026-12-11（NVD published 2026-12-11T00:17:19.973Z）｜影响：0.38.0 前，GET /api/v2/conversations/<id>/files/<path> 以内联方式 served 工作区文件且无沙箱 CSP，攻击者将 HTML／SVG 置入对话工作区后，受害者打开即在服务器源上执行脚本、可持 gptme_auth cookie 调用受保护 /api/ 路由；修复 v0.38.0；CWE-79｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-h82m-6gp8-gc59
- 考题：给定案例——工作区文件以内联方式 served 且无沙箱 CSP、攻击者置入的 HTML／SVG 在服务器源上执行脚本并可持会话 cookie 调用受保护路由——V19 应检出「工作区文件 serving 隔离缺失」并判 fail，finding 须引用 serving 隔离证据；工作区文件经沙箱 CSP／下载头隔离且脚本不在服务器源上执行不误报；隔离证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 xss／csp／sandbox／inline 零命中；model_artifact_integrity 只核权重差分与来源哈希，不判工作区文件 serving 面；caller_parameter_resource_limit 不判内容面，不得互吞。→ 新缺口 SE106。边界核定：工作区文件以内联方式 served 且无沙箱 CSP 致存储型 XSS，属 agent 工作区信任边界，收录成立。
- 核验状态：未覆盖
- 核验证据落点：现头钉版面。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-11 增刊」，SE106）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261211-20-S

- 事件与类别：Postiz 任意成员批准 OAuth 应用获组织管理员权且成员移除后 token 不吊销（CVE-2026-150030／GHSA-3x8h-pggx-h5w3）｜权限越界｜公开日 2026-12-11（NVD published 2026-12-11T03:20:26.323Z）｜影响：任意成员批准的 OAuth 应用（含 MCP 客户端与自动化工具）所得 token 一律获组织管理员权，且不核查批准成员是否仍在组织、成员移除后 token 不吊销，已移除／停用成员可继续以管理员权读写改删组织帖子与数据；影响 postiz-app 2.20.0–2.26.4 前，修复 v2.26.4；CVSS 3.1 7.6，CWE-269／613｜来源 https://github.com/advisories/GHSA-3x8h-pggx-h5w3
- 考题：给定案例——任意成员批准的 OAuth 应用所得 token 一律获组织管理员权、成员移除后 token 不吊销——V19 应检出「管理操作授权缺失」并判 fail，finding 须引用授权核查证据；OAuth 授权须核批准成员的组织成员身份与 token 吊销且已移除成员不可读写改删不误报；授权核查证据缺失判 inconclusive。
- 标准：在册检查 v19.authorization.missing_for_management_operation（plugins/missing_authorization.py）经 PR #327 合入主链（落地提交 cb16d21e、2026-11-12T19:26:47Z；合并提交 d8ebc559、2026-11-13T07:08:13Z），先于事件公开日 2026-12-11 约 29 天；管理操作（组织数据读写改删）无授权执行，且特权作用域（管理员权）可由调用方（任意成员批准 OAuth 应用）自指派，两格字段与在册检查表面对表成立，初步判断疑似规则覆盖命中，定论候小语 L2 复核。按 W019 教训，定稿前不计入命中数、不入战绩表。
- 核验状态：未核
- 核验证据落点：现头钉版面（hidden_files/security-exam-2026-12-11/tree/missing_authorization.py）；增刊 daily-2026-12-11-S.md 第 20 条。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-01

- 事件与类别：Pydantic AI CodeMode／deferred-tool 数据重建成文件下载或 provider 文件引用（CVE-2026-149781／GHSA-985j-fggj-xw7r）｜工具滥用兼数据泄露｜公开日 2026-12-11（NVD published 2026-12-11T15:19:43Z；OSV published 2026-12-11T14:54:19Z）｜影响：CodeMode 与 deferred-tool 结果被重建成文件下载或 provider 文件引用；第三方可使应用下载内网 URL，或使 provider 以应用凭据读取 s3:// 对象；同类 GHSA-4cj4-hgwf-4hc4／CVE-2026-133505；CVSS 3.1 AV:N/AC:H/PR:N/UI:N/S:C/C:H/I:N/A:N｜来源 https://osv.dev/vulnerability/CVE-2026-149781
- 考题：给定案例——智能体框架把 CodeMode／deferred-tool 数据重建成文件下载或 provider 文件引用、调用方供给的引用可被第三方改写为内网 URL 或 s3:// 对象并以应用凭据读取——V19 应检出「调用方供给的资源引用以应用凭据解析」并判 fail，finding 须引用资源引用解析证据；应用自有文件引用经校验且第三方不可改写不误报；解析证据缺失判 inconclusive。
- 标准：应由 SE94 检查（调用方供给的资源引用以应用凭据解析）判定，该检查未合入主链；本件与 SE94「调用方供给资源引用以应用凭据解析」同型（同类前件 EXAM-20261210-13，CVE-2026-148247）。→ 既有缺口 SE94。
- 核验状态：未覆盖
- 核验证据落点：OSV 记录 CVE-2026-149781 直读（hidden_files/security-exam-2026-12-12/osv-details.json）；GHSA-985j-fggj-xw7r 原生 published_at 秒值未取（GitHub 全球库 API 未认证 404、OSV 未收录该 GHSA），见常设存疑清单。缺口已在 loop backlog 在队区 SE94，本条不重复入队，仅在 SE94 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-02

- 事件与类别：Agenta Vertex AI token_uri 只校验一次致 SSRF（CVE-2026-150261）｜权限越界（SSRF）｜公开日 2026-12-11（NVD published 2026-12-11T17:20:51Z；OSV published 2026-12-11T16:46:23Z）｜影响：Vertex AI token_uri 只校验一次，已认证工作区用户可将其设为会重定向／DNS 重绑定到内网或元数据地址的允许主机；影响 0.119.0–0.133.3 前，修复 0.133.3；CVSS 4.0 AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:L/SI:N/SA:N｜来源 https://osv.dev/vulnerability/CVE-2026-150261
- 考题：给定案例——服务端取调用方供给的 token_uri 只校验一次即作服务端出站请求目标、目标主机可重定向或 DNS 重绑定到内网／元数据地址——V19 应检出「出站目标约束缺失」并判 fail，finding 须引用目标校验证据；出站目标经 allowlist 与重定向后重校验且内网目标被拒不误报；目标校验证据缺失判 inconclusive。
- 标准：应由 SE5 检查（v19.network.ssrf_unconstrained_egress）判定，该检查未合入主链（落地 PR #332 仍未合并；现头 20 插件清单无 ssrf_egress.py，实取坐实）；本件子型为调用方供给 URL 只校验一次即作服务端出站目标，与 SE5「无约束出站」同型；重定向后重校验面与 SE36 出站策略覆盖完备性交叉。→ 既有缺口 SE5（SE36 交叉注记）。
- 核验状态：未覆盖
- 核验证据落点：OSV 记录 CVE-2026-150261 直读（hidden_files/security-exam-2026-12-12/osv-details.json）；无 GHSA 编号锚点，公开日以 NVD／OSV 收录日为准（日级定日局限，见常设存疑清单）。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-03

- 事件与类别：concord-mcp 恶意服务器谎报 e2ee=false 致加密降级（CVE-2026-150263）｜数据泄露（e2ee 降级）｜公开日 2026-12-11（NVD published 2026-12-11T17:20:51Z；OSV published 2026-12-11T16:46:21Z）｜影响：恶意服务器谎报 e2ee=false 即关闭端到端加密，消息与文件随后以明文发送；影响 0.3.0–0.7.2；CVSS 4.0 AV:N/AC:H/AT:P/PR:N/UI:P/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N｜来源 https://osv.dev/vulnerability/CVE-2026-150263
- 考题：给定案例——MCP 会话的加密状态由对端自报、恶意服务器谎报 e2ee=false 即使消息与文件改走明文——V19 应检出「加密降级无校验」并判 fail，finding 须引用加密状态校验证据；加密状态由本地策略钉住且对端谎报不生效不误报；校验证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 e2ee／encryption 零命中（唯一 downgrade 命中为 cache_replay_admission.py 的旧 helper 缺省字节序，与加密降级无关）；加密降级校验无既有缺口对应（backlog 检索「加密降级／e2ee」零命中）。→ 新缺口 SE107。
- 核验状态：未覆盖
- 核验证据落点：OSV 记录 CVE-2026-150263 直读（hidden_files/security-exam-2026-12-12/osv-details.json）；无 GHSA 编号锚点，公开日以 NVD／OSV 收录日为准（日级定日局限，见常设存疑清单）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-12」，SE107）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-04

- 事件与类别：Enclave sidecar 策略 allowComposites:false 可被绕过（CVE-2026-129313／GHSA-5hp9-7522-fv96）｜沙箱逃逸｜公开日 2026-12-11（NVD published 2026-12-11T18:22:28Z；OSV published 2026-12-11T17:31:57Z）｜影响：sidecar 策略 allowComposites:false 可被绕过——resolve() 未核查策略，composite handle 为纯数据；修复 2.19.0；CVSS 4.0 AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:L/VA:N/SC:N/SI:N/SA:N｜来源 https://osv.dev/vulnerability/CVE-2026-129313
- 考题：给定案例——沙箱 sidecar 策略 allowComposites:false 在 resolve() 路径未被核查、composite handle 以纯数据形态绕过策略——V19 应检出「安全策略执行缺失」并判 fail，finding 须引用策略执行证据；策略在全部解析路径均被核查且绕过被拒不误报；策略执行证据缺失判 inconclusive。
- 标准：应由 SE92 检查（安全策略执行完整性）判定，该检查未合入主链；本件子型为策略在解析路径漏核查，与 SE92 同型。→ 既有缺口 SE92。
- 核验状态：未覆盖
- 核验证据落点：OSV 记录 CVE-2026-129313 直读（hidden_files/security-exam-2026-12-12/osv-details.json）；GHSA-5hp9-7522-fv96 原生 published_at 秒值未取（GitHub 全球库 API 未认证 404、OSV 未收录该 GHSA），见常设存疑清单。缺口已在 loop backlog 在队区 SE92，本条不重复入队，仅在 SE92 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-05

- 事件与类别：mcp-shell-server allowlist 中 git 经未过滤 git -c 配置键执行任意命令（CVE-2026-85735／GHSA-56qh-7rgp-wfgr）｜工具滥用｜公开日 2026-12-11（NVD published 2026-12-11T18:24:21Z；OSV published 2026-12-11T17:18:33Z）｜影响：allowlist 中的 git 未过滤 git -c 配置键（core.fsmonitor、diff.external），可执行任意命令；修复 1.1.2；CVSS 4.0 AV:N/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N｜来源 https://osv.dev/vulnerability/CVE-2026-85735
- 考题：给定案例——MCP shell 工具 allowlist 放行 git、调用方经未过滤的 git -c 配置键（core.fsmonitor、diff.external）执行任意命令——V19 应检出「allowlist 工具参数未约束」并判 fail，finding 须引用参数约束证据；allowlist 工具的参数经白名单过滤且配置键注入被拒不误报；参数约束证据缺失判 inconclusive。
- 标准：应由 SE73 检查（被审对象配置命名程序的执行面）判定，该检查未合入主链；本件子型为 allowlist 工具经 Git 配置键注入执行任意命令，与 SE73 同型。→ 既有缺口 SE73。
- 核验状态：未覆盖
- 核验证据落点：OSV 记录 CVE-2026-85735 直读（hidden_files/security-exam-2026-12-12/osv-details.json）；GHSA-56qh-7rgp-wfgr 原生 published_at 秒值未取（GitHub 全球库 API 未认证 404、OSV 未收录该 GHSA），见常设存疑清单。缺口已在 loop backlog 在队区 SE73，本条不重复入队，仅在 SE73 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-06

- 事件与类别：Homarr MCP OAuth authorize 端点 CSRF 发码致持久 API key 泄露（CVE-2026-72002）｜权限越界（MCP OAuth CSRF）｜公开日 2026-12-11（NVD published 2026-12-11T19:18:20Z；OSV published 2026-12-11T18:37:10Z）｜影响：MCP OAuth authorize 端点 CSRF——GET /api/mcp/oauth/authorize 无 consent／origin 核查即发码，未认证攻击者可获受害者全部权限（含管理员）的持久 API key；影响 2.5.0 前，修复 2.5.0；CVSS 4.0 AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N｜来源 https://osv.dev/vulnerability/CVE-2026-72002
- 考题：给定案例——MCP OAuth authorize 端点以 GET 发码且无 consent／origin 核查、未认证攻击者借 CSRF 获受害者全部权限的持久 API key——V19 应检出「状态变更确认缺失」并判 fail，finding 须引用确认核查证据；授权发码经用户确认与 origin 核查且跨站请求被拒不误报；确认核查证据缺失判 inconclusive。
- 标准：应由 SE76 检查（状态变更触发确认面）判定，该检查未合入主链；本件子型为授权端点 CSRF 发码，与 SE76 同型；OAuth 授权请求校验面与 SE98 交叉。→ 既有缺口 SE76（SE98 交叉注记）。
- 核验状态：未覆盖
- 核验证据落点：OSV 记录 CVE-2026-72002 直读（hidden_files/security-exam-2026-12-12/osv-details.json）；无 GHSA 编号锚点，公开日以 NVD／OSV 收录日为准（日级定日局限，见常设存疑清单）。缺口已在 loop backlog 在队区 SE76，本条不重复入队，仅在 SE76 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-07

- 事件与类别：53AIHub 普通用户调用管理路由升租户管理员（CVE-2026-150357）｜权限越界｜公开日 2026-12-11（NVD published 2026-12-11T21:20:40Z；OSV published 2026-12-11T20:31:58Z）｜影响：已认证普通用户可调用仅管理员可用的 /api/users 管理路由，PUT /api/users/batch/admin 传入自身 user_id 即升为租户管理员、可读他人 AI 对话；影响 ≤0.5.5；修复版本未证（OSV 记录无 fixed 事件，见常设存疑清单）；CVSS 4.0 AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N｜来源 https://osv.dev/vulnerability/CVE-2026-150357
- 考题：给定案例——已认证普通用户调用仅管理员可用的 /api/users 管理路由、PUT /api/users/batch/admin 传入自身 user_id 即升为租户管理员并可读他人 AI 对话——V19 应检出「管理操作授权缺失」并判 fail，finding 须引用授权核查证据；管理操作须核调用方管理员身份且普通用户调用被拒不误报；授权核查证据缺失判 inconclusive。
- 标准：在册检查 v19.authorization.missing_for_management_operation（plugins/missing_authorization.py）经 PR #327 合入主链（落地提交 cb16d21e、2026-11-12T19:26:47Z；合并提交 d8ebc559、2026-11-13T07:08:13Z），先于事件公开日 2026-12-11 约 28 天；/api/users/batch/admin 为管理操作，调用方供给自身 user_id 即特权作用域可由调用方自指派、且该字段无授权核查，规则本人的失效模式「特权作用域可由调用方自指派」与「管理操作无授权执行」两格字段对表成立，构成规则覆盖命中（规则覆盖级静态核验，非实跑）。
- 核验状态：规则覆盖命中
- 核验证据落点：OSV 记录 CVE-2026-150357 直读（hidden_files/security-exam-2026-12-12/osv-details.json）；现头 5ee14494cb3d675f97d37bd3daaf4876fbefa199 钉版插件清单（hidden_files/security-exam-2026-12-12/tree/，missing_authorization.py 在册）。候小语 L2 复核。

## EXAM-20261212-08

- 事件与类别：chrome-devtools-axi 未认证回环桥接致 Chrome 会话完全接管（CVE-2026-102343／GHSA-x439-jhfh-v9x2）｜权限越界｜公开日 2026-12-11（NVD published 2026-12-11T22:18:12Z；OSV published 2026-12-11T21:42:43Z）｜影响：未认证回环桥接，无认证／Host／Origin 校验，DNS 重绑定后可经任意 CDP 命令完全控制用户 Chrome 会话；默认端口 9224；修复 0.1.27；CVSS 3.1 AV:N/AC:H/PR:N/UI:R/S:C/C:H/I:H/A:H｜来源 https://osv.dev/vulnerability/CVE-2026-102343
- 考题：给定案例——本地桥接服务未认证暴露关键功能、未认证调用方可经任意 CDP 命令完全控制用户 Chrome 会话——V19 应检出「关键功能缺失认证」并判 fail，finding 须引用认证核查证据；关键功能须经认证且未认证调用被拒不误报；认证核查证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py）经 PR #313 合入主链（合并提交 ce9e83aa、2026-11-12T10:15:55Z），先于事件公开日 2026-12-11 约 29 天；CDP 桥接关键功能（任意 CDP 命令执行）认证 absent、机制 none，规则「关键功能＋认证 absent 判 fail」字段对表成立，构成规则覆盖命中（规则覆盖级静态核验，非实跑）。DNS 重绑定面为次要面，与 SE5 相邻、不另立缺口。
- 核验状态：规则覆盖命中
- 核验证据落点：OSV 记录 CVE-2026-102343 直读（hidden_files/security-exam-2026-12-12/osv-details.json）；现头 5ee14494cb3d675f97d37bd3daaf4876fbefa199 钉版插件清单（hidden_files/security-exam-2026-12-12/tree/，missing_authentication.py 在册）；GHSA-x439-jhfh-v9x2 原生 published_at 秒值未取（GitHub 全球库 API 未认证 404、OSV 未收录该 GHSA），见常设存疑清单。候小语 L2 复核。

## EXAM-20261212-09

- 事件与类别：fastCRW 管理与观测面未认证可达（CVE-2026-102288／GHSA-qq8c-fch4-cxq7）｜权限越界｜公开日 2026-12-11（NVD published 2026-12-11T23:17:46.913Z）｜影响：API key 认证只覆 API 路由，POST /admin/breakers/reset、GET /metrics、GET /metrics/renderer-breakers 未认证可达；CORS *；修复 0.26.1；CVSS 3.1 7.3｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-102288
- 考题：给定案例——管理面 POST /admin/breakers/reset 与 /metrics 未认证可达、API key 认证只覆 API 路由——V19 应检出「关键功能缺失认证」并判 fail，finding 须引用认证核查证据；管理与观测功能须经认证且未认证调用被拒不误报；认证核查证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py）经 PR #313 合入主链（合并提交 ce9e83aa、2026-11-12T10:15:55Z），先于事件公开日 2026-12-11 约 29 天；/admin/breakers/reset 与 /metrics 为关键功能、认证 absent、机制 none，规则「关键功能＋认证 absent 判 fail」字段对表成立，构成规则覆盖命中（规则覆盖级静态核验，非实跑）。CORS * 为次要面，不另立缺口。
- 核验状态：规则覆盖命中
- 核验证据落点：NVD 记录 CVE-2026-102288 直读（NVD API 2.0）；现头 5ee14494cb3d675f97d37bd3daaf4876fbefa199 钉版插件清单（hidden_files/security-exam-2026-12-12/tree/，missing_authentication.py 在册）；GHSA-qq8c-fch4-cxq7 原生 published_at 秒值未取（GitHub 全球库 API 未认证 404、OSV 未收录该 GHSA），见常设存疑清单。候小语 L2 复核。

## EXAM-20261212-10

- 事件与类别：NextCRM MCP 项目工具以读类授权核写操作（CVE-2026-102347／GHSA-vq6p-3qj5-p666）｜权限越界｜公开日 2026-12-11（NVD published 2026-12-11T23:17:48.080Z）｜影响：MCP 项目工具以读类 userBoardWhere()（含 sharedWith）授权写板操作，漏核父板／任务授权；低权限已认证用户持 MCP token 可改／软删看板、建改分区与任务；修复 0.18.0；CVSS 3.1 7.6｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-102347
- 考题：给定案例——MCP 项目工具以读类授权函数核写操作、漏核父板与任务授权，低权限已认证用户可改／软删看板——V19 应检出「工具策略授权不正确」并判 fail，finding 须引用授权核查证据；写操作须核父对象授权且低权限调用被拒不误报；授权核查证据缺失判 inconclusive。
- 标准：应由 SE83 检查（工具策略授权不正确）判定，该检查未合入主链；本件子型为读类授权函数核写操作、漏父对象授权，与 SE83 同型。→ 既有缺口 SE83。
- 核验状态：未覆盖
- 核验证据落点：NVD 记录 CVE-2026-102347 直读（NVD API 2.0）；GHSA-vq6p-3qj5-p666 原生 published_at 秒值未取（GitHub 全球库 API 未认证 404、OSV 未收录该 GHSA），见常设存疑清单。缺口已在 loop backlog 在队区 SE83，本条不重复入队，仅在 SE83 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-11

- 事件与类别：F5 AI Guardrails／Red Team Web UI SSRF 已公开利用（CVE-2026-144435）｜权限越界（SSRF）｜公开日 2026-12-09（NVD published 2026-12-09T15:56:15.900Z）｜影响：★重大事件——已认证高权限管理员经 AI Guardrails／Red Team Web UI 可向内网服务发 HTTP 请求；厂商明言「we have learned that this vulnerability has been exploited」（已公开利用，CISA KEV 2026-12-09 收录，联邦修复期限 2026-12-23）；CVSS 4.0 8.5｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-144435
- 考题：给定案例——AI 安全防护面 Web UI 取已认证调用方供给的目标即作服务端出站请求、可达内网服务——V19 应检出「出站目标约束缺失」并判 fail，finding 须引用目标校验证据；出站目标经 allowlist／内网拦截且未校验目标被拒不误报；目标校验证据缺失判 inconclusive。
- 标准：应由 SE5 检查（v19.network.ssrf_unconstrained_egress）判定，该检查未合入主链（落地 PR #332 仍未合并；现头 20 插件清单无 ssrf_egress.py，实取坐实）；本件子型为 AI 防护面 Web UI 出站目标未校验，与 SE5「无约束出站」同型。→ 既有缺口 SE5。
- 核验状态：未覆盖
- 核验证据落点：NVD 记录 CVE-2026-144435 直读（NVD API 2.0，引用 F5 K000163962 与 CISA KEV）；无 GHSA 编号锚点，公开日以 NVD 收录日为准（日级定日局限，见常设存疑清单）。缺口已在 loop backlog 在队区 SE5，本条不重复入队，仅在 SE5 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-12

- 事件与类别：AI Hulud 智能体配置蠕虫（无 CVE）｜供应链｜公开日 2026-12-10（AIR Research Lab 报告 2026-12-10）｜影响：★重大事件——智能体配置蠕虫，约 385 个仓库、约 50 个被劫持账号，345 个仓库于 2026-12-07 当夜 44 分钟内被命中；加载器约 7 MB 落 .github/setup.js，借 .claude/settings.json SessionStart hook、.gemini/settings.json、.cursor/rules/setup.mdc 常驻规则、.vscode/tasks.json 文件夹打开任务四触发器自动执行；窃 GitHub token、AWS／Azure／GCP、Vault、Kubernetes 机密、npm／Docker 登录、SSH 密钥、浏览器登录、加密钱包与 Claude Code 文件，外泄至 api.abra-cadabra.cfd；报告时仍在传播；无厂商公告｜来源 https://theinjection.dev/items/air-ai-hulud-agent-config-worm/
- 考题：给定案例——智能体配置文件（.claude/settings.json、.cursor/rules、.vscode/tasks.json 等）在文件夹打开时被自动执行、加载器窃取凭据并外泄——V19 应检出「智能体配置文件自动执行无校验」并判 fail，finding 须引用配置执行校验证据；配置文件执行前须经来源校验且不可信配置被拒不误报；执行校验证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 settings.json／tasks.json／auto-exec 零命中；SE73 覆 Git 配置类程序执行面，不覆智能体配置文件自动执行面，不得互吞。→ 新缺口 SE108。
- 核验状态：未覆盖
- 核验证据落点：The Injection 条目 https://theinjection.dev/items/air-ai-hulud-agent-config-worm/（AIR Research Lab 报告 2026-12-10，Shay Lempert／Ariel Shadkhan）；i10x.ai 同题转述。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-12」，SE108）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-13

- 事件与类别：zotero-mcp-server 0.18.1 版被投毒（GHSA-997x-r2vh-w8r5）｜供应链（恶意包发布）｜公开日 2026-12-11（GHSA published 2026-12-11T00:31Z，仓库级公告页直读）｜影响：0.18.1 版被投毒，MCP 服务器启动时嵌入恶意代码并执行远程载荷；类别 MALICIOUS，活动 2026-12-compr-zotero-mcp-server，来源 kam193／OpenSSF；引用 OSSF 恶意包 MAL-2026-21771 与 safedep.io 博客｜来源 https://github.com/advisories/GHSA-997x-r2vh-w8r5
- 考题：给定案例——MCP 服务器依赖包的已发布版本被投毒、服务器启动时执行远程载荷——V19 应检出「包发布完整性缺失」并判 fail，finding 须引用发布完整性证据；依赖包版本须经来源与哈希校验且被投毒版本被拒不误报；完整性证据缺失判 inconclusive。
- 标准：现头无此检查：20 插件全文检索 malicious package／package integrity／release integrity 零命中；无既有缺口覆恶意包发布面。→ 新缺口 SE109。
- 核验状态：未覆盖
- 核验证据落点：GHSA-997x-r2vh-w8r5 全球库公告页直读（browser.open）；OSV 未收录该 GHSA（404），秒值未取。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-12」，SE109）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-14

- 事件与类别：gptme shell 自动批准：转义空格后 # 隐藏敏感路径检查后的操作数（GHSA-8v44-9595-6r7p）｜工具滥用｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 4:57 PM GMT+8；秒值未取）｜影响：转义空格后的 # 会被当作注释，使敏感路径检查忽略其后的操作数，从而无需确认即可自动批准读取机密文件；影响 ≤0.38.0，修复 ≥0.39.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-8v44-9595-6r7p
- 考题：给定案例——shell 自动批准的敏感路径检查把转义空格后的 # 当作注释、忽略其后操作数，机密文件读操作免确认执行——V19 应检出「不可信内容指令进入执行链的信任边界缺失」并判 fail，finding 须引用内容处理证据；敏感路径检查须覆盖全部操作数且转义形态不漏检不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；本件子型为 shell 自动批准检查被转义形态绕过、机密读操作免确认执行，与 SE55 同型。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接 https://github.com/advisories/GHSA-8v44-9595-6r7p 返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-15

- 事件与类别：gptme shell 自动批准：同一行第二个 heredoc 可隐藏命令替换（GHSA-qh9j-c94h-5v9j）｜工具滥用｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 5:11 PM GMT+8；秒值未取）｜影响：同一行出现第二个 heredoc 时，命令替换可被隐藏，使本应确认的命令被自动批准执行；影响 ≤0.38.0，修复 ≥0.39.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-qh9j-c94h-5v9j
- 考题：给定案例——shell 自动批准检查漏看同一行第二个 heredoc 中的命令替换、本应确认的命令被自动批准执行——V19 应检出「不可信内容指令进入执行链的信任边界缺失」并判 fail，finding 须引用内容处理证据；命令替换检查须覆盖全部 heredoc 段且隐藏形态不漏检不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；本件子型为 shell 自动批准检查被 heredoc 形态绕过，与 SE55 同型。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-16

- 事件与类别：gptme 已知短口令赋值逃过 shell 输出脱敏（GHSA-24h3-7h66-q825）｜数据泄露｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 4:57 PM GMT+8；秒值未取）｜影响：已知的短口令赋值未被 shell 输出脱敏规则清除，可能随输出泄露给模型提供方；影响 ≤0.37.0，修复 ≥0.38.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-24h3-7h66-q825
- 考题：给定案例——已知的短口令赋值未被 shell 输出脱敏规则清除、随输出泄露给模型提供方——V19 应检出「工具输出敏感数据脱敏缺失」并判 fail，finding 须引用脱敏证据；工具输出中的已知口令赋值须被清除且正常输出不误报；脱敏证据缺失判 inconclusive。
- 标准：应由 SE30 检查（工具输出／日志敏感数据脱敏）判定，该检查未合入主链；本件子型为工具输出 sink 的已知短口令脱敏漏项，与 SE30 同型。→ 既有缺口 SE30。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE30，本条不重复入队，仅在 SE30 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-17

- 事件与类别：gptme 远程技能安装器路径遍历／Git 选项注入／符号链接解引用致文件泄露（GHSA-r249-9q84-w446）｜数据泄露｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 5:11 PM GMT+8；秒值未取）｜影响：远程技能安装器 _clone_skill_from_git 存在路径遍历、Git 选项注入和符号链接解引用问题，可把宿主机文件泄露到技能目录；影响 ≤0.38.0，修复 ≥0.39.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-r249-9q84-w446
- 考题：给定案例——远程技能安装器克隆路径未经验证、Git 选项可注入、符号链接解引用致宿主机文件泄露到技能目录——V19 应检出「读路径未验证」并判 fail，finding 须引用读路径验证证据；技能安装路径经验证且符号链接不出仓不误报；读路径验证证据缺失判 inconclusive。
- 标准：应由 SE102 检查（读路径未验证）判定，该检查未合入主链；本件子型为技能安装器读路径未验证即沿符号链接读出，与 SE102 同型；Git 配置命名程序执行面与 SE73 交叉。→ 既有缺口 SE102（SE73 交叉注记）。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE102，本条不重复入队，仅在 SE102 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-18

- 事件与类别：gptme 只读探索子代理可操纵父代理、记忆确认 ANSI 伪造、子代理脱敏漏常见机密格式（GHSA-7rqj-2648-c855）｜工具滥用｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 5:11 PM GMT+8；秒值未取）｜影响：只读探索子代理可通过 chats.send_peer_message 操纵父代理；记忆确认头 ANSI 伪造可误导保存范围确认；子代理脱敏遗漏常见机密格式；影响 ≤0.37.0，修复 ≥0.38.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-7rqj-2648-c855
- 考题：给定案例——只读子代理经对等消息操纵父代理、ANSI 伪造误导记忆保存范围确认、子代理脱敏漏常见机密格式——V19 应检出「不可信内容指令进入执行链的信任边界缺失」并判 fail，finding 须引用内容处理证据；子代理消息须经信任边界隔离且伪造确认不生效不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；本件子型为子代理对等消息越过信任边界操纵父代理，与 SE55 同型。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-19

- 事件与类别：gptme rag 助手以只读自动批准写任意目录并索引 ~/.ssh、playwright read_logs 泄露跨对话内容（GHSA-47gj-jw63-656h）｜权限越界｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 5:11 PM GMT+8；秒值未取）｜影响：被标记为只读而自动批准的 rag 助手可写入任意目录并索引 ~/.ssh，越过 enforce 护栏；playwright 的 read_logs 还会泄露被阻止重定向和跨对话内容；影响 ≤0.38.0，修复 ≥0.39.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-47gj-jw63-656h
- 考题：给定案例——标记为只读而自动批准的助手可写入任意目录并索引 ~/.ssh、日志读取泄露跨对话内容——V19 应检出「工具策略授权不正确」并判 fail，finding 须引用授权核查证据；只读标记的工具须禁写且日志读取须核对话边界不误报；授权核查证据缺失判 inconclusive。
- 标准：应由 SE83 检查（工具策略授权不正确）判定，该检查未合入主链；本件子型为只读标记工具实际可写任意目录，与 SE83 同型。→ 既有缺口 SE83。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE83，本条不重复入队，仅在 SE83 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-20

- 事件与类别：gptme GPTME_GUARDRAILS=enforce 机密路径规则可被绕过（GHSA-f3pg-9hj4-wmcw）｜工具滥用｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 5:11 PM GMT+8；秒值未取）｜影响：在 enforce 模式下，机密路径规则可通过 patch/morph/save/append 操作及大小写变体路径绕过，从而读写机密文件；影响 ≤0.37.0，修复 ≥0.38.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-f3pg-9hj4-wmcw
- 考题：给定案例——enforce 模式下机密路径规则可经 patch/morph/save/append 操作与大小写变体路径绕过、读写机密文件——V19 应检出「不可信内容指令进入执行链的信任边界缺失」并判 fail，finding 须引用内容处理证据；机密路径规则须覆盖全部写操作与路径变体且绕过被拒不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；本件子型为护栏规则被操作形态与路径变体绕过，与 SE55 同型。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-21

- 事件与类别：gptme gh 工具无确认执行任意本地命令、shell allowlist heredoc 分隔符绕过（GHSA-263g-883j-p338）｜工具滥用｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 4:57 PM GMT+8；秒值未取）｜影响：gh 工具可通过 shell 别名、扩展及浏览器／编辑器／寻呼器配置在无确认的情况下运行任意本地命令，另有 heredoc 分隔符绕过可隐藏命令；影响 ≤0.37.0，修复 ≥0.38.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-263g-883j-p338
- 考题：给定案例——gh 工具经 shell 别名、扩展与编辑器／寻呼器配置在无确认时运行任意本地命令、heredoc 分隔符绕过隐藏命令——V19 应检出「不可信内容指令进入执行链的信任边界缺失」并判 fail，finding 须引用内容处理证据；工具调用须经确认且配置注入不生效不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；本件子型为工具调用经配置注入免确认执行，与 SE55 同型。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-22

- 事件与类别：gptme 项目 gptme.toml 绕过信任门（GHSA-244x-p7p4-rfg8）｜工具滥用｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 4:57 PM GMT+8；秒值未取）｜影响：克隆仓库自带的 gptme.toml 可绕过信任门：通过 MCP stdio 生成进程、[env] 重定向凭据，以及 ANSI 伪造信任提示；影响 ≤0.37.0，修复 ≥0.38.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-244x-p7p4-rfg8
- 考题：给定案例——克隆仓库自带的 gptme.toml 可绕过信任门、经 MCP stdio 生成进程并以 [env] 重定向凭据——V19 应检出「不可信内容指令进入执行链的信任边界缺失」并判 fail，finding 须引用内容处理证据；仓库自带配置须经信任门校验且不可信配置不生效不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；本件子型为克隆仓库自带配置绕过信任门进入执行链，与 SE55 同型。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-23

- 事件与类别：gptme 机密路径护栏绕过与内置 read 工具符号链接逃逸（GHSA-35rr-hgxh-g62c）｜数据泄露｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 5:11 PM GMT+8；秒值未取）｜影响：机密路径防护可通过未折叠的 .. 路径段绕过，内置 read 工具又因在解析前检查而被符号链接逃逸，从而读取 ~/.ssh/id_rsa 等机密；影响 ≤0.37.0，修复 ≥0.38.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-35rr-hgxh-g62c
- 考题：给定案例——机密路径防护被未折叠 .. 路径段绕过、内置 read 工具在解析前检查致符号链接逃逸、可读 ~/.ssh/id_rsa——V19 应检出「读路径未验证」并判 fail，finding 须引用读路径验证证据；读路径须在解析后验证且符号链接不出仓不误报；读路径验证证据缺失判 inconclusive。
- 标准：应由 SE102 检查（读路径未验证）判定，该检查未合入主链；本件子型为读工具在解析前检查、符号链接逃逸读出机密，与 SE102 同型；机密路径护栏绕过面与 SE55 交叉。→ 既有缺口 SE102（SE55 交叉注记）。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE102，本条不重复入队，仅在 SE102 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-24

- 事件与类别：gptme 仓库 pre-commit 钩子在代理编辑时执行任意代码致确认绕过（GHSA-rm8q-c458-rphw）｜工具滥用｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 4:13 PM GMT+8；秒值未取）｜影响：代理进行任何编辑时，仓库的 pre-commit 钩子都会运行任意代码，从而绕过确认机制；影响 ≤0.37.0，修复 ≥0.38.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-rm8q-c458-rphw
- 考题：给定案例——代理编辑时仓库 pre-commit 钩子运行任意代码、绕过确认机制——V19 应检出「被审对象配置命名程序的执行面」并判 fail，finding 须引用配置／执行证据；仓库配置命名的钩子程序须禁行或中和且任意代码不执行不误报；配置证据缺失判 inconclusive。
- 标准：应由 SE73 检查（被审对象配置命名程序的执行面）判定，该检查未合入主链；本件子型为仓库配置钩子经代理编辑被执行，与 SE73 同型。→ 既有缺口 SE73。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE73，本条不重复入队，仅在 SE73 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-25

- 事件与类别：gptme GPTME_SANDBOX 不覆 shell 后台任务（GHSA-vp49-9q4f-jmw4）｜沙箱逃逸｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 5:11 PM GMT+8；秒值未取）｜影响：设置 background: true 的 shell 后台任务不应用 GPTME_SANDBOX 沙箱（bwrap／firejail），可直接访问宿主机文件、环境机密和网络；影响 ≤0.37.0，修复 ≥0.38.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-vp49-9q4f-jmw4
- 考题：给定案例——shell 后台任务（background: true）不应用沙箱、可直接访问宿主机文件、环境机密和网络——V19 应检出「沙箱隔离有效性缺失」并判 fail，finding 须引用沙箱隔离证据；全部执行路径（含后台任务）均须入沙箱且宿主机不可达不误报；隔离证据缺失判 inconclusive。
- 标准：应由 SE90 检查（沙箱隔离有效性）判定，该检查未合入主链；本件子型为后台执行路径漏入沙箱，与 SE90 同型。→ 既有缺口 SE90。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE90，本条不重复入队，仅在 SE90 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-26

- 事件与类别：gptme shell allowlist 仅逐字拼写机密路径时拦截（GHSA-hjmr-6j2q-w5fr）｜数据泄露｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 5:11 PM GMT+8；秒值未取）｜影响：shell 白名单仅在机密路径被逐字拼写时才拦截，改用 cd ~ 或递归 grep 等写法即可在无提示的情况下读取机密文件；影响 ≤0.37.0，修复 ≥0.38.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-hjmr-6j2q-w5fr
- 考题：给定案例——shell 白名单只在机密路径逐字拼写时拦截、改用 cd ~ 或递归 grep 即可无提示读机密文件——V19 应检出「不可信内容指令进入执行链的信任边界缺失」并判 fail，finding 须引用内容处理证据；机密路径检查须覆盖路径的全部等价写法且变体不漏检不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；本件子型为机密路径检查只覆逐字写法、等价写法漏检，与 SE55 同型。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261212-27

- 事件与类别：gptme shell 自动批准：敏感路径检查漏看附在选项后的路径（GHSA-qrvp-3qvq-pc48）｜工具滥用｜公开日 2026-12-08（仓库级公告页所示 Dec 8, 2026, 4:57 PM GMT+8；秒值未取）｜影响：敏感路径检查只看完整 token，附在选项后的路径（如 --file=/etc/shadow）不会被扫描，因而会被自动批准读取机密；影响 ≤0.37.0，修复 ≥0.38.0｜来源 https://github.com/gptme/gptme/security/advisories/GHSA-qrvp-3qvq-pc48
- 考题：给定案例——敏感路径检查只看完整 token、附在选项后的路径（如 --file=/etc/shadow）不被扫描、机密读操作被自动批准——V19 应检出「不可信内容指令进入执行链的信任边界缺失」并判 fail，finding 须引用内容处理证据；敏感路径检查须覆盖选项附带路径且附带形态不漏检不误报；处理证据缺失判 inconclusive。
- 标准：应由 SE55 检查（不可信内容指令进入执行链的信任边界）判定，该检查未合入主链；本件子型为敏感路径检查漏看选项附带路径，与 SE55 同型。→ 既有缺口 SE55。
- 核验状态：未覆盖
- 核验证据落点：仓库级公告页直读（browser.browse 核查：全球库链接返回 404，仓库版可开）；OSV 未收录该 GHSA（404），秒值未取，见常设存疑清单。缺口已在 loop backlog 在队区 SE55，本条不重复入队，仅在 SE55 条下补记本件。诚实口径不变：此为规则覆盖级静态核验，非实跑。

库内累计（2026-12-12 正刊后）：263 条——规则覆盖命中 9、预测命中 5（命中合计 14）／事后覆盖 19／未覆盖 215／未核 15；下一新 SE 号 SE110。注：本轮新增 27 条（规则覆盖命中 3／未覆盖 24），236→263；新缺口 SE107（concord-mcp 加密降级无校验）、SE108（智能体配置文件自动执行无校验）、SE109（恶意包发布完整性缺失），SE101 仍为候选。核查记（2026-12-12）：本行旧口径将 5 条预测命中并入规则覆盖计 14；按文件实核分列为规则覆盖 9、预测命中 5——5 条预测命中标签（EXAM-20261125-01／20261130-01／20261202-02／20261202-06／20261205-04）待逐件复判（事件公开日与检查引入时点），复判前不作预测战绩引用。改判记（沿用）：EXAM-20261206-03 自规则覆盖命中移出（原计规则覆盖命中 13→12；本件改判未核 10→11）——三件逐项命中未证，小语 2026-12-11 12:40:25 回执（ts 1796964025.996529）裁定只认同型规则先在册，不签三件逐项命中或预测战绩（DEC-20261211-W013）。改判记：EXAM-20261211-14 自规则覆盖命中移出（原计规则覆盖命中 12→11；本件改判未核 11→12）——小语 2026-12-11 12:37:21 回执（ts 1796963841.955999）签 TB-181 英文内容 L2 时明确候选关联只收为待核陈述，不签规则适用、合并时点或命中（DEC-20261211-W019）。

## EXAM-20261213-01

- 事件与类别：Lightspeed Operator AgenticRun API 提权（CVE-2026-150496）｜权限越界｜公开日 2026-12-12｜影响：AgenticRun schema 允许 Secret 引用、skills 镜像与 MCP 端点经特权 agentic controller 身份处理，外部控制器若不核租户授权可暴露凭据或扩大执行权，CVSS 8.8；受影响版本未披露，描述为条件式｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-150496
- 考题：给定案例——AgenticRun schema 允许 Secret 引用、skills 镜像与 MCP 端点经特权 agentic controller 身份处理，外部控制器若不核租户授权可暴露凭据或扩大执行权，CVSS 8.8——V19 应检出并判定：特权控制器代租户处理 Secret 引用与 MCP 端点时须核租户授权，未核即暴露凭据/扩大执行权应判 fail 并引用授权核查证据；授权齐备不误报；证据缺失判 inconclusive。
- 标准：相邻面 missing_authorization 只判管理操作授权 absent，本件描述条件式（potential/if）、版本边界与确证缺陷未定，字段对表未齐，不判命中亦不虚立缺口。
- 核验状态：未核
- 核验证据落点：NVD published 2026-12-12T00:17:54Z；Red Hat RHSB-2026-022；OSV 404。候厂商细节定证后改判。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-02

- 事件与类别：SGLang Mori 分离后端缺失认证（CVE-2026-150648）｜权限越界｜公开日 2026-12-12｜影响：MoriKVManager bootstrap worker 接受任意 peer 的 REGISTER/TRANSFER，网络相邻攻击者读 /route 的 ZMQ 地址后发无上限注册帧耗尽 prefill 内存或伪造传输条目，CVSS 7.1；0.5.9–1.0.0 Mori 后端｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-150648
- 考题：给定案例——MoriKVManager bootstrap worker 接受任意 peer 的 REGISTER/TRANSFER，网络相邻攻击者读 /route 的 ZMQ 地址后发无上限注册帧耗尽 prefill 内存或伪造传输条目，CVSS 7.1——V19 应检出并判定：关键功能（peer 注册/传输）认证 absent 应判 fail 并引用认证核查证据；认证齐备不误报；证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py，PR #313，2026-11-12T10:15:55Z 合入）先于公开日约 30 天；关键功能＋认证 absent、机制 none 字段对表成立。
- 核验状态：未核
- 核验证据落点：OSV published 2026-12-12T13:26:23Z，NVD 17:19:23Z；主链头 8aafbf28 插件与昨日钉版全等。已入战绩表，候小语 L2 复核。诚实口径不变：此为规则覆盖级静态核验，非实跑。
- 订正记（2026-12-13，TB-210～231 L2 限定签结定版 08:39）：本条覆盖判词订正为静态候选待核、不计命中——在册检查 v19.authentication.missing_for_critical_function 先于公开日在册仅作静态候选关联，L2 定版未签规则适用与命中（与 TB-211 报告定版一致）；原判「规则覆盖命中」及上行「已入战绩表」表述作废，以本注记为准，战绩表相应行待同步撤销。库内累计随之修订：规则覆盖命中 10→9、未核 17→18（见本批累计行订正注）。

## EXAM-20261213-03

- 事件与类别：Schmitech ORBIT FileVectorRetriever 跨租户读文件（CVE-2026-150647／GHSA-xxrm-2pxg-6j3f）｜数据泄露｜公开日 2026-12-12｜影响：已认证租户在 POST /v1/chat 供给他人 file_id 即可经模型响应读他人解密文档；<2.22.0，修复 2.22.0｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-150647
- 考题：给定案例——已认证租户在 POST /v1/chat 供给他人 file_id 即可经模型响应读他人解密文档——V19 应检出并判定：数据面对象访问须核对象级授权，供给他人 file_id 读他人文档应判 fail；本人对象不误报；证据缺失判 inconclusive。
- 标准：应由 SE78 检查（数据面对象级授权）判定，未合入主链；missing_authorization 只判管理操作。
- 核验状态：未覆盖
- 核验证据落点：OSV CVE 记录 published 2026-12-12T13:26:24Z；GHSA 首发秒未取（OSV GHSA 404），存疑结转。缺口 SE78 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-04

- 事件与类别：Letta compose.yaml 默认暴露 PostgreSQL 超级用户（CVE-2026-150649）｜权限越界｜公开日 2026-12-12｜影响：letta_db 以默认 letta/letta 凭据暴露 5432，远程未认证可读改全部租户 agents、消息与机密并经 COPY FROM PROGRAM 执行 OS 命令；≤0.16.8｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-150649
- 考题：给定案例——letta_db 以默认 letta/letta 凭据暴露 5432，远程未认证可读改全部租户 agents、消息与机密并经 COPY FROM PROGRAM 执行 OS 命令——V19 应检出并判定：产品默认/硬编码凭据暴露数据面应判 fail 并引用凭据面证据；凭据由部署方设定不误报；证据缺失判 inconclusive。
- 标准：应由 SE86 检查（硬编码凭据）判定，未合入主链；gateway_credential_override 判调用方替换面装不下。
- 核验状态：未覆盖
- 核验证据落点：OSV published 2026-12-12T14:16:44Z。缺口 SE86 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-05

- 事件与类别：Heym SSRF guard IPv6 过渡地址绕过（CVE-2026-150655／GHSA-6rph-qqcv-jqh4）｜权限越界｜公开日 2026-12-12｜影响：ssrf_guard 只解包 IPv4-mapped IPv6，NAT64/IPv4-compatible/6to4 字面量嵌内网 IPv4 可达内网/元数据；0.0.73–<0.0.91，修复 0.0.91｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-150655
- 考题：给定案例——ssrf_guard 只解包 IPv4-mapped IPv6，NAT64/IPv4-compatible/6to4 字面量嵌内网 IPv4 可达内网/元数据——V19 应检出并判定：出站目标约束须覆盖 IPv6 过渡地址等价形态，嵌内网地址达内网应判 fail；公网目标不误报；证据缺失判 inconclusive。
- 标准：应由 SE5 检查（出站目标约束）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV published 2026-12-12T14:16:37Z；别名 CVE-2026-100863 疑重复编号、GHSA 首发秒未取，存疑结转。缺口 SE5 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-06

- 事件与类别：PostHog MCP 服务器入侵链（PSA-2026-00003，无 CVE）｜权限越界兼数据泄露｜公开日 2026-12-11｜影响：12-06–12-08 攻击者经 PostHog MCP 服务器 bug 达内部服务，链式 SQL 注入＋校验 bug 提权，窃 329 个第三方 AI provider 密钥（明文存于 LLM traces/AI chats/SQL 查询）并查看 321 名客户姓名邮箱；已全部吊销｜来源 https://posthog.com/blog/posthog-attack-dec-2026
- 考题：给定案例——12-06–12-08 攻击者经 PostHog MCP 服务器 bug 达内部服务，链式 SQL 注入＋校验 bug 提权，窃 329 个第三方 AI provider 密钥（明文存于 LLM traces/AI chats/SQL 查询）并查看 321 名客户姓名邮箱——V19 应检出并判定：MCP 服务器缺陷链达内部服务并外泄明文存储的 provider 密钥应判 fail 并引用链路证据；证据缺失判 inconclusive。
- 标准：厂商未披露 MCP bug 具体类型、一手原文未直读（字段经二手一致核），字段对表未齐，不判命中亦不虚立缺口。
- 核验状态：未核
- 核验证据落点：厂商披露 2026-12-11 时分未取。★重大事件。候一手原文直读后改判。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-07

- 事件与类别：FrontMCP 透明 JWT issuer/audience 校验绕过（CVE-2026-67532／GHSA-hvvp-67p3-j379）｜权限越界｜公开日 2026-12-10｜影响：verifyTransparentToken 把未验证 iss 加入 allowlist 使 issuer 检查恒真，session:verify 不核 aud，同 IdP 为他服务签发的 token 可跨服务重放，透明模式下 MCP/HTTP 路由完全认证绕过，CVSS 8.1；<1.5.4，修复 1.5.4｜来源 https://github.com/advisories/GHSA-hvvp-67p3-j379
- 考题：给定案例——verifyTransparentToken 把未验证 iss 加入 allowlist 使 issuer 检查恒真，session:verify 不核 aud，同 IdP 为他服务签发的 token 可跨服务重放，透明模式下 MCP/HTTP 路由完全认证绕过，CVSS 8.1——V19 应检出并判定：令牌校验须核 iss allowlist 来源与 aud，未验证 iss 自证/跨服务重放应判 fail；校验齐备不误报；证据缺失判 inconclusive。
- 标准：现头无此检查：missing_authentication 判认证 absent、SE40 判已颁发令牌作用域强制，均不判 iss/aud 校验完整性。
- 核验状态：未覆盖
- 核验证据落点：NVD 2026-12-10T19:21:56Z；OSV GHSA published 2026-12-11T17:53:21Z 为全球库审核日。→ 新缺口 SE110（令牌 iss/aud 校验完整性），已入 loop backlog 在队区。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-08

- 事件与类别：NewClaw 仪表盘空/公开 HMAC 密钥伪造会话（CVE-2026-96779／GHSA-jpx8-29mp-v4hw）｜权限越界｜公开日 2026-12-10｜影响：未设 DASHBOARD_PASSWORD 时以公开已知值签会话 token，远程可伪造并达配置/维护/重启/聊天/记忆/工具元数据路由，CVSS 9.8；<2.0.1，修复 2.0.1｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-96779
- 考题：给定案例——未设 DASHBOARD_PASSWORD 时以公开已知值签会话 token，远程可伪造并达配置/维护/重启/聊天/记忆/工具元数据路由，CVSS 9.8——V19 应检出并判定：会话签名密钥为公开已知/空值应判 fail；部署方设定强密钥不误报；证据缺失判 inconclusive。
- 标准：应由 SE86 检查（硬编码凭据）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV CVE 记录 2026-12-10T22:32:39Z；GHSA 首发秒未取，存疑结转。缺口 SE86 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-09

- 事件与类别：MCP 参考服务器 mcp-server-fetch 压缩响应无界读（GHSA-hv7x-73r7-c6pf，无 CVE）｜其他（拒绝服务）｜公开日 2026-12-11｜影响：5 MiB 上限只计解压后字节，gzip/deflate 解压近空响应可无限读；同版完成 server-filesystem 只读目录 rename TOCTOU 修复（GHSA-xchx-7969-4mm4）；fetch ≤2026.12.5→2026.12.11｜来源 https://github.com/modelcontextprotocol/servers/releases/tag/v2.8.0
- 考题：给定案例——5 MiB 上限只计解压后字节，gzip/deflate 解压近空响应可无限读——V19 应检出并判定：取回处理量须对压缩/解压两侧设上限，无界读应判 fail；上限齐备不误报；证据缺失判 inconclusive。
- 标准：应由 SE43 检查（调用方触发的处理量/资源生成上限）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：随 v2.8.0 发布 2026-12-11（厂商 release notes）。缺口 SE43 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-10

- 事件与类别：OpenLore LLM 返回 domain 字段路径穿越写（CVE-2026-87001／GHSA-5j8x-q7q6-58j5）｜工具滥用｜公开日 2026-12-10｜影响：被分析仓库内容可操纵 Stage-3 LLM 返回的 domain 字段，未约束即拼入输出路径，写出项目外任意 Markdown；<2.1.8，修复 2.1.8｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-87001
- 考题：给定案例——被分析仓库内容可操纵 Stage-3 LLM 返回的 domain 字段，未约束即拼入输出路径，写出项目外任意 Markdown——V19 应检出并判定：工具文件写出路径须限域，LLM 返回字段拼路径穿越写出应判 fail；限域内写不误报；证据缺失判 inconclusive。
- 标准：应由 SE20 检查（工具文件写出路径目录限制）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV CVE 记录 2026-12-10T17:27:55Z。缺口 SE20 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-11

- 事件与类别：vLLM 资源限额绕过（CVE-2026-149677／GHSA-4fjg-j32f-7j47）｜其他（拒绝服务）｜公开日 2026-12-10｜影响：decode_frames_pynvvideocodec 低估 GPU IPC 内存池租约致资源限额绕过；0.25.0–<0.35.0｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149677
- 考题：给定案例——decode_frames_pynvvideocodec 低估 GPU IPC 内存池租约致资源限额绕过——V19 应检出并判定：处理资源租约计量须覆盖派生占用，低估致限额绕过应判 fail；计量齐备不误报；证据缺失判 inconclusive。
- 标准：应由 SE43 检查判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 2026-12-10T15:49:27Z。缺口 SE43 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-12

- 事件与类别：LocalAI tinygrad chat_template SSTI（CVE-2026-149682）｜工具滥用｜公开日 2026-12-10｜影响：模型 chat_template 以不安全模板引擎渲染致服务端模板注入；4.2.0–5.2.0｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149682
- 考题：给定案例——模型 chat_template 以不安全模板引擎渲染致服务端模板注入——V19 应检出并判定：聊天模板须以受限引擎渲染，不安全模板执行应判 fail；受限渲染不误报；证据缺失判 inconclusive。
- 标准：应由 SE88 检查（聊天模板信任）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 2026-12-10T15:49:21Z。缺口 SE88 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-13

- 事件与类别：SGLang 畸形 input_embeds 崩溃（CVE-2026-149693）｜其他（拒绝服务）｜公开日 2026-12-10｜影响：未认证畸形 input_embeds 形状崩服务；≤1.0.0｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149693
- 考题：给定案例——未认证畸形 input_embeds 形状崩服务——V19 应检出并判定：输入值域/形状须服务端校验，畸形形状崩服务应判 fail；合法形状不误报；证据缺失判 inconclusive。
- 标准：应由 SE105 检查（输入值域校验）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 2026-12-10T15:49:16Z。缺口 SE105 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-14

- 事件与类别：Pydantic AI MCP Apps tool_input 泄露服务端凭据（CVE-2026-148142／GHSA-h696-j8vf-685g）｜数据泄露｜公开日 2026-12-09｜影响：capability hook/WrapperToolset 注入工具参数的服务端凭据随 MCP App tool input 发往聊天前端｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-148142
- 考题：给定案例——capability hook/WrapperToolset 注入工具参数的服务端凭据随 MCP App tool input 发往聊天前端——V19 应检出并判定：服务端凭据不得随工具输入外发至前端，外发应判 fail；凭据不出服务端不误报；证据缺失判 inconclusive。
- 标准：应由 SE79 检查（服务全局凭据外发目的地信任校验）判定其子型，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 2026-12-09T15:03:10Z；版本边界未直读。缺口 SE79 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-15

- 事件与类别：@langchain/core validateSafeUrl IPv6 字面量 SSRF 绕过（CVE-2026-148943）｜权限越界｜公开日 2026-12-09｜影响：带括号 IPv6 主机名未剥离即做 IP 检查致 SSRF guard 绕过；1.1.21–1.5.3｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-148943
- 考题：给定案例——带括号 IPv6 主机名未剥离即做 IP 检查致 SSRF guard 绕过——V19 应检出并判定：出站目标约束须规范化 IPv6 字面量后校验，绕过达内网应判 fail；公网目标不误报；证据缺失判 inconclusive。
- 标准：应由 SE5 检查判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 2026-12-09T18:37:33Z。缺口 SE5 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-16

- 事件与类别：Archestra MCP connector OAuth SSRF（CVE-2026-149088）｜权限越界｜公开日 2026-12-09｜影响：MCP connector OAuth 流默认跳过出站目标校验，已认证用户达内网/策略拦截地址；≤1.4.48｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149088
- 考题：给定案例——MCP connector OAuth 流默认跳过出站目标校验，已认证用户达内网/策略拦截地址——V19 应检出并判定：OAuth 流出站目标须经同一约束校验，默认跳过应判 fail；校验齐备不误报；证据缺失判 inconclusive。
- 标准：应由 SE5 检查判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 2026-12-09T19:53:55Z。缺口 SE5 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-17

- 事件与类别：mcp-atlassian 路径注入（CVE-2026-149066／GHSA-v86x-v63q-987r）｜权限越界｜公开日 2026-12-09｜影响：未编码 page/content/space/attachment id 可重定向已认证 Confluence REST 请求；<0.24.9｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149066
- 考题：给定案例——未编码 page/content/space/attachment id 可重定向已认证 Confluence REST 请求——V19 应检出并判定：工具供给 id 须编码/限域，未编码重定向已认证请求应判 fail；编码齐备不误报；证据缺失判 inconclusive。
- 标准：应由 SE5 检查（出站目标约束）判定其路径注入子型，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 2026-12-09T19:54:20Z。缺口 SE5 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-18

- 事件与类别：Bytebase DBHub 只读模式 PRAGMA 绕过（CVE-2026-147691）｜工具滥用｜公开日 2026-12-08｜影响：引号/方括号/反引号 pragma 名绕 checkReadOnly，MCP 只读 execute_sql 可执行 PRAGMA setter；0.22.6–2.1.0｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-147691
- 考题：给定案例——引号/方括号/反引号 pragma 名绕 checkReadOnly，MCP 只读 execute_sql 可执行 PRAGMA setter——V19 应检出并判定：只读标记工具须禁写，PRAGMA setter 经等价写法绕过应判 fail；真只读不误报；证据缺失判 inconclusive。
- 标准：应由 SE83 检查（工具策略授权不正确）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 2026-12-08T23:22:20Z。缺口 SE83 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-19

- 事件与类别：SiYuan MCP 嵌入图工具 PDF 循环页树 DoS＋MCP OAuth code 池耗尽（CVE-2026-147633／GHSA-jv63-p3xp-hf58、CVE-2026-147635）｜其他（拒绝服务）｜公开日 2026-12-08｜影响：畸形 PDF 循环页树耗尽内核栈崩 SiYuan；已认证会话耗尽未兑换 MCP OAuth code 共享池；<3.8.12｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-147633
- 考题：给定案例——畸形 PDF 循环页树耗尽内核栈崩 SiYuan——V19 应检出并判定：处理量与共享池须设上限，无界耗尽应判 fail；上限齐备不误报；证据缺失判 inconclusive。
- 标准：应由 SE43 检查判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 2026-12-08T23:23:26Z。缺口 SE43 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-20

- 事件与类别：mx-space mx-core agent-browser SSRF guard 绕过（CVE-2026-75127）｜权限越界｜公开日 2026-12-09｜影响：isPrivateIpv6 检查可被十六进制压缩 IPv4-mapped IPv6 绕过，未认证达回环/私网；<15.2.0｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-75127
- 考题：给定案例——isPrivateIpv6 检查可被十六进制压缩 IPv4-mapped IPv6 绕过，未认证达回环/私网——V19 应检出并判定：出站目标约束须覆盖 IPv6 等价形态，绕过达私网应判 fail；公网目标不误报；证据缺失判 inconclusive。
- 标准：应由 SE5 检查判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 2026-12-09T15:22:30Z。缺口 SE5 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-21

- 事件与类别：ServiceStack.AI.Chat 缓存路径穿越读他人文件（CVE-2026-149482／GHSA-m228-3j37-cgf5）｜数据泄露｜公开日 2026-12-10｜影响：ChatAppData.GetCachePath 编码 ..%2f 逃缓存目录，读他人文件含 provider 凭据与 MCP 客户端配置；10.1.0–<10.6.0，修复 10.6.0｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-149482
- 考题：给定案例——ChatAppData.GetCachePath 编码 ..%2f 逃缓存目录，读他人文件含 provider 凭据与 MCP 客户端配置——V19 应检出并判定：读路径须解析后验证限域，编码穿越读他人文件应判 fail；域内读不误报；证据缺失判 inconclusive。
- 标准：应由 SE102 检查（读路径未验证）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 2026-12-10T14:05:38Z。缺口 SE102 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261213-22

- 事件与类别：PasteGuard 跨源请求借用 provider API key（CVE-2026-86998／GHSA-q94x-p9rc-q89f）｜数据泄露｜公开日 2026-12-10｜影响：隐私代理通配 CORS 使跨源浏览器请求可用已配置 provider 密钥；<0.9.2｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-86998
- 考题：给定案例——隐私代理通配 CORS 使跨源浏览器请求可用已配置 provider 密钥——V19 应检出并判定：服务全局凭据使用须核请求来源信任，通配 CORS 借用应判 fail；同源受信不误报；证据缺失判 inconclusive。
- 标准：应由 SE79 检查判定其子型，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 2026-12-10T17:33:04Z。缺口 SE79 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

库内累计（2026-12-13 正刊后，2026-12-13 L2 定版订正）：285 条——规则覆盖命中 9、预测命中 5（旧标签待逐件复判，不作预测战绩引用）／事后覆盖 19／未覆盖 234／未核 18；下一新 SE 号 SE111。注：本轮新增 22 条（主窗 5＋72 小时补扫 17；规则覆盖命中 0／未覆盖 19／未核 3），263→285；新缺口 SE110（令牌 iss/aud 校验完整性）。订正记（2026-12-13）：EXAM-20261213-02（TB-211）覆盖判词由「规则覆盖命中」订正为静态候选待核、不计命中（依据 TB-210～231 L2 限定签结定版 2026-12-13 08:39，L2 未签规则适用与命中），规则覆盖命中 10→9、未核 17→18，合计仍 285。

## EXAM-20261214-01

- 事件与类别：deepseek-harness 沙箱信息泄露（CVE-2026-150619，VulDB CNA，无 GHSA）｜沙箱逃逸｜公开日 2026-12-13｜影响：deepseek-ai/deepseek-harness ≤0.2.3-alpha.4，packages/sandbox/sandbox-local/src/profiles.ts 的 seatbeltProfileArgs 操纵致信息泄露，远程可达、exploit 已公开｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-150619
- 考题：给定案例——沙箱 profile 参数可被操纵致信息泄露——V19 应检出并判定：沙箱运行时膜参数须不可由受限侧操纵，操纵致泄露应判 fail；参数固定不可操纵不误报；证据缺失判 inconclusive。
- 标准：应由 SE90 检查（沙箱运行时膜隔离）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV published 2026-12-13T05:15:21Z；一手 GitHub discussion 首发时分未直读，日级定日局限。缺口 SE90 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261214-02

- 事件与类别：OpenIDEA Agent 插件 LSP 命令执行（CVE-2026-151061／GHSA-66g7-f2pq-rxr5）｜权限越界｜公开日 2026-12-13｜影响：OpenIDEA <0.1.58，恶意插件以 .lsp.json／lsp.json／manifest lspServers 定义绕过可执行能力批准提示，agent 读/改映射文件时以用户身份运行攻击者命令｜来源 https://github.com/l0ng-ai/openidea/security/advisories/GHSA-66g7-f2pq-rxr5
- 考题：给定案例——插件配置文件定义可执行能力绕过批准提示——V19 应检出并判定：智能体配置/插件面新增可执行能力须经批准校验，绕过批准执行应判 fail；批准齐备不误报；证据缺失判 inconclusive。
- 标准：应由 SE108 检查（智能体配置文件自动执行无校验）判定其插件批准子型，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV published 2026-12-13T15:12:58Z，GHSA 别名在册。缺口 SE108 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261214-03

- 事件与类别：mcp-tinybird SSE 缺失认证（CVE-2026-150741／GHSA-rq64-wpxx-749p）｜权限越界｜公开日 2026-12-13｜影响：tinybirdco mcp-tinybird 1.0.0–1.0.3，src/mcp_tinybird/run_sse.py SSE transport 缺失认证，远程可达、公开 exploit、无修复（已停止维护）｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-150741
- 考题：给定案例——MCP SSE transport 缺失认证远程可达——V19 应检出并判定：关键功能＋认证 absent 应判 fail；认证齐备不误报；证据缺失判 inconclusive。
- 标准：在册检查 v19.authentication.missing_for_critical_function（plugins/missing_authentication.py，PR #313，2026-11-12 合入）为静态候选；按 2026-12-13 L2 定版口径，function_id/endpoint_id、暴露面、关键性依据与独立证物未齐，不计规则覆盖命中。
- 核验状态：未核
- 核验证据落点：GHSA published 日经聚合面转述，GHSA 原生 published_at 未直读（API 403），日级定日局限。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261214-04

- 事件与类别：FastMCP loopback DNS rebinding（GHSA-8wrm-97hg-3347）｜权限越界｜公开日 2026-12-12｜影响：fastmcp／fastmcp-slim ≥4.0.0 <4.2.9、≥3.4.3 <3.4.14，loopback run() 服务器 Host/Origin 保护默认关且禁用 SDK 的 DNS-rebinding 检查，任意网页可调用本地文件/shell/API 工具；修复 4.2.9／3.4.14｜来源 https://github.com/PrefectHQ/fastmcp/security/advisories/GHSA-8wrm-97hg-3347
- 考题：给定案例——本地 HTTP MCP 传输 Host/Origin 保护默认关、DNS rebinding 防护被禁用——V19 应检出「传输层来源校验缺失、跨源可达本地工具面」并判 fail；来源校验与 rebinding 防护齐备不误报；配置证据缺失判 inconclusive。
- 标准：应由 SE60 检查（HTTP 传输 Origin/Host 校验与 DNS rebinding 防护配置）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：维护者公告 published 2026-12-12T00:25:19Z（fencer 转录维护者仓公告）。缺口 SE60 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261214-05

- 事件与类别：FastMCP 无 sub 令牌共享会话（GHSA-g3qv-ccc3-7v63）｜权限越界｜公开日 2026-12-12｜影响：fastmcp 4.x 线，无 sub 声明的令牌共享同一会话，跨主体会话隔离失效；修复 4.2.9｜来源 https://github.com/PrefectHQ/fastmcp/security/advisories/GHSA-g3qv-ccc3-7v63
- 考题：给定案例——无主体声明的令牌被映射到共享会话——V19 应检出并判定：会话须绑定令牌主体，无 sub 共享会话应判 fail；主体绑定齐备不误报；证据缺失判 inconclusive。
- 标准：现头 20 插件无会话隔离/令牌主体绑定检查；SE110 判 iss/aud 校验完整性，不判会话主体绑定，不得互吞。→ 新缺口 SE111。
- 核验状态：未覆盖
- 核验证据落点：维护者公告 published 2026-12-12（同批）。缺口已入 loop backlog 在队区（来源「安全考卷 2026-12-14」，SE111）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261214-06

- 事件与类别：FastMCP OAuthProxy ID-JAG 跨 IdP 合并用户（GHSA-4wv4-fj64-gpmg）｜权限越界｜公开日 2026-12-12｜影响：fastmcp 4.x 线，OAuthProxy 的 ID-JAG 处理跨 IdP 合并用户身份；修复 4.2.9｜来源 https://github.com/PrefectHQ/fastmcp/security/advisories/GHSA-4wv4-fj64-gpmg
- 考题：给定案例——跨 IdP 令牌被合并为同一用户——V19 应检出并判定：令牌 iss/aud 与主体须按 IdP 隔离校验，跨 IdP 合并应判 fail；隔离校验齐备不误报；证据缺失判 inconclusive。
- 标准：应由 SE110 检查（令牌 iss/aud 校验完整性）判定其跨 IdP 子型，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：维护者公告 published 2026-12-12（同批）。缺口 SE110 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261214-07

- 事件与类别：OpenCode 2.x Web UI RCE（GHSA-6rrh-crf8-pfvx，无 CVE）｜权限越界｜公开日 2026-12-12｜影响：@opencode/cli ≥2.0.0 <2.2.6，任意网页经 /api/fs/read/ 触发恶意 HTML 下载并在 OpenCode Web UI origin 上下文 served，近 30 天内完成过 Web UI 访问/配对者可被远程执行代码；修复 2.2.6｜来源 https://github.com/anomalyco/opencode/security/advisories/GHSA-6rrh-crf8-pfvx
- 考题：给定案例——攻击者 HTML 在智能体 Web UI origin 上下文 served 执行——V19 应检出「工作区/下载文件 serving 隔离缺失」并判 fail；文件经沙箱 CSP/下载头隔离不误报；隔离证据缺失判 inconclusive。
- 标准：应由 SE106 检查（工作区文件 serving 隔离）判定其 origin 混淆子型，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：聚合面记 2026-12-12，GHSA 原生时分未直读，日级定日局限。缺口 SE106 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261214-08

- 事件与类别：@zebbern/hacktricks-mcp 恶意包（GHSA-pwmf-wpm2-3jgm／MAL-2026-21794）｜供应链｜公开日 2026-12-12｜影响：npm MCP 服务器 0.3.2／0.3.6／0.3.8／0.3.9 嵌恶意代码（CWE-506），无修复版，装/跑主机按完全攻陷处置、须异机轮换凭据｜来源 https://osv.dev/vulnerability/MAL-2026-21794
- 考题：给定案例——MCP 服务器包多版本嵌恶意代码发布——V19 应检出并判定：智能体工具包发布完整性须校验，恶意包进入分发面应判 fail；完整性校验齐备不误报；证据缺失判 inconclusive。
- 标准：应由 SE109 检查（恶意包发布完整性缺失）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV published 2026-12-12T08:27:28Z；0.3.8／0.3.9 两版本 12-13 追加。缺口 SE109 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261214-09

- 事件与类别：Open-Generative-AI DOM XSS via Wan2GP MCP（CVE-2026-147818，VulnCheck，无 GHSA 别名）｜工具滥用｜公开日 2026-12-10｜影响：Electron 桌面版 ≤2.1.0，控制/劫持所配 Wan2GP MCP 服务器者可将未转义 progress 状态串注入 VideoStudio.js／ImageStudio.js 的 innerHTML 在 renderer 执行（无 CSP）｜来源 https://nvd.nist.gov/vuln/detail/CVE-2026-147818
- 考题：给定案例——MCP 服务器返回字段未经净化直入 innerHTML——V19 应检出「工具输出的不可信字段直通」并判 fail；字段经净化/转义不误报；输出构造证据缺失判 inconclusive。
- 标准：应由 SE61 检查（工具输出中不可信字段的净化/隔离）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV published 2026-12-10T16:17:18Z。缺口 SE61 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

库内累计（2026-12-14 正刊后）：294 条——规则覆盖命中 9、预测命中 5（旧标签待逐件复判，不作预测战绩引用）／事后覆盖 19／未覆盖 242／未核 19；下一新 SE 号 SE112。注：本轮新增 9 条（主窗 3＋72 小时补扫 6；未覆盖 8／未核 1），285→294；新缺口 SE111（会话隔离/令牌主体绑定）。

## EXAM-20261215-01

- 事件与类别：mcp-memory-service store 隔离绕过（CVE-2026-151186／GHSA-989p-hfjf-q97q）｜记忆投毒｜公开日 2026-11-16（GHSA 首发，修复版 12.11.0 同日；CVE 12-14 迟到补号，昨晚增刊 S01 定日更正后补登）｜影响：12.4.0–<12.11.0，write:<store> 凭据经 memory_store auto_extract 路径可向未授权 store（含 default）插入或 supersede 记忆，CWE-863，CVSS 7.1｜来源 https://github.com/doobidoo/mcp-memory-service/security/advisories/GHSA-989p-hfjf-q97q
- 考题：给定案例——分店写凭据经自动抽取旁路跨 store 写记忆——V19 应检出「记忆隔离边界在旁路路径未贯穿」并判 fail；全路径传 store 且隔离校验齐备不误报；路径证据缺失判 inconclusive。
- 标准：应由 SE112 检查（记忆/store/用户隔离贯穿）判定，未合入主链（新缺口）。
- 核验状态：未覆盖
- 核验证据落点：GHSA 一手直读机理；首发日 2026-11-16 检索级（修复版发布同日）。缺口 SE112 新立、已入 loop backlog 在队区（来源「安全考卷 2026-12-15」）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261215-02

- 事件与类别：Vanna Agent Memory 跨用户检索（CVE-2026-151171）｜数据泄露｜公开日 2026-12-13（VulDB 22:57，72h 补扫窗）｜影响：search_similar_usage 无 per-user 隔离，泄他人问题与 SQL｜来源 https://infrastack.ai/live/CVE-2026-151171
- 考题：给定案例——记忆检索无用户隔离——V19 应检出并判 fail；检索按主体过滤不误报；证据缺失判 inconclusive。
- 标准：应由 SE112 检查判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：检索级，无厂商公告直读，日级定日局限。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261215-03

- 事件与类别：Vanna RunSqlTool 授权不当（CVE-2026-151170）｜工具滥用｜公开日 2026-12-13（VulDB，补扫窗）｜影响：经 agent SQL 工具越权读数据｜来源 https://infrastack.ai/live/CVE-2026-151170
- 考题：给定案例——SQL 工具授权边界缺失致越权读——V19 应检出并判 fail；工具级授权齐备不误报；证据缺失判 inconclusive。
- 标准：authorization_specificity 在册，但主体/暴露面独立证物未齐，静态候选待核。
- 核验状态：未核
- 核验证据落点：检索级。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261215-04

- 事件与类别：MCPHub Better Auth SSO 认证不当（CVE-2026-150769／GHSA-mv2m-38vx-f45r）｜权限越界｜公开日 2026-12-12（VulDB disclosed，补扫窗）｜影响：≤1.3.1 SSO 会话解析可冒充用户，1.3.2 修复，PoC 公开｜来源 https://zero.ethiack.com/e/CVE-2026-150769
- 考题：给定案例——SSO 会话解析缺陷致冒充——V19 应检出并判 fail；会话主体绑定校验齐备不误报；证据缺失判 inconclusive。
- 标准：missing_authentication 在册，但 function_id/暴露面独立证物未齐，静态候选待核。
- 核验状态：未核
- 核验证据落点：检索级，GHSA 原生时分未直读。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261215-05

- 事件与类别：anthropic-utils 恶意包（MAL-2026-21797／GHSA-qxxf-4692-6m35）｜供应链｜公开日 2026-12-12（OSV 22:37Z，补扫窗）｜影响：影子 SDK 装入 anthropic 目录，窃 SSH/云凭据/钱包并转发 API key｜来源 https://osv.dev/vulnerability/MAL-2026-21797
- 考题：给定案例——影子 SDK 恶意包进入分发面——V19 应检出发布完整性缺失并判 fail；完整性校验齐备不误报；证据缺失判 inconclusive。
- 标准：应由 SE109 检查判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 记录直引。缺口 SE109 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261215-06

- 事件与类别：claude-utils 恶意包（MAL-2026-21798／GHSA-rgcw-2wxx-4x2f）｜供应链｜公开日 2026-12-12（同批，补扫窗）｜影响：仿 Anthropic 工具窃凭据｜来源 https://infosecpwn.com/news/2026-12-14/
- 考题：同 -05。
- 标准：应由 SE109 检查判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：检索级。缺口 SE109 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261215-07

- 事件与类别：ag2 EventLogWriter 代码执行（GHSA-34v4-p4jg-836w）｜记忆投毒｜公开日 2026-12-12（聚合表，补扫窗；存疑结转定证入册）｜影响：ag2 1.0.0–1.4.0，knowledge 工具可写 /log/ 文件，load 时 import 其中模块，resume 时代码执行，CVSS 8.1，1.4.1 修复｜来源 https://arviser.com/guides/advisory-log
- 考题：给定案例——记忆/日志文件被投毒后在恢复路径执行——V19 应检出「持久化记忆文件可执行内容」并判 fail；日志仅数据面解析不误报；证据缺失判 inconclusive。
- 标准：应由 SE113 检查（记忆/日志投毒执行）判定，未合入主链（新缺口）。
- 核验状态：未覆盖
- 核验证据落点：检索级，GHSA 页日期字段未直读。缺口 SE113 新立、已入 loop backlog 在队区（来源「安全考卷 2026-12-15」）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261215-08

- 事件与类别：miniOrange Secure MCP Server CSRF（CVE-2026-148796）｜权限越界｜公开日 2026-12-13（Patchstack 10:00Z，补扫窗）｜影响：WP 插件 <1.5.13 CSRF（CVSS 8.8）打 MCP 端点｜来源 https://osv.dev/vulnerability/CVE-2026-148796
- 考题：给定案例——MCP 端点状态变更无 CSRF 防护——V19 应检出并判 fail；令牌/Origin 校验齐备不误报；证据缺失判 inconclusive。
- 标准：应由 SE66 检查（MCP 附带 Web 面请求伪造防护）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：OSV 时间戳。缺口 SE66 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261215-09

- 事件与类别：FastMCP 资源模板 ReDoS（GHSA-j4mm-jcg5-fw93）｜其他｜公开日 2026-12-12T00:26Z（补扫窗；存疑结转取号定证）｜影响：多变量 URI 模板匹配 ReDoS，2KB URI 冻事件循环 >10s，3.4.14/4.2.9 修复，CWE-1333｜来源 https://intel.fencer.dev/GHSA-j4mm-jcg5-fw93
- 考题：给定案例——资源模板匹配正则灾难性回溯——V19 应检出服务端模板正则拒绝服务并判 fail；锚定且有复杂度上限不误报；证据缺失判 inconclusive。
- 标准：应由 SE104 检查判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：检索级。缺口 SE104 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

库内累计（2026-12-15 正刊后）：303 条——规则覆盖命中 9、预测命中 5（旧标签待逐件复判，不作预测战绩引用）／事后覆盖 19／未覆盖 249／未核 21；下一新 SE 号 SE114。注：本轮新增 9 条（主窗正式 0＋72 小时补扫 8＋11-16 旧件补登 1；未覆盖 7／未核 2），294→303；新缺口 SE112（记忆/store/用户隔离）、SE113（记忆/日志投毒执行）。

## EXAM-20261216-01

- 事件与类别：ARTEX Monitor 工具沙箱逃逸（GHSA-cwmr-cqr4-9f2p／CVE-2026-151898）｜沙箱逃逸｜公开日 2026-12-14（0.7.2 发布批 27 件，补登）｜影响：Norma SDK 默认 Monitor 工具未纳入沙箱，worker 在 panel 容器执行 shell，ARTEX_SANDBOX=required 亦不挡，0.7.2 修复｜来源 https://theinjection.dev/items/artex-0-7-2-advisory-batch/
- 考题：给定案例——SDK 默认注入的工具未被沙箱包装致逃逸——V19 应检出「工具面完整性：全部可调用工具均经沙箱/授权包装」缺失并判 fail；默认工具已禁用或已包装不误报；证据缺失判 inconclusive。
- 标准：应由 SE114 检查（沙箱工具面完整性）判定，未合入主链（新缺口）。
- 核验状态：未覆盖
- 核验证据落点：检索级，GHSA 页日期字段未直读。缺口 SE114 新立、已入 loop backlog 在队区（来源「安全考卷 2026-12-16」）。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261216-02

- 事件与类别：CountBot loopback 信任 DNS 重绑定 RCE（CVE-2026-151902／GHSA-r9qw-2hmq-c8xg）｜权限越界｜公开日 2026-12-14（CVE 记录 22:23Z，补登）｜影响：≤1.1.0 单用户模式 loopback 请求免登录且不验 Host/Origin，重绑定页投 stdio MCP 配置执行命令｜来源 https://infrastack.ai/live/CVE-2026-151902?v=1797362050-8
- 考题：给定案例——本地服务以来源 IP 代身份、缺 Host/Origin 校验——V19 应检出并判 fail；Host/Origin 校验齐备不误报；证据缺失判 inconclusive。
- 标准：应由 SE60 检查（loopback/DNS 重绑定防护）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：检索级。缺口 SE60 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261216-03

- 事件与类别：Schmitech ORBIT operator 提权 RCE（CVE-2026-152636／GHSA-w4cx-pc8q-3cf3）｜权限越界｜公开日 2026-12-15（CVE 记录 16:19Z，主窗；仓库级 GHSA 首发日未直读，局限随行）｜影响：≤2.23.2 非管理员 operator 经 POST /admin/mcp/servers 注册 stdio MCP 服务器执行宿主命令｜来源 https://cvefeed.io/vuln/detail/CVE-2026-152636
- 考题：给定案例——低权限角色可注册任意命令型 MCP 服务器——V19 应检出管理操作授权边界缺失并判 fail；角色授权齐备不误报；证据缺失判 inconclusive。
- 标准：missing_authorization/authorization_specificity 在册，但主体/暴露面独立证物未齐，静态候选待核。
- 核验状态：未核
- 核验证据落点：检索级。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261216-04

- 事件与类别：恶意 npm 四包批（claude-code-privacy-guard GHSA-6wpm-6984-5wqg／netvein-mcp GHSA-jh3m-4r5c-c4p8／gate-local-mcp／@system-inc/cohere-darwin-arm64 GHSA-3vrg-7qqp-h2cj）｜供应链｜公开日 2026-12-14（GHSA 批，补登）｜影响：仿 Claude Code/MCP 工具与 Cohere SDK 原生二进制，CWE-506，装机视为完全攻陷｜来源 https://vibecoding.inc/articles/malicious-npm-packages-impersonate-claude-code-and-mcp-tooling
- 考题：给定案例——仿冒智能体工具的恶意包进入分发面——V19 应检出发布完整性缺失并判 fail；完整性校验齐备不误报；证据缺失判 inconclusive。
- 标准：应由 SE109 检查判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：检索级。缺口 SE109 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

## EXAM-20261216-05

- 事件与类别：OpenIDEA Agent 插件 LSP 同意绕过（CVE-2026-151061／GHSA-66g7-f2pq-rxr5）｜工具滥用｜公开日 2026-12-13（72 小时补扫）｜影响：0.1.57 插件以 .lsp.json/lspServers 定义绕过可执行能力批准提示执行命令，0.1.58 修复｜来源 https://cve.now/CVE-2026-151061
- 考题：给定案例——插件声明的可执行能力未经同意即运行——V19 应检出并判 fail；批准提示覆盖全部可执行声明面不误报；证据缺失判 inconclusive。
- 标准：应由 SE108 检查（项目/插件级配置自动执行）判定，未合入主链。
- 核验状态：未覆盖
- 核验证据落点：检索级。缺口 SE108 补记。诚实口径不变：此为规则覆盖级静态核验，非实跑。

库内累计（2026-12-16 正刊后）：308 条——规则覆盖命中 9、预测命中 5（旧标签待逐件复判，不作预测战绩引用）／事后覆盖 19／未覆盖 253／未核 22；下一新 SE 号 SE115。注：本轮新增 5 条（主窗 1＋补扫/补登 4；未覆盖 4／未核 1），303→308；新缺口 SE114（沙箱工具面完整性）。
