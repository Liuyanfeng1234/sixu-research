# Single-Event Security Report: MetaMCP Log Endpoints Missing Authorization (CVE-2026-149104)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-178 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T20:25:04.377Z) |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T19:53:36Z (UTC): OSV intake time (per the screening record).
- 2026-12-09T20:25:04.377Z (UTC): NVD published CVE-2026-149104 (per the NVD API 2.0 record, read directly this run; lastModified 2026-12-09T20:25:04.377Z, vulnStatus Received, source disclosure@vulncheck.com).
- Fix commit: the NVD references list the upstream fix commit https://github.com/metatool-ai/metamcp/commit/ec54ade7f1ab3be096dca8aeb310e2937fb0d81c (per the NVD record references); no fixed version number appears in the sources read, see G-02.

## 2. Technical mechanism

- Component: MetaMCP (through 2.4.22, i.e. version 2.4.22 and earlier affected, per the NVD record description), log endpoints (per the NVD record description).
- Flaw (CWE-862 Missing Authorization, per the NVD record): the two procedures carry neither per-user partitioning nor administrator checks (per the NVD record description).
- Consequence: any authenticated user can read other accounts' private MCP server names and raw process stderr output, and can clear the log history for the entire instance (per the NVD record description).
- Not claimed: this draft claims no specific log contents read, no in-the-wild exploitation, and no effective fixed version for the fix commit (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact LOW (per the NVD record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:L/VA:N/SC:N/SI:N/SA:N; score not independently recomputed). Any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact LOW (per the same vector). Logs being clearable is an integrity impact; any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact NONE (per the same vector). Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: MetaMCP through 2.4.22 (per the NVD record description); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read; whether exploitation has occurred is UNKNOWN (no confirming evidence either way, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**. Cross-checked against the screening record; this draft checked the registered rule surface item by item: name screening of the 20 registered checks found no in-registry check matching "tRPC log endpoints missing authorization".
- Adjacent check note (adjacent by name only, not claimed as a hit): `authorization.missing_for_management_operation` (the missing-authorization check) owns missing authorization enforcement for management operations — no field-by-field applicability mapping was performed between that check and this event this run, so no hit is claimed, and name screening does not prove that no rule applies. This round's screening conclusion rests jointly on the screening record's check conclusion and this run's name screening.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed MetaMCP version is 2.4.22 or earlier; check whether the log endpoints are open to non-administrator callers; check the logs for traces of another account's MCP server names or raw process stderr output having been read (per the NVD record description; detection method not verified, not run live).
- Remediation: upgrade to a version containing the fix commit listed in the NVD record references; no fixed version number appears in the sources read, so verify the specific version against the vendor release notes before upgrading (see G-02). Until upgrade, add per-user partitioning and administrator checks to the log endpoints (the missing items named in the NVD record description; mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (log authorization boundary failure, with no per-user partitioning and no administrator checks) | NVD record description, read directly this run (CVE-2026-149104, published 2026-12-09T20:25:04.377Z); VulnCheck advisory description agrees in substance (read directly this run, page crawled 2026-12-11 00:55 UTC) | Verified · documentary (NVD record + VulnCheck advisory) |
| CVSS 4.0 5.3 MEDIUM | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:L/VA:N/SC:N/SI:N/SA:N (source disclosure@vulncheck.com); score cited, not independently recomputed | Verified · documentary (NVD record); score not independently recomputed |
| CWE-862 | CWE-862 Missing Authorization (source disclosure@vulncheck.com) | Verified · documentary (NVD record) |
| Affected versions | MetaMCP through 2.4.22 (per the NVD record description) | Verified · documentary (NVD record) |
| Fix | The fix commit listed in the NVD references; no fixed version number appears in the sources read | Not verified (fixed version UNKNOWN; commit contents not read this run) |
| Our screening conclusion this round | Cross-checked against the screening record; name screening of the 20 registered checks this run found no matching check | Verified (this round's name screening, not run live) |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | UNKNOWN, not estimated |

## Verification limits and unverified items

- G-01 (Publication anchor): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-149104, published 2026-12-09T20:25:04.377Z, lastModified 2026-12-09T20:25:04.377Z, vulnStatus Received, source disclosure@vulncheck.com); the OSV intake time 2026-12-09T19:53:36Z is cited from the screening record, the OSV record was not independently read. The NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-149104) was not read this run; the API record is the NVD evidence for this draft. The VulnCheck advisory page was read directly this run (page crawled 2026-12-11 00:55 UTC); the fetched text carries no publication date and no severity metrics. No absolute first-disclosure date is asserted.
- G-02 (Fix not verified): the fix commit hash is listed in the NVD references, but the commit contents were not read this run; no fixed version number appears in the sources read, recorded as UNKNOWN; fix effectiveness is not verified live.
- G-03 (Mechanism detail unknown): the specific log contents read, which deployments actually expose these endpoints, and whether exploitation has occurred are UNKNOWN; this draft does not infer them.
- G-04 (Claim boundary): this draft claims only the mechanism and consequences described in the NVD record and the VulnCheck advisory; it claims no specific victim deployment, no impact beyond the CVSS vector, and no fix already in effect.
- G-05 (Coverage-verdict boundary): the registered rule surface was screened by name only (20 checks); no field-by-field applicability mapping was performed for any check and no check was executed; name screening is not proof that no rule applies.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD API 2.0 record for CVE-2026-149104 (read directly this run; published 2026-12-09T20:25:04.377Z)
- NVD CVE-2026-149104 record page https://nvd.nist.gov/vuln/detail/CVE-2026-149104 (not read this run — see G-01)
- VulnCheck advisory page https://www.vulncheck.com/advisories/metamcp-through-2.4.22-missing-authorization-via-global-server-log-read-and-clear (read directly this run, page crawled 2026-12-11 00:55 UTC)
