# Single-Event Security Report: MCP Reference Server Check-Then-Use Race Family (Maintainer Advisory Batch of 3)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-165 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-05 (maintainer release page v2.7.0) |
| Coverage verdict | **Same-type static rule on record; per-item hits not signed — coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Item-by-Item Comparison (Checked Object / Pinned or Not)

| GHSA | Product | Checked Object | Pinned or Not |
|---|---|---|---|---|
| GHSA-74v6-p7q4-hj96 | mcp-server-git | Configuration object | Not pinned (advisory states the race) |
| GHSA-8qfg-5898-h84g | server-memory | Lock object | Not pinned (advisory states the race) |
| GHSA-xchx-7969-4mm4 | server-filesystem | Directory object | Not pinned (advisory states the race) |

Items lacking per-item construction evidence are judged inconclusive; this table records the checked objects by generic object category and does not observe races independently.

## 2. Technical Mechanism
After checking, the same object was not pinned; the check conclusion and the actual use may therefore disagree.

## 3. Our Coverage Verdict (Limited Wording)
Registered check filesystem.path_validation_without_pinning was merged on 2026-11-17T03:04:02Z, about 18 days before the public disclosure date; the fixed rule only judges a single evidenced filesystem operation and does not observe races independently. This draft only records the phrase "a same-type static rule already exists"; it does not sign all three items as hits, and is not a live-run or prediction verdict. Checked version: the registered rule list snapshot read in this run. This verdict is a rule-coverage-level static verification, with no live run.

## 4. Detection and Remediation Recommendations
- Upgrade to the maintainer fixed versions (mcp-server-git 2026.12.5, server-memory 2.2.3, server-filesystem 2.4.2).
- After checking, pin the same object before use (the object itself, not only the resolved path); re-check if the object changes.

## 5. Evidence Grading Table

| Item | Assessment | Evidence Level |
|---|---|---|
| 3 advisories on record | Per-item GHSA in table; race forms as stated in the advisories | Verified · documentary level (maintainer release page v2.7.0 read directly) |
| Same-type static rule on record | merged 2026-11-17T03:04:02Z | Verified (rule on record only; rule-coverage-level static verification, no live run) |
| Per-item hits for all three | Lacking per-item construction evidence, inconclusive | Not verified |


## Primary Source List
- Maintainer release page https://github.com/modelcontextprotocol/servers/releases/tag/v2.7.0

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.
