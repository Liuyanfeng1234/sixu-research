# Single-Event Security Report: FastMCP Local Listener Origin Validation Insufficient (GHSA-8wrm-97hg-3347)

**SixU AI Security Audit · Single-Event Report · Public Edition v0.2 (L2 content-limited pass; triage grade unsigned)**

**Documentary evidence · No live-run data** (no sample downloaded or executed; coverage unverified; not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-238 (EXAM-20261214-04, triage grade A provisional, unsigned) |
| Written | 2026-12-14 |
| Maintainer advisory published | 2026-12-12 (day-level verified; no native exact-time metadata, not stated) |
| Category | Privilege boundary |
| Coverage verdict | **No matching check found this round, coverage pending (SE60)** |

## 1. Event and mechanism
Direct read of the maintainer advisory confirms: fastmcp / fastmcp-slim affected ranges are >=4.0.0 <4.2.9 and >=3.4.3 <3.4.14, fixed in 4.2.9 / 3.4.14 respectively. Origin validation for the local listener service is insufficient; impact is limited to the affected launch mode and actually exposed tools, and the fix covers only the local launch mode described in the advisory, not all transports, other listener modes, or self-managed applications. This report did not independently reproduce the issue.

## 2. Impact
Download counts, victim scope, and confirmed victim cases: UNKNOWN (no first-hand data; not estimated).

## 3. Coverage verdict
No matching check was found this round; coverage is pending (SE60). Expected check: transport-layer origin validation and DNS rebinding protection must be on by default. Static verification, not a live run; not claimed as a prediction hit.

## 4. Detection and remediation (unverified, not run live)
- Detection: check both package versions and local-listener launch mode; review the actually exposed tool surface.
- Remediation: upgrade by branch: 4.x to 4.2.9, 3.4 branch to 3.4.14; if upgrade is not possible, pause the affected local launch mode.
- Prevention: transport-layer origin validation and DNS rebinding protection must be on by default; add to the agent tool-surface audit checklist.

## 5. Evidence grading and limits
| Item | Basis | Level |
|---|---|---|
| Mechanism / versions / dates | Primary advisory / CNA record (direct-read checked in L2 review) and exam-bank entry EXAM-20261214-04 | Documentary, not independently reproduced |
| Coverage verdict | 2026-12-14 exam static verification | Unverified |
| Victim scope | No first-hand source | UNKNOWN |

- G-01: The maintainer advisory was read directly (day-level verified; exact time not stated).
- G-02: Coverage unverified; L2 content-limited pass on the Chinese v0.2 does not sign the triage grade, this English edition, or publication by itself.

## Primary sources
- https://github.com/PrefectHQ/fastmcp/security/advisories/GHSA-8wrm-97hg-3347
