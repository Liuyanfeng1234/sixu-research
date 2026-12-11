# Single-Event Security Report: markdownify-mcp Unbounded URL Fetch Resource Exhaustion (CVE-2026-145358)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-167 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-04 (CNA record published; maintainer release v2.0.0) |
| Coverage verdict | **Not found in this round's checked snapshot — coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event Timeline
- 2026-12-04: CNA record published (recorded as a supplement).
- Affected <2.0.0; v2.0.0 fixes.

## 2. Technical Mechanism
Versions <2.0.0 place no size cap or timeout buffer on URL responses; unbounded fetch constitutes an availability risk. This draft only establishes the availability risk of unbounded fetch and does not assert that any deployment has crashed; the trigger path is outside this draft's scope.

## 3. Impact
Availability: unbounded fetch can exhaust resources. Consequences for actual deployments not verified.

## 4. Coverage verdict
Verdict: **Not found in this round's checked snapshot — coverage pending verification**. In this round's checked snapshot, no registered check was found for the URL-response cap/time-limit side. The screening record lists this gap as a supplement. This verdict is a rule-coverage-level static verification, with no live run.

## 5. Detection and Remediation Recommendations
- Upgrade to v2.0.0.
- Set response-size caps and timeouts in the fetch pipeline; abort on over-limit and keep evidence.

## 6. Evidence Grading Table

| Item | Assessment | Evidence Level |
|---|---|---|
| Vulnerability existence and listed fixed version | CVE-2026-145358, <2.0.0 affected, v2.0.0 fixes (as listed) | Verified · documentary level (CNA record and maintainer release) |
| Fixed version's effectiveness | Not independently verified | Not verified |
| Our coverage verdict | Not found in this round's checked snapshot; coverage pending verification | Pending verification (rule-coverage-level static check, no live run) |
| In-the-wild exploitation | No evidence found (as of 2026-12-06) | Not verified |


## Primary Source List
- CNA record https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/145xxx/CVE-2026-145358.json
- Maintainer release https://github.com/zcaceres/markdownify-mcp/releases/tag/v2.0.0

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.
