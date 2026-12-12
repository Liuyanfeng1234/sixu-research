# Single-Event Security Report: 53AIHub Missing Authorization on Management Operations Enables Tenant Privilege Escalation (CVE-2026-150357)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-189 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-11 |
| Coverage verdict | **Static candidate (pending verification)** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-11T20:31:58.743Z (UTC): OSV published CVE-2026-150357 (per the OSV record, read directly this run; no GHSA alias).
- 2026-12-11T21:20:40Z (UTC): NVD recorded CVE-2026-150357 (per the screening record).
- Fixed version: not confirmed (the OSV record has no fixed event).

## 2. Technical mechanism

- Component: 53AIHub tenant user-management functions (per the OSV record); affected versions through 0.5.5 (per the OSV record summary and affected range).
- Flaw: missing authorization on tenant user-management operations that should be administrator-only (per the OSV record details). An authenticated common user can perform such management operations and, by self-assigning a privileged scope, become a tenant administrator (per the OSV record details). Specific routes and parameters are not reproduced here.
- Consequence: a common user escalates to tenant admin, can read other users' AI conversations, or modify and delete tenant users (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no item-by-item list of the remaining management operations (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact HIGH (VC:H; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N; no numeric score given). Other users' AI conversations can be read; any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact HIGH (VI:H; per the same vector). Tenant users can be modified and deleted; any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact HIGH (VA:H; per the same vector). Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: 53AIHub through 0.5.5 (per the OSV record summary and affected range); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-12; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **Static candidate (pending verification)**. This sentence is a pending-verification claim and must not be written as a settled conclusion: screening material cannot substitute for independent same-head rule acceptance; in the 2026-12-10 precedent, 8 of 9 static-candidate claims were downgraded on review, and field-level mapping counts as a conclusion only after the missing evidence below is supplied. It is not a rule coverage hit and not a prediction hit.
- Field-level mapping basis (per the screening record, plus this run's check of the registered rule list):
  - The registered check for missing authorization on management operations was merged into the registered rule list on 2026-11-13 (merge commit d8ebc559), about 28 days before the public-date anchor 2026-12-11.
  - Check existence verified this run: the registered check file is present (8,741 bytes) and its content hash matches the registered rule list's record character for character.
  - Field mapping (preliminary, applicability pending verification): this case involves a management operation with a caller-self-assignable privileged scope and no authorization check on the relevant claim, preliminarily corresponding to the rule's missing-authorization and self-assignable-scope patterns (per the check's decision logic and the screening record); whether the rule's input scope is met is addressed in the addendum below, and until confirmed this remains a static candidate only.
  - Merge-record verification boundary: the merge record is verified; merge time alone does not prove the rule applies to this case, and applicability must be confirmed against the missing-evidence conditions in the addendum, see G-04.
- Rule-scope addendum (static candidate, applicability pending verification; code behavior only):
  - Rule version: missing-authorization-on-management-operations check, version `0.1.0` in code (merge record verified; merge time alone does not prove applicability to this case).
  - Input scope: this check judges only a supplied inspected summary (exhibit) of one operation, requiring `operation_id`, `endpoint_id`, `operation_class` (`management` / `non_management`), `authorization_status` (`enforced` / `absent` / `unknown`), `authorization_mechanism` (`none` / `rbac_scope_check` / `policy_engine` / `other_authz`), and `scope_assignment` (`not_self_assignable` / `self_assignable` / `unknown`), with `inspection_source` starting with `inspected`. It does not parse target source, probe a live service, or authenticate the inspector; it judges management-operation authorization only, and authentication existence and surfaces not represented in an exhibit as a management operation are outside this rule.
  - Positive boundary (fail): given an inspected source, valid enums, and a consistent status/mechanism pair, `management` + `absent` + `none` with a known `scope_assignment` fails, and `management` with `scope_assignment=self_assignable` (status not unknown) fails.
  - Negative boundary (pass / inconclusive): `non_management` passes (unknown status or an inconsistent status/mechanism pair is inconclusive first); `management` + `enforced` + a concrete mechanism + `not_self_assignable` passes; unknown `authorization_status`, unknown `scope_assignment` for a management operation, inconsistent status/mechanism, invalid enums, or a non-inspected source are inconclusive, never fail.
  - Missing evidence for applicability: an inspected exhibit faithfully representing this case's management operation, with each field classified as above and its inspection source stated, is required; the documentary event description and the merge time alone do not confirm applicability. Without that exhibit and fidelity evidence, this item remains a static candidate only, not upgraded and not a prediction hit.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit; "static candidate" and "prediction hit" are different verdicts and must not be conflated.

## 5. Detection and remediation advice

- Detection: check whether the deployed 53AIHub version is through 0.5.5; check whether an authenticated common user can perform tenant user-management operations that should be administrator-only, and whether a privileged scope can be self-assigned by the caller (per the OSV record details; detection method not verified, not run live).
- Remediation: the fixed version is not confirmed (see G-02); until upgrade, add authorization checks to all tenant user-management operations, and let the server determine scope assignment for management operations instead of trusting caller-supplied identity or scope claims (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (authenticated common user performs administrator-only tenant user-management operations, escalates to tenant admin, and can read other users' AI conversations) | OSV record details, read directly this run (CVE-2026-150357, published 2026-12-11T20:31:58.743Z) | Verified · documentary (OSV record) |
| CVSS 4.0 vector | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected versions | Through 0.5.5 (per the OSV record summary and affected range) | Verified · documentary (OSV record) |
| Fixed version | Not confirmed (no fixed event in the OSV record) | Unknown (UNKNOWN, not estimated) |
| Our static candidate (rule-coverage applicability pending verification) | Registered check present, content hash matches the registered rule list's record character for character; field mapping preliminarily corresponds, applicability pending verification (preliminary correspondence: management-operation authorization absence and self-assignable privileged scope); merge record verified; merge time does not prove applicability | Static candidate (pending verification) (check existence and preliminary field correspondence checked this run, applicability pending verification); not run live, not a rule coverage hit, not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-150357, published 2026-12-11T20:31:58.743Z; no GHSA alias); the NVD recording time 2026-12-11T21:20:40Z is cited from the screening record, and the NVD record page was not read this run. The public-date anchor is the CNA record publication date 2026-12-11 (UTC, day precision; not a proven first disclosure); the OSV published time and the NVD ingestion time above are listed separately with distinct sources and are not merged into a first-disclosure time. No absolute first-disclosure date is asserted.
- G-02 (Fixed version unknown): the OSV record's affected range gives only latest affected version 0.5.5, with no fixed event; the fixed version is not confirmed, recorded as UNKNOWN, not estimated.
- G-03 (Mechanism detail unknown): the item-by-item list of the remaining management operations and the specific internal authorization implementation are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them or reproduce routes and parameters. The code locations and issue #112 listed in the OSV record references were not read directly this run.
- G-04 (Static-candidate boundary): this item's "static candidate (pending verification)" is a pending-verification claim, NOT a settled conclusion; check existence and content-hash consistency were verified by direct read this run, and the merge record is verified, but merge time does not prove applicability; applicability rests on the missing evidence listed in the addendum, with missing evidence taking priority. It must not be written as a settled conclusion, a rule coverage hit, or a "prediction hit".
- G-05 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the field mapping rests on the check's logic as read and the OSV record description.
- G-06 (Unverified items): no CWE number is given in the sources read, recorded as UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Static candidate (pending verification)” means the field mapping preliminarily corresponds but applicability is unconfirmed; it is not a rule coverage hit, not a prediction hit, and not a live-run detection.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- CNA original record CVE-2026-150357 (read directly in this round's verification: publication date 2026-12-11 UTC; not a proven first disclosure)

- OSV record for CVE-2026-150357 (read directly this run; published 2026-12-11T20:31:58.743Z)
- NVD CVE-2026-150357 record page https://nvd.nist.gov/vuln/detail/CVE-2026-150357 (not read this run — see G-01)
