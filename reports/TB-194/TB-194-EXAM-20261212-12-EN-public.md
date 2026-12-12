# Single-Event Security Report: AI Hulud Agent-Configuration Worm (No CVE Found in This Round)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-194 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-10 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- Night of 2026-12-07: the operator spread in volume; 345 repositories were hit within 44 minutes (source: AIR original report, read directly in this round's verification).
- 2026-12-10: AIR Research Lab published its report (Shay Lempert, Ariel Shadkhan), naming AI Hulud a live campaign (source: The Injection item read directly, 2026-12-10).
- First-compromise time: how the operator obtained the first hijacked accounts before the night of 2026-12-07 is UNKNOWN (no first-intrusion detail read).
- Spread status: still spreading at report time (2026-12-10) (source: the screening record); whether it was still spreading on 2026-12-12 is UNKNOWN (not re-checked in this round).

## 2. Technical mechanism

- Attack surface: agent configuration files execute automatically when a folder is opened. The operator used stolen GitHub tokens to commit agent configuration files into repositories the victims already owned, disguising each commit with the repository's previous commit message and date (source: The Injection item read directly).
- Trigger surface (source: AIR original report / screening record): project-level configuration files of several agents and editors (session-start hooks, persistent rules, folder-open tasks, and similar) execute the loader automatically when a user opens the folder; tools with planted files seen are listed in Section 3. Exact configuration paths and trigger spellings are not spelled out in this report.
- Loader: a planted script file (far larger than ordinary configuration; source: screening record); it downloads a runtime and runs an encrypted payload (source: The Injection item read directly). Delivery details are not spelled out in this report.
- Stolen material: GitHub tokens, AWS / Azure / GCP, Vault and Kubernetes secrets, npm / Docker logins, SSH keys, browser logins, crypto wallets, and Claude Code files (source: screening record); The Injection item read directly records GitHub tokens, cloud and registry credentials, SSH keys, browser logins, and Claude Code files.
- Exfiltration channel: an operator-controlled server (domain not spelled out in this report; source: screening record).
- Spread amplifier: a planted workflow step passes workflow secrets to the same code (source: The Injection item read directly; the step name is not spelled out in this report).
- Anti-revocation mechanism: the loader contains an anti-revocation destructive mechanism; handling in the wrong order can trigger destructive processing (source: The Injection item read directly, citing earlier reports; trigger and destruction details are not spelled out in this report).
- Relation to Shai-Hulud: AI Hulud reuses the Shai-Hulud family's public code but targets AI coding agents rather than package installs; AIR describes it as its own build with its own server and delivery chain (source: The Injection item read directly). Shai-Hulud spread through trojanized npm package versions that ran during install; AI Hulud commits agent configuration files into repositories the victim already owns, so an agent session triggers it.
- Not claimed: this report does not claim the contents of the loader's encrypted bundle, execution surfaces beyond the trigger surface described, or a list of specific victims (see G-03).

## 3. Impact

- Scale figures (source and uncertainty): about 385 repositories carrying planted files and about 50 hijacked accounts (source: AIR original report, read directly in this round's verification; "about" is AIR's own wording, the counting method was not disclosed, as of report time); the original report separately states over 400 repositories reached — listed separately from the 385, not the same cumulative count, not merged, and no victim-developer repository count is derived. 345 repositories were hit within 44 minutes on the night of 2026-12-07 (source: AIR original report, read directly in this round's verification). About half of the affected accounts look like those of ordinary developers (AIR's judgement, not independently verified).
- Affected tools: Claude Code, Gemini CLI, Cursor, VS Code (planted files seen); Windsurf, Aider, GitHub Copilot instructions, and opencode are named in the loader's code but no planted files have been seen for them (source: The Injection item read directly).
- Upstream projects: some affected repositories are personal forks of known projects (for example claw-code and claude-video); the planted files sit in the hijacked account's fork, and the original projects are not affected (source: as above).
- Confidentiality: stolen credential types are listed in Section 2; exfiltration goes to an operator-controlled server; the actual volume exfiltrated is UNKNOWN.
- Integrity: the loader contains an anti-revocation destructive mechanism (details not spelled out); impacts beyond that mechanism were not disclosed; recorded as UNKNOWN.
- Availability: impacts beyond the mechanism above were not disclosed; recorded as UNKNOWN.
- In-the-wild status: still spreading at report time (2026-12-10); current spread status UNKNOWN (not re-checked); no CVE number found in this round; no vendor advisory found in this round (source: the screening record). The behaviour described by the authors, actual victim scale, current spread status, and remediation effectiveness are recorded separately and not inferred from one another.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**. This report screens the registered rule surface item by item: screening the 20 registered checks by name found no in-register check matching "agent-configuration auto-execution without verification" (attribution pending verification). The check that should judge this case (agent-configuration auto-execution without verification) is not in the registered rule list, so there is no in-register check whose introduction time can be compared — the event was first published 2026-12-10; no "before / after" comparison exists and no after-the-fact coverage is claimed.
- No matching check was found in the registered rule list: a full-text search of the 20 registered checks for agent-configuration auto-execution keywords returned zero hits (source: the screening record); the nearest existing gap covers Git-configuration program-execution surfaces, not agent-configuration auto-execution, and must not absorb it.
- No matching check found in this round; introduction time not verified; the AIR report was published on 2026-12-10, with concentrated spread on the night of 2026-12-07. No "check predates event" ordering can be claimed.
- This verdict is a static coverage level verification, with no live run and no check executed; it must not be described as "passed a live run". This item is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check repositories for agent configuration files of unknown origin, planted scripts of anomalous size, and workflow steps of unknown origin; check machines for anomalous runtime directories (source: AIR's advice via The Injection item read directly; detection method not validated, no live run).
- Remediation: isolate and check the machine first, then handle credentials (order matters — the loader contains an anti-revocation destructive mechanism); once the machine is confirmed clean, rotate personal access tokens, OAuth grants, SSH and deploy keys, and repository secrets from a clean device; remove the planted files last (source: as above; AIR's advice as reported, not validated, no live run).
- Pre-open check: before opening a folder in any editor or agent, verify configuration provenance and check for configuration files and planted scripts of unknown origin (source: as above).
- Evidence level: all detection and remediation advice in this section is not validated (no live run; whether AIR's advice is effective in practice is not validated).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and spread mechanism | Agent configuration files execute automatically when a folder is opened; the loader steals credentials and exfiltrates them (source: The Injection item read directly, citing the AIR report) | Validated · documentary level (The Injection item read directly) |
| Scale figures (about 385 repositories carrying planted files / about 50 accounts; over 400 repositories reached stated separately, not the same cumulative count) | AIR's "about" figures; counting method not disclosed; as of report time (source: AIR original report, read directly in this round's verification) | Validated · documentary level (AIR original report read in this round's verification); counting method not disclosed |
| Concentrated spread (345 repositories / 44 minutes, night of 2026-12-07) | As stated in the AIR original report (read directly in this round's verification) | Validated · documentary level (AIR original report read in this round's verification) |
| Trigger surface and loader | Project-level configuration files of several agents/editors execute the loader automatically when a folder is opened; the loader downloads a runtime and runs an encrypted payload (exact paths and spellings not spelled out) | Validated · documentary level (AIR original report / The Injection item read directly + screening record) |
| Stolen material and exfiltration channel | GitHub tokens, cloud secrets, SSH keys, browser logins, crypto wallets, Claude Code files, and others; exfiltration to an operator-controlled server | Validated · documentary level (The Injection item read directly + screening record) |
| Anti-revocation mechanism | The loader contains an anti-revocation destructive mechanism; handling in the wrong order can trigger destructive processing (details not spelled out; source: The Injection item read directly, citing earlier reports) | Validated · documentary level (item read directly, citing earlier reports) |
| This round's screening conclusion | No matching check found in this round; coverage pending verification; full-text search of the 20 registered checks for agent-configuration auto-execution keywords returned zero hits (screening record) | Validated (screening verification, no live run) |
| Still spreading | Still spreading at report time (2026-12-10); whether it was still spreading on 2026-12-12 was not re-checked | Not validated (2026-12-12 status UNKNOWN) |
| No CVE found in this round / no vendor advisory found in this round | No CVE number found in this round; no vendor advisory found in this round (source: the screening record) | Not validated · not found in search (exam item; not marked as verified non-existence) |
| Actual exfiltrated volume / victim list | Not read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (AIR report original): the AIR Research Lab original report was read directly in this round's verification (2026-12-12); drafting relied on The Injection item's summary, and where wording conflicts with the original, the original governs (345 / 44 minutes; 385 and over-400 listed separately).
- G-02 (source of the 345 / 44-minute figures): the 345-repository and 44-minute figures appear in the AIR original report (read directly in this round's verification) and are cited from the original; The Injection item relied on at drafting did not show them, and the attribution has been corrected to the original.
- G-03 (mechanism and scale details unknown): the contents of the loader's encrypted bundle, execution surfaces beyond the trigger surface described, a list of specific victims, the actual exfiltrated volume, and whether the worm was still spreading on 2026-12-12 are all UNKNOWN; this report makes no inference.
- G-04 (uncertainty of the scale figures): 385 / 50 are AIR's "about" figures with the counting method undisclosed; the 385 repositories carrying planted files and the separately stated over-400 repositories reached are not the same cumulative count, and no victim-developer repository count is derived; about half of the affected accounts look like ordinary developers (AIR's judgement, not independently verified).
- G-05 (claim boundary): this report claims only the mechanism and scale described consistently by The Injection item and the screening record; it does not claim specific victim deployments, impacts beyond the stolen material already described, or that AIR's advice is effective in practice; the behaviour described by the authors, actual victim scale, current spread status, and remediation effectiveness are recorded separately.
- G-06 (coverage-verdict boundary): the zero-hit full-text search of the 20 registered checks is taken from the screening record (not re-run in this round); the verdict rests on name-based screening, with no field-level applicability mapping for any check and no check executed; name-based screening is not proof that "no rule applies". The verdict is recorded only as "no matching check found in this round; coverage pending verification", with the gap attribution pending verification.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “No matching check found in this round; coverage pending verification” means by-name screening of the registered rule list found no matching check; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- The Injection item https://theinjection.dev/items/air-ai-hulud-agent-config-worm/ (read directly in this round, fetched 2026-12-12 01:10 UTC; credited to AIR Research Lab, Shay Lempert / Ariel Shadkhan, 2026-12-10)
- AIR Research Lab original report https://www.air.security/blog-posts/ai-hulud (read directly in this round's verification, 2026-12-12)
- i10x.ai report on the same subject (noted in the screening record; not read in this round)
