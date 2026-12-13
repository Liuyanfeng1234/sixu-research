# Single-Event Security Report: SiYuan Resource Boundary Failures: Document-Processing Resource Exhaustion and Shared Authorization Pool Exhaustion (CVE-2026-147633 / CVE-2026-147635)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-228 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-08 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-08T23:23:26.203Z (UTC): OSV published CVE-2026-147633 (per the OSV record, read directly this run; one-to-one alias GHSA-jv63-p3xp-hf58).
- 2026-12-08T23:23:23.861Z (UTC): OSV published CVE-2026-147635 (per the OSV record, read directly this run; one-to-one alias GHSA-9ggh-mgfx-448c). The two CVEs and two GHSAs correspond one-to-one and are not aliases of each other.
- Fixed version: 3.8.12 (per both OSV record summaries, before 3.8.12; fix commit 7a3da7ac9489e12204be73f9fe37fdbd6023e04f). Both records point to the same fixed version / commit; that shared fix pointer does not substitute for verifying either fix, and the two items must be verified separately.

## 2. Technical mechanism

- Component: SiYuan (siyuan-note/siyuan, per the OSV record references); affected versions before 3.8.12 (per both OSV record summaries).
- Flaw (resource boundary): first, untrusted-document processing lacks a resource limit and processing can exhaust kernel resources (CVE-2026-147633, per the OSV record details); second, the shared authorization pool lacks a per-session limit and an authenticated workspace session can exhaust that shared pool (CVE-2026-147635, per the OSV record details). The reusable trigger combination is not restated in this report.
- Consequence: the first terminates the kernel; the second interrupts authorization for other sessions (per both OSV record details).
- Not claimed: this report claims no verified exploit chain, no exact input construction or quantity required to trigger either issue, and no specific count of affected deployments (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact NONE for both (VC:N; per the OSV record vectors in the event line; no numeric score given). Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact NONE for both (VI:N; per the OSV record vectors in the event line; no numeric score given). Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact HIGH for CVE-2026-147633 (VA:H; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N) and LOW for CVE-2026-147635 (VA:L; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:N/VA:L/SC:N/SI:N/SA:N); no numeric scores given. Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: SiYuan before 3.8.12 (per both OSV record summaries); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification** (the attributed gap;).
- Basis (per the screening record): the attributed gap (processing-volume and shared-pool limits); this round's name screening of the 20 registered checks found no check whose fields map to this failure mode (the two resource-boundary failures in document processing and the shared authorization pool).
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed SiYuan version is before 3.8.12; check whether untrusted-document processing has a resource limit and whether the shared authorization pool has a per-session limit (a resource-boundary check, without restating the trigger combination; per both OSV record details; detection method not verified, not run live).
- Remediation: upgrade to 3.8.12 (per both OSV record summaries and the fix commit; the shared fix pointer does not substitute for verifying either fix, and the two items are verified separately); until upgrade, restrict untrusted documents from the processing surface and cap the shared authorization pool per session (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (the two resource-boundary failures in document processing and the shared authorization pool) | OSV record details, read directly this run (CVE-2026-147633 / CVE-2026-147635, published 2026-12-08T23:23:26.203Z) | Verified · documentary (OSV record) |
| CVSS vector | CVSS 4.0 vectors CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:P/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N for CVE-2026-147633 and CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:N/VA:L/SC:N/SI:N/SA:N for CVE-2026-147635 (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected versions and fix | SiYuan before 3.8.12 (per both OSV record summaries); Fixed version: 3.8.12 (per both OSV record summaries, before 3.8.12; fix commit 7a3da7ac9489e12204be73f9fe37fdbd6023e04f; the shared fix pointer does not substitute for verifying either fix) | Verified · documentary (OSV record); fix effectiveness for both items not verified |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | the attributed gap; this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-147633 / CVE-2026-147635, published 2026-12-08T23:23:26.203Z, 2026-12-08T23:23:23.861Z; one-to-one aliases CVE-2026-147633↔GHSA-jv63-p3xp-hf58 and CVE-2026-147635↔GHSA-9ggh-mgfx-448c, the two CVEs and two GHSAs not being aliases of each other); the NVD record page was not read this run. The public-date anchor is the OSV record publication date 2026-12-08 (UTC, day precision; not a proven first disclosure). No absolute first-disclosure date is asserted. Exam-attribution correction: both OSV publication times are before 2026-12-08 23:30 UTC, so the item enters neither the main window nor the 72-hour supplementary window and is listed separately as a historical item.
- G-02 (Mechanism detail unknown): mechanism details not disclosed in the sources read are recorded as UNKNOWN; this report does not infer them. The code lines, advisories, and fix commits listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the attributed gap is the screening record's existing gap assignment.
- G-04 (Unverified items): CWE CWE-674 / CWE-400 (per the OSV record database_specific); deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-147633 (read directly this run, https://api.osv.dev/v1/vulns/CVE-2026-147633; published 2026-12-08T23:23:26.203Z; one-to-one alias GHSA-jv63-p3xp-hf58)
- OSV record for CVE-2026-147635 (read directly this run, https://api.osv.dev/v1/vulns/CVE-2026-147635; published 2026-12-08T23:23:23.861Z; one-to-one alias GHSA-9ggh-mgfx-448c)
- NVD record page https://nvd.nist.gov/vuln/detail/CVE-2026-147633 (not read this run — see G-01)
