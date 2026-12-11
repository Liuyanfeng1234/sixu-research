# Single-Event Security Report: MetaMCP IDOR Reads Another Account's MCP Server Tools (CVE-2026-149103)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-177 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T20:25:04.073Z) |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T19:53:37Z (UTC): OSV record time 19:53:37Z.
- 2026-12-09T20:25:04.073Z (UTC): NVD published the CVE-2026-149103 record (per the NVD API 2.0 record, retrieved directly this run; vulnStatus Received, lastModified 2026-12-09T21:41:47.640Z, source disclosure@vulncheck.com).
- 2026-12-09T21:12:02.759907Z (UTC): CISA coordinator SSVC record timestamp (per the ssvcV203 field in the NVD record; exploitation none, automatable no, technicalImpact partial).
- Anchor note: the OSV time 19:53:37Z is earlier than the NVD record publication 20:25:04.073Z; both anchors are recorded side by side, and this draft's publication anchor is the NVD record publication time.

## 2. Technical mechanism

- Component: MetaMCP through 2.4.22 (per the NVD description, "MetaMCP through 2.4.22").
- Flaw (CWE-639, per the NVD record): insecure direct object reference. An authenticated user can read another account's MCP server tools, because no ownership check is performed (missing object-ownership constraint).
- Readable scope (per the NVD description): another account's MCP server tools can be read.
- Sources (per the NVD record reference list; the original texts were not individually retrieved): issue metatool-ai/metamcp#387; VulnCheck advisory page.
- Authorization boundary (per the NVD description and vector): the attacker must be an authenticated user (PR:L).
- Not claimed: this draft did not retrieve the cited source or fix commit originals and does not reproduce the read process; other unverified details are recorded as unknown.

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact LOW (cited from the NVD record vector, not independently recomputed). The NVD description states another account's MCP server tools can be read; any confidentiality effect beyond that is undisclosed, recorded as unknown.
- Integrity: CVSS 3.1 integrity impact NONE (cited from the NVD record vector, not independently recomputed). The sources state no integrity effect.
- Availability: CVSS 3.1 availability impact NONE (cited from the NVD record vector, not independently recomputed). The sources state no availability effect.
- Affected scope: MetaMCP through 2.4.22 (per the NVD description); deployment scale unknown (no installation-count data was retrieved this run, not estimated).
- In-the-wild exploitation: as of 2026-12-11, no in-the-wild exploitation evidence appears in the sources, status unknown; the SSVC field records exploitation none (per the ssvcV203 field in the NVD record).
- Proof of concept: no PoC was retrieved this run; not reproduced.

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**. The screened surface is the registered rule list's 20 checks, screened by name only; no check was executed, no field-by-field applicability mapping was performed, and name screening is not proof that no rule applies.
- Non-hit note: this item was not found in this round; coverage pending verification. This item does not borrow a neighbouring verdict as proven contrast. This item is not among the hits and must not be written as a hit.
- Name-adjacent checks (adjacent by name only, not claimed as hits): `authorization.missing_for_management_operation` (the missing-authorization check) owns authorization enforcement for management operations; this flaw is a missing ownership check on a read operation, so no field mapping was performed and it is not claimed as a hit. `authorization.insufficient_enforcement_specificity` (the authorization-specificity check) owns authorization enforcement specificity, likewise adjacent by name only, with no mapping performed.
- Gap mapping: the screening record lists this event under an existing gap, the same gap as TB-176, but with a different verdict (this item not found in this round, coverage pending verification; TB-176 a static candidate pending verification); the two verdicts were made independently and do not transfer between items.
- This verdict covers only this round's name screening; not run live, no check was executed, and no prediction-hit claim is made; re-verify if the registered rule list moves. This draft makes no pre-registered-prediction claim.

## 5. Detection and remediation advice

- Detection (not verified, not run live): check whether a caller ownership check is performed before server tools are returned; review whether each management read operation performs object-level authorization.
- Fix: the NVD reference list includes a fix commit (metamcp repository); the fix commit original text was not retrieved this run, the fixed version is unknown (the NVD description only states through 2.4.22 is affected and gives no fixed version), and fix effectiveness is not verified.
- Mitigation (not verified): verify the caller's ownership before returning server tools, and refuse on mismatch (this draft's suggestion, with no source support, marked not verified); do not use a private server identifier as a guessable identifier (this draft's suggestion, marked not verified).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the vendor fix state follows what the sources actually record.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (missing object-ownership constraint; an authenticated user can read another account's objects) | NVD description, retrieved directly this run | Verified · documentary (NVD record) |
| CVSS 3.1 3.1 LOW / CVSS 4.0 2.3 LOW | Vectors per the NVD record (source disclosure@vulncheck.com); cited, not independently recomputed | Verified · documentary (NVD record); scores not independently recomputed |
| CWE-639 | Per the NVD record | Verified · documentary (NVD record) |
| NVD record published 2026-12-09T20:25:04.073Z | Per the NVD API 2.0 record, retrieved directly this run; lastModified 2026-12-09T21:41:47.640Z; vulnStatus Received | Verified · documentary (NVD record) |
| OSV record time 2026-12-09T19:53:37Z | Per the screening record | Verified · documentary (screening record) |
| Affected versions (through 2.4.22) | Per the NVD description | Verified · documentary (NVD record) |
| Fixed version | The NVD description gives no fixed version | Unknown (not stated in the sources) |
| Our coverage verdict (not found in this round; coverage pending verification) | Name screening of the registered rule list's 20 checks found no matching check; two name-adjacent checks with no field mapping; this item is a non-hit | Screening result verified; coverage not verified (name screening, no check executed; not run live) |
| In-the-wild exploitation | No exploitation evidence in the sources; SSVC exploitation none (per the field in the NVD record); whether exploitation has occurred is unknown | Unknown (no evidence) |
| Proof of concept | No PoC was retrieved this run; not reproduced | Unknown (not retrieved); not reproduced |
| Deployment scale | No installation-count data was retrieved | Unknown (not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Dual time anchors): the OSV time 2026-12-09T19:53:37Z is earlier than the NVD record publication 2026-12-09T20:25:04.073Z (per the NVD record); both anchors are recorded side by side, and this draft's publication anchor is the NVD record publication time.
- G-02 (Source and commit not retrieved): the tools.impl.ts lines, fix commit ec54ade7, issue #387, and VulnCheck advisory page in the NVD reference list were not individually retrieved in original text this run; mechanism detail follows the NVD description.
- G-03 (Fixed version unknown): the NVD description gives no fixed version; fix effectiveness is not verified.
- G-04 (Coverage-verdict boundary): the screened surface is the registered rule list's 20 checks (count=20), by name only; the two name-adjacent checks had no field-by-field applicability mapping; this item's verdict and TB-176's verdict are independent and do not transfer.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD API 2.0 record CVE-2026-149103: https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-149103 (retrieved directly this run, 2026-12-11 00:54 UTC)
- NVD record page: https://nvd.nist.gov/vuln/detail/CVE-2026-149103 (page text not retrieved this run; the API record is the NVD evidence for this draft)