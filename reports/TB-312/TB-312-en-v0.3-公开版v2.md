# TB-312 | Kiro CLI Trusted-tar Options Bypass the Approval Prompt (CVE-2026-152905)

> Evidence banner: documentary-examination report; no runtime (live-fire) data. All determinations are rule-coverage-level static assessments; no reproduction was performed.

## 1. Timeline

| Time | Event | Evidence grade |
|---|---|---|
| 2026-12-16 11:00 PST (19:00Z) | AWS Security Bulletin 2026-221-AWS publicly discloses CVE-2026-152905; fixed in Kiro CLI 2.18.1 (bulletin-header Publication Date, read directly this round) | Verified (bulletin read in full) |
| 2026-12-16 19:10:08Z | Amazon CNA publishes the CVE-2026-152905 record (record-metadata datePublished, read directly this round) | Verified (CNA record read directly) |

Version that introduced the defect: UNKNOWN (the bulletin gives only the affected range, < 2.18.1). Verification surface: Kiro CLI release records.

## 2. Technical Mechanism

- Claim 1: Kiro CLI keeps a list of command options that always require approval, even when the base command is trusted; the entry for `tar` omitted options that run an external program. Source: AWS Bulletin 2026-221-AWS, Description. Grade: verified (vendor primary bulletin, read directly).
- Claim 2: When a user has trusted `tar`, an actor who can place content that the agent processes might cause it to run arbitrary programs as the local user, without an approval prompt. Source: same bulletin, Description. Grade: verified.
- Claim 3: The specific omitted option names are not enumerated in the bulletin. Grade: unknown (the bulletin speaks only of the class "options that run an external program"; this report does not supply names or a reproduction on the bulletin's behalf).
- Mechanism summary (interpretation, no new facts): where approval checking is granular at "command + option list" level, the completeness of the list is itself the boundary; omitting the program-executing options of one trusted command means part of an already-trusted command's operations did not receive the expected approval; this is not extrapolated to the command's operations as a whole. The component-level risk sits in the approval control itself: an incomplete approval-required list is a missing approval control.

## 3. Impact Surface

- Affected versions: Kiro CLI < 2.18.1; fixed in 2.18.1. Grade: verified (bulletin and CNA affected range agree).
- Precondition: the user has trusted `tar` (or allowed it via a broad trust pattern; see Section 5). Deployments that have not trusted `tar` are outside this bypass surface. Grade: verified (bulletin Description and Workarounds).
- Affected parties: developers using Kiro CLI on their local machines; programs run with the local user's permissions. Grade: verified (bulletin).
- Severity: CVSS 3.1 **7.0** / 4.0 **7.3** (Amazon CNA container values, read directly this round from the CVE-2026-152905 record's metrics; 3.1 vector AV:L/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H). Grade: verified (CNA record read directly).
- Exploitation in the wild: UNKNOWN. The bulletin makes no exploitation claim; CISA-ADP enrichment (SSVC) records Exploitation: none, consistent with no reported exploitation but not positive evidence of absence. This report makes no exploitation assertion.

## 4. Coverage Determination

- Determination: **Coverage pending verification.** Internal records state that the SE118 subtype (command auto-approval validation completeness, approval-required-list subtype) has not been merged into the main chain; this was not independently verified, and coverage by existing rules is pending verification.
- Nature: rule-coverage-level static determination, not a runtime detection.
- Rule-surface mapping: chain face 3 (execution trace — local program execution), face 8 (identity and authorization — approval is an authorization act; the incomplete list bypasses it), face 9 (input and scanning — agent-processed content drives command construction).

## 5. Detection and Remediation Guidance

(Restatement of the bulletin in defensive terms; no exploitation detail. Remediation is limited to upgrading and tightening broad trust rules; no option names and no reproduction are added.)

1. Upgrade to Kiro CLI 2.18.1 or later; patch forked or derivative code with the same fix.
2. If upgrading is not immediately possible: tighten broad trust rules — remove broad `tar` patterns (for example `^tar .*`) from `allowedCommands`, so that `tar` commands require approval before they run.

## 6. Evidence Grading Table + Primary Source List

| # | Source | Type | Handling this round | Supports |
|---|---|---|---|---|
| 1 | AWS Security Bulletin 2026-221-AWS (https://aws.amazon.com/security/security-bulletins/2026-221-aws/) | Vendor primary bulletin | Read in full (re-read this round) | Claims 1, 2; publication time; version range; workaround |
| 2 | CVE-2026-152905 record (Amazon CNA container, CVE Services) | CNA record | **Read directly this round** | Registration time 2026-12-16T19:10:08Z; CVSS 3.1 7.0 / 4.0 7.3; affected <2.18.1; CWE-184 |
| 3 | Researcher denali999 disclosure (acknowledged in bulletin) | Researcher disclosure | Not read | Unverified item; supports no claim |

Scope statement: conclusions are limited to (a) the approval-required list's omission of tar's program-executing options, as described by the bulletin, fixed in 2.18.1, (b) the severity values as registered by the CNA, and (c) the SE118 subtype is recorded as not yet in the main chain (not independently verified) and coverage by existing rules is pending verification. The specific omitted option names and any in-the-wild exploitation were not verified and are not asserted.
