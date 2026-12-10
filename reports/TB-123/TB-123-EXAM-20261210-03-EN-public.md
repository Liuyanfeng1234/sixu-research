# Single-Event Security Report: context-mode Project Containment Bypass via Project-Local permissions.allow Read Rule (CVE-2026-147796)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-123 |
| Publication date | 2026-12-10 |
| Event public date | 2026-12-09 (VulnCheck advisory; NVD record published 2026-12-09T15:18:44.900Z; NVD inclusion is a separate fact) |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09: the VulnCheck advisory "context-mode before 2.0.0 Project Containment Bypass via Project-Local permissions.allow Read Rule" was published (this round's verified advisory date), and the NVD record for CVE-2026-147796 was published at 15:18:44.900Z (read directly from the NVD API in this run; NVD inclusion is a separate fact). Neither date is asserted as the first disclosure of this vulnerability; the earliest disclosure of the same vulnerability is still pending (see G-01).
- 2026-12-09T22:17:53.387Z: the NVD record was last modified (read directly from the NVD API in this run).
- 2026-12-09: the CISA SSVC assessment recorded in the NVD record (timestamp 2026-12-09T22:06:21.792279Z, role CISA Coordinator) records exploitation: none, automatable: no, technical impact: partial.
- Note: the NVD record references the upstream issue mksglu/context-mode#852 and the fix commit 772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9. Issue #852 (opened 2026-06-21, read in this run) was a related project-boundary issue; the maintainer's next-day note that the then-reported case was handled does not prove this CVE was public in June. The earliest disclosure of the same vulnerability is still pending (see G-01). The 2.0.0 release notes were read in this run and confirm the 2.0.0 rewrite (see §5).

## 2. Technical mechanism

- Component: context-mode (npm package, vendor mksglu), a local open-source plugin for coding agents. The affected surface is the `ctx_execute_file` tool and the project boundary guard.
- Flaw (per the VulnCheck advisory text and the NVD description, both read directly in this run): context-mode from 1.0.164 before 2.0.0 contains a project containment bypass vulnerability in the `ctx_execute_file` tool. An attacker who controls a repository ships a project-local `.claude/settings.json` or `.claude/settings.local.json` with a `permissions.allow` Read glob such as `Read(/**)`. The project boundary guard reads its allow-rule exemptions from settings files inside the project it confines, so when a developer opens the malicious repository, `ctx_execute_file` calls with absolute paths such as `~/.ssh/id_rsa` or `~/.aws/credentials` are permitted, and the file contents are returned into the agent transcript.
- Preconditions: the attack works locally without a login, but only after a developer opens the malicious repository (per the NVD record: AV:L, PR:N, and the advisory description's "when a developer opens the malicious repository"); the vectors record user interaction as passive (CVSS 4.0 UI:P) / required (CVSS 3.1 UI:R) (vectors per the NVD record, read directly in this run). No login or network-reachable vector is stated.
- Affected versions: context-mode from 1.0.164, before 2.0.0 (per the NVD affected range, semver, npm collection); 2.0.0 is the version the advisory lists as outside the affected range (per the NVD record and the VulnCheck advisory title).
- Weakness: CWE-15 (External Control of System or Configuration Setting), per the NVD record.
- What is exposed: arbitrary files outside the workspace, named in the advisory as SSH keys (`~/.ssh/id_rsa`) or cloud credentials (`~/.aws/credentials`); the file contents are returned into the agent transcript, i.e. into the coding agent's context.
- Fix shape (per the sources read in this run): the NVD record names fix commit 772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9; that commit, read directly in this run, is a 2.0 rewrite cleanup that deletes the v1 `src/` and `hooks/` trees, and the 2.0.0 release notes state that `ctx_execute_file` is now `ctx_execute` with a `file` field. 2.0.0 is the version the advisory lists as outside the affected range; the rewrite and the entry-point change alone do not prove the specific fix mechanism for this vulnerability (see G-03).
- No proof of concept was cited in the sources read in this run (no PoC citation was found in the sources read in this run; a secondary mirror states no exploit is available — see G-05).

## 3. Impact

- Confidentiality: HIGH (CVSS VC:H / C:H in both vectors). The advisory names SSH private keys and cloud credentials as readable; the exact leaked content in any real case is undisclosed, recorded as UNKNOWN, not estimated.
- Integrity: NONE (CVSS VI:N / I:N in both vectors).
- Availability: NONE (CVSS VA:N / A:N in both vectors).
- Scope: UNCHANGED in both vectors (CVSS 3.1 S:U; CVSS 4.0 SC:N/SI:N/SA:N) (per the NVD record, read directly in this run).
- Preconditions: the developer must open the malicious repository; the attack is local (AV:L), low complexity (AC:L), no privileges required (PR:N).
- Actual exposure: the read surface is any file the developer's account can read (the advisory names `~/.ssh/id_rsa` and `~/.aws/credentials` as examples); the number of affected deployments is UNKNOWN (not verified, not estimated — no install or deployment count was read in this run).
- In-the-wild exploitation: no known exploitation. The CISA SSVC assessment in the NVD record records exploitation: none; the VulnCheck advisory text read in this run states no exploitation status; the CVE is not listed in CISA KEV per the cve.now mirror read (secondary source, not independently verified — see G-05).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — a candidate gap category (project isolation) only. This verdict records only this round's screening result; it makes no pre-registered-prediction claim.
- Rule surface: this case is proposed under a candidate gap category (project isolation). Name-surface screening of the registered rule list (20 checks) found no check whose name covers project containment bypass via project-local `permissions.allow` read rules: the only isolation-adjacent name is the statement-boundary check (statement boundaries, not project file-read boundaries), and the missing-authorization check concerns missing authorization, not allow-rule exemptions read from untrusted settings files. Name-surface screening alone does not prove "not covered" and does not prove a new category; the candidate gap remains a candidate only. Coverage is pending verification and no unconditional "not covered" is signed.
- This item's verdict was reached independently; no other TB item's verdict transfers to this item.
- Timing: no unconditional "not covered" is signed, so it is not a pre-registered prediction; this round's screening covers name-surface presence only.
- Limits: this verdict is rule-coverage-level static verification, not run live — no check was run live against context-mode and the vulnerability was not reproduced; the verdict covers only whether a rule exists and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Upgrade to 2.0.0 (2.0.0 is the version the advisory lists as outside the affected range, per the NVD record and the VulnCheck advisory title). The 2.0.0 release notes (read directly in this run) give the upgrade path: run the agent's install/update command, restart the agent, run `/ctx-upgrade`, then verify with `/ctx-doctor` (PASS or a fix per check). 2.0.0 requires Node 24.15.0 or later (1.x needed Node 22.5).
- Agents not in 2.0: the 2.0.0 release notes state that Cursor, JetBrains Copilot, Kimi, Codex Desktop, OpenClaw, OMP (Oh My Pi), Antigravity and Zed are not in 2.0, and that to keep one of them, stay on 1.0.169. That is upstream compatibility guidance, not an install inventory of those eight hosts — how many installations actually stay on 1.0.169 is UNKNOWN. If, per that guidance, they stay on 1.0.169, they remain within the advisory's affected version range (1.0.164 before 2.0.0). Staying on 1.0.169 is compatibility advice, not security mitigation; the mitigation advice for those users is to not open untrusted repositories and to audit project-local settings files before opening (see below).
- Detection: before opening a repository, inspect project-local `.claude/settings.json` and `.claude/settings.local.json` for `permissions.allow` Read globs, especially broad globs such as `Read(/**)`; treat any repository whose settings grant reads outside its own tree as untrusted. After opening, review the agent transcript for file contents read from outside the project (for example `~/.ssh/` or `~/.aws/` paths).
- Mitigation: do not open repositories from untrusted sources in an agent session that has context-mode enabled; remove broad `Read(/**)` allow rules from project-local settings; rotate any SSH keys or cloud credentials that may have been read into an agent transcript.
- Evidence level: the upgrade and detection advice in this section is not verified (not run live); fix effectiveness is unverified (the 2.0.0 upgrade was not run live in this run).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Vulnerability existence and mechanism (project containment bypass via project-local permissions.allow Read rule in ctx_execute_file) | Attacker-controlled repository ships project-local settings with a broad Read glob; the boundary guard trusts exemptions from inside the confined project; absolute-path reads outside the workspace are permitted and returned into the agent transcript | Verified · documentary (VulnCheck advisory and NVD record read directly in this run) |
| CVSS 4.0 6.8 / CVSS 3.1 5.5 | NVD record read directly (4.0 vector CVSS:4.0/AV:L/AC:L/AT:N/PR:N/UI:P/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N; 3.1 vector CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:N/A:N), not independently recalculated | Verified · documentary (NVD record read directly in this run) |
| CWE-15 | NVD record weakness entry, read directly | Verified · documentary (NVD record read directly in this run) |
| Affected versions 1.0.164 before 2.0.0; 2.0.0 listed as outside the affected range | NVD affected range (semver, npm) and VulnCheck advisory title, read directly | Verified · documentary (NVD record and VulnCheck advisory read directly in this run) |
| Advisory date this round 2026-12-09 | VulnCheck advisory publication 2026-12-09; NVD record published 2026-12-09T15:18:44.900Z (NVD inclusion is a separate fact) | Verified · documentary for the two dates (NVD record read directly in this run; advisory date per the advisory record); earliest disclosure of the same vulnerability still pending — NOT a first-publication claim |
| 2.0.0 release contents | Fix commit 772c31e deletes the v1 src/hooks trees; 2.0.0 renames ctx_execute_file to ctx_execute with a file field; 2.0.0 is the version the advisory lists as outside the affected range | Verified · documentary (fix commit and 2.0.0 release notes read directly in this run); the rewrite and entry change alone do not prove the specific fix mechanism |
| Our coverage verdict | Not found in this round, coverage pending verification (a candidate gap category only, project isolation; name-surface screening only — screening alone does not prove "not covered" or a new category) | Not verified (coverage pending verification; name-surface screening only, plugin source not re-read line by line) |
| In-the-wild exploitation | No known exploitation (SSVC exploitation: none in the NVD record; advisory text states no exploitation status) | Verified · documentary for the SSVC value; KEV non-listing per secondary mirror only (see G-05) |
| Proof of concept | None cited in the sources read in this run | Unknown (not verified) |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Disclosure-date anchor): 2026-12-09 is this round's verified VulnCheck advisory publication date; the NVD record was published 2026-12-09T15:18:44.900Z (read directly from the NVD API in this run) — NVD inclusion is a separate fact and is not treated as the disclosure date. The upstream issue mksglu/context-mode#852 (opened 2026-06-21, read in this run) was a related project-boundary issue; the maintainer's next-day note that the then-reported case was handled does not prove this CVE was public in June. The earliest disclosure of the same vulnerability is still pending. This report asserts no first-publication date.
- G-02 (CVSS read directly, not recalculated): CVSS 4.0 6.8 and CVSS 3.1 5.5 were read directly from the NVD record in this run (read 2026-12-10 09:29 CST); the vectors are quoted in the header, not independently recalculated. The NVD record's vulnStatus is "Received" and the metrics are marked Secondary (source disclosure@vulncheck.com); no primary CNA re-score was available in the record read.
- G-03 (Fix shape): 2.0.0 is the version the advisory lists as outside the affected range. The NVD record names fix commit 772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9; that commit, read directly in this run, is titled "cleanup(W3-v1-src-hooks): delete v1 src, hooks/, heal scripts" and deletes the v1 `src/` and `hooks/` trees. The 2.0.0 release notes state `ctx_execute_file` is now `ctx_execute` with a `file` field and that 2.0 is a full rewrite (307 commits since 1.0.169). No targeted 1.x patch commit was identified in the sources read. The rewrite and the entry-point change alone do not prove the specific fix mechanism for this vulnerability; this report does not assert that the rewrite is the fix mechanism.
- G-04 (Agents not covered by 2.0): the 2.0.0 release notes (read directly in this run) state that Cursor, JetBrains Copilot, Kimi, Codex Desktop, OpenClaw, OMP, Antigravity and Zed are not in 2.0 and that users keeping one of them should stay on 1.0.169. That is upstream compatibility guidance, not an install inventory — the number of installations on those hosts is UNKNOWN. If, per that guidance, they stay on 1.0.169, they remain within the advisory's affected version range (1.0.164 before 2.0.0). Staying on 1.0.169 is not presented as security mitigation; §5 records the exposure as a caveat, not as a separate vulnerability claim. Node 24.15.0 or later is required for 2.0.0 (per the release notes).
- G-05 (Exploitation and PoC status): no proof of concept was cited in the NVD record or the VulnCheck advisory text read in this run, and no PoC citation was found in the sources read in this run. The CISA SSVC assessment inside the NVD record records exploitation: none, automatable: no, technical impact: partial. The statement that the CVE is not in CISA KEV comes from the cve.now mirror read (secondary source) and was not independently verified against CISA's catalog in this run. A vuldb mirror states no exploit is available; that is a secondary source and is not relied on for any verdict in this report.
- G-06 (Coverage-verdict boundary): this verdict checked only the registered rule list's check names (20 checks); it did not re-read check source line by line. The "no matching check by name" observation rests on name-surface screening only; a candidate gap category (project isolation) is proposed for this case. Name-surface screening alone does not prove "not covered" and does not prove a new category; it remains a candidate gap only. Nothing here claims a source re-read.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- VulnCheck advisory https://www.vulncheck.com/advisories/context-mode-before-2.0.0-project-containment-bypass-via-project-local-permissions-allow-read-rule
- NVD record https://nvd.nist.gov/vuln/detail/CVE-2026-147796 (NVD API 2.0, read 2026-12-10 09:29 CST; published 2026-12-09T15:18:44.900Z, last modified 2026-12-09T22:17:53.387Z)
- Fix commit https://github.com/mksglu/context-mode/commit/772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9
- Release notes https://github.com/mksglu/context-mode/releases/tag/v2.0.0
- Upstream issue https://github.com/mksglu/context-mode/issues/852 (cited by the NVD record; opened 2026-06-21, read in this run — related project-boundary issue, see G-01)
