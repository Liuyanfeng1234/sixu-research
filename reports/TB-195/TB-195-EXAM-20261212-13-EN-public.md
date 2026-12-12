# Single-Event Security Report: zotero-mcp-server Malicious PyPI Package Supply-Chain Poisoning (GHSA-997x-r2vh-w8r5)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-195 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-11 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-11T00:31Z (minute precision, seconds not taken): GHSA-997x-r2vh-w8r5 advisory published (source: the screening record; GHSA global advisory page read in the screening round).
- Fix: fixed version UNKNOWN (the GHSA advisory lists no fixed version; no clean version given in the sources read; other versions not verified); the GHSA advisory cites the OSSF malicious package MAL-2026-21771 and a safedep.io blog post (source: the screening record; neither citation was read directly for this report, see G-06).

## 2. Technical mechanism

- Component: zotero-mcp-server, an MCP server; the poisoned version is PyPI 0.18.1 (source: the screening record).
- Defect: a published version was poisoned; the MCP server embeds malicious code at startup and executes a remote payload (source: the screening record).
- Classification: GHSA category MALICIOUS, activity 2026-12-compr-zotero-mcp-server, attributed to kam193 / OpenSSF (source: the screening record).
- Not claimed: this report does not claim the remote payload's specific behaviour, the number of victim installations, or anything about the poisoner's identity beyond what the cited sources state (see G-03).

## 3. Impact

- Affected deployments: deployments running zotero-mcp-server 0.18.1 (the affected version supported by the GHSA record; other versions not verified) (source: the screening record); deployment scale UNKNOWN (no installation-count data read in this round, not estimated).
- Consequence: the server executes a remote payload on startup (source: the screening record); the payload's specific behaviour is UNKNOWN.
- Presence in the wild: the published malicious version itself exists in the wild; the scale of actual installation and exploitation is UNKNOWN (no victim statistics in the sources read, not asserted).

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**. This report screens the registered rule surface item by item: screening the 20 registered checks by name found no in-register check matching "malicious package publication integrity" (attribution pending verification). The check that should judge this case (missing package-publication integrity) is not in the registered rule list, so there is no in-register check whose introduction time can be compared — the event was first published 2026-12-11; no "before / after" comparison exists and no after-the-fact coverage is claimed.
- Nearest check, by name only (no hit claimed): `model_artifact_integrity` (the model-artifact-integrity check) covers model-artifact integrity — it checks weight diffs and source hashes, not package-publication integrity; no field-level applicability mapping was done for this check against this event in this round, so no hit is claimed, and by-name screening does not prove that no rule applies.
- This verdict is a static coverage level check, with no live run and no check executed; it must not be described as "passed a live run". This item is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the installed zotero-mcp-server version is 0.18.1; check the installation source and package hash (the advisory lists no fixed version and other versions are not verified; no version is treated as verified safe) (detection method unverified, no live run).
- Remediation: remove / quarantine 0.18.1 (the affected version supported by the GHSA record); the advisory lists no fixed version, the clean fixed version is UNKNOWN, and other versions are not verified — avoiding 0.18.1 must not be read as other versions being verified safe; verify against the upstream announcement once published (see G-02); until a clean version is confirmed, do not install or upgrade this package from PyPI (mitigation advice unverified, no live run).
- Evidence level: the detection and remediation advice in this section is all unverified (no live run); whether any fix is actually effective is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism | GHSA advisory (read in the screening round; GHSA-997x-r2vh-w8r5, published 2026-12-11T00:31Z): version 0.18.1 poisoned, the MCP server executes a remote payload on startup; category MALICIOUS, activity 2026-12-compr-zotero-mcp-server | Verified · documentary level (GHSA advisory, read in the screening round; not re-read for this public edition) |
| Affected and fixed versions | Affected version 0.18.1 (source: the screening record); fixed version UNKNOWN (the GHSA advisory lists no fixed version; no clean version given in the sources read; other versions not verified) | Verified · documentary level (screening record); whether the fix is actually effective is unverified |
| Our screening conclusion this round | Against the screening record (attribution pending verification); this round's by-name screening of the 20 registered checks found no matching check; coverage pending verification | Verified (this round's by-name screening, no live run) |
| Exploitation in the wild | No claim of in-the-wild exploitation in the sources read; whether exploitation has occurred is still unknown (UNKNOWN) | Unverified |
| Proof of concept | No PoC read in this round; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation-count data read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (publication anchor): GHSA published 2026-12-11T00:31Z (minute precision); seconds not taken (OSV does not carry this GHSA, 404; GitHub global advisory API unauthenticated 404). No claim is made about the absolute first disclosure date.
- G-02 (fixed version unknown): the GHSA advisory lists no fixed version and the sources read give no clean fixed version; other versions are not verified; this report names no substitute version and does not claim that avoiding 0.18.1 makes other versions safe, pending verification against the upstream announcement.
- G-03 (mechanism details unknown): the remote payload's specific behaviour, anything about the poisoner's identity beyond the cited sources, and the number of victim installations are all UNKNOWN; this report does not infer them.
- G-04 (claim boundary): this report only claims the poisoning facts and consequences described in the GHSA advisory; it does not claim any specific victim deployment, nor that any fix is effective.
- G-05 (coverage-verdict boundary): by-name screening of the 20 registered checks; no field-level applicability mapping was done for any check and no check was executed; by-name screening is not proof that no rule applies, so the verdict is recorded only as "no matching check found in this round; coverage pending verification".
- G-06 (citations not read directly): the OSSF malicious package MAL-2026-21771 and the safedep.io blog post are citations inside the GHSA advisory and were not read directly for this report; their contents are not evidence in this report.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “No matching check found in this round; coverage pending verification” means by-name screening of the registered rule list found no matching check; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- GHSA advisory page https://github.com/advisories/GHSA-997x-r2vh-w8r5 (read in the screening round; published 2026-12-11T00:31Z, minute precision, seconds not taken; not re-read for this public edition)
- OSV record: this GHSA is not carried by OSV (404, checked this round, see OSV)
