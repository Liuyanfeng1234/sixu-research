# Single-Event Security Report: agent-sanitizer Hidden HTML Sanitization Bypass via Root Element Attributes (CVE-2026-149079)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-137 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T20:24:57.437Z) |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09 (day precision, screening recording date): the screening record records the entry on 2026-12-09 (a recording date, not a disclosure date); the VulnCheck advisory page was read directly this run and carries the same description text as the NVD record; the advisory's own publication date is not verified — no publication timestamp was shown on the fetched page (see G-01).
- 2026-12-09T20:24:57.437Z (UTC): NVD published CVE-2026-149079 (vulnStatus Received, lastModified 2026-12-09T20:24:57.437Z, read directly this run via the NVD API 2.0). In CST this is 2026-12-10 04:24:57. This draft's publication anchor is the NVD record publication time; no absolute first-disclosure date is asserted.
- Affected versions: agent-sanitizer before 2.71.7 (per the NVD description). Fixed in 2.71.7: NVD lists the v2.71.7 release tag, the fix commit 41cea4c0979839f7f6318316378efa588db2b73f, and PR #484 as references; the fix commit diff and PR #484 were not read this run (see G-02).

## 2. Technical mechanism

- Component: agent-sanitizer (npm package `agent-sanitizer`, vendor AlexanderMattTurner), a sanitizer for agent-ingested HTML. The vulnerable function is the Layer 2 hidden-HTML sanitizer: `parseHtmlFragment` in `src/html-tree-adapter.mjs` (v2.71.6 line 133, per the NVD reference list).
- Flaw (CWE-693 Protection Mechanism Failure): `parseHtmlFragment` drops `html` and `body` tags with their `style`, `hidden` and `class` attributes, so the Layer 2 sanitizer never sees the attributes that would mark content as hidden (per the NVD description).
- Attack path (risk only, per the NVD description): hidden content in ingested HTML is not sanitized, so prompt-injection instructions in hidden content can reach the model unchanged, without warnings. No construction details are given.
- Preconditions: agent-sanitizer before 2.71.7; attacker-controlled HTML reaching the sanitizer. Other preconditions UNKNOWN.
- What is NOT the flaw: this is not a missing sanitizer — a Layer 2 hidden-HTML sanitizer exists and runs. It drops the root elements (`html`, `body`) and their attributes before the hidden-content check, so the check never sees the hiding mechanism.
- Proof of concept: no PoC is cited in the NVD record or in the advisory text read this run (see G-03). This draft contains no exploit code and no reproducible operation steps.

## 3. Impact

- Confidentiality: prompt-injection instructions hidden in ingested HTML reach the model unchanged and without warnings (per the NVD description). What the model then does with those instructions depends on the deployment and the instructions themselves; the specific data at risk in any deployment is UNKNOWN (not estimated).
- Integrity: CVSS 3.1 scores integrity impact LOW and CVSS 4.0 scores vulnerable-system integrity impact LOW with subsequent-system integrity impact NONE (vectors cited in §6, not independently recomputed). No integrity impact beyond the scored vectors is stated in the sources, recorded as UNKNOWN.
- Availability: CVSS 3.1 and CVSS 4.0 both score availability impact NONE (vectors cited in §6, not independently recomputed).
- Preconditions: agent-sanitizer before 2.71.7 with attacker-controlled ingested HTML; other preconditions UNKNOWN.
- Actual exposure: agent-sanitizer installations before 2.71.7 that sanitize attacker-influenced HTML for an agent; deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: neither the NVD record nor the advisory text read states in-the-wild exploitation; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — the registered rule list's 20 checks were screened by name and surface; no HTML sanitizer / hidden-content filter check surface was found. The existing gap on the prompt-injection family (untrusted content reaching the instruction channel directly), per the screening record, is recorded as a candidate mapping only, not as a verified coverage gap, and this verdict does not certify that no production rule exists. No real exposure scale is asserted (see §3). This verdict records only this run's screen. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. Name grep for sanitiz / hidden html / prompt injection / html returned 0 hits. Surface grep over the registered check sources for display:none / white-on-white / parseHtmlFragment / hidden returned 0 hits.
- Nearest checks do not cover it: the supplied-pattern-filter check (`supplied_pattern_filter_guard`) judges the completeness of a guard over user-supplied executable patterns (a JSON Schema `pattern` field or a jq filter expression a gateway accepts from callers) — not an HTML sanitizer and not a hidden-content filter; the command-injection check judges unneutralized shell construction, adjacent only through the arbitrary-command impact, not through the injection path; the cache-replay-admission check judges versioned cache admission and replay evidence, not sanitization of ingested HTML. None of the three names or judges an HTML sanitizer, a hidden-attribute check, or a prompt-injection filter over ingested content.
- Limits: screening result verified; coverage not verified — the check surface was screened by name and source only, the event was not reproduced; the screen covers only whether the registered name/surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether hidden content in ingested HTML can be identified and removed before it reaches the model.
- Mitigation: upgrade to agent-sanitizer 2.71.7 (per NVD, versions before 2.71.7 are affected and the v2.71.7 release is listed as a fix reference); treat root-element attributes as part of the sanitized surface, not as parser noise to discard.
- Vendor side: fixed in 2.71.7 per the NVD reference list (fix commit 41cea4c0979839f7f6318316378efa588db2b73f, PR #484, v2.71.7 release tag); the fix commit diff and PR #484 were not read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (hidden content in ingested HTML is not sanitized, so prompt-injection instructions in hidden content can reach the model unchanged without warnings) | NVD description, read directly this run (CVE-2026-149079, published 2026-12-09T20:24:57.437Z); same description text on the VulnCheck advisory page, read directly this run | Verified · documentary (NVD record, VulnCheck advisory) |
| CVSS 4.0 5.3 MEDIUM | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:L/VI:L/VA:N/SC:N/SI:N/SA:N (source disclosure@vulncheck.com); cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CVSS 3.1 5.4 MEDIUM | Vector CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:L/A:N (source disclosure@vulncheck.com); cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CWE | CWE-693 Protection Mechanism Failure (Primary, source disclosure@vulncheck.com) | Verified · documentary (NVD record) |
| NVD record publication time 2026-12-09T20:24:57.437Z | NVD record published 2026-12-09T20:24:57.437Z, lastModified same, vulnStatus Received, read directly this run via NVD API 2.0 (datePublished 2026-12-09); NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| VulnCheck advisory publication date | Screening recording date 2026-12-09 (day precision); NVD record date 2026-12-09T20:24:57.437Z (listed separately); advisory page read directly this run carries the same description text, but the fetched page showed no publication timestamp, so the advisory's own publication date is not verified | Verified · documentary (advisory text, screening record); advisory's own date not verified |
| Screening recording date 2026-12-09 | Screening record (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | agent-sanitizer before 2.71.7 (vendor AlexanderMattTurner, npm package agent-sanitizer) | Verified · documentary (NVD record) |
| Fix | Fixed in 2.71.7 (NVD lists the v2.71.7 release tag, fix commit 41cea4c0979839f7f6318316378efa588db2b73f, and PR #484 as references); fix commit diff and PR #484 not read this run; fix effectiveness not run live | Verified · documentary (fix version per NVD references); fix contents and effectiveness not verified |
| Preconditions | agent-sanitizer before 2.71.7 with attacker-controlled ingested HTML; other preconditions UNKNOWN | Verified · documentary (preconditions per NVD description); other preconditions unknown |
| Actual exposure | agent-sanitizer installations before 2.71.7 sanitizing attacker-influenced HTML for an agent; deployment scale UNKNOWN | Verified · documentary (impacted scope, NVD); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification (the existing gap on the prompt-injection family recorded as a candidate mapping only, per the screening mapping) | Screen result verified; coverage not verified (registered-list screen, 20 checks; name grep 0 hits, surface grep 0 hits; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation / PoC | No exploitation claim in the NVD record or the advisory text read; no PoC cited; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication anchor): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-149079, published 2026-12-09T20:24:57.437Z, lastModified 2026-12-09T20:24:57.437Z, vulnStatus Received, source disclosure@vulncheck.com); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-149079) was not read this run — the API record is the NVD evidence for this draft. The VulnCheck advisory page (https://www.vulncheck.com/advisories/agent-sanitizer-before-2.71.7-hidden-html-sanitization-bypass-via-root-element-attributes) was read directly this run and carries the same description text, but the fetched page showed no publication timestamp, so the advisory's own publication date is not verified; the 2026-12-09 date is the screening recording date and the NVD record date, listed separately. No absolute first-disclosure date is asserted.
- G-02 (Fix evidence): NVD lists the fix commit 41cea4c0979839f7f6318316378efa588db2b73f, PR #484, and the v2.71.7 release tag as references. None of the commit diff, PR #484, or release notes was read this run; the "fixed in 2.71.7" statement rests on the affected range (before 2.71.7) plus the NVD reference list, not on a read of the fix diff. Fix effectiveness is not verified live.
- G-03 (No PoC / no exploitation evidence): no PoC is cited in the NVD record or in the advisory text read; the NVD record carries no KEV reference; neither source states in-the-wild exploitation. This draft contains no exploit code and no reproducible operation steps. Exploitation status is UNKNOWN, not estimated.
- G-04 (Deployment scale): UNKNOWN — the number of agent-sanitizer installations before 2.71.7 is not verified and not estimated; no installation counts were read this run.
- G-05 (Coverage-verdict boundary): the registered rule list's check names were screened (20 checks) and the registered check sources were surface-grepped for display:none / white-on-white / parseHtmlFragment / hidden (0 hits); name grep for sanitiz / hidden html / prompt injection / html returned 0 hits. The verdict is recorded as "not found in this round, coverage pending verification" (the existing gap on the prompt-injection family recorded as a candidate mapping only, per the screening mapping, which also covers three other cases in the same screening batch); the screen is not proof that no production rule exists. The gap's face per the screening record is the prompt-injection family (untrusted content reaching the instruction channel directly); its register title was not re-verified from a gap registry this run — recorded as the screening record's mapping, not as a re-verified register title.
- G-06 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) the 2026-12-09 date is split into the screening recording date and the NVD record date (2026-12-09T20:24:57.437Z); the VulnCheck advisory's own publication date is not verified (§1, §6, G-01); (2) §2, §5 and §6 state that hidden content is not sanitized, plus the defense only — the specific construction was removed; (3) the existing gap on the prompt-injection family is recorded as a candidate mapping only, and no real exposure scale is asserted (§4, §6, G-05); (4) §1 states that the screening record records the entry (a recording date, not a disclosure date), and §5's detection item reads "whether hidden content in ingested HTML can be identified and removed before it reaches the model". The internal review records themselves are retained with the internal edition.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- NVD API 2.0 record for CVE-2026-149079 (read directly this run; published 2026-12-09T20:24:57.437Z, lastModified 2026-12-09T20:24:57.437Z, vulnStatus Received; CVSS 4.0 5.3 MEDIUM, CVSS 3.1 5.4 MEDIUM, CWE-693)
- NVD CVE-2026-149079 record page https://nvd.nist.gov/vuln/detail/CVE-2026-149079 (not read this run — see G-01)
- VulnCheck advisory (read directly this run) https://www.vulncheck.com/advisories/agent-sanitizer-before-2.71.7-hidden-html-sanitization-bypass-via-root-element-attributes
