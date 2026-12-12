# Single-Event Security Report: NextCRM MCP Tools Authorize Write Operations with Read-Class Authorization (CVE-2026-102347 / GHSA-vq6p-3qj5-p666)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-192 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-11 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-11T23:17:48Z (UTC): NVD recorded CVE-2026-102347 (per the screening record).
- The GHSA-vq6p-3qj5-p666 advisory page's advisory publication time (second precision) was not taken (the GHSA advisory page was not read directly this run).
- The OSV record was not retrieved (OSV returned HTTP 404; OSV has no record for it).
- Fixed version: 0.18.0 (per the screening record).

## 2. Technical mechanism

- Component: NextCRM MCP project tools (per the screening record); affected version range UNKNOWN (not given in the sources read, not estimated).
- Flaw: MCP project tools authorize write operations with a read-class authorization condition (including shared-access cases), missing parent-board / task authorization (per the screening record). Exact internal helper spellings are not reproduced here.
- Consequence: low-privilege users can modify / soft-delete boards and create / modify sections and tasks (per the screening record).
- Not claimed: this report claims no verified exploit chain, no affected version range, no CWE number, and no full decision logic of the internal read-class authorization condition (see G-01, G-02).

## 3. Impact

- Severity: CVSS 7.6 per the CNA record (cited, not independently recalculated); no vector is given in the sources read.

- Confidentiality: UNKNOWN (the effect of read-class authorization used for write operations on confidentiality is not disclosed in the sources read, recorded as UNKNOWN; no CVSS vector is given).
- Integrity: UNKNOWN (low-privilege users modifying / soft-deleting boards and creating / modifying sections and tasks is an integrity impact, but its extent is not quantified in the sources read, recorded as UNKNOWN).
- Availability: UNKNOWN (the effect of soft-deleting boards on availability is not disclosed in the sources read, recorded as UNKNOWN).
- Affected scope: NextCRM deployments (version range UNKNOWN); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-12; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**. This report screens the registered rule surface item by item: screening the 20 registered checks by name found no in-register check matching "read-class authorization used for write operations, missing parent-object authorization" (attribution pending verification). The check that should judge this case (read-class authorization used for write operations / parent-object authorization) is not in the registered rule list, so there is no in-register check whose introduction time can be compared — the event was first published 2026-12-11; no "before / after" comparison exists and no after-the-fact coverage is claimed.
- Basis: this round's name screening of the 20 registered checks found no matching check whose fields map to this failure mode (read-class authorization used for write operations, missing parent-board / task authorization), so coverage is pending verification; the gap attribution is pending verification and is not adopted as a coverage verdict. The nearest neighbors by name are only the missing-authorization check (management-operation authorization absence surface) and the authorization-breadth check (per its opening description covering cross-tenant overreach); this round's screening did not show either one's fields mapping to read-class authorization used for write operations, so coverage remains pending verification; the authorization-breadth check was not read line by line this run, see G-04.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed NextCRM version is before 0.18.0; check whether write operations in MCP project tools are authorized by a read-class authorization condition (including shared-access cases) and whether parent-board / task authorization is missing; check whether low-privilege users can modify / soft-delete boards and create / modify sections and tasks (per the screening record; detection method not verified, not run live).
- Remediation: upgrade to 0.18.0 (per the screening record); until upgrade, add parent-board / task-level authorization checks to write operations and judge read and write authorization separately (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (MCP project tools authorize write operations with a read-class authorization condition; missing parent-board / task authorization; low-privilege users can modify / soft-delete boards and create / modify sections and tasks) | Screening record | Verified · documentary (screening record; OSV / NVD records not retrieved, see G-01) |
| CVSS | CVSS 7.6 per the CNA record (cited, not independently recalculated); no vector given in the sources read | Validated · documentary citation (CNA record); not independently recalculated |
| Affected and fixed versions | Affected version range UNKNOWN; fixed: 0.18.0 (per the screening record) | Fixed version verified · documentary (screening record); affected range unknown |
| GHSA advisory | GHSA-vq6p-3qj5-p666 (per the screening record); advisory page not read directly this run, advisory publication time (second precision) not taken | Verified · documentary (screening record); advisory page not read directly |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | Gap attribution pending verification (lead only, not a verdict); this round's name screening of the 20 registered checks found no field-mapping matching check, coverage pending verification; the authorization-breadth check was not read line by line | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor and incomplete primary sources): the NVD recording time 2026-12-11T23:17:48Z is cited from the screening record, and the NVD record page was not read this run; the OSV record was not retrieved (OSV returned HTTP 404, OSV has no record); the GHSA advisory page was not read directly this run, and its advisory publication time (second precision) was not taken. The public-date anchor is the CNA record publication date 2026-12-11 (UTC, day precision; not a proven first disclosure); the NVD ingestion time above and the absent OSV record (404) are stated separately and are not merged into a first-disclosure time. No absolute first-disclosure date is asserted. This report's event facts rest on the screening record; re-verifying the mechanism details against OSV / NVD / GHSA primary sources is an open follow-up.
- G-02 (Mechanism detail unknown): the affected version range, the full decision logic of the internal read-class authorization condition, and the missing parent-board / task authorization details are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them or reproduce internal field spellings.
- G-03 (Coverage-verdict boundary): No matching check found in this round; coverage pending verification — this is name screening, not run live, and no check was executed; the gap attribution is pending verification and is not a coverage verdict; this item counts as no prediction.
- G-04 (Nearest neighbor not fully checked): the authorization-breadth check was read only through its opening description this run (authorization-breadth surface, cross-tenant overreach); it was not read line by line, and its relation to read-class authorization used for write operations remains to be verified, coverage pending verification.
- G-05 (Unverified items): no CWE number is given in the sources read, recorded as UNKNOWN; CVSS 7.6 is cited from the CNA record, not independently recalculated, and no vector is given; affected version range UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “No matching check found in this round; coverage pending verification” means by-name screening of the registered rule list found no matching check; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- CNA original record CVE-2026-102347 (read directly in this round's verification: publication date 2026-12-11 UTC, CVSS 7.6 carried; not a proven first disclosure)

- OSV record for CVE-2026-102347 (not retrieved: OSV returned HTTP 404, OSV has no record — see G-01)
- NVD CVE-2026-102347 record page https://nvd.nist.gov/vuln/detail/CVE-2026-102347 (not read this run — see G-01)
- GHSA advisory page https://github.com/advisories/GHSA-vq6p-3qj5-p666 (not read directly this run; advisory publication time (second precision) not taken — see G-01)
