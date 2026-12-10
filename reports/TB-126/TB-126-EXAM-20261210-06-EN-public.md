# Single-Event Security Report: context-mode Command Deny Policy Bypass

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-126 |
| Publication date | 2026-12-10 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T15:56:17Z, observed; advisory timestamp unknown) |
| Coverage verdict | **Not found in this run, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T15:56:17Z (UTC): NVD published CVE-2026-147799 (status Received, read directly this run via the NVD API 2.0) — this report's publication anchor is the NVD record publication time, 2026-12-09T15:56:17Z; no absolute first-disclosure date is asserted. The VulnCheck advisory carries the same description text (advisory page read directly this run); its publication timestamp was not shown on the fetched page (see G-01).
- Affected versions: context-mode before 2.0.0 (per the NVD description). Fixed in 2.0.0: NVD lists the v2.0.0 release tag and two fix commits (772c31e, dd6d427) as references; the v2.0.0 release notes (540 lines, read directly this run) do not mention the CVE number (see G-02).

## 2. Technical mechanism

- Component: the context-mode MCP server. context-mode is a plugin for coding agents (10 agents in 2.0); its `ctx_execute` tool runs shell commands in the project folder. The project's command deny rules live in `.claude/settings.json` and `.claude/settings.local.json`.
- Flaw (CWE-863 Incorrect Authorization): the `checkDenyPolicy` function passes `process.env.CLAUDE_PROJECT_DIR` to `readBashPolicies` instead of using the platform-aware `getProjectDir()` resolver used by the other file guards (per the NVD description, read directly this run). When `CLAUDE_PROJECT_DIR` is unset, the deny rules are silently skipped.
- Trigger conditions (per the NVD description): the MCP server runs on a host where `CLAUDE_PROJECT_DIR` is unset — a non-Claude Code host, after a `/ctx-upgrade` respawn, or when the server is launched directly. Untrusted input then steers the AI agent to issue a shell command blocked by the project's deny rules, and the denied command runs through `ctx_execute` without any warning.
- Preconditions: context-mode before 2.0.0; the MCP server running with `CLAUDE_PROJECT_DIR` unset; untrusted input that steers the agent to issue a denied command. Whether the steering input must take a specific form (e.g. prompt injection in tool output) is not stated in the NVD description or the VulnCheck advisory, recorded as UNKNOWN.
- What is NOT the flaw: this is not a missing authorization check — a deny-policy check exists and runs. It resolves the project directory through the wrong source (an unset environment variable instead of the platform-aware resolver), so the check silently reads no rules and passes everything.

## 3. Impact

- Integrity: the project's command deny policy — its own security boundary on what the agent may execute — is silently bypassed; shell commands the project explicitly blocked can run through `ctx_execute` with no warning. This is the core impact, verified by the NVD description.
- Confidentiality: a denied command that runs could read or exfiltrate data, but the scope depends on which denied command is issued; no specific exfiltration is stated in the sources, recorded as UNKNOWN (not estimated).
- Availability: UNKNOWN (undisclosed, not estimated).
- Preconditions: context-mode before 2.0.0 on a host with `CLAUDE_PROJECT_DIR` unset, plus untrusted input steering the agent to a denied command; other preconditions UNKNOWN.
- Actual exposure: context-mode installations before 2.0.0 running on affected hosts (non-Claude Code hosts, post-respawn, or directly launched servers); deployment scale UNKNOWN (not verified, not estimated).
- In-the-wild exploitation: no confirmed evidence of exploitation (no KEV listing in the NVD record; neither the NVD description nor the VulnCheck advisory states exploitation or cites a PoC); whether the flaw has been exploited in the wild is undisclosed, recorded as UNKNOWN.
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this run, coverage pending verification** — the 20 registered checks were screened by name and surface; no security-policy-enforcement-integrity check surface was found. A candidate check (a deny-policy check must resolve the project directory through the platform-aware resolver and must fail closed, with a warning, when the deny rules cannot be loaded) would decide this case, but no such check exists in the registered rule list. This name-surface screening result is not proof that no production rule exists. This verdict records only this run's name-surface screening result.
- Rule surface: the 20 registered checks (20 checks) were screened by name and surface. Nearest checks do not cover it: the missing-authorization check judges missing authorization, not incorrect authorization resolution (a check that exists but silently reads no rules); the command-injection check judges unneutralized construction of shell strings, not policy enforcement; the authorization-specificity check judges authorization specificity, not deny-policy resolution. None of the 20 names a deny-policy resolution or fail-closed check.
- Limits: this verdict is rule-coverage-level static verification, not run live — the check was not run live against context-mode and the event was not reproduced; the screen covers only whether the name surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether the deny-policy check resolves the project directory through the platform-aware resolver on every call (not through an environment variable that may be unset); whether the deny rules from `.claude/settings.json` and `.claude/settings.local.json` are actually loaded and applied on every `ctx_execute` call regardless of host; whether a deny-rule load failure is logged or warned about instead of silently skipped.
- Mitigation: upgrade to context-mode 2.0.0 (per NVD, versions before 2.0.0 are affected and the v2.0.0 release is listed as a fix reference); treat an unset project-directory variable as a deny-policy failure (fail closed, refuse or warn) rather than a silent skip; audit `ctx_execute` call history for denied commands that ran while the rules were not loaded.
- Vendor side: fixed in 2.0.0 per the NVD reference list (two fix commits 772c31e and dd6d427, v2.0.0 release tag); the fix commit diffs were not read this run (GitHub API rate-limited, see G-02) and the v2.0.0 release notes do not mention the CVE number, so fix effectiveness is not independently verified.
- Evidence level: the upgrade and detection advice in this section is not verified (not run live); the actual state after upgrade is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (deny-policy check passes `process.env.CLAUDE_PROJECT_DIR` to `readBashPolicies` instead of `getProjectDir()`; deny rules silently skipped when the variable is unset; denied commands run through `ctx_execute` without warning) | NVD description, read directly this run (CVE-2026-147799, published 2026-12-09T15:56:17Z); same description text on the VulnCheck advisory page, read directly this run | Verified · documentary (NVD record, VulnCheck advisory) |
| CVSS | 4.0: 7.2 (CVSS:4.0/AV:L/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:N); 3.1: 6.3 (CVSS:3.1/AV:L/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:N) — scores as published by NVD, not independently recomputed | Verified · documentary (NVD record) |
| CWE | CWE-863 Incorrect Authorization | Verified · documentary (NVD record) |
| NVD record publication time 2026-12-09T15:56:17Z | NVD record published 2026-12-09T15:56:17.593Z, read directly this run; VulnCheck advisory publication timestamp not shown on the fetched page (see G-01); no absolute first-disclosure date asserted | Verified · documentary (NVD record); advisory timestamp unknown |
| Affected versions | context-mode before 2.0.0 | Verified · documentary (NVD description) |
| Vendor response / fix | Fixed in 2.0.0 (NVD lists the v2.0.0 release tag and fix commits 772c31e, dd6d427 as references); release notes do not mention the CVE number; fix diffs not read (see G-02) | Verified · documentary (fix version per NVD references); fix effectiveness not verified |
| Preconditions | context-mode <2.0.0 with `CLAUDE_PROJECT_DIR` unset (non-Claude Code host, after `/ctx-upgrade` respawn, or direct launch) plus untrusted input steering the agent to a denied command; required form of the steering input UNKNOWN | Verified · documentary (preconditions per NVD description); steering-input form unknown |
| Actual exposure | context-mode installations before 2.0.0 on affected hosts; deployment scale UNKNOWN | Unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this run, coverage pending verification (a candidate gap category) | Not verified (coverage pending; screen covers only the name surface, not verified against source contracts; the screen is not proof that no production rule exists) |
| In-the-wild exploitation / PoC | No confirmed evidence of exploitation; no PoC cited in the NVD record or the VulnCheck advisory; no KEV listing | Verified · documentary (no exploitation stated in sources); exploitation status unknown |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication anchor): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-147799, published 2026-12-09T15:56:17.593Z, last modified 2026-12-09T20:24:21.807Z, status Received); the VulnCheck advisory page was read directly this run and carries the same description text, but the fetched page showed no publication timestamp, so the advisory's own publication time is UNKNOWN. No earlier disclosure source was found this run, which does not prove none exists. This report anchors on the NVD record publication time, 2026-12-09T15:56:17Z, and asserts no absolute first-disclosure date.
- G-02 (Fix evidence): NVD lists the v2.0.0 release tag and two fix commits (772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9, dd6d427e91578793c2381de23bf32645de75b031) as references. The v2.0.0 release notes (540 lines, read directly this run) describe a full rewrite and deny-check improvements but do not mention CVE-2026-147799 by number. The fix commit diffs were not read this run (GitHub API returned 403 rate-limited for this shared IP). Fix effectiveness is not verified live; the "fixed in 2.0.0" statement rests on the NVD reference list, not on a read of the fix diff.
- G-03 (No PoC / no exploitation evidence): no PoC is cited in the NVD record or the VulnCheck advisory; the NVD record carries no KEV listing; neither source states in-the-wild exploitation. Exploitation status is UNKNOWN, not estimated.
- G-04 (Deployment scale): UNKNOWN — the number of context-mode installations before 2.0.0 is not verified and not estimated; the v2.0.0 release notes describe it as a plugin for 10 coding agents but give no installation counts.
- G-05 (Coverage-verdict boundary): only the registered rule list's check names were screened (20 checks); check sources were not re-read line by line. Verdict wording: the name-surface screen covers only whether the name surface lists such a check; it is recorded as "not found in this run, coverage pending verification" (a candidate gap category), signing neither an unconditional "not covered" nor an inconclusive. The screen is not proof that no production rule exists.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD record CVE-2026-147799 (read directly via NVD API 2.0 this run) https://nvd.nist.gov/vuln/detail/CVE-2026-147799
- VulnCheck advisory (read directly this run) https://www.vulncheck.com/advisories/context-mode-before-2.0.0-command-deny-policy-bypass-via-unset-claude-project-dir
- context-mode v2.0.0 release notes (read directly this run; CVE number not mentioned) https://github.com/mksglu/context-mode/releases/tag/v2.0.0
