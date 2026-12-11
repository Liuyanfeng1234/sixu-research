# Single-Event Security Report: gptme Shell Execution Authorization Boundary Flaw (CVE-2026-149833)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-170 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-10 |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T19:56:21.146Z (UTC): OSV record published CVE-2026-149833 (per the OSV record, retrieved 2026-12-11; alias GHSA-86h2-j5rx-38r8; the VulnCheck 12/10 disclosure falls on the same day).
- 2026-12-10T20:21:25.027Z (UTC): NVD published CVE-2026-149833 (per the NVD API 2.0 record, vulnStatus Received; retrieved 2026-12-11).
- The GHSA advisory page was read directly this run (2026-12-11 00:55 UTC); the fetched text carries no publication date (see G-01). No absolute first-disclosure date is asserted.
- Fix version: 0.39.0 fixes the issue (per the GHSA advisory first line and the NVD record description).

## 2. Technical mechanism

- Component: the gptme shell tool's auto-approval hook; versions 0.38.0 and earlier affected; 0.39.0 fixes.
- Flaw (per the NVD record: CWE-184; per the GHSA advisory: CWE-78, CWE-184): an incomplete disallowed-input check in the shell tool's auto-approval hook lets prompt injection make agent-issued commands bypass confirmation.
- Scope note: the affected boundary is the shell tool's auto-approval hook — its disallowed-input check is incomplete, so prompt-injected commands can pass the allowlist and run as the gptme user without the confirmation the user expects. Affected users are those who rely on the allowlist to auto-approve commands while the agent processes untrusted content. Implementation detail, the trigger construction, the reproduction section, and the suggested-fix construction are withheld from this accompanying draft; the original evidence is retained by source number (GHSA-86h2-j5rx-38r8; CVE-2026-149833). This draft did not reproduce the flaw and includes no reproducible operation steps. Fixed in 0.39.0; upgrade and remediation advice are in §5.

## 3. Impact

- Confidentiality: CVSS 3.1 7.5 (per the NVD record; score not independently recomputed), vector C:H. Prompt injection can make the agent emit commands that run arbitrary commands as the gptme user (per the GHSA advisory Summary section).
- Integrity: vector I:H (per the NVD record; score not independently recomputed); arbitrary command execution.
- Availability: vector A:H (per the NVD record; score not independently recomputed); the advisory does not itemize an availability effect separately, and anything beyond the vector is recorded as UNKNOWN.
- Affected scope: gptme 0.38.0 and earlier (per the GHSA advisory Affected section and the NVD record description); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the sources read state no exploitation claim; whether exploitation has occurred is UNKNOWN (as of 2026-12-11); the NVD record carries no KEV reference.

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**.
- Name screening: two adjacent checks — `the command-injection check` (`command_injection.unneutralized_construction`, command-construction neutralization evidence in a supplied exhibit) and `the supplied-pattern-filter check` (`guard.user_supplied_pattern_filter_incomplete_guard`, user-supplied pattern/filter guard evidence). The first owns neutralization of command construction in an exhibit, not the shell execution-authorization hook's re-evaluation gap; the second owns user-supplied pattern/filter guards, not a prompt-injection-driven shell auto-approval bypass. Neither had a field-by-field applicability mapping performed, and neither is claimed as a hit. The other 18 checks have no adjacent item by name.
- The screening record lists this event under an existing gap; this draft records only the mapping and does not sign the category's standing.
- This verdict is this round's name screening, not a live run; no check was executed, and no prediction-hit claim is made. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Upgrade to 0.39.0 or later (per the GHSA advisory first line).
- Fix points (per the GHSA advisory Suggested fix section, not independently verified by this draft): treat command content that can be re-evaluated as unsafe and fail closed; the stricter rule allows auto-approval only for command forms confirmed safe, and refuses auto-approval for anything else. The advisory's fix text is retained by source number (GHSA-86h2-j5rx-38r8).
- Mitigation until upgrade: turn off shell auto-approval for agents processing untrusted content, or tighten the allowlist to a minimal read-only set; keep human confirmation for shell tool calls.
- Detection: check whether the gptme version is 0.38.0 or earlier; check whether shell auto-approval is enabled; check whether agents processing untrusted content keep human confirmation.
- Evidence level: the advice in this section is not verified (not run live); fix effectiveness was not independently verified (see G-02).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (shell auto-approval bypass, GHSA-86h2-j5rx-38r8) | GHSA advisory read in full directly this run (2026-12-11 00:55 UTC); NVD description agrees in substance | Verified · documentary |
| CVSS 3.1 7.5 HIGH | Vector CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H (per the NVD record; score not independently recomputed) | Verified · documentary |
| CWE | CWE-184 (per the NVD record); CWE-78, CWE-184 (per the GHSA advisory) | Verified · documentary |
| OSV publication time 2026-12-10T19:56:21.146Z | OSV record published field, read directly this run | Verified · documentary |
| NVD publication time 2026-12-10T20:21:25.027Z | NVD API 2.0 record published field, vulnStatus Received, read directly this run | Verified · documentary |
| GHSA advisory publication date | Not in the fetched text | Unknown (not carried in the text) |
| Affected versions and fix version | 0.38.0 and earlier affected, 0.39.0 fixes (per the GHSA advisory and the NVD record description) | Verified · documentary |
| Fix effectiveness | Fix and the fix commit not read this run | Not verified |
| Our screening result this round | Name screening of the 20 registered checks found no matching check; two adjacent checks had no field mapping; recorded as a mapping only | Screening result verified; coverage pending verification (this round's name screening, no check executed) |
| In-the-wild exploitation | No exploitation claim in the sources read; occurrence unknown | Unknown |
| Proof of concept | Advisory PoC calls the real hook (gptme master f07e993 and 0.37.0); not reproduced by this draft | Unknown (not reproduced) |
| Deployment scale | No installation counts read | Unknown |

## Primary source list

- GHSA advisory GHSA-86h2-j5rx-38r8 (shell execution authorization boundary flaw) (read directly this run; https://github.com/gptme/gptme/security/advisories/GHSA-86h2-j5rx-38r8; page crawled 2026-12-11 00:55 UTC; fetched text carries no publication date)
- NVD API 2.0 record for CVE-2026-149833 (read directly this run; published 2026-12-10T20:21:25.027Z, lastModified 2026-12-10T20:21:25.027Z, vulnStatus Received; CVSS 3.1 7.5 HIGH, CWE-184)
- OSV record for CVE-2026-149833 (read directly this run; published 2026-12-10T19:56:21.146Z, alias GHSA-86h2-j5rx-38r8)
- NVD CVE-2026-149833 record page https://nvd.nist.gov/vuln/detail/CVE-2026-149833 (page text not read this run — see G-01; the API record is the NVD evidence for this draft)

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the NVD record was read directly this run via the NVD API 2.0 (published 2026-12-10T20:21:25.027Z, lastModified the same value, vulnStatus Received); the NVD record page was not read as page text — the API record is the NVD evidence for this draft. The GHSA advisory was read directly this run (page crawled 2026-12-11 00:55 UTC); the fetched text carries no publication date. The OSV record published 2026-12-10T19:56:21.146Z, the same day as the VulnCheck 12/10 disclosure. The three timestamps are listed separately. No absolute first-disclosure date is asserted. GHSA-mfh4-cxj2-jc9p (the allowlisted-binary-flags predecessor) referenced by the advisory was not read this run; the VulnCheck advisory page was not read this run.
- G-02 (Fix not verified): 0.39.0 is the fixing version per the GHSA advisory and the NVD record description; the fix and the fix commit listed in the NVD record references were not read this run; fix effectiveness was not verified live.
- G-03 (Mechanism detail unknown): which commands can be injected and which deployments actually enable auto-approval while processing untrusted content are UNKNOWN; this draft does not infer them.
- G-04 (Claim boundary): the advisory claims only that prompt injection can make the agent emit commands that then execute arbitrary commands; it claims no specific deployment injected; this draft claims none.
- G-05 (Deployment scale): UNKNOWN — no installation counts were read this run; not estimated.
- G-06 (Coverage-verdict boundary): the registered rule list was screened by name only (20 checks). The two adjacent checks had their rule IDs read from the registered rule list this run, but no field-by-field applicability mapping was performed for either, so neither is claimed as a hit and no "no rule applies" proof is made. It records only the mapping and does not sign the category's standing. No check was executed against this event this run; the verdict is a name-screening result only, not a prediction hit.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.
