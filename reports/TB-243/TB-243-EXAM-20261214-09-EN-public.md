# Single-Event Security Report: Open-Generative-AI Desktop Untrusted Tool Output Enters the Interface (CVE-2026-147818)

**SixU AI Security Audit · Single-Event Report · Public Edition v0.2 (L2 content-limited pass; triage grade unsigned)**

**Documentary evidence · No live-run data** (no sample downloaded or executed; coverage unverified; not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-243 (EXAM-20261214-09, triage grade B provisional, unsigned) |
| Written | 2026-12-14 |
| CNA-listed datePublic | 2026-12-09 (first-disclosure original not separately proven) |
| CVE record published | 2026-12-10 16:17:18.691 UTC (registration time) |
| Category | Untrusted tool output into desktop interface / DOM XSS |
| Coverage verdict | **No matching check found this round, coverage pending (SE61)** |

## 1. Event and mechanism
The CNA marks the affected desktop edition through 2.1.0 and lists an unaffected source commit 33a4c537...; that is not equivalent to a verified installable fixed version. Untrusted tool output enters the desktop interface, and where the condition of depending on an untrusted external service holds, a DOM XSS risk exists; the text carries no specific fields, code files, or trigger chains, does not itself rate the exploitation threshold, and does not expand this to system-level execution. This report did not independently reproduce the issue. Recency recomputation is unsigned; this cannot be recorded as first disclosed in this window.

## 2. Impact
Download counts, victim scope, and confirmed victim cases: UNKNOWN (no first-hand data; not estimated).

## 3. Coverage verdict
No matching check was found this round; coverage is pending (SE61), not counted as a hit. Expected check: untrusted tool-output fields must be sanitized/escaped before entering the DOM. Static verification, not a live run; not claimed as a prediction hit.

## 4. Detection and remediation (unverified, not run live)
- Detection: check desktop edition version and the origin of configured external services; check vendor official builds.
- Remediation: check vendor official builds; if a fix cannot be confirmed, disable the affected integration and render the interface as plain text safely.
- Prevention: untrusted tool-output fields must be sanitized/escaped before entering the DOM; add to the agent tool-surface audit checklist.

## 5. Evidence grading and limits
| Item | Basis | Level |
|---|---|---|
| Mechanism / versions / dates | Primary advisory / CNA record (direct-read checked in L2 review) and exam-bank entry EXAM-20261214-09 | Documentary, not independently reproduced |
| Coverage verdict | 2026-12-14 exam static verification | Unverified |
| Victim scope | No first-hand source | UNKNOWN |

- G-01: CNA datePublic 2026-12-09; first-disclosure original not separately proven; an unaffected source commit is not equivalent to an installable fixed version.
- G-02: Coverage unverified; L2 content-limited pass on the Chinese v0.2 does not sign the triage grade, this English edition, or publication by itself.

## Primary sources
- https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/147xxx/CVE-2026-147818.json
- https://nvd.nist.gov/vuln/detail/CVE-2026-147818
