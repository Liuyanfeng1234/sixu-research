# Single-Event Security Report: FastMCP Issuer Identity Retention Issue in Multi-Issuer Deployments (GHSA-4wv4-fj64-gpmg)

**SixU AI Security Audit · Single-Event Report · Public Edition v0.2 (L2 content-limited pass; triage grade unsigned)**

**Documentary evidence · No live-run data** (no sample downloaded or executed; coverage unverified; not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-240 (EXAM-20261214-06, triage grade A provisional, unsigned) |
| Written | 2026-12-14 |
| Maintainer advisory published | 2026-12-12 |
| Category | Privilege boundary |
| Coverage verdict | **No matching check found this round, coverage pending (SE110 adjacent pending)** |

## 1. Event and mechanism
The maintainer advisory was read directly: fastmcp / fastmcp-slim are both >=4.0.0, <4.2.9, fixed in 4.2.9. Impact is limited to deployments trusting multiple issuers; the core is that issuer identity is not retained after proxy forwarding, leaving sessions and tasks without correct isolation; this is not a proven audience-validation failure. This report did not independently reproduce the issue and adds no exploitation steps.

## 2. Impact
Download counts, victim scope, and confirmed victim cases: UNKNOWN (no first-hand data; not estimated).

## 3. Coverage verdict
No matching check was found this round; coverage is pending. SE110 can only be listed as adjacent pending verification, with issuer-identity retention and session/task isolation recorded separately as candidates; no coverage or hit is recorded. Static verification, not a live run; not claimed as a prediction hit.

## 4. Detection and remediation (unverified, not run live)
- Detection: check both package versions and whether multiple issuers are trusted; review session/task isolation surfaces.
- Remediation: upgrade to 4.2.9; if not yet possible, trust a single issuer per the advisory, and before upgrading assess that some old tasks may not be queryable the original way.
- Prevention: token issuer identity must be retained after proxy forwarding; sessions and tasks must be isolated by issuer; add to the agent tool-surface audit checklist.

## 5. Evidence grading and limits
| Item | Basis | Level |
|---|---|---|
| Mechanism / versions / dates | Primary advisory / CNA record (direct-read checked in L2 review) and exam-bank entry EXAM-20261214-06 | Documentary, not independently reproduced |
| Coverage verdict | 2026-12-14 exam static verification | Unverified |
| Victim scope | No first-hand source | UNKNOWN |

- G-01: The maintainer advisory was read directly; the page records 2026-12-12.
- G-02: Coverage unverified; L2 content-limited pass on the Chinese v0.2 does not sign the triage grade, this English edition, or publication by itself.

## Primary sources
- https://github.com/PrefectHQ/fastmcp/security/advisories/GHSA-4wv4-fj64-gpmg
