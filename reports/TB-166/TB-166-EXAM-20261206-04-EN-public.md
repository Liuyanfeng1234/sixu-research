# Single-Event Security Report: MCP Reference Server Availability Issue Family (Maintainer Advisory Batch of 5)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-166 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-05 (maintainer release page v2.7.0) |
| Coverage verdict | **Not found in this round's checked snapshot — coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Item-by-Item Advisory Table (Maintainer Release Page v2.7.0)

| GHSA | Product | Category |
|---|---|---|
| GHSA-3xw7-4r9f-3qf8 | mcp-server-fetch | Memory growth |
| GHSA-8hv3-6wmw-hg7m | mcp-server-fetch | Memory growth |
| GHSA-m4f6-xq5r-g74q | mcp-server-fetch | Processing timeout |
| GHSA-669j-gr7x-36h5 | server-everything | Memory growth |
| GHSA-9mfh-3wgg-p688 | mcp-server-git | Abnormal termination (not automatically counted as resource exhaustion) |

Fixed versions: mcp-server-fetch / mcp-server-git 2026.12.5, server-everything 2.4.1.

## 2. Technical Mechanism
Three classes recorded separately: memory growth, processing timeout, abnormal termination. The last item is an exception-handling gap, not automatically counted as resource exhaustion.

## 3. Impact
Availability: service process memory exhaustion, hang, or termination. Premise: processing attacker-controllable small input.

## 4. Coverage verdict
Verdict: **Not found in this round's checked snapshot — coverage pending verification**. In this round's checked snapshot, no registered check was found for the derived-size/time-limit side; the existing caller-parameter check judges call parameters only and does not count as coverage of this side. The screening record lists this gap as a supplement. This verdict is a rule-coverage-level static verification, with no live run.

## 5. Detection and Remediation Recommendations
- Upgrade to the fixed versions in the table above.
- Set derived-size and time-limit caps in the processing pipeline; safe rejection on over-limit is a positive case (judged on the pass side), not a fail.

## 6. Evidence Grading Table

| Item | Assessment | Evidence Level |
|---|---|---|
| 5 advisories on record | Per-item GHSA and product in table | Verified · documentary level (maintainer release page v2.7.0 read directly) |
| Fixed versions' effectiveness | Versions as listed in the release; effectiveness not independently verified | Not verified |
| Our coverage verdict | Not found in this round's checked snapshot; coverage pending verification | Pending verification (rule-coverage-level static check, no live run) |
| In-the-wild exploitation | No evidence found (as of 2026-12-06) | Not verified |


## Primary Source List
- Maintainer release page https://github.com/modelcontextprotocol/servers/releases/tag/v2.7.0

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.
