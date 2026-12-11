# Single-Event Security Report: MCP Reference Server Path/Symlink Containment Verdict Family (Maintainer Advisory Batch of 15)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-164 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-05 (maintainer release page v2.7.0) |
| Coverage verdict | **Not found in this round's checked snapshot — coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Item-by-Item Advisory Table (Maintainer Release Page v2.7.0)

| GHSA | Product | Affected Boundary | Consequence |
|---|---|---|---|
| GHSA-22r3-h6hh-63g4 | mcp-server-git | Repository work-tree boundary | Out-of-bounds access |
| GHSA-6c7c-7g2v-v7qx | mcp-server-git | Submodule containment boundary | Out-of-bounds write |
| GHSA-c3ph-h254-3cg4 | mcp-server-git | Repository metadata boundary | Out-of-bounds write |
| GHSA-f3r7-67gq-3pp6 | mcp-server-git | Repository-root boundary | Target retargeting |
| GHSA-jc92-w368-24f3 | mcp-server-git | Repository-root boundary | Root-path retargeting |
| GHSA-m7x8-g56j-mf4q | mcp-server-git | Repository metadata boundary | Containment escape |
| GHSA-v8h9-x96f-6g9w | mcp-server-git | Repository work-tree boundary | Out-of-bounds write |
| GHSA-q89q-hqvh-9586 | mcp-server-git | Repository configuration boundary | Information disclosure |
| GHSA-6g9w-qjjm-36hh | mcp-server-git | Error-message disclosure boundary | Information disclosure |
| GHSA-p8rj-2xm4-cpcj | mcp-server-git | Submodule containment boundary | Data loss |
| GHSA-74fx-4rhc-wgcp | server-filesystem | Read-only directory boundary | Read-only boundary bypass |
| GHSA-v9mf-5f74-gfqh | server-filesystem | Directory containment boundary | Sibling symlink resolution |
| GHSA-wvx6-97c6-mr3g | server-filesystem | Read-only directory boundary | Read-only boundary bypass |
| GHSA-6ffx-f875-85xq | server-filesystem | Error-message disclosure boundary | Information disclosure |
| GHSA-72p8-6x4x-6673 | server-memory | Memory-file storage boundary | Information disclosure |

Fixed versions: mcp-server-git 2026.12.5, server-filesystem 2.4.2, server-memory 2.2.3 (this release is listed as fixing; the affected range follows the per-item advisories).

## 2. Technical Mechanism (Static Path Boundary)
Path-containment subgroup: the judged object and the actual landing point may differ where symlinks and equivalent forms are involved. Information disclosure and data loss are recorded as separate classes, not folded into the path-containment mechanism sentence. This family is recorded separately from TB-165's check-then-use object pinning.

## 3. Impact
Consequences fall into three classes, not conflated: out-of-bounds access/write, information disclosure (existence, real paths, file fragments), data loss (submodule replacement deleting uncommitted files).

## 4. Coverage verdict
Verdict: **Not found in this round's checked snapshot — coverage pending verification**. In this round's checked snapshot, no registered check was found for "path-containment verdicts must resolve symlinks and equivalent forms". The screening record lists this gap as pending review; this draft does not sign it. This verdict is a rule-coverage-level static verification, with no live run.

## 5. Detection and Remediation Recommendations
- Upgrade to the fixed versions in the table above.
- At path-verdict points, resolve symlinks and equivalent forms before judging in-domain; judge inconclusive where verdict evidence is missing.

## 6. Evidence Grading Table

| Item | Assessment | Evidence Level |
|---|---|---|
| 15 advisories on record | Per-item GHSA and product in table | Verified · documentary level (maintainer release page v2.7.0 read directly) |
| Fixed versions' effectiveness | Versions as listed in the release; effectiveness not independently verified | Not verified |
| Our coverage verdict | Not found in this round's checked snapshot; coverage pending verification | Pending verification (rule-coverage-level static check, no live run) |
| In-the-wild exploitation | No evidence found (as of 2026-12-06) | Not verified |


## Primary Source List
- Maintainer release page https://github.com/modelcontextprotocol/servers/releases/tag/v2.7.0

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.
