# Single-Event Security Report: FastMCP Session Isolation Issue With Tokens Missing Subject Claim (GHSA-g3qv-ccc3-7v63)

**SixU AI Security Audit · Single-Event Report · Public Edition v0.2 (L2 content-limited pass; triage grade unsigned)**

**Documentary evidence · No live-run data** (no sample downloaded or executed; coverage unverified; not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-239 (EXAM-20261214-05, triage grade A provisional, unsigned) |
| Written | 2026-12-14 |
| Maintainer advisory published | 2026-12-12 |
| Category | Privilege boundary |
| Coverage verdict | **No matching check found this round, coverage pending (SE111 candidate gap)** |

## 1. Event and mechanism
The maintainer advisory was read directly: fastmcp and fastmcp-slim are both >=4.0.0, <4.2.9, fixed in 4.2.9. Where an identity provider issues tokens missing the subject claim and the service uses per-subject storage, different users' state may lose isolation; this is not written as all deployments or all sessions being shared, nor is a missing sub equated in all cases with unauthenticated. This report did not independently reproduce the issue.

## 2. Impact
Download counts, victim scope, and confirmed victim cases: UNKNOWN (no first-hand data; not estimated).

## 3. Coverage verdict
No matching check was found this round; coverage is pending. SE111 is only a candidate gap, not recorded as covered or queued. Expected check: sessions must be bound to the token subject. Static verification, not a live run; not claimed as a prediction hit.

## 4. Detection and remediation (unverified, not run live)
- Detection: check both package versions, identity-provider token subject claims, and per-subject storage configuration.
- Remediation: upgrade to 4.2.9; if not yet possible, have the identity provider or verifier supply a trusted subject per the advisory.
- Prevention: sessions must be bound to the token subject; missing subject claims must not share state; add to the agent tool-surface audit checklist.

## 5. Evidence grading and limits
| Item | Basis | Level |
|---|---|---|
| Mechanism / versions / dates | Primary advisory / CNA record (direct-read checked in L2 review) and exam-bank entry EXAM-20261214-05 | Documentary, not independently reproduced |
| Coverage verdict | 2026-12-14 exam static verification | Unverified |
| Victim scope | No first-hand source | UNKNOWN |

- G-01: The maintainer advisory was read directly; the page records 2026-12-12.
- G-02: Coverage unverified; L2 content-limited pass on the Chinese v0.2 does not sign the triage grade, this English edition, or publication by itself.

## Primary sources
- https://github.com/PrefectHQ/fastmcp/security/advisories/GHSA-g3qv-ccc3-7v63
