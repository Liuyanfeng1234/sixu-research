# Single-Event Security Report: FrontMCP Transparent-Mode Issuer and Service-Audience Binding Failure (CVE-2026-67532)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-216 |
| Publication date | 2026-12-13 |
| Event public date | 2026-07-18 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-07-18: GitHub advisory GHSA-hvvp-67p3-j379 repository advisory (attributed directly to the GitHub advisory; historical advisory listed separately). This is the earliest of the three times; the December times are database updates, not a new disclosure, and must not be treated as first disclosure.
- 2026-12-10T18:30:02.709Z (UTC): OSV record published CVE-2026-67532 (database-update time, not a new disclosure).
- 2026-12-10T19:21:56Z (UTC): NVD recording time.
- 2026-12-11T17:53:21Z (UTC): global-database review time.
- Advisory-stated fixed version: 1.5.4; 1.5.4 is only the advisory-stated fixed version, and this report does not verify its remedial effect.

## 2. Technical mechanism

- Component: FrontMCP (a TypeScript-first MCP framework); affected versions are those the advisory states as before 1.5.4.
- Flaw (condition): in transparent mode, the issuer is not bound to server-configured trusted issuers and the service audience is not bound to this service.
- Consequence: the authentication boundary of protected MCP or HTTP routes does not match the intended issuer/service audience, so a low-privileged party could access resources or perform actions exposed by the affected server.
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no claim that modes other than transparent mode are likewise affected (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact HIGH. The missing issuer/service-audience binding can expose resources on protected routes to access; any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 integrity impact HIGH. Actions exposed by the affected server can be performed; any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 availability impact NONE. Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: FrontMCP as stated by the advisory, before 1.5.4; deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**.
- Basis (per the screening record): a new gap (token iss/aud validation integrity, attribution pending verification); no such check exists at the current head — the missing-authentication check judges authentication absent and the attributed gap judges issued-token scope enforcement, neither judges iss/aud validation integrity. This round's name screening of the 20 registered checks found no check whose fields map to this failure mode (issuer validation not anchored to trusted issuers, audience unchecked, cross-service replay).
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed FrontMCP version is before the advisory-stated fixed version 1.5.4 and whether transparent mode is enabled; check whether issuer validation is anchored to server-configured trusted issuers and whether audience is checked against this service.
- Remediation: upgrade to the advisory-stated fixed version 1.5.4; until upgrade, trusted issuers should come only from server-side configuration and audience must be checked against this service's identifier (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (FrontMCP transparent-mode issuer and service-audience binding failure) | Attributed directly to GitHub advisory GHSA-hvvp-67p3-j379 (repository advisory 2026-07-18, history listed separately); OSV record details read directly this run (CVE-2026-67532, published 2026-12-10T18:30:02.709Z; December is a database update, not a new disclosure) | Verified · documentary (primary-source record) |
| CVSS | CVSS 3.1 vector CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N; numeric score 8.1 | Verified · documentary (sources read); not independently recalculated |
| Affected and fixed versions | Affected: before 1.5.4 as stated by the advisory; 1.5.4 is only the advisory-stated fixed version, remedial effect unverified | Verified · documentary (primary-source record) |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | a new gap (token iss/aud validation integrity); this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor; history and updates listed separately): the historical advisory is the GitHub advisory GHSA-hvvp-67p3-j379 repository advisory of 2026-07-18 (2026-07-18), attributed directly to the GitHub advisory; database-update times are listed separately — NVD 2026-12-10T19:21:56Z, global database 2026-12-11T17:53:21Z, and the OSV record read directly this run (CVE-2026-67532, published 2026-12-10T18:30:02.709Z; alias GHSA-hvvp-67p3-j379). The December times are database updates, not a new disclosure, and must not be treated as a December first disclosure; no absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): whether modes other than transparent mode are affected is not disclosed in the sources read, recorded as UNKNOWN; this report does not infer it. Reusable exploitation detail has been removed per the internal review return. Material listed in the OSV record references was not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; a new gap (token iss/aud validation integrity) (screening record).
- G-04 (Unverified items): CWE-287; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-67532 (read directly this run, https://api.osv.dev/v1/vulns/CVE-2026-67532; published 2026-12-10T18:30:02.709Z; alias GHSA-hvvp-67p3-j379)
- GitHub advisory GHSA-hvvp-67p3-j379 https://github.com/advisories/GHSA-hvvp-67p3-j379 (repository advisory 2026-07-18, historical advisory listed separately; event facts attributed directly to this advisory; December database updates listed separately — see G-01)
- NVD CVE-2026-67532 record page https://nvd.nist.gov/vuln/detail/CVE-2026-67532 (not read this run — see G-01)
