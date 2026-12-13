# Single-Event Security Report: PasteGuard Cross-Origin Trust Boundary Failure Lets Configured Upstream Credentials Be Used (CVE-2026-86998)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-231 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-10 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T17:33:04.453Z (UTC): OSV published CVE-2026-86998 (per the OSV record, read directly this run; alias GHSA-q94x-p9rc-q89f).
- Fixed version: 0.9.2 (per the OSV record details "fixed in version 0.9.2"; fix commit 09d052fdcb7f169f59fedca28eac56dfb65fc6a4).

## 2. Technical mechanism

- Component: PasteGuard (sgasser/pasteguard, per the OSV record references), a privacy proxy that masks personal data and secrets before forwarding requests to AI providers; affected versions before 0.9.2 (per the OSV record details).
- Flaw: prior to 0.9.2, PasteGuard applies wildcard CORS to its proxy routes; the conditions are that an operator visits an attacker-controlled website and the PasteGuard instance is browser-reachable, in which case cross-origin requests can reach the instance and read the responses (per the OSV record details); spliceable interface / parameter / trigger details are not restated in this report.
- Consequence (scope): configured upstream credentials may be attached to cross-origin requests and thereby used, allowing attacker-triggered billed requests, quota consumption, disclosure of responses to attacker-chosen requests, and attacker-chosen entries in upstream and PasteGuard audit logs; the standalone masking endpoint is not part of this issue (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no readout of the credential itself (the sources read describe use, not disclosure of the credential), and no specific count of affected deployments (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact LOW (C:L; per the OSV record vector CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:L/A:H; no numeric score given). Responses to attacker-chosen requests can be disclosed; any confidentiality impact beyond that vector is undisclosed. Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 integrity impact LOW (I:L; per the OSV record vector CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:L/A:H; no numeric score given). Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 availability impact HIGH (A:H; per the OSV record vector CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:L/A:H; no numeric score given). The sources read describe quota consumption; any availability impact beyond that vector is undisclosed. Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: PasteGuard before 0.9.2 (per the OSV record details); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification** (the attributed gap;).
- Basis (per the screening record): the attributed gap (use of service-global credentials without verifying request-origin trust (subtype)); this round's name screening of the 20 registered checks found no check whose fields map to this failure mode (cross-origin trust boundary failure letting configured upstream credentials be used).
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed PasteGuard version is before 0.9.2; check whether proxy-route CORS is wildcard and whether request-origin trust is verified before configured credentials are attached (per the OSV record details; detection method not verified, not run live).
- Remediation: upgrade to 0.9.2 (per the OSV record details and fix commit); until upgrade, tighten proxy-route CORS origins and verify request-origin trust before attaching configured credentials (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (cross-origin trust boundary failure letting configured upstream credentials be used) | OSV record details, read directly this run (CVE-2026-86998, published 2026-12-10T17:33:04.453Z) | Verified · documentary (OSV record) |
| CVSS vector | CVSS 3.1 vector CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:L/A:H (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected versions and fix | PasteGuard before 0.9.2 (per the OSV record details); Fixed version: 0.9.2 (per the OSV record details "fixed in version 0.9.2"; fix commit 09d052fdcb7f169f59fedca28eac56dfb65fc6a4) | Verified · documentary (OSV record) |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | the attributed gap; this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-86998, published 2026-12-10T17:33:04.453Z; alias GHSA-q94x-p9rc-q89f); the NVD record page was not read this run. The public-date anchor is the OSV record publication date 2026-12-10 (UTC, day precision; not a proven first disclosure). No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): mechanism details not disclosed in the sources read are recorded as UNKNOWN; this report does not infer them. The code lines, advisories, and fix commits listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the attributed gap is the screening record's existing gap assignment.
- G-04 (Unverified items): CWE CWE-352 / CWE-942 (per the OSV record database_specific); deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-86998 (read directly this run, https://api.osv.dev/v1/vulns/CVE-2026-86998; published 2026-12-10T17:33:04.453Z)
- NVD record page https://nvd.nist.gov/vuln/detail/CVE-2026-86998 (not read this run — see G-01)
