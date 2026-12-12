# Single-Event Security Report: gptme Read-Only Exploration Subagent Manipulates the Parent Agent, with Memory-Confirmation ANSI Spoofing (GHSA-7rqj-2648-c855)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-200 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-08 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-08 (repository advisory page shows Dec 8, 2026, 5:11 PM GMT+8; seconds not taken): repository security advisory published (source: the screening record; global advisory link https://github.com/advisories/GHSA-7rqj-2648-c855 returns 404, repository version readable).
- Fix: ≥0.38.0 (source: the screening record).

## 2. Technical mechanism

- Component: gptme's read-only exploration subagent, its peer-message channel to the parent agent, memory-confirmation headers, and subagent redaction (source: the screening record).
- Defect: a read-only exploration subagent can manipulate the parent agent via the subagent peer-message channel; ANSI spoofing in memory-confirmation headers can mislead the save-scope confirmation; subagent redaction misses common secret formats (source: the screening record).
- Consequence: a read-only subagent crosses the trust boundary to affect parent-agent behaviour and the memory save scope; secrets in common formats may leak without redaction (source: the screening record).
- Not claimed: this report does not claim details beyond what the screening record states (see G-03).

## 3. Impact

- Affected deployments: gptme ≤0.37.0 (source: the screening record); deployment scale UNKNOWN (no installation-count data read in this round, not estimated).
- Consequence: parent-agent behaviour and the memory save scope can be manipulated by a read-only subagent; what has already leaked is UNKNOWN.
- Exploitation in the wild: as of 2026-12-12, no claim of in-the-wild exploitation appears in the sources read; whether exploitation has occurred is still unknown (UNKNOWN).

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**. This report screens the registered rule surface item by item: screening the 20 registered checks by name found no in-register check matching "missing trust boundary for untrusted content instructions entering the execution chain" (attribution pending verification). The check that should judge this case (missing trust boundary for untrusted content instructions entering the execution chain) is not in the registered rule list, so there is no in-register check whose introduction time can be compared — the event was first published 2026-12-08; no "before / after" comparison exists and no after-the-fact coverage is claimed.
- Nearest check, by name only (no hit claimed): `command_injection` (the command-injection check) only judges command-construction neutralisation, not the trust source of content instructions ; no field-level applicability mapping was done for this check against this event in this round, so no hit is claimed, and by-name screening does not prove that no rule applies.
- This verdict is a static coverage level check, with no live run and no check executed; it must not be described as "passed a live run". This item is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed gptme version is ≤0.37.0; check whether read-only exploration subagents are enabled (detection method unverified, no live run).
- Mitigation: until the fix lands, disable read-only exploration subagents or tighten their messaging permissions (mitigation advice unverified, no live run).
- Remediation: upgrade to ≥0.38.0 (source: the screening record); whether the fix is actually effective is unverified.
- Evidence level: the detection and remediation advice in this section is all unverified (no live run); whether any fix is actually effective is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism | GHSA advisory (read in the screening round; GHSA-7rqj-2648-c855): a read-only exploration subagent can manipulate the parent agent, memory-confirmation ANSI spoofing, and subagent redaction misses common secret formats | Verified · documentary level (GHSA advisory, read in the screening round; not re-read for this public edition) |
| Affected and fixed versions | Affected versions ≤0.37.0, fixed in ≥0.38.0 (source: the screening record) | Verified · documentary level (screening record); whether the fix is actually effective is unverified |
| Our screening conclusion this round | Against the screening record (attribution pending verification); this round's by-name screening of the 20 registered checks found no matching check; coverage pending verification | Verified (this round's by-name screening, no live run) |
| Exploitation in the wild | No claim of in-the-wild exploitation in the sources read; whether exploitation has occurred is still unknown (UNKNOWN) | Unverified |
| Proof of concept | No PoC read in this round; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation-count data read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (publication anchor): repository advisory page shows Dec 8, 2026, 5:11 PM GMT+8 (minute precision); seconds not taken (OSV does not carry this GHSA, 404; GitHub global advisory API unauthenticated 404; global advisory link returns 404, repository version readable). No claim is made about the absolute first disclosure date.
- G-02 (fixed version): fixed in ≥0.38.0 (source: the screening record); whether the fix is actually effective is unverified.
- G-03 (mechanism details unknown): specific manipulation instances and whether exploitation has already occurred are both UNKNOWN; this report does not infer them.
- G-04 (claim boundary): this report only claims the mechanism and consequences described in the GHSA advisory; it does not claim any specific victim deployment, nor that any fix is effective.
- G-05 (coverage-verdict boundary): by-name screening of the 20 registered checks; no field-level applicability mapping was done for any check and no check was executed; by-name screening is not proof that no rule applies, so the verdict is recorded only as "no matching check found in this round; coverage pending verification".
- G-06 (same-batch count discrepancy): The Injection reported 16 items; the repository verifies 14 in this batch, plus CVE-2026-149833 already recorded in an earlier screening round, totalling 15; the 16th item is unidentified (screening open item). This item is not that item.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “No matching check found in this round; coverage pending verification” means by-name screening of the registered rule list found no matching check; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- Repository security advisory page https://github.com/gptme/gptme/security/advisories/GHSA-7rqj-2648-c855 (read in the screening round; global advisory link https://github.com/advisories/GHSA-7rqj-2648-c855 returns 404; not re-read for this public edition)
- OSV record: this GHSA is not carried by OSV (404, checked this round, see OSV)
