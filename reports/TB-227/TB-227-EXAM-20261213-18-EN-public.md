# Single-Event Security Report: DBHub Read-Only Permission Boundary Failure (State-Changing Statements Not Blocked by the Read-Only Policy) (CVE-2026-147691)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-227 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-08 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-08T23:22:20.665Z (UTC): OSV published CVE-2026-147691 (per the OSV record, read directly this run; alias no GHSA alias).
- Fixed version: UNKNOWN (the OSV record gives no fixed version number; affected 0.22.6–2.1.0, fix commit 672979b0ef3c556f19e25dacd8df6ce1fecf9881).

## 2. Technical mechanism

- Component: Bytebase DBHub (bytebase/dbhub, per the OSV record references); affected versions 0.22.6 through 2.1.0 (per the OSV record summary).
- Flaw (permission boundary): the read-only policy classifies statement names incompletely after normalization, and state-changing database-configuration statements are not blocked by the read-only permission boundary (per the OSV record details); the reusable trigger combination is not restated in this report.
- Consequence: a principal limited to read-only permission can persistently change the database configuration mode, affecting other clients (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no complete set of reachable state-changing statements, and no specific count of affected deployments (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact NONE (VC:N; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:L/VA:N/SC:N/SI:N/SA:N; no numeric score given). Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact LOW (VI:L; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:L/VA:N/SC:N/SI:N/SA:N; no numeric score given). The read-only constraint is bypassed and the database mode can be persistently changed; any integrity impact beyond that vector is undisclosed. Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact NONE (VA:N; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:L/VA:N/SC:N/SI:N/SA:N; no numeric score given). Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: DBHub 0.22.6 through 2.1.0 (per the OSV record summary); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification** (the attributed gap;).
- Basis (per the screening record): the attributed gap (incorrect tool-policy authorization); this round's name screening of the 20 registered checks found no check whose fields map to this failure mode (read-only permission boundary failure).
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed DBHub version falls in 0.22.6 through 2.1.0; check whether the read-only policy still blocks all state-changing statements after normalized classification (a permission-boundary check, without restating the trigger combination; per the OSV record details; detection method not verified, not run live).
- Remediation: adopt a version containing fix commit 672979b0ef3c556f19e25dacd8df6ce1fecf9881 (fixed version number UNKNOWN, per the OSV record references); until then, reject all state-changing statements in the read-only tool after normalized classification (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (read-only permission boundary failure) | OSV record details, read directly this run (CVE-2026-147691, published 2026-12-08T23:22:20.665Z) | Verified · documentary (OSV record) |
| CVSS vector | CVSS 4.0 vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:L/VA:N/SC:N/SI:N/SA:N (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected versions and fix | DBHub 0.22.6 through 2.1.0 (per the OSV record summary); Fixed version: UNKNOWN (the OSV record gives no fixed version number; affected 0.22.6–2.1.0, fix commit 672979b0ef3c556f19e25dacd8df6ce1fecf9881) | Verified · documentary (OSV record) |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | the attributed gap; this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-147691, published 2026-12-08T23:22:20.665Z; alias no GHSA alias); the NVD record page was not read this run. The public-date anchor is the OSV record publication date 2026-12-08 (UTC, day precision; not a proven first disclosure). No absolute first-disclosure date is asserted. Exam-attribution correction: the OSV publication time is before 2026-12-08 23:30 UTC, so the item enters neither the main window nor the 72-hour supplementary window and is listed separately as a historical item.
- G-02 (Mechanism detail unknown): mechanism details not disclosed in the sources read are recorded as UNKNOWN; this report does not infer them. The code lines, advisories, and fix commits listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the attributed gap is the screening record's existing gap assignment.
- G-04 (Unverified items): CWE CWE-184 (per the OSV record database_specific); deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-147691 (read directly this run, https://api.osv.dev/v1/vulns/CVE-2026-147691; published 2026-12-08T23:22:20.665Z)
- NVD record page https://nvd.nist.gov/vuln/detail/CVE-2026-147691 (not read this run — see G-01)
