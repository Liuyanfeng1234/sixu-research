# Single-Event Security Report: OpenCode Web UI Insufficient Isolation of Untrusted Content (GHSA-6rrh-crf8-pfvx)

**SixU AI Security Audit · Single-Event Report · Public Edition v0.2 (L2 content-limited pass; triage grade unsigned)**

**Documentary evidence · No live-run data** (no sample downloaded or executed; coverage unverified; not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-241 (EXAM-20261214-07, triage grade A provisional, unsigned) |
| Written | 2026-12-14 |
| Maintainer GHSA published | 2026-12-12 |
| Category | Privilege boundary |
| Coverage verdict | **No matching check found this round, coverage pending (SE106 candidate)** |

## 1. Event and mechanism
The maintainer GHSA was read directly: affected >=2.0.0, <2.2.6, fixed in 2.2.6. The affected versions' Web UI does not properly isolate untrusted content and, where the advisory's preconditions hold, code execution may result; the text carries no specific routes, delivery chains, or steps. Having visited or paired is not treated as evidence of compromise. This report did not independently reproduce the issue.

## 2. Impact
Actual harm remains UNKNOWN. Download counts, victim scope, and confirmed victim cases: UNKNOWN (no first-hand data; not estimated).

## 3. Coverage verdict
No matching check was found this round; coverage is pending. SE106 is only a candidate check. Expected check: workspace/download file serving must isolate origin. Static verification, not a live run; not claimed as a prediction hit.

## 4. Detection and remediation (unverified, not run live)
- Detection: check version and Web UI exposure surface; review relevant logs.
- Remediation: prefer upgrading to 2.2.6; if not possible, pause the affected Web UI.
- Prevention: workspace/download file serving must isolate origin; add to the agent tool-surface audit checklist.

## 5. Evidence grading and limits
| Item | Basis | Level |
|---|---|---|
| Mechanism / versions / dates | Primary advisory / CNA record (direct-read checked in L2 review) and exam-bank entry EXAM-20261214-07 | Documentary, not independently reproduced |
| Coverage verdict | 2026-12-14 exam static verification | Unverified |
| Victim scope | No first-hand source | UNKNOWN |

- G-01: The maintainer GHSA was read directly; the page records 2026-12-12.
- G-02: Coverage unverified; L2 content-limited pass on the Chinese v0.2 does not sign the triage grade, this English edition, or publication by itself.

## Primary sources
- https://github.com/anomalyco/opencode/security/advisories/GHSA-6rrh-crf8-pfvx
