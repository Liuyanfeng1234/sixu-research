# Single-Event Security Report: context-mode Build Tool Redirect OS Command Injection (CVE-2026-147798)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-125 |
| Publication date | 2026-12-10 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T15:18:45Z, observed; advisory timestamp unknown) |
| Coverage verdict | **Rule coverage hit (static)** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-11-12T10:20:43Z: our check command_injection.unneutralized_construction was merged into the registered rule list — about 27 days before this event's public date (see §4 for the coverage timing).
- 2026-12-09T15:18:45Z: NVD publishes CVE-2026-147798 (vulnStatus Received; lastModified 2026-12-09T16:16:47Z; source disclosure@vulncheck.com). The VulnCheck advisory "context-mode before 2.0.0 OS Command Injection via Build Tool Redirect" carries the same description (see G-01 for the advisory's own timestamp).
- 2026-12-09T15:56:48Z: CISA Coordinator SSVC assessment recorded in the NVD record (exploitation: none; automatable: no; technicalImpact: total).
- Fix: version 2.0.0 (NVD references the v2.0.0 release tag and fix commit 772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9); the fix release date is UNKNOWN (see G-02).

## 2. Technical mechanism

- Component: context-mode (mksglu, npm package), the build-tool redirect logic of the PreToolUse hook in `hooks/core/routing.mjs`.
- Flaw: the hook intercepts build-tool commands (gradle / gradlew, mvn / mvnw, sbt, including `./` wrappers) and redirects them to the `ctx_execute` sandbox by rewriting the approved command into a double-quoted echo string. The escaping applied is only backslashes and double quotes (source line 811, read directly in this run: `const safeCmd = command.replace(/\\/g, "\\\\").replace(/"/g, '\\"');`). Command substitution `$(...)` inside a single-quoted argument is inert in the approved command (single quotes prevent substitution) but is evaluated by the shell once the text is rewritten into the double-quoted echo string and executed by Gemini CLI or Cursor as the rewritten `updatedInput` (source lines 810–816, read directly in this run from v1.0.169).
- Preconditions: the attacker can influence a suggested build command (per the NVD description); the exact influence channel is not specified in the sources read in this run (see G-03). User interaction is required (CVSS 3.1 UI:R; CVSS 4.0 UI:A).
- Effect: arbitrary commands execute with the developer's privileges (per the NVD description).
- Affected versions: context-mode 1.0.0 before 2.0.0 (NVD affected range: version 1.0.0, lessThan 2.0.0, semver; the vulnerable lines were read from tag v1.0.169 in this run).
- Remediation: upgrade to 2.0.0 (per the NVD reference to the v2.0.0 release tag; fix effectiveness not run live, see §5 and §6).

## 3. Impact

- Confidentiality: HIGH (CVSS 4.0 VC:H; CVSS 3.1 C:H) — arbitrary command execution with the developer's privileges; the exact leaked content is undisclosed, recorded as UNKNOWN, not estimated.
- Integrity: HIGH (CVSS 4.0 VI:H; CVSS 3.1 I:H) — arbitrary command execution with the developer's privileges; the exact execution consequences are undisclosed, recorded as UNKNOWN.
- Availability: HIGH (CVSS 4.0 VA:H; CVSS 3.1 A:H) — arbitrary command execution; the exact availability consequences are undisclosed, recorded as UNKNOWN.
- Preconditions: attacker influence over a suggested build command plus user interaction (per the NVD description and the CVSS vectors); the influence channel is UNKNOWN (see G-03).
- Actual exposure: the build-tool redirect path in the PreToolUse hook; the deployment surface (how many installations run an affected version) is unverified, recorded as UNKNOWN, not estimated.
- In-the-wild exploitation: UNKNOWN (not verified, as of 2026-12-10; no PoC is cited in the sources read in this run; SSVC exploitation is recorded as "none" by the CISA Coordinator on 2026-12-09, which is a CISA Coordinator assessment, not a verified absence claim).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Rule coverage hit (static)** — this construction meets the rule's applicability conditions in the verified static material (in-registry check command_injection.unneutralized_construction). This verdict is rule-coverage-level static verification only: the check was not run live against context-mode and the vulnerability was not reproduced. It is not a prediction hit.
- Field mapping (verified against the check source in this run): execution_mode `shell_string` — the rewritten command is executed by the shell when Gemini CLI or Cursor run the rewritten `updatedInput`; input_source `untrusted` — the build command is attacker-influenced; neutralization_method `none` with respect to command substitution — the hook escapes only backslashes and double quotes, which does not neutralize `$(...)`, so for the check's purpose the construction is unneutralized; inspection_source `inspected` — the construction was inspected from the NVD description and the source lines read in this run. Under the check's fail logic as read in the plugin source, shell_string + untrusted input + neutralization none is the input combination the rule's applicability conditions cover (`unneutralized_command_construction`).
- Timing: the check was merged into the registered rule list on 2026-11-12T10:20:43Z, about 27 days before the event's public date 2026-12-09T15:18:45Z. The check therefore predates the event; this is after-the-fact coverage of a rule that already existed, not a prediction.
- Limits: this verdict covers only whether the rule exists and whether its fail criterion matches this event's fields. It does not certify detection effectiveness against a live context-mode installation, and it does not claim the check was executed on this event. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Upgrade to context-mode 2.0.0 (per the NVD reference to the v2.0.0 release tag and fix commit 772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9); fix effectiveness is unverified (not run live).
- Detection: inspect PreToolUse hook rewrites for shell metacharacters that survive into double-quoted echo strings — specifically `$(...)`, backticks, and `$VAR` inside suggested build commands (gradle / mvn / sbt); review any rewritten `updatedInput` that embeds an approved command in a double-quoted string.
- Mitigation until upgrade: do not execute rewritten build commands without review; treat suggested build commands from untrusted sources as untrusted input and refuse or sandbox them.
- Evidence level: the upgrade and detection advice in this section is not verified (not run live); fix effectiveness is unverified (fixed version 2.0.0 per the NVD reference, release date UNKNOWN, see G-02).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Vulnerability existence and mechanism (build-tool redirect OS command injection via `$(...)` in a single-quoted argument, PreToolUse hook, hooks/core/routing.mjs) | Mechanism as stated in §2, from the NVD description and source lines 810–816 of v1.0.169 read directly in this run | Verified · documentary (NVD record, VulnCheck advisory, source lines read directly in this run) |
| CVSS 4.0 7.5 / CVSS 3.1 7.5 | NVD record read directly in this run (4.0 vector CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:A/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N; 3.1 vector CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H), not independently recalculated | Verified · documentary (NVD record read directly in this run) |
| CVE identifier CVE-2026-147798 | NVD record read directly in this run | Verified · documentary |
| CWE-78 | NVD record read directly in this run (weakness CWE-78, source disclosure@vulncheck.com) | Verified · documentary |
| NVD record publication date (observed) 2026-12-09T15:18:45Z | NVD published 2026-12-09T15:18:45.350Z per the bundled NVD JSON (see G-01) | Verified · documentary |
| Affected versions 1.0.0 before 2.0.0 | NVD affected range read directly in this run (version 1.0.0, lessThan 2.0.0, semver); vulnerable lines read from tag v1.0.169 in this run | Verified · documentary |
| Fixed version 2.0.0 | NVD references the v2.0.0 release tag and fix commit 772c31e; release date UNKNOWN (see G-02) | Verified · documentary for the version; Unknown for the release date |
| Our coverage verdict (rule coverage hit, static) | Check merged into the registered rule list on 2026-11-12T10:20:43Z before the event; field mapping in §4 verified against the check's source and the registered rule list | Verified · documentary (merge record, check source, and the registered rule list verified in this run); static only, not run live |
| In-the-wild exploitation | UNKNOWN (not verified, as of 2026-12-10; no PoC cited in the sources read; SSVC exploitation "none" is a CISA Coordinator assessment, not a verified absence claim) | Unknown (not verified) |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Disclosure-date anchor): the disclosure date is anchored on the NVD published timestamp 2026-12-09T15:18:45Z. The VulnCheck advisory page read in this run carried only the description (8 lines); no advisory publication timestamp, reporter credit, PoC, or fix detail was visible on that page. The advisory's own timestamp is therefore UNKNOWN; the NVD timestamp is the anchor, not the advisory page.
- G-02 (Fix release date UNKNOWN): the fixed version 2.0.0 is confirmed by the NVD reference to the v2.0.0 release tag and fix commit 772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9, but the release date is UNKNOWN — the GitHub release API returned no release object for tag v2.0.0 in this run, and the fix commit date could not be verified through the API in this run. Do not cite a fix date until one is read from a primary source.
- G-03 (Attacker influence channel UNKNOWN): the NVD description says the attacker is one "who can influence a suggested build command" but does not specify the channel (repository content, prompt injection, or another path). The channel is recorded as UNKNOWN, not guessed.
- G-04 (Coverage-verdict boundary): the verdict checked the check's source at the merge point and at the registered rule list; the check was not executed live against context-mode. Nothing here claims a live run or a prediction hit.
- G-05 (CISA KEV status UNKNOWN): the NVD record carries no KEV field and no KEV listing was found in the sources read in this run; KEV status is recorded as UNKNOWN, not inferred.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD record https://nvd.nist.gov/vuln/detail/CVE-2026-147798 (CVE-2026-147798, published 2026-12-09T15:18:45Z, vulnStatus Received)
- VulnCheck advisory https://www.vulncheck.com/advisories/context-mode-before-2.0.0-os-command-injection-via-build-tool-redirect
- context-mode source, tag v1.0.169, hooks/core/routing.mjs lines 810–816 (vulnerable build-tool redirect block)
- context-mode fix commit https://github.com/mksglu/context-mode/commit/772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9 (referenced by NVD; commit date not verified in this run)
- context-mode release https://github.com/mksglu/context-mode/releases/tag/v2.0.0 (referenced by NVD; release date UNKNOWN)
- context-mode ADR https://github.com/mksglu/context-mode/blob/main/docs/architecture/adr/0008-enforcement-rewrite-and-cap.md (referenced by NVD)
- Our in-registry check command_injection.unneutralized_construction (check source read in this run)
