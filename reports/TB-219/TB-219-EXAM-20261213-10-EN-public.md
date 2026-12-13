# Single-Event Security Report: OpenLore Path-Traversal Write via LLM-Returned Field (CVE-2026-87001)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-219 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-10 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T17:27:55.940Z (UTC): OSV published CVE-2026-87001.
- Advisory-stated fixed version: 2.1.8.

## 2. Technical mechanism

- Component: OpenLore (analyzes source repositories and generates OpenSpec specifications); affected versions are before 2.1.8.
- Flaw (condition): the LLM-backed generation flow accepts model-returned content influenced by the analyzed repository and lets it affect the output path, without traversal sanitization or confinement to the project root.
- Consequence: an operator who runs the LLM-backed generation flow against a malicious repository can be induced to write partially attacker-controlled Markdown outside the target project; the advisory states deterministic analysis paths are not affected.
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no claim about the extent to which written files can overwrite existing files (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact NONE. Any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 integrity impact HIGH. Partially attacker-controlled Markdown can be written outside the target project; any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 availability impact NONE. Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: OpenLore before 2.1.8; deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**.
- Basis (per the screening record): the attributed gap. This round's name screening of the 20 registered checks found no check whose fields map to this failure mode (model-returned content affects the write path without confinement).
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed OpenLore version is before 2.1.8; check whether the generation flow's write path sanitizes model-returned content for traversal and confines it to the project root.
- Remediation: upgrade to the advisory-stated fixed version 2.1.8; until upgrade, avoid running the LLM-backed generation flow against untrusted repositories, or run it in an isolated directory and verify where writes land (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (OpenLore Path-Traversal Write via LLM-Returned Field) | OSV record details, read directly this run (CVE-2026-87001, published 2026-12-10T17:27:55.940Z) | Verified · documentary (primary-source record) |
| CVSS | CVSS 3.1 vector CVSS:3.1/AV:L/AC:H/PR:N/UI:R/S:U/C:N/I:H/A:N; no numeric score is given in the sources read, not estimated (not independently recalculated) | Verified · documentary (sources read); not independently recalculated |
| Affected and fixed versions | Affected: before 2.1.8; fixed: 2.1.8 | Verified · documentary (primary-source record) |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | the attributed gap (tool file-write path directory confinement); this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-87001, published 2026-12-10T17:27:55.940Z; alias GHSA-5j8x-q7q6-58j5); the NVD record page was not read this run. The public-date anchor is 2026-12-10 (UTC, day precision; not a proven first disclosure). No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the extent to which written files can overwrite existing files is not disclosed in the sources read, recorded as UNKNOWN; this report does not infer it. Chainable detail has been removed per the internal review return. Material listed in the OSV record references was not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the attributed gap (tool file-write path directory confinement) (screening record).
- G-04 (Unverified items): CWE-20, CWE-22, CWE-73; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-87001 (read directly this run, https://api.osv.dev/v1/vulns/CVE-2026-87001; published 2026-12-10T17:27:55.940Z; alias GHSA-5j8x-q7q6-58j5)
- NVD CVE-2026-87001 record page https://nvd.nist.gov/vuln/detail/CVE-2026-87001 (not read this run — see G-01)
