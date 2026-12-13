# Single-Event Security Report: Letta Default Configuration Exposes Database Superuser (CVE-2026-150649)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-213 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-12 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-12T14:16:44.675Z (UTC): OSV published CVE-2026-150649 (per the OSV record, read directly this run; no GHSA alias).
- Affected versions: Letta through 0.16.8 (per the OSV record summary and affected range); no fixed version is given in the OSV record, recorded as UNKNOWN.

## 2. Technical mechanism

- Component: the database service in Letta's default deployment (per the OSV record details); affected versions through 0.16.8 (per the OSV record summary).
- Flaw: an insecure default configuration — the database superuser is exposed to the network with default credentials (per the OSV record details; CWE-1392, per the OSV record cwe_ids).
- Consequence: a remote unauthenticated party can read and modify every tenant's agents, messages and secrets and may execute OS commands (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no proportion of default deployments in which the database is actually reachable externally (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact HIGH (VC:H; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N; no numeric score given). Every tenant's agents, messages and secrets are readable; any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact HIGH (VI:H; per the same vector; all tenant data can be modified and OS commands run (per the OSV record details).
- Availability: CVSS 4.0 availability impact HIGH (VA:H; per the same vector. Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: default deployments of Letta through 0.16.8 (per the OSV record summary); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**.
- Basis: the check that (hardcoded credentials) is not in the registered rule list; the gateway credential-override check judges the caller-substitution surface and does not fit (per the screening record). This round's name screening of the 20 registered checks found no check whose fields map to this failure mode (product default credentials exposing a data-plane superuser). This item is additionally recorded under the attributed gap.
- This verdict is this round's static verification, not run live; no check was executed; it must not be described as "passed by live run"; this verdict does not substitute for an applicability judgment, does not substitute for fix-effectiveness verification, and makes no prediction. This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed Letta version is through 0.16.8, whether default credentials have been changed, and whether the database is exposed to untrusted networks (per the OSV record details; detection method not verified, not run live).
- Remediation: no fixed version is given in the OSV record, recorded as UNKNOWN; as mitigation, change the default credentials immediately, confine database access to trusted internal networks, and remove external exposure (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (default credentials expose the database superuser; remote unauthenticated read/modify of all tenant data and possible OS command execution) | OSV record details, read directly this run (CVE-2026-150649, published 2026-12-12T14:16:44.675Z) | Verified · documentary (OSV record) |
| CVSS 4.0 vector | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected versions | Through 0.16.8 (per the OSV record summary and affected range); no fixed version given | Verified · documentary (OSV record); fixed version unknown (UNKNOWN) |
| Our coverage verdict (no matching check found in this round; coverage pending verification) | Gap attribution pending verification; this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-150649, published 2026-12-12T14:16:44.675Z; no GHSA alias); the NVD record page was not read this run. The public-date anchor is 2026-12-12 (UTC, day precision; not a proven first disclosure). No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the proportion of default deployments in which the database is actually reachable externally is not disclosed in the sources read, recorded as UNKNOWN; this report does not infer it. The default-configuration lines listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the attributed gap is an existing gap with this item additionally recorded.
- G-04 (Unverified items): no fixed version is given in the OSV record, recorded as UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-150649 (read directly this run from https://api.osv.dev/v1/vulns/CVE-2026-150649; published 2026-12-12T14:16:44.675Z)
- NVD CVE-2026-150649 record page https://nvd.nist.gov/vuln/detail/CVE-2026-150649 (not read this run — see G-01)
