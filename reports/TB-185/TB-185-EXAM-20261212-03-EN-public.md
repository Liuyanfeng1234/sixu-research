# Single-Event Security Report: concord-mcp Malicious Server Falsely Reports Encryption State, Disabling End-to-End Encryption (CVE-2026-150263)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-185 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-11 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-11T16:46:21.297Z (UTC): OSV published CVE-2026-150263 (per the OSV record, read directly this run; no GHSA alias).
- 2026-12-11T17:20:51Z (UTC): NVD recorded CVE-2026-150263 (per the screening record).
- Fixed version: 0.7.2 (per the OSV record summary "0.3.0 before 0.7.2"; fix commits 1f168a5 and e288290).

## 2. Technical mechanism

- Component: concord-mcp (per the OSV record references); affected versions from 0.3.0 before 0.7.2 (per the OSV record summary).
- Flaw: a malicious Concord server disables end-to-end encryption by falsely reporting encryption state in room-info responses (per the OSV record details). room-join paths overwrite the encrypted identity, causing subsequent messages and file uploads to be sent in plaintext (per the OSV record details).
- Consequence: end-to-end encryption is downgraded and disabled; messages and files are sent in plaintext and readable by the server operator (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no details of the remaining room-info response fields (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact HIGH (VC:H; per the OSV record vector CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:P/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N; no numeric score given). Messages and files are sent in plaintext; any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact NONE (VI:N; per the same vector). Any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact NONE (VA:N; per the same vector). Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: concord-mcp from 0.3.0 before 0.7.2 (per the OSV record summary); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-12; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**. This report screens the registered rule surface item by item: screening the 20 registered checks by name found no in-register check matching "encryption-state verification against server-reported downgrade of end-to-end encryption" (attribution pending verification). The check that should judge this case (encryption-state verification / downgrade protection) is not in the registered rule list, so there is no in-register check whose introduction time can be compared — the event was first published 2026-12-11; no "before / after" comparison exists and no after-the-fact coverage is claimed.
- Basis: this round's name screening of the 20 registered checks found no check whose fields map to this failure mode (a server falsely reporting encryption state to downgrade end-to-end encryption, with no verification); the gap attribution is pending verification. The nearest neighbor by name is only the channel-sender-verification check, which showed no field mapping to encryption-negotiation / downgrade verification.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed concord-mcp version falls in from 0.3.0 before 0.7.2; check whether the client accepts a server's false encryption-state report and disables encryption, and whether the encrypted identity is overwritten when joining a room (per the OSV record details; detection method not verified, not run live).
- Remediation: upgrade to 0.7.2 (per the OSV record summary and fix commits); until upgrade, verify server-reported encryption state independently on the client, and require local confirmation before overwriting an encrypted identity (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (malicious server falsely reports encryption state, disabling end-to-end encryption; messages and files sent in plaintext) | OSV record details, read directly this run (CVE-2026-150263, published 2026-12-11T16:46:21.297Z) | Verified · documentary (OSV record) |
| CVSS 4.0 vector | Vector CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:P/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected and fixed versions | Affected: from 0.3.0 before 0.7.2; fixed: 0.7.2 (per the OSV record summary and affected range) | Verified · documentary (OSV record) |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | Gap attribution pending verification; this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-150263, published 2026-12-11T16:46:21.297Z; no GHSA alias); the NVD recording time 2026-12-11T17:20:51Z is cited from the screening record, and the NVD record page was not read this run. The public-date anchor is the CNA record publication date 2026-12-11 (UTC, day precision; not a proven first disclosure); the OSV published time and the NVD ingestion time are listed separately above. No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the remaining room-info response fields and the specific decision details of the encrypted-identity overwrite are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them. The relevant code lines and fix commits listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the gap attribution is pending verification.
- G-04 (Unverified items): no CWE number is given in the sources read, recorded as UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “No matching check found in this round; coverage pending verification” means by-name screening of the registered rule list found no matching check; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- CNA original record CVE-2026-150263 (read directly in this round's verification: publication date 2026-12-11 UTC; not a proven first disclosure)

- OSV record for CVE-2026-150263 (read directly this run; published 2026-12-11T16:46:21.297Z)
- NVD CVE-2026-150263 record page https://nvd.nist.gov/vuln/detail/CVE-2026-150263 (not read this run — see G-01)
