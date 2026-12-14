# Single-Event Security Report: deepseek-harness Sandbox Access-Control Flaw Information Disclosure (CVE-2026-150619)

**SixU AI Security Audit · Single-Event Report · Public Edition v0.2 (L2 content-limited pass; triage grade unsigned)**

**Documentary evidence · No live-run data** (no sample downloaded or executed; coverage unverified; not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-235 (EXAM-20261214-01, triage grade A provisional, unsigned) |
| Written | 2026-12-14 |
| Disclosure date (CNA day-level record) | 2026-12-12 (earliest original post still unverified) |
| CVE record published | 2026-12-13 05:15:21.578 UTC (registration time, not first disclosure) |
| Category | Sandbox access-control flaw / information disclosure |
| Coverage verdict | **No matching check found this round, coverage pending (SE90)** |

## 1. Event and mechanism
Affected deepseek-harness versions are enumerated by the CNA as 0.2.3-alpha.0 to 0.2.3-alpha.4; this is not extrapolated to all earlier versions. A sandbox access-control flaw may lead to information disclosure; current evidence does not support calling this a sandbox escape, nor does it prove remote exploitation has occurred. This report did not independently reproduce the issue, and the public text carries no code locations or exploitation guidance usable for reproduction.

## 2. Impact
Impact is limited to information-disclosure risk in the enumerated versions; credential leakage is not assumed to have occurred. Download counts, victim scope, and confirmed victim cases: UNKNOWN (no first-hand data; not estimated).

## 3. Coverage verdict
No matching check was found this round; coverage is pending. SE90 is recorded only as a static candidate check, not as coverage or a prediction hit. Expected check: sandbox runtime membrane arguments must not be manipulable by the confined side. Static verification, not a live run; not claimed as a prediction hit.

## 4. Detection and remediation (unverified, not run live)
- Detection: inventory environments/lockfiles/config for the enumerated versions; review relevant logs and exposure.
- Remediation: fixed version still unknown; isolate the affected surface first and check vendor advisories; do not assume credentials have leaked.
- Prevention: sandbox runtime membrane arguments must not be manipulable by the confined side; add to the agent tool-surface audit checklist.

## 5. Evidence grading and limits
| Item | Basis | Level |
|---|---|---|
| Mechanism / versions / dates | Primary advisory / CNA record (direct-read checked in L2 review) and exam-bank entry EXAM-20261214-01 | Documentary, not independently reproduced |
| Coverage verdict | 2026-12-14 exam static verification | Unverified |
| Victim scope | No first-hand source | UNKNOWN |

- G-01: Disclosure date is a CNA day-level record; the earliest original post is still unverified; fixed version UNKNOWN.
- G-02: Coverage unverified; L2 content-limited pass on the Chinese v0.2 does not sign the triage grade, this English edition, or publication by itself.

## Primary sources
- https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/150xxx/CVE-2026-150619.json
- https://nvd.nist.gov/vuln/detail/CVE-2026-150619
