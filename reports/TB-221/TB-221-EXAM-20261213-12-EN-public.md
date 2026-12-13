# Single-Event Security Report: LocalAI tinygrad Model Chat-Template Server-Side Injection (CVE-2026-149682)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-221 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-10 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T15:49:21.333Z (UTC): OSV published CVE-2026-149682 (per the OSV record, read directly this run; alias: no GHSA alias listed in the OSV record).
- Public date 2026-12-10: the screening record records public date 2026-12-10 (per the screening record and the screening record, a supplementary-window entry).
- Fixed version UNKNOWN (the OSV record lists only last_affected 5.2.0 and no fixed event; no fixed version was read this run, not estimated).

## 2. Technical mechanism

- Component: the LocalAI tinygrad backend (per the OSV record details and references); affected versions 4.2.0 through 5.2.0 (per the OSV record summary and affected range).
- Flaw: the affected condition is LocalAI 4.2.0 through 5.2.0 with the tinygrad backend enabled and an untrusted model loaded; a model-supplied chat template is processed in an unisolated template-rendering environment, and template content may cross the text-rendering boundary and lead to code execution as the service identity (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no mechanism details undisclosed in the sources read (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact HIGH. Any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact HIGH. Any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact HIGH. Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: LocalAI 4.2.0 through 5.2.0 (per the OSV record summary); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**(gap attribution pending verification).
- Basis (per the screening record): the exam verification status records this as not covered, to be judged by the check that should judge this case, which is not in the registered rule list; the registered rule list holds 20 checks, and no in-registry check was found whose fields map to this failure mode.
- This verdict is this round's static verdict, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed LocalAI version falls in 4.2.0 through 5.2.0, whether the tinygrad backend is enabled, and review the provenance of loaded models and the template trust boundary (per the OSV record details; detection method not verified, not run live).
- Remediation: the fixed version is UNKNOWN; upgrade once vendor fix information is verified; until then load only trusted models and render model chat templates in a restricted/sandboxed manner (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (LocalAI tinygrad Model Chat-Template Server-Side Injection) | OSV record details, read directly this run (CVE-2026-149682, published 2026-12-10T15:49:21.333Z) | Verified · documentary (OSV record) |
| CVSS 4.0 vector | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N; no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected and fixed versions | LocalAI 4.2.0 through 5.2.0 (per the OSV record summary); fixed version UNKNOWN (the OSV record lists only last_affected 5.2.0 and no fixed event; no fixed version was read this run, not estimated) | Verified · documentary (OSV record); any UNKNOWN item as marked at left |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | the attributed gap; exam verification status not covered, check not in the registered rule list; the registered rule list | Not verified · static coverage level (not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-149682, published 2026-12-10T15:49:21.333Z; alias: no GHSA alias listed in the OSV record; CNA assigner VulnCheck, per the OSV record database_specific); the public date 2026-12-10 is cited from the exam entry, and the NVD record page was not read this run. The public-date anchor is the exam-caliber public date 2026-12-10 (not a proven first disclosure); no absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the specific payload form and any fix-commit details are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them. The code lines and issue listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's static verdict, not run live; no check was executed; the check that should judge this case is not in the registered rule list (per the screening record).
- G-04 (Unverified items): CWE number CWE-1336 (per the OSV record database_specific); deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-149682 https://api.osv.dev/v1/vulns/CVE-2026-149682 (read directly this run; published 2026-12-10T15:49:21.333Z; CNA assigner VulnCheck; CWE CWE-1336)
- NVD CVE-2026-149682 record page https://nvd.nist.gov/vuln/detail/CVE-2026-149682 (not read this run — see G-01)
