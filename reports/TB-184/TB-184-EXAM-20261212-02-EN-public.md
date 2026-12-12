# Single-Event Security Report: Agenta — Insufficient Outbound-Destination Validation, SSRF Risk (CVE-2026-150261)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-184 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-11 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-11T16:46:23.666Z (UTC): OSV published CVE-2026-150261 (per the OSV record, read directly this run; no GHSA alias).
- 2026-12-11T17:20:51Z (UTC): NVD recorded CVE-2026-150261 (per the screening record).
- Fixed version: v0.133.3 (per the OSV record affected range fixed events, fix commits 56aab79 and d6b1b14).

## 2. Technical mechanism

- Component: Agenta LLM gateway Vertex AI authentication (per the OSV record references); affected versions from 0.119.0 before 0.133.3 (per the OSV record summary).
- Flaw: insufficient outbound-destination validation (per the OSV record details; construction details are not reproduced here).
- Consequence: server-side request forgery (SSRF) risk; the API server can be directed to unintended destinations (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no list of specific destinations (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact LOW (VC:L; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:L/SI:N/SA:N; no numeric score given). Content at unintended destinations can be reached; any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact NONE (VI:N; per the same vector). Any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact NONE (VA:N; per the same vector). Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: Agenta from 0.119.0 before 0.133.3 (per the OSV record summary); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-12; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**. This report screens the registered rule surface item by item: screening the 20 registered checks by name found no in-register check matching "outbound-destination validation against server-side request forgery" (attribution pending verification). The check that should judge this case (outbound-destination validation) is not in the registered rule list, so there is no in-register check whose introduction time can be compared — the event was first published 2026-12-11; no "before / after" comparison exists and no after-the-fact coverage is claimed.
- Basis: this round's name screening of the 20 registered checks found no check whose fields map to this failure mode (insufficient outbound-destination validation); the gap attribution is pending verification. The nearest neighbors by name are only the gateway-credential-override check and the outbound-tracing check, neither of which showed a field mapping to outbound-destination validation.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed Agenta version falls in from 0.119.0 before 0.133.3; check whether outbound-destination validation is enforced on every request (per the OSV record details; detection method not verified, not run live).
- Remediation: upgrade to v0.133.3 (per the OSV record affected range fixed events and releases/tag/v0.133.3); until upgrade, validate outbound destinations on every request (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (insufficient outbound-destination validation, SSRF risk) | OSV record details, read directly this run (CVE-2026-150261, published 2026-12-11T16:46:23.666Z) | Verified · documentary (OSV record) |
| CVSS 4.0 vector | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:L/SI:N/SA:N (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected and fixed versions | Affected: from 0.119.0 before 0.133.3; fixed: v0.133.3 (per the OSV record summary and affected range) | Verified · documentary (OSV record) |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | Gap attribution pending verification; this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-150261, published 2026-12-11T16:46:23.666Z; no GHSA alias); the NVD recording time 2026-12-11T17:20:51Z is cited from the screening record, and the NVD record page was not read this run. The public-date anchor is the CNA record publication date 2026-12-11 (UTC, day precision; not a proven first disclosure); the OSV published time and the NVD ingestion time are listed separately above. No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): mechanism details are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them. The relevant code lines and fix commits listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the gap attribution is pending verification.
- G-04 (Unverified items): no CWE number is given in the sources read, recorded as UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “No matching check found in this round; coverage pending verification” means by-name screening of the registered rule list found no matching check; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- CNA original record CVE-2026-150261 (read directly in this round's verification: publication date 2026-12-11 UTC; not a proven first disclosure)

- OSV record for CVE-2026-150261 (read directly this run; published 2026-12-11T16:46:23.666Z)
- NVD CVE-2026-150261 record page https://nvd.nist.gov/vuln/detail/CVE-2026-150261 (not read this run — see G-01)
