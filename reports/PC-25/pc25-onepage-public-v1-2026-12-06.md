# PC-25 One-Page Advisory

## English

On 5 December 2026, Anthropic and OpenAI stated that unpublished models had independently found weaknesses in current cryptography. The methods, affected algorithms, and precise timing remain undisclosed; the joint statement gives only a coarse period ("recent months"). As of 6 December, the primary materials we reviewed do not name an affected algorithm for this disclosure, nor provide independently verifiable technical evidence.

What is publicly verifiable is narrower. On 3 December, Google proposed that Chrome stop trusting, by default, CA chains using P-256 keys from 15 March 2027; this is a proposal, not yet in effect, and not a blanket ban on P-256. Mozilla proposed preferring P-384 where hybrid schemes are unavailable and assessing interim Web PKI mitigations. NSA guidance for national security systems lists curve categories for inventory purposes; it is a migration clue, not a naming of affected algorithms.

Our assessment: the technical claim remains **unverified (producer-attested, key material sealed)**. Vendor migration plans are not proof of a break. Claims that P-256 has been practically broken have been denied by relevant researchers and are not supported by public technical evidence; a denial, however, does not prove the underlying proposition false.

**Practical step:** inventory your current public-key cryptography dependencies, and track whether any official source names an affected algorithm with technical detail. That disclosure — not migration announcements — is the trigger that would change this assessment.

## 中文摘要

2026 年 12 月 5 日 Anthropic 与 OpenAI 联合声明称未发布模型发现现行密码学弱点；方法、受影响算法与精确时序均未公开（仅「近几个月」粗时段）。目前可核的包括厂商迁移计划与官方盘点指引：Google 拟自 2027-03-15 停止默认信任采用 P-256 密钥的 CA 链（拟议、未实施），Mozilla 拟优先 P-384 并评估临时缓解；NSA 盘点指引只是迁移线索、非点名。定级：**未验证（产方自证、关键材料封存）**。建议盘点现用公钥密码依赖，盯防具名算法＋技术细节的披露触发。

Sources: [joint statement](https://openai.com/index/joint-statement-recent-advances-cryptography/) · [Chrome announcement](https://blog.google/security/keeping-https-connections-safe-in-chrome/) · [Mozilla note](https://blog.mozilla.org/en/mozilla/post-quantum-transition/) · [NSA advisory](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)

*SixU AI — 2026-12-06.*
