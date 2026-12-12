# Single-Event Security Report: Homarr — Insufficient Authorization-Request Origin/Consent Verification and Privilege Risk (CVE-2026-72002)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-188 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-11 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-11T18:37:10.781Z (UTC): OSV published CVE-2026-72002 (per the OSV record, read directly this run; no GHSA alias).
- 2026-12-11T19:18:20Z (UTC): NVD recorded CVE-2026-72002 (per the screening record).
- Fixed version: 2.5.0 (per the OSV record summary and affected range; fix commits 96f6bad and ed7b4bc).

## 2. Technical mechanism

- Component: the Homarr MCP OAuth authorization flow (per the OSV record); affected versions from 1.65.0 before 2.5.0 (per the OSV record affected range).
- Flaw: insufficient authorization-request origin/consent verification (per the OSV record details).
- Risk path (generalized): privilege risk of obtaining a persistent API key carrying the victim's full privileges through a logged-in user's session, including administrative access when the victim is an administrator (per the OSV record details). Construction details are not reproduced here.
- Consequence: an unauthenticated attacker obtains a persistent API key with the victim's full privileges (including admin) (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no mechanism construction details (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact HIGH (VC:H; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N; no numeric score given). A full-privilege API key can read data reachable by the victim; any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact HIGH (VI:H; per the same vector). A full-privilege API key can modify data reachable by the victim; any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact HIGH (VA:H; per the same vector). A full-privilege API key can affect service availability; any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: Homarr from 1.65.0 before 2.5.0 (per the OSV record affected range); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-12; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**. This report screens the registered rule surface item by item: screening the 20 registered checks by name found no in-register check matching "authorization-request origin and consent verification" (attribution pending verification). The check that should judge this case (authorization-request origin/consent verification) is not in the registered rule list, so there is no in-register check whose introduction time can be compared — the event was first published 2026-12-11; no "before / after" comparison exists and no after-the-fact coverage is claimed.
- Basis: this round's name screening of the 20 registered checks found no matching check whose fields map to this failure mode (insufficient authorization-request origin/consent verification and privilege risk), so coverage is pending verification; the gap attribution is pending verification and is not adopted as a coverage verdict. The nearest neighbors by name are only the missing-authentication and missing-authorization checks (authentication / authorization absence surfaces); this round's screening did not show their fields mapping to the failure mode above, so coverage remains pending verification.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed Homarr version falls in from 1.65.0 before 2.5.0; check whether authorization handling issues an authorization credential from a logged-in session without an explicit consent step or request-origin check (per the OSV record details; detection method not verified, not run live).
- Remediation: upgrade to 2.5.0 (per the OSV record summary and the vendor release record); until upgrade, revoke suspicious persistent API keys, and add an explicit consent step and request-origin check to the authorization flow (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (insufficient authorization-request origin/consent verification and privilege risk) | OSV record details, read directly this run (CVE-2026-72002, published 2026-12-11T18:37:10.781Z) | Verified · documentary (OSV record) |
| CVSS 4.0 vector | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected and fixed versions | Affected: from 1.65.0 before 2.5.0; fixed: 2.5.0 (per the OSV record summary and affected range) | Verified · documentary (OSV record) |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | Gap attribution pending verification (lead only, not a verdict); this round's name screening of the 20 registered checks found no field-mapping matching check, coverage pending verification | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-72002, published 2026-12-11T18:37:10.781Z; no GHSA alias); the NVD recording time 2026-12-11T19:18:20Z is cited from the screening record, and the NVD record page was not read this run. The public-date anchor is the CNA record publication date 2026-12-11 (UTC, day precision; not a proven first disclosure); the OSV published time and the NVD ingestion time above are listed separately with distinct sources and are not merged into a first-disclosure time. No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): mechanism details and credential-exchange details are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer or reproduce the construction. The code locations, fix commits, and related pull request listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): No matching check found in this round; coverage pending verification — this is name screening, not run live, and no check was executed; the gap attribution is pending verification and is not a coverage verdict; this item counts as no prediction.
- G-04 (Unverified items): no CWE number is given in the sources read, recorded as UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “No matching check found in this round; coverage pending verification” means by-name screening of the registered rule list found no matching check; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- CNA original record CVE-2026-72002 (read directly in this round's verification: publication date 2026-12-11 UTC; not a proven first disclosure)

- OSV record for CVE-2026-72002 (read directly this run; published 2026-12-11T18:37:10.781Z)
- NVD CVE-2026-72002 record page https://nvd.nist.gov/vuln/detail/CVE-2026-72002 (not read this run — see G-01)
