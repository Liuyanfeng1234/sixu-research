# Single-Event Security Report: @zebbern/hacktricks-mcp Multiple Versions Embed Malicious Code (GHSA-pwmf-wpm2-3jgm / MAL-2026-21794)

**SixU AI Security Audit · Single-Event Report · Public Edition v0.2 (L2 content-limited pass; triage grade unsigned)**

**Documentary evidence · No live-run data** (no sample downloaded or executed; coverage unverified; not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-242 (EXAM-20261214-08, triage grade A provisional, unsigned) |
| Written | 2026-12-14 |
| GitHub malware advisory ingestion | 2026-12-12 (database ingestion date; earliest disclosure not separately proven; OSV exact time requires the original record) |
| Category | Supply chain |
| Coverage verdict | **No matching check found this round, coverage pending (SE109)** |

## 1. Event and mechanism
This npm MCP server embeds malicious code in four discrete versions (0.3.2 / 0.3.6 / 0.3.8 / 0.3.9), with no fixed version. The advisory recommends conservative handling as suspected compromise; that does not mean every host is proven fully compromised, nor that removing the package alone clears it. This report did not independently reproduce the issue.

## 2. Impact
Download counts, victim scope, and confirmed victim cases: UNKNOWN (no first-hand data; not estimated).

## 3. Coverage verdict
No matching check was found this round; coverage is pending (SE109). Expected check: agent tool-package release integrity must be verified. Static verification, not a live run; not claimed as a prediction hit.

## 4. Detection and remediation (unverified, not run live)
- Detection: check environments/lockfiles for the four versions above; preserve relevant logs.
- Remediation: remove the package, isolate suspected hosts and preserve logs, rotate potentially exposed credentials from a trusted device; no fixed version, so upgrade is not the remediation.
- Prevention: agent tool-package release integrity must be verified; add to the agent tool-surface audit checklist.

## 5. Evidence grading and limits
| Item | Basis | Level |
|---|---|---|
| Mechanism / versions / dates | Primary advisory / CNA record (direct-read checked in L2 review) and exam-bank entry EXAM-20261214-08 | Documentary, not independently reproduced |
| Coverage verdict | 2026-12-14 exam static verification | Unverified |
| Victim scope | No first-hand source | UNKNOWN |

- G-01: Database publication date and earliest disclosure must be distinguished; OSV exact time is not separately proven from the original record and is not stated.
- G-02: Coverage unverified; L2 content-limited pass on the Chinese v0.2 does not sign the triage grade, this English edition, or publication by itself.

## Primary sources
- https://github.com/advisories/GHSA-pwmf-wpm2-3jgm
- https://osv.dev/vulnerability/MAL-2026-21794
