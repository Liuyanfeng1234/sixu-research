# Single-Event Security Report: fastCRW Missing Authentication on Management and Observability Surfaces (CVE-2026-102288 / GHSA-qq8c-fch4-cxq7)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-191 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-11 |
| Coverage verdict | **Static candidate (pending verification)** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-11T23:17:46Z (UTC): NVD recorded CVE-2026-102288 (per the screening record).
- The GHSA-qq8c-fch4-cxq7 advisory page's advisory publication time (second precision) was not taken (the GHSA advisory page was not read directly this run).
- The OSV record was not retrieved (OSV returned HTTP 404; OSV has no record for it).
- Fixed version: 0.26.1 (per the screening record).

## 2. Technical mechanism

- Component: fastCRW (per the screening record); affected version range UNKNOWN (not given in the sources read, not estimated).
- Flaw: API key authentication covers only some surfaces; the management-operation and observability surfaces are reachable without authentication, and the cross-origin configuration is overly broad (per the screening record). Specific routes and configuration values are not reproduced here.
- Consequence: unauthenticated parties can reach the management-operation and observability surfaces (per the screening record). The concrete effect of operations on each surface is not disclosed in the sources read, recorded as UNKNOWN.
- Not claimed: this report claims no verified exploit chain, no affected version range, no CWE number, and no item-by-item list of the remaining management surfaces (see G-01, G-02, G-03).

## 3. Impact

- Severity: CVSS 7.3 per the CNA record (cited, not independently recalculated); no vector is given in the sources read.

- Confidentiality: UNKNOWN (the observability surface is reachable without authentication; whether its content is sensitive is not disclosed in the sources read, recorded as UNKNOWN; no CVSS vector is given).
- Integrity: UNKNOWN (the management-operation surface is reachable without authentication; the effect of its operations is not disclosed in the sources read, recorded as UNKNOWN).
- Availability: UNKNOWN (the effect of unauthenticated access to the management-operation surface on availability is not disclosed in the sources read, recorded as UNKNOWN).
- Affected scope: fastCRW deployments (version range UNKNOWN); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-12; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **Static candidate (pending verification)**. This sentence is a pending-verification claim and must not be written as a settled conclusion: screening material cannot substitute for independent same-head rule acceptance; in the 2026-12-10 precedent, 8 of 9 static-candidate claims were downgraded on review, and field-level mapping counts as a conclusion only after the missing evidence below is supplied. It is not a rule coverage hit and not a prediction hit.
- Field-level mapping basis (per the screening record, plus this run's check of the registered rule list):
  - The registered check for missing authentication for a critical function was merged into the registered rule list on 2026-11-12 (merge commit ce9e83aa), about 29 days before the public-date anchor 2026-12-11.
  - Check existence verified this run: the registered check file is present (7,774 bytes) and its content hash matches the registered rule list's record character for character.
  - Field mapping (preliminary, applicability pending verification): both the management-operation and observability surfaces are described without authentication, preliminarily corresponding to the rule's missing-authentication-for-a-critical-function pattern (per the check's decision logic and the screening record); the two surfaces must be classified and judged separately, see the addendum below, and until confirmed this remains a static candidate only. The overly broad cross-origin configuration is a secondary facet and opens no new gap (per the screening record).
  - Merge-record verification boundary: the merge record is verified; merge time alone does not prove the rule applies to this case, and applicability must be confirmed against the missing-evidence conditions in the addendum, see G-04.
- Rule-scope addendum (static candidate, applicability pending verification; code behavior only):
  - Rule version: missing-authentication-for-a-critical-function check, version `0.1.0` in code (merge record verified; merge time alone does not prove applicability to this case).
  - Input scope: this check judges only a supplied inspected summary (exhibit) of one function, requiring `function_id`, `endpoint_id`, `criticality` (`critical` / `non_critical`), `exposure` (`internet` / `internal_network` / `local_only`), `authentication_status` (`present` / `absent` / `unknown`), and `authentication_method` (`none` / `api_key` / `oauth` / `mtls` / `session` / `other_auth`), with `inspection_source` starting with `inspected`. It does not parse target source, probe a live service, or authenticate the inspector.
  - Positive boundary (fail): given an inspected source, valid enums, and a consistent status/method pair, `critical` + `absent` + `none` fails regardless of the `exposure` value — `exposure` is consumed and validated but does not change the decision.
  - Negative boundary (pass / inconclusive): `non_critical` passes (unknown status or an inconsistent status/method pair is inconclusive first); `critical` + `present` + a concrete method passes; unknown `authentication_status`, inconsistent status/method, invalid enums, or a non-inspected source are inconclusive, never fail; function surfaces not represented in an exhibit are outside this rule.
  - Focus for this case: the management-operation and observability surfaces must be judged separately: the code judges one supplied function summary per exhibit and has no surface-type field distinguishing management from observability; separate judgment requires separate exhibits and classifications for each surface, otherwise applicability to either or both remains unconfirmed, and whether the observability surface is `critical` is not assumed.
  - Missing evidence for applicability: an inspected exhibit faithfully representing this case's function, with each field classified as above and its inspection source stated, is required; the documentary event description and the merge time alone do not confirm applicability. Without that exhibit and fidelity evidence, this item remains a static candidate only, not upgraded and not a prediction hit.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit; "static candidate" and "prediction hit" are different verdicts and must not be conflated.

## 5. Detection and remediation advice

- Detection: check whether the deployed fastCRW version is before 0.26.1; check whether the management-operation and observability surfaces are reachable without authentication and whether API key authentication covers only some surfaces; check whether the cross-origin configuration is overly broad (per the screening record; detection method not verified, not run live).
- Remediation: upgrade to 0.26.1 (per the screening record); until upgrade, add authentication to the management-operation and observability surfaces and tighten the cross-origin configuration (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (API key authentication covers only some surfaces; management-operation and observability surfaces reachable without authentication; overly broad cross-origin configuration) | Screening record | Verified · documentary (screening record; OSV / NVD records not retrieved, see G-01) |
| CVSS | CVSS 7.3 per the CNA record (cited, not independently recalculated); no vector given in the sources read | Validated · documentary citation (CNA record); not independently recalculated |
| Affected and fixed versions | Affected version range UNKNOWN; fixed: 0.26.1 (per the screening record) | Fixed version verified · documentary (screening record); affected range unknown |
| GHSA advisory | GHSA-qq8c-fch4-cxq7 (per the screening record); advisory page not read directly this run, advisory publication time (second precision) not taken | Verified · documentary (screening record); advisory page not read directly |
| Our static candidate (rule-coverage applicability pending verification) | Registered check present, content hash matches the registered rule list's record character for character; field mapping preliminarily corresponds, applicability pending verification (preliminary correspondence: missing authentication; the two surfaces remain to be judged separately); merge record verified; merge time does not prove applicability | Static candidate (pending verification) (check existence and preliminary field correspondence checked this run, applicability pending verification); not run live, not a rule coverage hit, not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor and incomplete primary sources): the NVD recording time 2026-12-11T23:17:46Z is cited from the screening record, and the NVD record page was not read this run; the OSV record was not retrieved (OSV returned HTTP 404, OSV has no record); the GHSA advisory page was not read directly this run, and its advisory publication time (second precision) was not taken. The public-date anchor is the CNA record publication date 2026-12-11 (UTC, day precision; not a proven first disclosure); the NVD ingestion time above and the absent OSV record (404) are stated separately and are not merged into a first-disclosure time. No absolute first-disclosure date is asserted. This report's event facts rest on the screening record; re-verifying the mechanism details against OSV / NVD / GHSA primary sources is an open follow-up.
- G-02 (Mechanism detail unknown): the affected version range, the operational effect of the management-operation surface, and the sensitivity of observability-surface content are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them or reproduce routes and configuration values.
- G-03 (Secondary facet): the overly broad cross-origin configuration is a secondary facet and opens no new gap (per the screening record).
- G-04 (Static-candidate boundary): this item's "static candidate (pending verification)" is a pending-verification claim, NOT a settled conclusion; check existence and content-hash consistency were verified by direct read this run, and the merge record is verified, but merge time does not prove applicability; applicability rests on the missing evidence listed in the addendum, and the management-operation and observability surfaces must be judged separately. It must not be written as a settled conclusion, a rule coverage hit, or a "prediction hit".
- G-05 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the field mapping rests on the check's logic as read and the screening record.
- G-06 (Unverified items): no CWE number is given in the sources read, recorded as UNKNOWN; CVSS 7.3 is cited from the CNA record, not independently recalculated, and no vector is given; affected version range UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Static candidate (pending verification)” means the field mapping preliminarily corresponds but applicability is unconfirmed; it is not a rule coverage hit, not a prediction hit, and not a live-run detection.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- CNA original record CVE-2026-102288 (read directly in this round's verification: publication date 2026-12-11 UTC, CVSS 7.3 carried; not a proven first disclosure)

- OSV record for CVE-2026-102288 (not retrieved: OSV returned HTTP 404, OSV has no record — see G-01)
- NVD CVE-2026-102288 record page https://nvd.nist.gov/vuln/detail/CVE-2026-102288 (not read this run — see G-01)
- GHSA advisory page https://github.com/advisories/GHSA-qq8c-fch4-cxq7 (not read directly this run; advisory publication time (second precision) not taken — see G-01)
