# Single-Event Security Report: Pydantic AI MCP Apps Leaks Server-Side Credentials to Chat Frontends (CVE-2026-148142)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-223 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-09 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T15:03:10.968Z (UTC): OSV published CVE-2026-148142 (per the OSV record, read directly this run; alias: GHSA-h696-j8vf-685g).
- Public date 2026-12-09: the screening record records public date 2026-12-09 (per the screening record and the screening record, a supplementary-window entry).
- Fixed by upgrading to 2.80.0 or later (per the OSV record details).

## 2. Technical mechanism

- Component: Pydantic AI MCP Apps (per the OSV record details); affected versions 2.57.0 through 2.79.0 (per the OSV record affected range; MCP Apps were added in 2.57.0, per the OSV record details).
- Flaw: the affected condition is an application on Pydantic AI 2.57.0 through 2.79.0 that adds a server-side credential to tool arguments while the relevant tool is rendered through a chat frontend; the credential may be sent, with frontend-visible tool data, to end users who trigger the tool (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no mechanism details undisclosed in the sources read (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact HIGH. Any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 integrity impact NONE. Any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 availability impact NONE. Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: Pydantic AI 2.57.0 through 2.79.0 (per the OSV record affected range); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**(gap attribution pending verification).
- Basis (per the screening record): the exam verification status records this as not covered, to be judged by the check that should judge this case, which is not in the registered rule list; the registered rule list holds 20 checks, and no in-registry check was found whose fields map to this failure mode.
- This verdict is this round's static verdict, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed Pydantic AI version falls in 2.57.0 through 2.79.0, and review whether server-side credentials are added to frontend-visible tool data and whether the relevant tools are rendered through a chat frontend (per the OSV record details; detection method not verified, not run live).
- Remediation: upgrade to 2.80.0 or later (per the OSV record details); until then move server-side credentials out of frontend-visible tool data and pass them only through server-side channels that do not reach the frontend (per the OSV record details; mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (Pydantic AI MCP Apps Leaks Server-Side Credentials to Chat Frontends) | OSV record details, read directly this run (CVE-2026-148142, published 2026-12-09T15:03:10.968Z) | Verified · documentary (OSV record) |
| CVSS 3.1 vector | Vector CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N; no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected and fixed versions | Pydantic AI 2.57.0 through 2.79.0 (per the OSV record affected range); fixed by upgrading to 2.80.0 or later (per the OSV record details) | Verified · documentary (OSV record); any UNKNOWN item as marked at left |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | the attributed gap; exam verification status not covered, check not in the registered rule list; the registered rule list | Not verified · static coverage level (not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-148142, published 2026-12-09T15:03:10.968Z; alias: GHSA-h696-j8vf-685g; CNA assigner Pydantic, per the OSV record database_specific); the public date 2026-12-09 is cited from the exam entry, and the NVD record page was not read this run. The public-date anchor is the exam-caliber public date 2026-12-09 (not a proven first disclosure); no absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the actual scope of any leaked credentials and the count of affected applications are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them. The GHSA advisory page listed in the OSV record references was not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's static verdict, not run live; no check was executed; the check that should judge this case is not in the registered rule list (per the screening record).
- G-04 (Unverified items): CWE number CWE-201 (per the OSV record database_specific); deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-148142 https://api.osv.dev/v1/vulns/CVE-2026-148142 (read directly this run; published 2026-12-09T15:03:10.968Z; CNA assigner Pydantic; CWE CWE-201)
- NVD CVE-2026-148142 record page https://nvd.nist.gov/vuln/detail/CVE-2026-148142 (not read this run — see G-01)
