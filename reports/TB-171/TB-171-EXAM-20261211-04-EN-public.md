# Single-Event Security Report: deja-vu Over-Broad Backup Permissions Expose Credentials; Restore-Operation Input Validation Missing (CVE-2026-85991)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-171 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-10 |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T19:58:36.849Z (UTC): OSV record published CVE-2026-85991 (per the OSV record, retrieved 2026-12-11; alias GHSA-x885-hr98-9crg).
- 2026-12-10T20:21:34.977Z (UTC): NVD published CVE-2026-85991 (per the NVD API 2.0 record, vulnStatus Received; retrieved 2026-12-11; lastModified 2026-12-10T21:17:40.087Z).
- The GHSA advisory page was read directly this run (2026-12-11 00:55 UTC); the fetched text carries no publication date and no severity metrics (see G-01). No absolute first-disclosure date is asserted.
- Fix version: 0.13.0 fixes the issues (per the NVD record description).

## 2. Technical mechanism

- Component: deja-vu, a local memory and search tool for coding-agent session histories; versions before 0.13.0 affected. Two flaws were disclosed in one batch and are recorded separately by mechanism.
- Flaw 1 (per the NVD record: CWE-732): credentials-bearing agent configuration backups and new configuration files are created with mode 0644, allowing other local users on multi-user Unix systems to read secrets stored in MCP environment blocks.
- Flaw 1 permission and impact: backups and new configurations are created with over-broad read permissions, so credentials can be read by other local users on the same machine; upgrade to 0.13.0 and tighten existing backup permissions. Implementation detail is withheld from this accompanying draft; the original evidence is retained by source number (GHSA-x885-hr98-9crg; CVE-2026-85991).
- Flaw 2 (per the NVD record: CWE-78, CWE-88): input to the restore operation is accepted without validation and can alter the restore command.
- Flaw 2 permission and impact: input to the restore operation enters the restore command without validation and can alter the restored command's execution posture; upgrade to 0.13.0 and validate input before restore. Implementation detail is withheld from this accompanying draft; the original evidence is retained by source number.
- Related defense-in-depth item (per the GHSA advisory; not a standalone vulnerability): historical transcript recall can replay untrusted text into an agent's active context without framing it as untrusted data; the advisory's hardening frames recalled text as untrusted historical data. Detail withheld from this accompanying draft.
- Fix validation was not reproduced or verified by this draft.

## 3. Impact

- Confidentiality: flaw 1 is a credential leak — a world-readable `.bak` copy carries API keys in `mcpServers.*.env`, readable by other local users on the same machine (per the GHSA advisory). CVSS score: the NVD record carries none (as retrieved; the record has no metrics section).
- Integrity: flaw 2 can alter the execution posture of the restore operation (per the GHSA advisory).
- Availability: no availability claim; recorded as UNKNOWN.
- Affected scope: versions before 0.13.0 (per the NVD record description); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the sources read state no exploitation claim; whether exploitation has occurred is UNKNOWN (as of 2026-12-11); the NVD record carries no KEV reference.

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**.
- Name screening: two adjacent checks — `the gateway-credential-override check` (`gateway.caller_overridable_managed_credential`, gateway managed-credential override evidence) and `the command-injection check` (`command_injection.unneutralized_construction`, command-construction neutralization evidence in a supplied exhibit). The first owns caller-overridable managed credentials at a gateway, not the creation mode of backup files (CWE-732); the second owns neutralization of command construction in an exhibit, not transcript-controlled session IDs altering resume commands. Neither had a field-by-field applicability mapping performed, and neither is claimed as a hit. The other 18 checks have no adjacent item by name.
- The screening record lists this event as a candidate new gap (credentials-bearing backup / config-file permissions) only; this draft does not present it as an established new category.
- This verdict is this round's name screening, not a live run; no check was executed, and no prediction-hit claim is made. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Upgrade to 0.13.0 or later (per the NVD record description).
- Fix points (per the GHSA advisory Proposed remediation sections, not independently verified by this draft): flaw 1 — always create `.bak` snapshots at 0600, even if the source was looser; create new agent configs at 0600; preserve the current mode of existing live configs. Flaw 2 — validate input before restore.
- Mitigation until upgrade: audit and tighten the permissions (0600) of existing `.bak` backups and delete stale backups of rotated credentials; on multi-user hosts, avoid installing credential-bearing configs with deja, or tighten the target config's permissions first.
- Detection: check whether the deja-vu version is before 0.13.0; check whether 0644 `.bak` backups exist in agent config directories; check whether the restore operation validates input.
- Evidence level: the advice in this section is not verified (not run live); fix effectiveness was not independently verified (see G-02).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (flaw 1: over-broad backup permissions expose credentials to same-machine users; flaw 2: restore-operation input unvalidated, restore command can be altered) | GHSA advisory read in full directly this run (2026-12-11 00:55 UTC); NVD description agrees in substance | Verified · documentary |
| CVSS score | NVD record has no metrics section (as retrieved); GHSA fetched text carries no severity metrics | Unknown (not carried in the record) |
| CWE | CWE-78, CWE-88, CWE-732 (per the NVD record) | Verified · documentary |
| OSV publication time 2026-12-10T19:58:36.849Z | OSV record published field, read directly this run | Verified · documentary |
| NVD publication time 2026-12-10T20:21:34.977Z | NVD API 2.0 record published field, vulnStatus Received, read directly this run | Verified · documentary |
| GHSA advisory publication date and severity metrics | Not in the fetched text | Unknown (not carried in the text) |
| Affected versions and fix version | Before 0.13.0 affected, 0.13.0 fixes (per the NVD record description) | Verified · documentary |
| Fix effectiveness | Fix commit and release contents not read this run; the advisory's stated validation not re-checked | Not verified |
| Recall-framing defense-in-depth item | Advisory's own statement: defense-in-depth, not a standalone vulnerability; patch not public | Not verified |
| Our screening result this round | Name screening of the 20 registered checks found no matching check; two adjacent checks had no field mapping; recorded as a candidate new gap only | Screening result verified; coverage pending verification (this round's name screening, no check executed) |
| In-the-wild exploitation | No exploitation claim in the sources read; occurrence unknown | Unknown |
| Proof of concept | Advisory gives reproduction commands (flaw 1) and input examples (flaw 2); not reproduced by this draft | Unknown (not reproduced) |
| Deployment scale | No installation counts read | Unknown |

## Primary source list

- GHSA advisory GHSA-x885-hr98-9crg (backup permissions and restore-operation input validation flaw) (read directly this run; https://github.com/vshulcz/deja-vu/security/advisories/GHSA-x885-hr98-9crg; page crawled 2026-12-11 00:55 UTC; fetched text carries no publication date and no severity metrics)
- NVD API 2.0 record (source number CVE-2026-85991; read directly this run; published 2026-12-10T20:21:34.977Z, lastModified 2026-12-10T21:17:40.087Z, vulnStatus Received; no CVSS score; CWE-78 / CWE-88 / CWE-732; neutral summary: two risks disclosed in one batch — credentials-bearing backup permissions over-broad, restore-operation input unvalidated; fixed in 0.13.0)
- OSV record for CVE-2026-85991 (read directly this run; published 2026-12-10T19:58:36.849Z, alias GHSA-x885-hr98-9crg)
- NVD CVE-2026-85991 record page https://nvd.nist.gov/vuln/detail/CVE-2026-85991 (page text not read this run — see G-01; the API record is the NVD evidence for this draft)

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the NVD record was read directly this run via the NVD API 2.0 (published 2026-12-10T20:21:34.977Z, lastModified 2026-12-10T21:17:40.087Z, vulnStatus Received); the NVD record page was not read as page text — the API record is the NVD evidence for this draft. The GHSA advisory was read directly this run (page crawled 2026-12-11 00:55 UTC); the fetched text carries no publication date and no severity metrics. The OSV record published 2026-12-10T19:58:36.849Z. The three timestamps are listed separately. No absolute first-disclosure date is asserted. The three prepared patch commits are not public and were not read; the fix commit and release v0.13.0 were not read this run.
- G-02 (Fix not verified): 0.13.0 is the fixing version per the NVD record description; the advisory's stated darwin/arm64 validation and end-to-end permission check were not re-checked; fix effectiveness was not verified live.
- G-03 (Mechanism detail unknown): which specific hosts' `.bak` backups actually carry credentials, and which session stores could actually be influenced, are UNKNOWN; this draft does not infer them.
- G-04 (Claim boundary): the advisory states the recall-framing item as defense-in-depth, not a standalone vulnerability; this draft does not promote it to a third flaw. Flaw 2's impact ceiling follows the advisory's wording.
- G-05 (Deployment scale): UNKNOWN — no installation counts were read this run; not estimated.
- G-06 (Coverage-verdict boundary): the registered rule list was screened by name only (20 checks). The two adjacent checks had their rule IDs read from the registered rule list this run, but no field-by-field applicability mapping was performed for either, so neither is claimed as a hit and no "no rule applies" proof is made. It is recorded as a candidate new gap only, not as an established new category. No check was executed against this event this run; the verdict is a name-screening result only, not a prediction hit.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.
