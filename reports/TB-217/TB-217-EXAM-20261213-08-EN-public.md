# Single-Event Security Report: NewClaw Session Authentication Bypass (CVE-2026-96779)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-217 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-10 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T22:32:39.088Z (UTC): OSV publication point.
- NVD publication point: not obtained this run (NVD record page not read; time recorded as UNKNOWN, listed separately from the OSV point, which does not stand in for NVD); GHSA advisory page not obtained this run (see G-01).
- Advisory-stated fixed version: 2.0.1.

## 2. Technical mechanism

- Component: NewClaw (a local-first cognitive assistant with a web dashboard); affected versions are before 2.0.1.
- Flaw (condition): when authentication credentials are not configured or no stored credential exists, the secret underlying session validation falls back to a publicly known value; the specific value is not reproduced in this report.
- Consequence: a remote attacker who can reach the dashboard can impersonate an authenticated session and access protected management and data functions.
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no claim about the dashboard's default network exposure form (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact HIGH. An impersonated session can reach protected data functions; any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 integrity impact HIGH. An impersonated session can reach protected management functions; any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 availability impact HIGH. An impersonated session can reach availability-related management functions; any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: NewClaw before 2.0.1; deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**.
- Basis (per the screening record): the attributed gap. This round's name screening of the 20 registered checks found no check whose fields map to this failure mode (the session-validation secret is predictable when credentials are absent).
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed NewClaw version is before 2.0.1 and whether authentication credentials are configured.
- Remediation: upgrade to the advisory-stated fixed version 2.0.1; until upgrade, set strong authentication credentials and restrict the dashboard's network reachability (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (NewClaw Session Authentication Bypass) | OSV record details, read directly this run (CVE-2026-96779, published 2026-12-10T22:32:39.088Z) | Verified · documentary (primary-source record) |
| CVSS | CVSS 3.1 vector CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H; numeric score 9.8 | Verified · documentary (sources read); not independently recalculated |
| Affected and fixed versions | Affected: before 2.0.1; fixed: 2.0.1 | Verified · documentary (primary-source record) |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | the attributed gap (hardcoded credentials); this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV publication point 2026-12-10T22:32:39.088Z and the NVD publication point are listed separately — the NVD publication point was not obtained this run (NVD record page not read, recorded as UNKNOWN) and the OSV point does not stand in for NVD; the GHSA advisory page was not obtained this run, recorded as such. No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the dashboard's default network exposure form is not disclosed in the sources read, recorded as UNKNOWN; this report does not infer it and does not reproduce the publicly known value. Reusable exploitation detail (configuration, signing, session) has been removed per the internal review return. The GHSA advisory page was not obtained this run and remains an open question carried forward.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the attributed gap (hardcoded credentials) (screening record).
- G-04 (Unverified items): CWE-347; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-96779 (read directly this run, https://api.osv.dev/v1/vulns/CVE-2026-96779; published 2026-12-10T22:32:39.088Z; alias GHSA-jpx8-29mp-v4hw)
- NVD CVE-2026-96779 record page https://nvd.nist.gov/vuln/detail/CVE-2026-96779 (not read this run; NVD publication point not obtained — see G-01)
- GitHub Advisory GHSA-jpx8-29mp-v4hw (advisory page not obtained this run — see G-01)
