# Single-Event Security Report: Pydantic AI — Untrusted Results Entering the File-Handling Boundary (CVE-2026-149781 / GHSA-985j-fggj-xw7r)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-183 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-11 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-11T14:54:19.066Z (UTC): OSV published CVE-2026-149781 (per the OSV record, read directly this run; aliases GHSA-985j-fggj-xw7r).
- 2026-12-11T15:19:43Z (UTC): NVD recorded CVE-2026-149781 (per the screening record).
- The GHSA-985j-fggj-xw7r advisory page's published_at second-level value was not taken (the GHSA advisory page was not read directly this run).
- Fixed version: UNKNOWN (the OSV record's affected range gives only 2.68.0–2.79.0 with no fixed event; no fixed version is given in the sources read, not estimated).

## 2. Technical mechanism

- Component: Pydantic AI (affected versions 2.68.0–2.79.0, per the OSV record affected range, introduced d8bcca9, last affected 2f7048f).
- Flaw: untrusted results can enter the file-handling boundary (per the OSV record details; construction details are not reproduced here, see G-03).
- Attacker model: a third party with no access to the application whose untrusted content can reach the application through tool results (per the OSV record details).
- Consequence: intranet content and object-store content are at exfiltration risk (per the OSV record summary / details). Same class of issue: GHSA-4cj4-hgwf-4hc4 (CVE-2026-133505) (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no fixed version (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact HIGH (per the OSV record vector CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:H/I:N/A:N; no numeric score given). Intranet and object-store content are at exfiltration risk; any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 integrity impact NONE (per the same vector). Any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 availability impact NONE (per the same vector). Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: Pydantic AI 2.68.0–2.79.0 (per the OSV record affected range); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-12; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**. This report screens the registered rule surface item by item: screening the 20 registered checks by name found no in-register check matching "untrusted results entering the file-handling boundary" (attribution pending verification). The check that should judge this case (untrusted-input validation at the file-handling boundary) is not in the registered rule list, so there is no in-register check whose introduction time can be compared — the event was first published 2026-12-11; no "before / after" comparison exists and no after-the-fact coverage is claimed.
- Basis: this round's name screening of the 20 registered checks found no check whose fields map to this failure mode (untrusted results entering the file-handling boundary); the gap attribution is pending verification. The nearest neighbors by name are only the command-injection check and the model-artifact-integrity check, neither of which showed a field mapping to untrusted results entering the file-handling boundary.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed Pydantic AI version falls in 2.68.0–2.79.0; check whether entry points where untrusted results enter the file-handling boundary enforce origin and type validation (per the OSV record details; detection method not verified, not run live).
- Remediation: no fixed version is given in the sources read (see G-02); until upgrade, tighten validation where untrusted results enter the file-handling boundary and block external data from entering file handling unvalidated (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (untrusted results entering the file-handling boundary) | OSV record details, read directly this run (CVE-2026-149781, published 2026-12-11T14:54:19.066Z) | Verified · documentary (OSV record; details field truncated, see G-03) |
| CVSS 3.1 vector | Vector CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:H/I:N/A:N (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected versions | 2.68.0–2.79.0 (per the OSV record affected range) | Verified · documentary (OSV record) |
| Fixed version | Not given in the sources read | Unknown (UNKNOWN, not estimated) |
| GHSA advisory | GHSA-985j-fggj-xw7r (per the OSV record aliases); advisory page not read directly this run, published_at second-level value not taken | Verified · documentary (OSV record aliases); advisory page not read directly |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | Gap attribution pending verification; this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-149781, published 2026-12-11T14:54:19.066Z; aliases GHSA-985j-fggj-xw7r); the NVD recording time 2026-12-11T15:19:43Z is cited from the screening record, and the NVD record page was not read this run. The GHSA advisory page's published_at second-level value was not taken. The public-date anchor is the CNA record publication date 2026-12-11 (UTC, day precision; not a proven first disclosure); the OSV published time and the NVD ingestion time are listed separately above. No absolute first-disclosure date is asserted.
- G-02 (Fixed version unknown): the OSV record's affected range gives only introduced 2.68.0 and last affected 2.79.0, with no fixed event; no fixed version is given in the sources read, recorded as UNKNOWN, not estimated.
- G-03 (Mechanism detail incomplete): the OSV record details field is truncated in this run's retrieved archive (1,500 characters, truncation-point detail omitted; the full mechanism description was not retrieved); the GHSA advisory page was not read directly this run. This report does not infer the truncated content.
- G-04 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the gap attribution is pending verification.
- G-05 (Unverified items): no CWE number is given in the sources read, recorded as UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “No matching check found in this round; coverage pending verification” means by-name screening of the registered rule list found no matching check; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- CNA original record CVE-2026-149781 (read directly in this round's verification: publication date 2026-12-11 UTC; not a proven first disclosure)

- OSV record for CVE-2026-149781 (read directly this run; published 2026-12-11T14:54:19.066Z)
- NVD CVE-2026-149781 record page https://nvd.nist.gov/vuln/detail/CVE-2026-149781 (not read this run — see G-01)
- GHSA advisory page https://github.com/advisories/GHSA-985j-fggj-xw7r (not read directly this run; published_at second-level value not taken — see G-01)
