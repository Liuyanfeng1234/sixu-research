# Single-Event Security Report: mx-space agent-browser Outbound Boundary Failure (SSRF Guard Equivalent-Form Determination Incomplete) (CVE-2026-75127)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-229 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-09 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T15:22:30.999Z (UTC): OSV published CVE-2026-75127 (per the OSV record, read directly this run; alias no GHSA alias).
- Fixed version: 15.2.0 (per the OSV record summary "< 15.2.0"; fix commit 1e5978db555278d9ff2aa1e487bd41df5b654e81).

## 2. Technical mechanism

- Component: the shared outbound URL guard of mx-space mx-core (mx-space/core, per the OSV record references); affected versions before 15.2.0 (per the OSV record summary and details).
- Flaw (outbound boundary): the outbound URL guard does not determine internal targets across all equivalent forms of the resolved target address, and some equivalent forms pass validation (per the OSV record details); the bypass construction is not restated in this report.
- Consequence: unauthenticated attackers can cause the server to issue outbound requests to internal targets that should be blocked, and may read back limited response metadata; other outbound fetch surfaces protected by the same guard are likewise affected (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no readability of internal responses beyond limited response metadata, and no specific count of affected deployments (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact LOW with subsequent-system confidentiality HIGH (VC:L, SC:H; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:N/SC:H/SI:L/SA:N; no numeric score given). Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact NONE with subsequent-system integrity LOW (VI:N, SI:L; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:N/SC:H/SI:L/SA:N; no numeric score given). Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact NONE with subsequent-system availability NONE (VA:N, SA:N; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:N/SC:H/SI:L/SA:N; no numeric score given). Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: mx-core before 15.2.0 (per the OSV record summary); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification** (the attributed gap;).
- Basis (per the screening record): the attributed gap (outbound-target constraints); this round's name screening of the 20 registered checks found no check whose fields map to this failure mode (incomplete equivalent-form determination at the outbound boundary).
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed mx-core version is before 15.2.0; check whether the outbound URL guard determines targets from the resolved address and rejects internal targets in all equivalent forms (an outbound-boundary check, without restating the bypass construction; per the OSV record details; detection method not verified, not run live).
- Remediation: upgrade to 15.2.0 (per the OSV record summary and fix commit); until upgrade, judge internal targets on the resolved address at outbound fetchers, covering all equivalent forms (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (incomplete equivalent-form determination at the outbound boundary) | OSV record details, read directly this run (CVE-2026-75127, published 2026-12-09T15:22:30.999Z) | Verified · documentary (OSV record) |
| CVSS vector | CVSS 4.0 vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:N/SC:H/SI:L/SA:N (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected versions and fix | mx-core before 15.2.0 (per the OSV record summary); Fixed version: 15.2.0 (per the OSV record summary "< 15.2.0"; fix commit 1e5978db555278d9ff2aa1e487bd41df5b654e81) | Verified · documentary (OSV record) |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | the attributed gap; this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-75127, published 2026-12-09T15:22:30.999Z; alias no GHSA alias); the NVD record page was not read this run. The public-date anchor is the OSV record publication date 2026-12-09 (UTC, day precision; not a proven first disclosure). No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): mechanism details not disclosed in the sources read are recorded as UNKNOWN; this report does not infer them. The code lines, advisories, and fix commits listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the attributed gap is the screening record's existing gap assignment.
- G-04 (Unverified items): CWE CWE-918 (per the OSV record database_specific); deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-75127 (read directly this run, https://api.osv.dev/v1/vulns/CVE-2026-75127; published 2026-12-09T15:22:30.999Z)
- NVD record page https://nvd.nist.gov/vuln/detail/CVE-2026-75127 (not read this run — see G-01)
