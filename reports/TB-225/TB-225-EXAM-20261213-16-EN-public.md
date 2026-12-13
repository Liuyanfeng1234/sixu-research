# Single-Event Security Report: Archestra MCP Connector OAuth Flow Outbound-Boundary Validation Gap (CVE-2026-149088)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-225 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-09 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T19:53:55.510Z (UTC): OSV published CVE-2026-149088 (per the OSV record, read directly this run; alias: no GHSA alias listed in the OSV record).
- Public date 2026-12-09: the screening record records public date 2026-12-09 (per the screening record and the screening record, a supplementary-window entry).
- Fixed version UNKNOWN (the OSV record references list a fix commit and PR but no fixed-version event; neither was read directly this run, not estimated).

## 2. Technical mechanism

- Component: the Archestra Platform MCP connector OAuth flow (per the OSV record summary and details); affected versions through 1.4.48 (per the OSV record summary and affected range).
- Flaw: an outbound-boundary flaw — the MCP connector OAuth flow in Archestra Platform through 1.4.48 does not by default apply the same destination validation as general outbound requests, and an authenticated user may cross the outbound boundary and reach internal or policy-blocked addresses (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no mechanism details undisclosed in the sources read (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact LOW. Any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact NONE. Any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact NONE. Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: Archestra Platform through 1.4.48 (per the OSV record summary); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**(gap attribution pending verification).
- Basis (per the screening record): the exam verification status records this as not covered, to be judged by the check that should judge this case, which is not in the registered rule list; the registered rule list holds 20 checks, and no in-registry check was found whose fields map to this failure mode.
- This verdict is this round's static verdict, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed Archestra Platform version is through 1.4.48, and review whether the MCP connector OAuth flow applies the same destination validation as general outbound requests (per the OSV record details; detection method not verified, not run live).
- Remediation: the fixed version is UNKNOWN; upgrade once vendor fix information is verified; until then apply the same destination constraints to the OAuth flow as to general outbound requests and deny internal and policy-blocked addresses by default (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (Archestra MCP Connector OAuth Flow Outbound-Boundary Validation Gap) | OSV record details, read directly this run (CVE-2026-149088, published 2026-12-09T19:53:55.510Z) | Verified · documentary (OSV record) |
| CVSS 4.0 vector | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N; no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected and fixed versions | Archestra Platform through 1.4.48 (per the OSV record summary); fixed version UNKNOWN (the OSV record references list a fix commit and PR but no fixed-version event; neither was read directly this run, not estimated) | Verified · documentary (OSV record); any UNKNOWN item as marked at left |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | the attributed gap; exam verification status not covered, check not in the registered rule list; the registered rule list | Not verified · static coverage level (not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-149088, published 2026-12-09T19:53:55.510Z; alias: no GHSA alias listed in the OSV record; CNA assigner VulnCheck, per the OSV record database_specific); the public date 2026-12-09 is cited from the exam entry, and the NVD record page was not read this run. The public-date anchor is the exam-caliber public date 2026-12-09 (not a proven first disclosure); no absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the full set of reachable internal targets and the fix commit contents are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them. The code lines, fix commit and PR listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's static verdict, not run live; no check was executed; the check that should judge this case is not in the registered rule list (per the screening record).
- G-04 (Unverified items): CWE number CWE-918 (per the OSV record database_specific); deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-149088 https://api.osv.dev/v1/vulns/CVE-2026-149088 (read directly this run; published 2026-12-09T19:53:55.510Z; CNA assigner VulnCheck; CWE CWE-918)
- NVD CVE-2026-149088 record page https://nvd.nist.gov/vuln/detail/CVE-2026-149088 (not read this run — see G-01)
