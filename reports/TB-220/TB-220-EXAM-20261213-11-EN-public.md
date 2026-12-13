# Single-Event Security Report: vLLM GPU Memory Resource-Limit Bypass (CVE-2026-149677)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-220 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-10 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T15:49:27.051Z (UTC): OSV published CVE-2026-149677.
- Advisory-stated fixed version: 0.35.0.

## 2. Technical mechanism

- Component: vLLM; affected versions from 0.25.0 before 0.35.0.
- Flaw (resource boundary): GPU memory lease accounting for media processing undercounts derived occupancy, constituting a resource-limit bypass.
- Consequence: under the conditions stated in the advisory, actual GPU memory occupancy can exceed the lease accounting, and concurrent requests can fail through memory exhaustion.
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no exact lease-undercount accounting formula (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact NONE. Any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact NONE. Any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact LOW. Concurrent requests can fail through memory exhaustion; any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: vLLM from 0.25.0 before 0.35.0; deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**.
- Basis (per the screening record): the attributed gap. This round's name screening of the 20 registered checks found no check whose fields map to this failure mode (processing-resource lease accounting must cover derived occupancy; undercounting bypasses the limit).
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed vLLM version falls in from 0.25.0 before 0.35.0; check whether the relevant resource accounting covers derived occupancy.
- Remediation: upgrade to the advisory-stated fixed version 0.35.0; until upgrade, cap resources for the relevant requests and restrict unauthenticated access (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (vLLM GPU Memory Resource-Limit Bypass) | OSV record details, read directly this run (CVE-2026-149677, published 2026-12-10T15:49:27.051Z) | Verified · documentary (primary-source record) |
| CVSS | CVSS 4.0 vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:L/SC:N/SI:N/SA:N; no numeric score is given in the sources read, not estimated (not independently recalculated) | Verified · documentary (sources read); not independently recalculated |
| Affected and fixed versions | Affected: from 0.25.0 before 0.35.0; fixed: 0.35.0 | Verified · documentary (primary-source record) |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | the attributed gap (caller-triggered processing/resource-generation limits); this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-149677, published 2026-12-10T15:49:27.051Z; alias GHSA-4fjg-j32f-7j47); the NVD record page was not read this run. The public-date anchor is 2026-12-10 (UTC, day precision; not a proven first disclosure). No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the exact lease-undercount accounting is not disclosed in the sources read, recorded as UNKNOWN; this report does not infer it, and trigger-combination detail has been removed per the internal review return, retaining only the resource boundary. Material listed in the OSV record references was not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the attributed gap (caller-triggered processing/resource-generation limits) (screening record).
- G-04 (Unverified items): CWE-770; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-149677 (read directly this run, https://api.osv.dev/v1/vulns/CVE-2026-149677; published 2026-12-10T15:49:27.051Z; alias GHSA-4fjg-j32f-7j47)
- NVD CVE-2026-149677 record page https://nvd.nist.gov/vuln/detail/CVE-2026-149677 (not read this run — see G-01)
