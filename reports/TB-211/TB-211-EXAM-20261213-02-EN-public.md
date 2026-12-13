# Single-Event Security Report: SGLang Mori Disaggregation Backend Missing Authentication (CVE-2026-150648)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-211 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-12 |
| Coverage verdict | **Static candidate pending verification — not counted as a hit** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-12T13:26:23.318Z (UTC): OSV published CVE-2026-150648 (per the OSV record, read directly this run; no GHSA alias).
- 2026-12-12T17:19:23Z (UTC): NVD recorded the entry (per the screening record).
- Affected versions: SGLang 0.5.9 through 1.0.0 with the Mori disaggregation backend (per the OSV record summary and affected range); no fixed version is given in the OSV record, recorded as UNKNOWN.

## 2. Technical mechanism

- Component: the SGLang Mori disaggregation backend (per the OSV record details); affected versions 0.5.9 through 1.0.0 (per the OSV record summary).
- Flaw: the peer registration/transfer function lacks authentication, so unauthenticated peers can be accepted (per the OSV record details; CWE-306, per the OSV record cwe_ids).
- Consequence: a network-adjacent unauthenticated peer may exhaust prefill memory or forge transfer entries (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no downstream-consequence details of forged transfer entries (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact NONE (VC:N; per the OSV record vector CVSS:4.0/AV:A/AC:L/AT:N/PR:N/UI:N/VC:N/VI:L/VA:H/SC:N/SI:N/SA:N; no numeric score in the OSV record, 7.1 per the screening record, not independently recalculated). Any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact LOW (VI:L; per the same vector; transfer entries can be forged (per the OSV record details). Any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact HIGH (VA:H; per the same vector; prefill memory can be exhausted (per the OSV record details).
- Affected scope: SGLang 0.5.9 through 1.0.0 with the Mori disaggregation backend (per the OSV record summary); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **Static candidate pending verification**. Not counted as a hit in the track record.
- Basis: the registered missing-authentication check (introduced 2026-11-12) predates the public date 2026-12-12 by about 30 days, but rule v0.1.0 judges missing authentication only for critical functions with check evidence; for this item the function_id/endpoint_id, exposure surface, criticality basis, and independent evidence are incomplete, so it is only a static candidate pending verification, not a rule-coverage hit, and is not counted as a hit in the track record.
- This verdict is this round's static verification, not run live; no check was executed; it must not be described as "passed by live run"; this verdict does not substitute for an applicability judgment, does not substitute for fix-effectiveness verification, and makes no prediction. This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed SGLang version and backend fall in 0.5.9 through 1.0.0 with the Mori disaggregation backend; check whether peer registration/transfer requires authentication and whether the relevant service is confined to trusted networks (per the OSV record details; detection method not verified, not run live).
- Remediation: no fixed version is given in the OSV record, recorded as UNKNOWN; as mitigation, network-isolate the relevant service and add authentication plus resource caps to peer registration/transfer (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (peer registration/transfer function of the Mori disaggregation backend lacks authentication) | OSV record details, read directly this run (CVE-2026-150648, published 2026-12-12T13:26:23.318Z) | Verified · documentary (OSV record) |
| CVSS 4.0 vector and screening-cited numeric score | Vector CVSS:4.0/AV:A/AC:L/AT:N/PR:N/UI:N/VC:N/VI:L/VA:H/SC:N/SI:N/SA:N (per the OSV record); numeric 7.1 per the screening record | Verified · documentary (OSV record vector); numeric score not independently recalculated |
| Affected versions | 0.5.9 through 1.0.0 Mori backend (per the OSV record summary and affected range); no fixed version given | Verified · documentary (OSV record); fixed version unknown (UNKNOWN) |
| Our coverage verdict | The registered check predates the public date by about 30 days, but function_id/endpoint_id, exposure surface, criticality basis, and independent evidence are incomplete; not counted as a hit in the track record | Not verified · static coverage level (candidate pending verification, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-150648, published 2026-12-12T13:26:23.318Z; no GHSA alias); the NVD recording time 2026-12-12T17:19:23Z is cited from the exam entry, and the NVD record page was not read this run. The public-date anchor is 2026-12-12 (UTC, day precision; not a proven first disclosure). No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the downstream consequences of forged transfer entries are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them. The code lines listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is a static candidate pending verification, not run live; no check was executed; no hit conclusion before the evidence is complete and internal review review signs, and it is not counted as a hit on the scoring-consumption side.
- G-04 (Unverified items): no fixed version is given in the OSV record, recorded as UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Static candidate pending verification” means a registered check predates the event but the evidence needed to judge applicability is incomplete; it is not a rule-coverage hit and is not counted as a hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-150648 (read directly this run from https://api.osv.dev/v1/vulns/CVE-2026-150648; published 2026-12-12T13:26:23.318Z)
- NVD CVE-2026-150648 record page https://nvd.nist.gov/vuln/detail/CVE-2026-150648 (not read this run — see G-01)
