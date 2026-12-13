# Single-Event Security Report: ORBIT Cross-Tenant Document Read (CVE-2026-150647)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-212 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-12 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-12T13:26:24.465Z (UTC): OSV published CVE-2026-150647 (per the OSV record, read directly this run; alias GHSA-xxrm-2pxg-6j3f).
- Fixed version: 2.22.0 (per the OSV record summary "before 2.22.0" and fix commit 6f1490d063d106bc418d451974a7c4428a2c465c).

## 2. Technical mechanism

- Component: Schmitech ORBIT's document-retrieval function (per the OSV record details); affected versions before 2.22.0 (per the OSV record summary).
- Flaw: an authorization bypass — document access lacks object-level authorization checks, so an authenticated tenant can read other tenants' files cross-tenant (per the OSV record details; CWE-639, per the OSV record cwe_ids).
- Consequence: an authenticated tenant may obtain other tenants' decrypted document contents (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no details on the scope of objects reachable cross-tenant (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact HIGH (VC:H; per the OSV record vector CVSS:4.0/AV:N/AC:H/AT:P/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N; no numeric score given). Other tenants' decrypted documents can be read cross-tenant; any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact NONE (VI:N; per the same vector. Any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact NONE (VA:N; per the same vector. Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: ORBIT before 2.22.0 (per the OSV record summary); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**.
- Basis: the check that (data-plane object-level authorization) is not in the registered rule list; the missing-authorization check only judges management operations (per the screening record). This round's name screening of the 20 registered checks found no check whose fields map to this failure mode (cross-tenant file read with no object-level authorization). This item is additionally recorded under the attributed gap.
- This verdict is this round's static verification, not run live; no check was executed; it must not be described as "passed by live run"; this verdict does not substitute for an applicability judgment, does not substitute for fix-effectiveness verification, and makes no prediction. This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed ORBIT version is before 2.22.0; check whether document access verifies tenant ownership and object-level authorization per object (per the OSV record details; detection method not verified, not run live).
- Remediation: upgrade to 2.22.0 (per the OSV record summary and fix commit); until upgrade, verify tenant ownership on document access (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (object-level authorization missing; an authenticated tenant can read other tenants' decrypted documents cross-tenant) | OSV record details, read directly this run (CVE-2026-150647, published 2026-12-12T13:26:24.465Z) | Verified · documentary (OSV record) |
| CVSS 4.0 vector | Vector CVSS:4.0/AV:N/AC:H/AT:P/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected and fixed versions | Affected: before 2.22.0; fixed: 2.22.0 (per the OSV record summary and affected range) | Verified · documentary (OSV record) |
| Our coverage verdict (no matching check found in this round; coverage pending verification) | Gap attribution pending verification; this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-150647, published 2026-12-12T13:26:24.465Z; alias GHSA-xxrm-2pxg-6j3f); the GHSA first-publication second was not taken (per the screening record) and is carried as an open question; the NVD record page was not read this run. The public-date anchor is 2026-12-12 (UTC, day precision; not a proven first disclosure). No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the scope of objects reachable cross-tenant and the full boundary of disclosure are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them. The code lines and fix commit listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the attributed gap is an existing gap with this item additionally recorded.
- G-04 (Unverified items): deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-150647 (read directly this run from https://api.osv.dev/v1/vulns/CVE-2026-150647; published 2026-12-12T13:26:24.465Z; alias GHSA-xxrm-2pxg-6j3f)
- NVD CVE-2026-150647 record page https://nvd.nist.gov/vuln/detail/CVE-2026-150647 (not read this run — see G-01)
