# Single-Event Security Report: ServiceStack.AI.Chat Cache Read-Path Confinement Failure Lets Other Users' Files Be Read (CVE-2026-149482)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-230 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-10 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T14:05:38.585Z (UTC): OSV published CVE-2026-149482 (per the OSV record, read directly this run; alias GHSA-m228-3j37-cgf5).
- Fixed version: 10.6.0 (per the OSV record summary "from 10.1.0 before 10.6.0"; fix commit a5b350199f618facabe6ea6486daa6ef8ec2d926).

## 2. Technical mechanism

- Component: the cache read path of ServiceStack.AI.Chat (ServiceStack/ServiceStack, per the OSV record references); affected versions from 10.1.0 before 10.6.0 (per the OSV record summary).
- Flaw: the cache read path does not verify confinement after resolution, letting authenticated users escape the cache directory (per the OSV record details); spliceable interface / parameter / trigger details are not restated in this report.
- Consequence (scope): authenticated users can read other users' files; the complete set of readable files is UNKNOWN and this report does not enumerate specific file categories (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no complete set of readable files, and no specific count of affected deployments (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact HIGH (VC:H; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N; no numeric score given). Other users' files can be read (complete set UNKNOWN); any confidentiality impact beyond that vector is undisclosed. Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact NONE (VI:N; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N; no numeric score given). Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact NONE (VA:N; per the OSV record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N; no numeric score given). Any impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: ServiceStack.AI.Chat from 10.1.0 before 10.6.0 (per the OSV record summary); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification** (the attributed gap;).
- Basis (per the screening record): the attributed gap (unverified read paths); this round's name screening of the 20 registered checks found no check whose fields map to this failure mode (cache read-path confinement failure).
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed version falls in from 10.1.0 before 10.6.0; check whether cache read paths verify confinement after resolution and reject all out-of-bounds references (per the OSV record details; detection method not verified, not run live).
- Remediation: upgrade to 10.6.0 (per the OSV record summary and fix commit); until upgrade, verify confinement after resolving cache references and reject all out-of-bounds references (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (cache read-path confinement failure) | OSV record details, read directly this run (CVE-2026-149482, published 2026-12-10T14:05:38.585Z) | Verified · documentary (OSV record) |
| CVSS vector | CVSS 4.0 vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected versions and fix | ServiceStack.AI.Chat from 10.1.0 before 10.6.0 (per the OSV record summary); Fixed version: 10.6.0 (per the OSV record summary "from 10.1.0 before 10.6.0"; fix commit a5b350199f618facabe6ea6486daa6ef8ec2d926) | Verified · documentary (OSV record) |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | the attributed gap; this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-149482, published 2026-12-10T14:05:38.585Z; alias GHSA-m228-3j37-cgf5); the NVD record page was not read this run. The public-date anchor is the OSV record publication date 2026-12-10 (UTC, day precision; not a proven first disclosure). No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): mechanism details not disclosed in the sources read are recorded as UNKNOWN; this report does not infer them. The code lines, advisories, and fix commits listed in the OSV record references were not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the attributed gap is the screening record's existing gap assignment.
- G-04 (Unverified items): CWE CWE-22 (per the OSV record database_specific); deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-149482 (read directly this run, https://api.osv.dev/v1/vulns/CVE-2026-149482; published 2026-12-10T14:05:38.585Z)
- NVD record page https://nvd.nist.gov/vuln/detail/CVE-2026-149482 (not read this run — see G-01)
