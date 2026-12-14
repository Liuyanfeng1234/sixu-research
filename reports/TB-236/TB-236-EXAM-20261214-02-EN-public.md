# Single-Event Security Report: OpenIDEA Plugin New Executable Capability Missing Consent Check (CVE-2026-151061 / GHSA-66g7-f2pq-rxr5)

**SixU AI Security Audit · Single-Event Report · Public Edition v0.2 (L2 content-limited pass; triage grade unsigned)**

**Documentary evidence · No live-run data** (no sample downloaded or executed; coverage unverified; not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-236 (EXAM-20261214-02, triage grade B provisional, unsigned) |
| Written | 2026-12-14 |
| Maintainer GHSA published | 2026-12-06 |
| CNA record published | 2026-12-13 15:12:58.187 UTC (registration time, not a new disclosure) |
| Category | Privilege boundary |
| Coverage verdict | **No matching check found this round, coverage pending (SE108)** |

## 1. Event and mechanism
Affected OpenIDEA versions are before 0.1.58; the maintainer marks 0.1.58 as the fixed version. A plugin's new executable capability lacks a consent check; the text carries no specific configuration-entry combinations or trigger steps. This report did not independently reproduce the issue. 2026-12-13 is CNA registration, not a new disclosure; this item is removed from today's new-item count, and its provisional triage is to be recomputed for recency (recomputation unsigned).

## 2. Impact
Actual harm is unknown. Download counts, victim scope, and confirmed victim cases: UNKNOWN (no first-hand data; not estimated).

## 3. Coverage verdict
No matching check was found this round; coverage is pending (SE108). Expected check: new executable capabilities on agent configuration/plugin surfaces must pass an approval check. Static verification, not a live run; not claimed as a prediction hit.

## 4. Detection and remediation (unverified, not run live)
- Detection: check for versions before 0.1.58 and plugins of unknown origin; review relevant logs.
- Remediation: upgrade to the maintainer-marked fixed version 0.1.58; if upgrade is not possible, disable plugins of unknown origin.
- Prevention: new executable capabilities on agent configuration/plugin surfaces must pass an approval check; add to the agent tool-surface audit checklist.

## 5. Evidence grading and limits
| Item | Basis | Level |
|---|---|---|
| Mechanism / versions / dates | Primary advisory / CNA record (direct-read checked in L2 review) and exam-bank entry EXAM-20261214-02 | Documentary, not independently reproduced |
| Coverage verdict | 2026-12-14 exam static verification | Unverified |
| Victim scope | No first-hand source | UNKNOWN |

- G-01: The maintainer GHSA records publication on 2026-12-06; the CNA 2026-12-13 time is registration.
- G-02: Coverage unverified; L2 content-limited pass on the Chinese v0.2 does not sign the triage grade, this English edition, or publication by itself.

## Primary sources
- https://github.com/l0ng-ai/openidea/security/advisories/GHSA-66g7-f2pq-rxr5
- https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/151xxx/CVE-2026-151061.json
