# Single-Event Security Report: Ever Gauzy AI Chat Plugin Outbound Authorization Boundary Flaw (CVE-2026-149206)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-174 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-10 (NVD record published 2026-12-10T02:17:32.940Z; record anchor only, first-disclosure time unknown) |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T02:17:32.940Z (UTC): NVD listed the CVE-2026-149206 record (per the NVD API 2.0 record, retrieved directly this run; vulnStatus Received, lastModified 2026-12-10T19:21:35.007Z, source disclosure@vulncheck.com). That timestamp is the NVD listing anchor only; the first-disclosure time is unknown — NVD listing does not stand in for first disclosure.
- 2026-12-10T17:53:07.508183Z (UTC): CISA coordinator SSVC record timestamp (per the ssvcV203 field in the NVD record; exploitation poc, automatable no, technicalImpact partial).

## 2. Technical mechanism

- Component: Ever Gauzy versions before 111.44.4, ai-chat plugin (per the NVD description).
- Flaw (CWE-918, per the NVD record): server-side request forgery (missing outbound authorization boundary).
- Not claimed: this draft did not retrieve the cited source files or fix commits and does not reproduce the fetch path; the exact effect beyond the vector is unknown.

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact LOW (cited from the NVD record vector, not independently recomputed). Any confidentiality effect beyond the vector is undisclosed, recorded as unknown.
- Integrity: CVSS 3.1 integrity impact LOW (cited from the NVD record vector, not independently recomputed). Any integrity effect beyond the vector is undisclosed, recorded as unknown.
- Availability: CVSS 3.1 availability impact NONE (cited from the NVD record vector, not independently recomputed).
- Affected scope: Ever Gauzy versions before 111.44.4 (per the NVD description); deployment scale unknown (no installation-count data was retrieved this run, not estimated).
- In-the-wild exploitation: as of 2026-12-11, no in-the-wild exploitation evidence appears in the sources, status unknown; the SSVC field records exploitation poc (per the ssvcV203 field in the NVD record), an assessment marker of proof-of-concept-level evidence, not evidence of in-the-wild exploitation.
- Proof of concept: SSVC records poc; the PoC text was not retrieved this run; not reproduced.

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**. The screened surface is the registered rule list's 20 checks, screened by name only; no check was executed, no field-by-field applicability mapping was performed, and name screening is not proof that no rule applies.
- Name-adjacent checks (adjacent by name only, not claimed as hits): `outbound.trace_policy_consistency` (the outbound-trace check) and `authorization.missing_for_management_operation` (the missing-authorization check) are adjacent by name only, with no field-by-field applicability mapping performed for either, and neither is claimed as a hit. This round's screening depth is limited to name screening; no check was executed.
- Gap mapping: the screening record lists this event under an existing gap.
- This verdict covers only this round's name screening; not run live, no check was executed, and no prediction-hit claim is made; re-verify if the registered rule list moves. This draft makes no pre-registered-prediction claim.

## 5. Detection and remediation advice

- Detection (not verified, not run live): check whether the outbound request target is constrained by an authorization boundary; check whether outbound fetches validate their target.
- Fix: upgrade to v111.44.4 (per the NVD description, versions "before 111.44.4" are affected; the reference list includes releases/tag/v111.44.4); the release notes text was not retrieved this run, and fix effectiveness is not verified.
- Mitigation (not verified): apply an authorization-boundary check to outbound request targets, rejecting internal targets (this draft's suggestion, with no source support, marked not verified); tighten who is granted outbound-related permissions (this draft's suggestion, marked not verified).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the vendor fix state follows what the sources actually record.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (missing outbound authorization boundary, can cause SSRF) | NVD description, retrieved directly this run | Verified · documentary (NVD record) |
| CVSS 3.1 5.4 MEDIUM / CVSS 4.0 5.3 MEDIUM | Vectors per the NVD record (source disclosure@vulncheck.com); cited, not independently recomputed | Verified · documentary (NVD record); scores not independently recomputed |
| CWE-918 | Per the NVD record | Verified · documentary (NVD record) |
| NVD record published 2026-12-10T02:17:32.940Z | Per the NVD API 2.0 record, retrieved directly this run; lastModified 2026-12-10T19:21:35.007Z; vulnStatus Received | Verified · documentary (NVD record) |
| GHSA advisory contents | GHSA page text not retrieved this run (see G-01) | Unknown (not retrieved) |
| Affected versions (before 111.44.4) and fixed version v111.44.4 | Per the NVD description and reference list | Verified · documentary (NVD record); release notes not retrieved, fix effectiveness not verified |
| Referenced source files and fix commits, original texts | Only file line numbers and commit hashes in the NVD reference list; not individually retrieved | Not verified (not retrieved) |
| Our coverage verdict (not found in this round; coverage pending verification) | Name screening of the registered rule list's 20 checks found no matching check; two name-adjacent checks with no field mapping | Screening result verified; coverage not verified (name screening, no check executed; not run live) |
| In-the-wild exploitation | No exploitation evidence in the sources; SSVC exploitation poc (per the field in the NVD record), not equivalent to in-the-wild exploitation evidence; whether exploitation has occurred is unknown | Unknown (no evidence) |
| Proof of concept | SSVC records poc; the PoC text was not retrieved this run; not reproduced | Not verified (not retrieved); not reproduced |
| Deployment scale | No installation-count data was retrieved | Unknown (not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (GHSA not retrieved): the GHSA-w3mx-m5cr-3gxp page text failed to retrieve this run (the text fetch returned 404, around 2026-12-11 01:00 UTC); the GHSA advisory contents are recorded as unknown, not fabricated. The NVD record (retrieved directly this run) is this draft's primary evidence. The VulnCheck advisory page was not retrieved this run.
- G-02 (Source files and commits not retrieved): the source file line numbers and two fix commit hashes in the NVD reference list were not individually retrieved in original text this run; mechanism detail follows the NVD description.
- G-03 (Fix not verified): the v111.44.4 release notes text was not retrieved this run; fix effectiveness is not verified.
- G-04 (Coverage-verdict boundary): the screened surface is the registered rule list's 20 checks (count=20), by name only; the two name-adjacent checks had no field-by-field applicability mapping.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD API 2.0 record CVE-2026-149206: https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-149206 (retrieved directly this run, 2026-12-11 00:54 UTC)
- NVD record page: https://nvd.nist.gov/vuln/detail/CVE-2026-149206 (page text not retrieved this run; the API record is the NVD evidence for this draft)
- GHSA advisory: https://github.com/advisories/GHSA-w3mx-m5cr-3gxp (page text not retrieved this run, see G-01)