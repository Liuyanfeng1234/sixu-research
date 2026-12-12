# Single-Event Security Report: chrome-devtools-axi — Local-Bridge Authentication Boundary and Browser-Session Risk (CVE-2026-102343 / GHSA-x439-jhfh-v9x2)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-190 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-11 |
| Coverage verdict | **Static candidate (pending verification)** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-11T21:42:43.337Z (UTC): OSV published CVE-2026-102343 (per the OSV record, read directly this run; aliases GHSA-x439-jhfh-v9x2).
- 2026-12-11T22:18:12Z (UTC): NVD recorded CVE-2026-102343 (per the screening record).
- The GHSA-x439-jhfh-v9x2 advisory page's advisory publication time (second precision) was not taken (the GHSA advisory page was not read directly this run).
- Fixed version: 0.1.27 (per the OSV record details and affected range; fix commits 4ee5a49 and de1b5c5).

## 2. Technical mechanism

- Component: chrome-devtools-axi (an AXI-compliant wrapper for chrome-devtools-mcp), with a persistent local bridge (per the OSV record details); affected versions before 0.1.27 (per the OSV record affected range).
- Flaw: insufficient local-bridge authentication boundary (per the OSV record details). Construction details are not reproduced here.
- Risk path (generalized): while the bridge is running there is browser-session risk; binding only to a local interface does not eliminate that risk (per the OSV record details).
- Consequence: browser-session risk (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no full mechanism-detail logic (the OSV record details are truncated at that point, see G-02).

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact HIGH (C:H; per the OSV record vector CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:C/C:H/I:H/A:H; no numeric score given). Browser-session content is at disclosure risk; any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 integrity impact HIGH (I:H; per the same vector). There is risk of authenticated actions being performed; any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 availability impact HIGH (A:H; per the same vector). Browser availability can be disrupted; any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: chrome-devtools-axi deployments before 0.1.27 with the local bridge running (per the OSV record details); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-12; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **Static candidate (pending verification)**. This sentence is a pending-verification claim and must not be written as a settled conclusion: screening material cannot substitute for independent same-head rule acceptance; in the 2026-12-10 precedent, 8 of 9 static-candidate claims were downgraded on review, and field-level mapping counts as a conclusion only after the missing evidence below is supplied. It is not a rule coverage hit and not a prediction hit.
- Field-level mapping basis (per the screening record, plus this run's check of the registered rule list):
  - The registered check for missing authentication for a critical function was merged into the registered rule list on 2026-11-12 (merge commit ce9e83aa), about 29 days before the public-date anchor 2026-12-11.
  - Check existence verified this run: the registered check file is present (7,774 bytes) and its content hash matches the registered rule list's record character for character.
  - Field mapping (preliminary, applicability pending verification): the local bridge is described without authentication, preliminarily corresponding to the rule's missing-authentication-for-a-critical-function pattern (per the check's decision logic and the screening record); whether an inspected exhibit classifies that function as critical and whether the local entry is within the rule's input scope are addressed in the addendum below, and until confirmed this remains a static candidate only. The reachability facet beyond the local-bridge authentication boundary is secondary and opens no new gap (per the screening record).
  - Merge-record verification boundary: the merge record is verified; merge time alone does not prove the rule applies to this case, and applicability must be confirmed against the missing-evidence conditions in the addendum, see G-04.
- Rule-scope addendum (static candidate, applicability pending verification; code behavior only):
  - Rule version: missing-authentication-for-a-critical-function check, version `0.1.0` in code (merge record verified; merge time alone does not prove applicability to this case).
  - Input scope: this check judges only a supplied inspected summary (exhibit) of one function, requiring `function_id`, `endpoint_id`, `criticality` (`critical` / `non_critical`), `exposure` (`internet` / `internal_network` / `local_only`), `authentication_status` (`present` / `absent` / `unknown`), and `authentication_method` (`none` / `api_key` / `oauth` / `mtls` / `session` / `other_auth`), with `inspection_source` starting with `inspected`. It does not parse target source, probe a live service, or authenticate the inspector.
  - Positive boundary (fail): given an inspected source, valid enums, and a consistent status/method pair, `critical` + `absent` + `none` fails regardless of the `exposure` value — `exposure` is consumed and validated but does not change the decision.
  - Negative boundary (pass / inconclusive): `non_critical` passes (unknown status or an inconsistent status/method pair is inconclusive first); `critical` + `present` + a concrete method passes; unknown `authentication_status`, inconsistent status/method, invalid enums, or a non-inspected source are inconclusive, never fail; function surfaces not represented in an exhibit are outside this rule.
  - Focus for this case: the local bridge is a non-typical service entry: `local_only` is an accepted `exposure` enum, so a local bridge is not excluded by exposure alone; applicability still needs an inspected exhibit classifying the bridged function as `critical` with authentication `absent` / `none`, plus evidence that the summary faithfully represents that entry — the code itself cannot discover or classify a bridge.
  - Missing evidence for applicability: an inspected exhibit faithfully representing this case's function, with each field classified as above and its inspection source stated, is required; the documentary event description and the merge time alone do not confirm applicability. Without that exhibit and fidelity evidence, this item remains a static candidate only, not upgraded and not a prediction hit.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit; "static candidate" and "prediction hit" are different verdicts and must not be conflated.

## 5. Detection and remediation advice

- Detection: check whether the deployed chrome-devtools-axi version is before 0.1.27 with the local bridge running; check whether the bridge enforces authentication and request-origin checks and is limited to trusted local callers (per the OSV record details; detection method not verified, not run live).
- Remediation: upgrade to 0.1.27 (per the OSV record details and the vendor release record); until upgrade, stop the local bridge or add authentication and request-origin checks to it (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (local-bridge authentication boundary and browser-session risk) | OSV record details, read directly this run (CVE-2026-102343, published 2026-12-11T21:42:43.337Z) | Verified · documentary (OSV record; details truncated at the end, see G-02) |
| CVSS 3.1 vector | Vector CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:C/C:H/I:H/A:H (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected and fixed versions | Affected: before 0.1.27; fixed: 0.1.27 (per the OSV record details and affected range) | Verified · documentary (OSV record) |
| GHSA advisory | GHSA-x439-jhfh-v9x2 (per the OSV record aliases); advisory page not read directly this run, advisory publication time (second precision) not taken | Verified · documentary (OSV record aliases); advisory page not read directly |
| Our static candidate (rule-coverage applicability pending verification) | Registered check present, content hash matches the registered rule list's record character for character; field mapping preliminarily corresponds, applicability pending verification (preliminary correspondence: missing authentication for a critical function); merge record verified; merge time does not prove applicability | Static candidate (pending verification) (check existence and preliminary field correspondence checked this run, applicability pending verification); not run live, not a rule coverage hit, not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-102343, published 2026-12-11T21:42:43.337Z; aliases GHSA-x439-jhfh-v9x2); the NVD recording time 2026-12-11T22:18:12Z is cited from the screening record, and the NVD record page was not read this run. The GHSA advisory page's advisory publication time (second precision) was not taken. The public-date anchor is the CNA record publication date 2026-12-11 (UTC, day precision; not a proven first disclosure); the OSV published time and the NVD ingestion time above are listed separately with distinct sources. No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail incomplete): the OSV record details field is truncated at the end of this run's retrieved archive and the full mechanism-detail logic was not retrieved; the GHSA advisory page was not read directly this run. This report does not infer the truncated content.
- G-03 (Secondary facet): the reachability facet beyond the local-bridge authentication boundary is secondary and opens no new gap (per the screening record).
- G-04 (Static-candidate boundary): this item's "static candidate (pending verification)" is a pending-verification claim, NOT a settled conclusion; check existence and content-hash consistency were verified by direct read this run, and the merge record is verified, but merge time does not prove applicability; applicability rests on the missing evidence listed in the addendum. It must not be written as a settled conclusion, a rule coverage hit, or a "prediction hit".
- G-05 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the field mapping rests on the check's logic as read and the OSV record description.
- G-06 (Unverified items): no CWE number is given in the sources read, recorded as UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Static candidate (pending verification)” means the field mapping preliminarily corresponds but applicability is unconfirmed; it is not a rule coverage hit, not a prediction hit, and not a live-run detection.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- CNA original record CVE-2026-102343 (read directly in this round's verification: publication date 2026-12-11 UTC; not a proven first disclosure)

- OSV record for CVE-2026-102343 (read directly this run; published 2026-12-11T21:42:43.337Z)
- NVD CVE-2026-102343 record page https://nvd.nist.gov/vuln/detail/CVE-2026-102343 (not read this run — see G-01)
- GHSA advisory page https://github.com/advisories/GHSA-x439-jhfh-v9x2 (not read directly this run; advisory publication time (second precision) not taken — see G-01)
