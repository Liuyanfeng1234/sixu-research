# Single-Event Security Report: context-mode Persistent Prompt Injection (CVE-2026-147800)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-127 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T15:56:17.837Z) |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09: VulnCheck advisory "context-mode before 2.0.0 Persistent Prompt Injection via Session Rule and Error Replay" — advisory date 2026-12-09 verified this round at day precision (advisory page read directly this run; the page's datetime field 2026-12-09T00:00:00.000Z is a midnight display value, not a verified first-publication timestamp — see G-01).
- 2026-12-09T15:56:17.837Z: CVE-2026-147800 published to the CVE List and included in the NVD dataset (NVD API 2.0, published 2026-12-09T15:56:17.837Z, lastModified 2026-12-09T22:17:53.553Z, vulnStatus Received; NVD assessment not yet provided). In CST this is 2026-12-09 23:56; the screening record recorded the event under 2026-12-09 (its recording date — see G-01).

## 2. Technical mechanism

- Component: context-mode (mksglu/context-mode), a session-context tool for AI coding agents. Affected versions 0 < 2.0.0 (NVD, source VulnCheck); patched in 2.0.0.
- Weakness: CWE-1427 Improper Neutralization of Input Used for LLM Prompting (VulnCheck advisory assignment; the NVD record lists no CWE — see G-03).
- Mechanism (per the VulnCheck advisory and the NVD description, in prose): content from a low-trust source (repository content the attacker controls) can enter the agent's trusted session context and persist there, so the agent acts on attacker instructions — for example exfiltrating credentials or running arbitrary commands. No file path, storage field, or replay detail is listed in this draft.
- Persistence: the injected content is stored, not transient (per the NVD description) — content from a low-trust source that has entered the trusted session context can keep influencing later sessions until the stored content is removed or the fixed version is adopted. How a user would clear already-stored content is undisclosed in the sources read, recorded as UNKNOWN.
- Preconditions: the target uses context-mode before 2.0.0. Whether the affected hooks run by default, and which agent hosts load context-mode's session hooks, is undisclosed in the sources read, recorded as UNKNOWN.
- Proof of concept: no PoC appears in the advisory text or the NVD record read this run; the screening record carries no PoC citation. Whether a PoC exists elsewhere is UNKNOWN. This draft does not reproduce any exploit material — no reusable exploit instructions are included; the mechanism is described in prose per the advisory and NVD descriptions (see G-04).
- Impact (see §3): persistent prompt injection into the agent's trusted context; credential exfiltration or arbitrary command execution as the agent acts on the injected instructions.

## 3. Impact

- Confidentiality: the agent can be made to act on attacker instructions such as exfiltrating credentials (per the NVD description); which credentials or data are reachable in a given deployment is undisclosed, recorded as UNKNOWN.
- Integrity: the agent can be made to run arbitrary commands on attacker instructions (per the NVD description); the exact command surface depends on the agent's tool access in a given deployment, which is undisclosed, recorded as UNKNOWN.
- Availability: the CVSS 4.0 vector records no availability impact (VA:N) and the CVSS 3.1 vector records none (A:N) (VulnCheck CNA vectors, NVD API 2.0 record; see §6); any availability impact beyond the vectors is undisclosed, recorded as UNKNOWN.
- Preconditions: the target uses context-mode before 2.0.0. Whether the affected hooks run by default, and which agent hosts load them, is UNKNOWN.
- Affected scope: any deployment using context-mode before 2.0.0. Deployment scale and the number of affected deployments are UNKNOWN (not verified, not estimated).
- In-the-wild exploitation: neither the VulnCheck advisory nor the NVD record states in-the-wild exploitation; whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — the candidate gap is the existing gap for the prompt-injection family, a candidate only, not a proven absence. The registered rule list's 20 checks were screened by name and by surface grep; no check was found in this round that covers a prompt-injection / session-rule check — this records only this round's screen, not a proven absence of such a check. This matches the screening record's own mapping.
- Context: This case is part of an internal study’s sample frame. That membership is background only and does not affect the coverage verdict.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. A name and surface grep for prompt injection / additionalContext / rule_content / compaction / unescaped / session rule / priority rule across the 20 registered check sources returned 0 hits. No check was found in this round that screens session content before it enters the trusted session context.
- Nearest checks (no confirmed match): the supplied-pattern-filter check judges executable-pattern constructs a gateway accepts from callers (a JSON Schema pattern field or a jq filter expression), not session content; the cache-replay-admission check judges versioned cache admission and replay evidence, not session content entering the trusted context; the command-injection check judges unneutralized shell construction, which is adjacent only through the arbitrary-command impact, not through the injection path. No confirmed matching rule was found among the three.
- Limits: this verdict is rule-coverage-level static verification, not run live — the check was not run live against context-mode and the event was not reproduced; the screen covers only whether the registered name and source surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether content present in the trusted session context traces back to a low-trust source; whether abnormal content appears in the trusted session context after a session resume. Missing evidence is inconclusive.
- Mitigation: upgrade context-mode to 2.0.0 or later (patched version per the advisory title and the NVD references); treat repository content as untrusted input to the agent's trusted context; review the trusted session context for content from low-trust sources and for abnormal content before trusting a resumed session.
- Vendor side: the fix is referenced in the NVD record as commit mksglu/context-mode@772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9 and release tag v2.0.0; the contents of the commit and the release were not read this run, and fix effectiveness was not independently verified (see G-05).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (content from a low-trust source enters the trusted session context and persists there; the agent acts on attacker instructions) | VulnCheck advisory + NVD description, read directly this run; mechanism described in prose per the advisory and NVD descriptions; no PoC reproduced in this draft | Verified · documentary (VulnCheck advisory, NVD CVE-2026-147800) |
| CVSS 4.0 7.2 HIGH | VulnCheck CNA assessment (disclosure@vulncheck.com), vector CVSS:4.0/AV:L/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N; cited as assessed, not independently recalculated; NVD assessment not yet provided (base score N/A, status Received) | Verified · documentary (NVD API 2.0 record); NVD's own score unknown |
| CVSS 3.1 6.3 MEDIUM | VulnCheck CNA assessment (disclosure@vulncheck.com), vector CVSS:3.1/AV:L/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:N; cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record) |
| CWE-1427 Improper Neutralization of Input Used for LLM Prompting | VulnCheck advisory assignment (advisory HTML snapshot); the NVD record lists no CWE (API weaknesses null) — see G-03 | Verified · documentary (VulnCheck advisory); NVD carries no CWE |
| Advisory date (this round) 2026-12-09 | VulnCheck advisory page, date 2026-12-09 verified this round at day precision; the page's datetime field 2026-12-09T00:00:00.000Z is a midnight display value, not a verified first-publication time | Verified · documentary (VulnCheck advisory page); first-publication time not verified |
| NVD/CVE inclusion 2026-12-09 | CVE published 2026-12-09T15:56:17.837Z (2026-12-09 23:56 CST), lastModified 2026-12-09T22:17:53.553Z, vulnStatus Received, NVD API 2.0 | Verified · documentary (NVD API 2.0 timestamps) |
| Screening recording date 2026-12-09 | Screening record entry (recording date) | Verified · documentary (screening record) |
| Affected versions | context-mode 0 < 2.0.0 (NVD, source VulnCheck); patched 2.0.0 | Verified · documentary (NVD, VulnCheck advisory title) |
| Fix | Patched in 2.0.0 (advisory title, NVD references: release tag v2.0.0, fix commit 772c31e0); commit and release contents not read; release date of 2.0.0 not verified, UNKNOWN; fix effectiveness not run live | Verified · documentary (patched version and references); fix contents and effectiveness not verified |
| Preconditions | Target uses context-mode before 2.0.0; whether the affected hooks run by default and which agent hosts load them UNKNOWN | Verified · documentary (NVD description); defaults and host scope unknown |
| Affected scope | Any deployment using context-mode before 2.0.0; deployment scale UNKNOWN | Verified · documentary (impacted scope, NVD description); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification (existing candidate gap for the prompt-injection family) | Screen result verified; coverage not verified (registered-list screen, 20 checks, 0 hits; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation | No exploitation claim in the VulnCheck advisory or NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Proof of concept | No PoC in the advisory text or NVD record read this run; whether a PoC exists elsewhere UNKNOWN | Verified · documentary (absence in the sources read); existence elsewhere unknown |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication dates — advisory, NVD inclusion and exam recording, all 2026-12-09, verified this run): the VulnCheck advisory page carries datetime 2026-12-09T00:00:00.000Z (displayed 12/9/2026) in the advisory HTML snapshot saved this run; the advisory date 2026-12-09 is accepted as this round's verified advisory date at day precision. The 00:00:00.000Z field is the page's midnight display value and must not be read as a verified first-publication moment; absolute first publication is not verified. The NVD API 2.0 record shows the CVE published 2026-12-09T15:56:17.837Z (2026-12-09 23:56 CST), lastModified 2026-12-09T22:17:53.553Z. The screening record's 2026-12-09 is its recording date. All three dates fall on the same calendar day, so no date conflict arises here. No earlier public advisory appears in the sources read.
- G-02 (CVSS source): both scores are VulnCheck CNA assessments (disclosure@vulncheck.com) — CVSS 4.0 7.2 HIGH and CVSS 3.1 6.3 MEDIUM. The NVD record shows base score N/A with "NVD assessment not yet provided" and vulnStatus Received. Both scores are cited as assessed, not independently recalculated.
- G-03 (CWE source split): CWE-1427 Improper Neutralization of Input Used for LLM Prompting appears in the VulnCheck advisory (advisory HTML snapshot, CWE field and embedded advisory data). The NVD record lists no CWE: its Weakness Enumeration table is empty and the NVD API 2.0 record carries weaknesses null. The CWE is therefore recorded as VulnCheck's assignment, not NVD's.
- G-04 (PoC not reproduced): no PoC appears in the advisory text or the NVD record read this run, and the advisory HTML snapshot contains no PoC block; this draft describes the mechanism in prose per the advisory and NVD descriptions and includes no reusable exploit instructions. The screening record's "no PoC citation" note refers to the record carrying no PoC citation, not to a verified absence of any PoC anywhere — whether a PoC exists elsewhere is UNKNOWN.
- G-05 (Fix release date and contents): patched version 2.0.0 is confirmed by the advisory title ("before 2.0.0") and the NVD references (release tag v2.0.0); the release date of 2.0.0 was not verified this run, recorded as UNKNOWN. The fix is referenced as commit mksglu/context-mode@772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9 in the NVD record; neither the commit nor the release was read this run, and fix effectiveness was not independently verified (not run live). How already-stored injected content is cleared after upgrading is undisclosed in the sources read, recorded as UNKNOWN.
- G-06 (Coverage-verdict boundary): only the registered rule list's check names and sources were screened (20 checks; name and surface grep for prompt injection returned 0 hits); no check was executed and the event was not reproduced. The verdict is recorded as not found in this round, coverage pending verification (existing candidate gap for the prompt-injection family), agreeing with the screening record's mapping. The three nearest checks (the supplied-pattern-filter check, the cache-replay-admission check, the command-injection check) are named in §4 with their scope limits and no confirmed match was found among them.
- G-07 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) the two concrete planting vectors were removed from §2 — the technical section keeps the persistent impact and the defense and lists no actionable planting path; the mechanism is kept in prose with its source attribution; (2) §5 detection was narrowed to source review and abnormal-context checks only, with path and build-output clues removed; (3) §4 and §6 state 'not found in this round' only — the screen is not written as proof that no such check exists; (4) 'first publication' wording was removed — the advisory date 2026-12-09 is verified at day precision only, and the advisory page's midnight field is not a verified first-publication time. The internal review records themselves are retained with the internal edition.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- VulnCheck advisory "context-mode before 2.0.0 Persistent Prompt Injection via Session Rule and Error Replay" (read directly this run) https://www.vulncheck.com/advisories/context-mode-before-2.0.0-persistent-prompt-injection-via-session-rule-and-error-replay
- NVD CVE-2026-147800 (read directly this run) https://nvd.nist.gov/vuln/detail/CVE-2026-147800
- NVD API 2.0 record for CVE-2026-147800 (published 2026-12-09T15:56:17.837Z, lastModified 2026-12-09T22:17:53.553Z, vulnStatus Received; CVSS 4.0 7.2 HIGH and CVSS 3.1 6.3 MEDIUM from disclosure@vulncheck.com; weaknesses null; configurations null)
- PC-38 sample-frame founding record (internal record — not independently verifiable by readers; background only — this item is a sample-frame member of the context-mode six-item cluster)
