# Single-Event Security Report: context-mode Module-Import RCE via CONTEXT_MODE_SECURITY_BUNDLE_PATH (CVE-2026-147795)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-122 |
| Publication date | 2026-12-10 |
| Event public date | 2026-12-09 (VulnCheck advisory, date-level; NVD record published 2026-12-09T15:18:44.643Z) |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09: VulnCheck published the advisory "context-mode before 2.0.0 Arbitrary Code Execution via CONTEXT_MODE_SECURITY_BUNDLE_PATH Module Import" (advisory date 12/9/2026, read directly in this run); the NVD record for CVE-2026-147795 was published the same day at 15:18:44.643Z and last modified 20:24:21.337Z — the observed advisory / NVD record dates for this event (date-level, see G-01; absolute first publication not verified).
- 2026-12-09: the fix release v2.0.0 was tagged (per the NVD reference list, https://github.com/mksglu/context-mode/releases/tag/v2.0.0); the patch commit is 772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9 (per the NVD reference list). The exact commit time was not read in this run, recorded as UNKNOWN (see G-05).
- Note: the credited reporters are hoanggxyuuki and Huy Trung Nguyen (per the VulnCheck advisory Credit section, read directly in this run). This item is one of six context-mode items disclosed the same day (CVE-2026-147795–147800); the six share the same advisory source but are distinct flaws, and this report covers only -147795.

## 2. Technical mechanism

- Component: context-mode, a free local plugin for 11 coding agents (Claude Code, Codex, Gemini CLI, Qwen Code, Pi, OMP, OpenCode, Copilot CLI, Kiro, VS Code, ZCode) that keeps tool output out of the agent's context window (per the project repository page mksglu/context-mode, read in this run; the page shows 35,408 stars). The vulnerable surface is the PreToolUse hook's `initSecurity` function in `hooks/core/routing.mjs` (per the NVD description, read directly in this run).
- Flaw: inclusion of functionality from an untrusted control sphere, CWE-829 (per the NVD record, weakness CWE-829, source disclosure@vulncheck.com). The hook dynamically imports the module named by the `CONTEXT_MODE_SECURITY_BUNDLE_PATH` environment variable without validation and without containment to the plugin directory (per the NVD description). It runs the imported module's top-level code on every tool call and uses its exported functions for every permission decision (per the NVD description).
- Preconditions: the attacker must be able to influence the agent session environment so that `CONTEXT_MODE_SECURITY_BUNDLE_PATH` points at an attacker-controlled module (per the NVD description: "local attackers who can influence the agent session environment"). Privileges required are low (PR:L) and no user interaction is required (UI:N), per the CVSS vectors.
- Consequences of the flaw: the attacker-controlled module's code executes with the agent's privileges, and the attacker can silently disable Bash permission deny rules (per the NVD description). The imported module's functions decide every permission check, and the plugin's tamper warning is not triggered (per the NVD description).
- Affected versions: context-mode before 2.0.0 (per the VulnCheck advisory "Affecting: context-mode < 2.0.0" and the NVD description "context-mode before 2.0.0"). Fixed in 2.0.0 (per the VulnCheck advisory "Fixed Release Tag" and the NVD reference to the v2.0.0 release tag).
- Remediation: upgrade to context-mode 2.0.0 or later (per the fix release tag). No PoC was cited in the advisory (see G-04).

## 3. Impact

- Confidentiality: arbitrary code execution with the agent's privileges can lead to information disclosure (class meaning); the exact leaked content is undisclosed, recorded as UNKNOWN, not estimated.
- Integrity: arbitrary code execution plus silent disabling of Bash permission deny rules (per the NVD description); the exact execution consequences beyond the described mechanism are undisclosed, recorded as UNKNOWN.
- Availability: undisclosed, recorded as UNKNOWN, not estimated.
- Preconditions: local attacker able to influence the agent session environment (per the NVD description); low privileges required, no user interaction (per the CVSS vectors).
- Actual exposure: any installation of context-mode before 2.0.0 running in a session whose environment an attacker can influence; the number of affected deployments is undisclosed, recorded as UNKNOWN, not estimated. The project page states 35,408 GitHub stars and 1.1M npm downloads (project-stated figures on the repository page, read in this run, not independently verified); these are adoption figures, not a count of vulnerable deployments, and are not used as an exposure estimate.
- In-the-wild exploitation: UNKNOWN (not verified, as of 2026-12-10; neither the VulnCheck advisory nor the NVD record states exploitation, and the NVD CVSS exploit maturity is NOT_DEFINED).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — name-surface screening admits only this conclusion. This verdict records only this round's screening result; it makes no pre-registered-prediction claim.
- Rule surface: this item is attributed to an existing gap category. No matching check was found by name-surface screening against the registered rule list; coverage is pending verification and no unconditional "not covered" is signed.
- This item's verdict was reached independently. The sibling item (context-mode command injection, CVE-2026-147798) is a rule-coverage hit on the in-registry check command_injection.unneutralized_construction (merged 2026-11-12T10:20:43Z, about 27 days before the event's public date) — that hit belongs to that item only and does not transfer to this item, which is a different flaw (module import, CWE-829) with a different check surface.
- Timing: no unconditional "not covered" is signed, so it is not a pre-registered prediction; this round's screening covers name-surface presence only.
- Limits: this verdict is rule-coverage-level static verification, not run live — the check was not run live against context-mode and the vulnerability was not reproduced; the verdict covers only whether a rule exists and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Upgrade context-mode to 2.0.0 or later (per the fix release tag); verify the installed version before and after the upgrade.
- Detection: check whether the `CONTEXT_MODE_SECURITY_BUNDLE_PATH` environment variable is set in agent sessions and whether it points outside the plugin directory; audit the PreToolUse hook's `initSecurity` path (`hooks/core/routing.mjs`) for dynamic imports from environment-controlled paths; treat any unexpected value of that variable as a compromise indicator. These detection steps are analytic advice, not verified (not run live).
- Mitigation: until upgraded, unset `CONTEXT_MODE_SECURITY_BUNDLE_PATH` in agent session environments and restrict who can influence the session environment; review Bash permission deny rules for silent disabling (the flaw disables them without triggering the tamper warning).
- Evidence level: the upgrade, detection and mitigation advice in this section is not verified (not run live); fix effectiveness is unverified (the fix was not reproduced in this run).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Vulnerability existence and mechanism (PreToolUse hook initSecurity dynamically imports CONTEXT_MODE_SECURITY_BUNDLE_PATH without validation or directory containment; top-level code runs on every tool call; exported functions decide every permission; tamper warning not triggered; Bash deny rules silently disabled) | NVD description read directly in this run; VulnCheck advisory description matches | Verified · documentary (NVD record and VulnCheck advisory read directly in this run) |
| CVSS 4.0 8.5 HIGH, vector CVSS:4.0/AV:L/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N | NVD record, source disclosure@vulncheck.com (Secondary); VulnCheck advisory shows the same 8.5 and vector | Verified · documentary (NVD record and VulnCheck advisory read directly in this run, not independently recalculated) |
| CVSS 3.1 7.8 HIGH, vector CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H | NVD record, source disclosure@vulncheck.com (Secondary) | Verified · documentary (NVD record read directly in this run, not independently recalculated) |
| CWE-829 | NVD record weakness, source disclosure@vulncheck.com (Secondary); VulnCheck advisory lists CWE-829 | Verified · documentary |
| Affected versions: context-mode before 2.0.0; fixed in 2.0.0 | VulnCheck advisory "Affecting: context-mode < 2.0.0" and "Fixed Release Tag"; NVD references the v2.0.0 release tag and the patch commit 772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9 | Verified · documentary |
| Advisory / NVD record dates (observed) | VulnCheck advisory date 12/9/2026; NVD record published 2026-12-09T15:18:44.643Z — observed dates only; absolute first publication not verified (see G-01) | Verified · documentary (observed dates only, see G-01) |
| Reporters hoanggxyuuki, Huy Trung Nguyen | VulnCheck advisory Credit section | Verified · documentary |
| Component: context-mode plugin for 11 coding agents | Project repository page mksglu/context-mode, read in this run | Verified · documentary |
| Project adoption figures (35,408 stars; 1.1M npm downloads) | Repository page, project-stated | Verified · documentary as project-stated figures, not independently verified; not used as an exposure estimate |
| Our coverage verdict | Not found in this round, coverage pending verification (an existing gap category; name-surface screening only) | Not verified (coverage pending verification; name-surface screening only, plugin source not re-read line by line) |
| In-the-wild exploitation | UNKNOWN (not verified, as of 2026-12-10) | Unknown (not verified) |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| PoC availability | No PoC cited in the advisory | Unknown (not verified; absence of a citation is not proof of absence) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Disclosure-date anchor): 2026-12-09 is the VulnCheck advisory date (date-level) and the NVD record publication date (2026-12-09T15:18:44.643Z), both read directly in this run. Absolute first disclosure (e.g., a repository-level announcement earlier than the advisory) was not independently verified; per this line's standing rule, the date used here is the advisory date-level, and a CVE record date never counts as the disclosure date on its own.
- G-02 (CVSS read directly, not recalculated): CVSS 4.0 8.5 and CVSS 3.1 7.8 were read directly from the NVD record in this run (both scored by disclosure@vulncheck.com, type Secondary); the VulnCheck advisory page shows the same 4.0 score and vector. Neither score was independently recalculated.
- G-03 (Coverage-verdict boundary): this verdict checked only the registered rule list's check names (20 checks) and this item's attribution to an existing gap category; it did not re-read check source line by line, and the existing gap category's definition text itself was not re-read in this run. Nothing here claims a source re-read.
- G-04 (No PoC, no exploitation claim): neither the VulnCheck advisory nor the NVD record cites a proof of concept or states in-the-wild exploitation; the NVD CVSS exploit maturity is NOT_DEFINED. This report therefore records both as UNKNOWN and makes no exploitation claim. Absence of a citation is not proof of absence.
- G-05 (Fix commit time): the patch commit 772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9 and the v2.0.0 release tag are listed in the NVD references and were not opened in this run; the exact commit time and the release timestamp were not read, recorded as UNKNOWN. The fix version (2.0.0) itself is verified by the VulnCheck advisory "Fixed Release Tag" and the NVD reference list.
- G-06 (GHSA mapping): the GHSA alias mapping for this item is not verified. No GHSA ID is asserted for this item in this report.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- VulnCheck advisory https://www.vulncheck.com/advisories/context-mode-before-2.0.0-arbitrary-code-execution-via-context-mode-security-bundle-path-module-import
- NVD record https://nvd.nist.gov/vuln/detail/CVE-2026-147795
- GitHub release tag https://github.com/mksglu/context-mode/releases/tag/v2.0.0 (cited via NVD reference list; page not opened in this run)
- Patch commit https://github.com/mksglu/context-mode/commit/772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9 (cited via NVD reference list; page not opened in this run)
- Vulnerable code https://github.com/mksglu/context-mode/blob/v1.0.169/hooks/core/routing.mjs (cited via NVD reference list; page not opened in this run)
- Project repository https://github.com/mksglu/context-mode (page read in this run)
