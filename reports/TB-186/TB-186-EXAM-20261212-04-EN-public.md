# Single-Event Security Report: Enclave — Inconsistent Policy Enforcement and Sandbox-Boundary Impact (CVE-2026-129313 / GHSA-5hp9-7522-fv96)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-186 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-11 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-11T17:31:57.985Z (UTC): OSV published CVE-2026-129313 (per the OSV record, read directly this run; aliases GHSA-5hp9-7522-fv96).
- 2026-12-11T18:22:28Z (UTC): NVD recorded CVE-2026-129313 (per the screening record).
- The GHSA-5hp9-7522-fv96 advisory page's published_at second-level value was not taken (the GHSA advisory page was not read directly this run).
- Fixed version: 2.19.0 (per the OSV record details and affected range; fix commits 59aa24c and d3a4c31).

## 2. Technical mechanism

- Component: Enclave, a secure JavaScript sandbox designed for safe AI agent code execution; the reference sidecar in @enclave-vm/core; affected versions before 2.19.0 (per the OSV record affected range).
- Flaw: inconsistent policy enforcement (per the OSV record details; construction details are not reproduced here).
- Consequence: sandbox-boundary impact (sandbox-escape risk) (per the OSV record details). Applications that do not enable the sidecar are not affected (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no full list of mechanism details (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact NONE (VC:N; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:L/VA:N/SC:N/SI:N/SA:N; no numeric score given). Any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact LOW (VI:L; per the same vector). The sandbox-boundary impact is an integrity impact; any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact NONE (VA:N; per the same vector). Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: Enclave deployments before 2.19.0 with the reference sidecar enabled (per the OSV record details); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-12; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**. This report screens the registered rule surface item by item: screening the 20 registered checks by name found no in-register check matching "consistent policy enforcement at the sandbox boundary" (attribution pending verification). The check that should judge this case (policy-enforcement consistency at the sandbox boundary) is not in the registered rule list, so there is no in-register check whose introduction time can be compared — the event was first published 2026-12-11; no "before / after" comparison exists and no after-the-fact coverage is claimed.
- Basis: this round's name screening of the 20 registered checks found no check whose fields map to this failure mode (inconsistent policy enforcement and sandbox-boundary impact); the gap attribution is pending verification. The nearest neighbor by name is only the statement-boundary-enforcement check, which showed no field mapping to policy-enforcement consistency.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed Enclave version is before 2.19.0 with the reference sidecar enabled; check whether the policy is enforced consistently at every enforcement point (per the OSV record details; detection method not verified, not run live).
- Remediation: upgrade to 2.19.0 (per the OSV record details and releases/tag/v2.19.0); until upgrade, disable the reference sidecar or move to an isolation mode that does not rely on that policy (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (inconsistent policy enforcement and sandbox-boundary impact) | OSV record details, read directly this run (CVE-2026-129313, published 2026-12-11T17:31:57.985Z) | Verified · documentary (OSV record) |
| CVSS 4.0 vector | Vector CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:L/VA:N/SC:N/SI:N/SA:N (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected and fixed versions | Affected: before 2.19.0; fixed: 2.19.0 (per the OSV record details and affected range) | Verified · documentary (OSV record) |
| GHSA advisory | GHSA-5hp9-7522-fv96 (per the OSV record aliases); advisory page not read directly this run, published_at second-level value not taken | Verified · documentary (OSV record aliases); advisory page not read directly |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | Gap attribution pending verification; this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-129313, published 2026-12-11T17:31:57.985Z; aliases GHSA-5hp9-7522-fv96); the NVD recording time 2026-12-11T18:22:28Z is cited from the screening record, and the NVD record page was not read this run. The GHSA advisory page's published_at second-level value was not taken. The public-date anchor is the CNA record publication date 2026-12-11 (UTC, day precision; not a proven first disclosure); the OSV published time and the NVD ingestion time are listed separately above. No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the full list of mechanism details and related limit values are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them. The fix commits and related pull request listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the gap attribution is pending verification.
- G-04 (Unverified items): no CWE number is given in the sources read, recorded as UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “No matching check found in this round; coverage pending verification” means by-name screening of the registered rule list found no matching check; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- CNA original record CVE-2026-129313 (read directly in this round's verification: publication date 2026-12-11 UTC; not a proven first disclosure)

- OSV record for CVE-2026-129313 (read directly this run; published 2026-12-11T17:31:57.985Z)
- NVD CVE-2026-129313 record page https://nvd.nist.gov/vuln/detail/CVE-2026-129313 (not read this run — see G-01)
- GHSA advisory page https://github.com/advisories/GHSA-5hp9-7522-fv96 (not read directly this run; published_at second-level value not taken — see G-01)
