# Single-Event Security Report: mcp-tinybird Transport Surface Missing Authentication (CVE-2026-150741 / GHSA-rq64-wpxx-749p)

**SixU AI Security Audit · Single-Event Report · Public Edition v0.2 (L2 content-limited pass; triage grade unsigned)**

**Documentary evidence · No live-run data** (no sample downloaded or executed; coverage unverified; not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-237 (EXAM-20261214-03, triage grade A provisional, unsigned) |
| Written | 2026-12-14 |
| Disclosure (CNA day-level registration) | 2026-12-12 (first-disclosure original unverified) |
| CVE record published | 2026-12-13 17:45:15.558 UTC |
| GitHub global database ingestion | 2026-12-13 (unreviewed ingestion, not maintainer first disclosure) |
| Category | Privilege boundary |
| Coverage verdict | **Unverified (static candidate pending verification, not counted as a hit)** |

## 1. Event and mechanism
Affected mcp-tinybird versions are the four CNA-enumerated versions (1.0.0-1.0.3); its transport surface has the defensive fact of missing authentication; the text carries no implementation locations or exploitation wording. The fixed-version field is Unknown: no fixed version has been verified, and the CNA states the affected product is no longer supported; this is not written as 'no fix'. This report did not independently reproduce the issue. Recency recomputation is unsigned.

## 2. Impact
Download counts, victim scope, and confirmed victim cases: UNKNOWN (no first-hand data; not estimated).

## 3. Coverage verdict
Unverified (static candidate pending verification, not counted as a hit). missing_authentication is only a static candidate; the three independent evidence items (function_id / exposure surface / criticality) are incomplete, so no fail is issued and no coverage/prediction hit is counted. Expected check: critical functions must require authentication. Static verification, not a live run; not claimed as a prediction hit.

## 4. Detection and remediation (unverified, not run live)
- Detection: check for affected versions and their exposure surface; review relevant logs.
- Remediation: prefer disabling, isolating, or migrating; no fixed version verified, so upgrade is not the premise of remediation.
- Prevention: critical functions must require authentication; missing authentication belongs in audit scope (this candidate is not counted as a hit); add to the agent tool-surface audit checklist.

## 5. Evidence grading and limits
| Item | Basis | Level |
|---|---|---|
| Mechanism / versions / dates | Primary advisory / CNA record (direct-read checked in L2 review) and exam-bank entry EXAM-20261214-03 | Documentary, not independently reproduced |
| Coverage verdict | 2026-12-14 exam static verification | Unverified |
| Victim scope | No first-hand source | UNKNOWN |

- G-01: CNA disclosure is a day-level registration; the first-disclosure original is unverified; GitHub global database 2026-12-13 is unreviewed ingestion.
- G-02: Coverage unverified; L2 content-limited pass on the Chinese v0.2 does not sign the triage grade, this English edition, or publication by itself.

## Primary sources
- https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/150xxx/CVE-2026-150741.json
- https://github.com/advisories/GHSA-rq64-wpxx-749p
