# Single-Event Security Report: mcp-server-fetch Unbounded Read of Compressed Responses (GHSA-hv7x-73r7-c6pf)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-218 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-11 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-11T08:00:33Z (UTC): the vendor published the v2.8.0 release; this is a release-version anchor, not the security advisory's first publication.
- Fixed version: mcp-server-fetch 2026.12.11; affected through 2026.12.5.
- OSV fetch result: this run's curl of https://api.osv.dev/v1/vulns/GHSA-hv7x-73r7-c6pf returned HTTP 404 "Vulnerability not found" (fetched this run); no CVE was found for this item in this round.

## 2. Technical mechanism

- Component: the MCP reference server mcp-server-fetch; affected through 2026.12.5, fixed in 2026.12.11.
- Flaw (condition): the read limit for compressed responses did not bound total processing volume, so a response could keep being read without that limit constraining it.
- Consequence: compressed responses are read without bound and processing volume is not constrained by the limit; the advisory-stated fix also bounds total bytes read. The same release also contains a separate security fix, GHSA-xchx-7969-4mm4, which is not this item's flaw.
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no measured resource consumption from the unbounded read (see G-02, G-03).

## 3. Impact

- Confidentiality: no CVSS confidentiality impact is given in the sources read, recorded as UNKNOWN; this item is a denial-of-service class item, and no confidentiality impact beyond the sources read is inferred.
- Integrity: no CVSS integrity impact is given in the sources read, recorded as UNKNOWN; no integrity impact beyond the sources read is inferred.
- Availability: the unbounded read of compressed responses leaves processing volume unconstrained by the limit; no CVSS availability impact is given, recorded as UNKNOWN, and measured resource consumption is UNKNOWN (not run live).
- Affected scope: mcp-server-fetch through 2026.12.5; deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**.
- Basis (per the screening record): the attributed gap. This round's name screening of the 20 registered checks found no check whose fields map to this failure mode (total fetch processing volume must be capped).
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed mcp-server-fetch version is through 2026.12.5; check whether total bytes read from fetched responses are bounded.
- Remediation: upgrade mcp-server-fetch to 2026.12.11; until upgrade, cap total bytes read from fetched responses (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (mcp-server-fetch Unbounded Read of Compressed Responses) | vendor v2.8.0 release notes, read directly this run (release-version anchor 2026-12-11T08:00:33Z, not the advisory's first publication) | Verified · documentary (primary-source record) |
| CVSS | no CVSS is given in the sources read, recorded as UNKNOWN (not estimated; not independently recalculated) | Verified · documentary (sources read); not independently recalculated |
| Affected and fixed versions | Affected: through 2026.12.5; fixed: 2026.12.11 | Verified · documentary (primary-source record) |
| Our coverage verdict (No matching check found in this round; coverage pending verification) | the attributed gap (caller-triggered processing/resource-generation limits); this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): 2026-12-11T08:00:33Z is the vendor v2.8.0 release-version anchor, not the security advisory's first publication; the OSV fetch this run returned HTTP 404, so no OSV record anchors it; the GHSA advisory page was not read directly this run and the advisory's first-publication time is recorded as UNKNOWN. Deduplication: this item is the same GHSA-hv7x-73r7-c6pf as the existing pending-review item #1011 of 2026-12-12, deduplicated under that existing pending-review identity, and does not enter the denominator of new events. No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): measured resource consumption from the unbounded read and the remaining trigger-condition details are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them. The GHSA advisory page was not read directly this run, and OSV has no such record (fetched this run, HTTP 404).
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the attributed gap (caller-triggered processing/resource-generation limits) (screening record).
- G-04 (Unverified items): no CWE number is given in the sources read, recorded as UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- Vendor v2.8.0 release record and release notes https://github.com/modelcontextprotocol/servers/releases/tag/v2.8.0 (read directly this run via the GitHub API; release-version anchor 2026-12-11T08:00:33Z, not the advisory's first publication)
- OSV fetch https://api.osv.dev/v1/vulns/GHSA-hv7x-73r7-c6pf (fetched this run, HTTP 404 "Vulnerability not found")
- GHSA advisory GHSA-hv7x-73r7-c6pf (not read directly this run — see G-02)
