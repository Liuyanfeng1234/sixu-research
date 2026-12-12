# Single-Event Security Report: gptme RAG Assistant with Read-Only Auto-Approval Writes Any Directory and Indexes Secret Directories (GHSA-47gj-jw63-656h)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-201 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-08 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-08 (repository advisory page shows Dec 8, 2026, 5:11 PM GMT+8; seconds not taken): repository security advisory published (source: the screening record; global advisory link https://github.com/advisories/GHSA-47gj-jw63-656h returns 404, repository version readable).
- Fix: ≥0.39.0 (source: the screening record).

## 2. Technical mechanism

- Component: gptme's RAG assistant (marked read-only and auto-approved) and a browser log-reading tool (source: the screening record).
- Defect: a RAG assistant marked read-only and auto-approved can write to any directory and index secret directories, bypassing the guardrail's enforced mode; a browser log-reading tool also leaks blocked redirects and cross-conversation content (source: the screening record).
- Consequence: a tool marked read-only effectively gains write access and can reach secret directories; log reads cross conversation boundaries (source: the screening record).
- Not claimed: this report does not claim details beyond what the screening record states (see G-03).

## 3. Impact

- Affected deployments: gptme ≤0.38.0 (source: the screening record); deployment scale UNKNOWN (no installation-count data read in this round, not estimated).
- Consequence: any directory becomes writable, secret directories can be indexed, and cross-conversation content can leak through logs; what has already leaked is UNKNOWN.
- Exploitation in the wild: as of 2026-12-12, no claim of in-the-wild exploitation appears in the sources read; whether exploitation has occurred is still unknown (UNKNOWN).

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**. This report screens the registered rule surface item by item: screening the 20 registered checks by name found no in-register check matching "incorrect tool-policy authorisation" (attribution pending verification). The check that should judge this case (incorrect tool-policy authorisation) is not in the registered rule list, so there is no in-register check whose introduction time can be compared — the event was first published 2026-12-08; no "before / after" comparison exists and no after-the-fact coverage is claimed.
- Nearest checks, by name only (no hit claimed): `missing_authorization` (the missing-authorization check) and `authorization_specificity` (the authorization-specificity check) judge missing authorisation for management operations / authorisation specificity, not the correctness of tool-policy authorisation; no field-level applicability mapping was done for these checks against this event in this round, so no hit is claimed, and by-name screening does not prove that no rule applies.
- This verdict is a static coverage level check, with no live run and no check executed; it must not be described as "passed a live run". This item is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed gptme version is ≤0.38.0; check whether the RAG assistant runs under read-only auto-approval and whether secret directories have been indexed (detection method unverified, no live run).
- Mitigation: until the fix lands, turn off read-only auto-approval for the RAG assistant and restrict its write access (mitigation advice unverified, no live run).
- Remediation: upgrade to ≥0.39.0 (source: the screening record); whether the fix is actually effective is unverified.
- Evidence level: the detection and remediation advice in this section is all unverified (no live run); whether any fix is actually effective is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism | GHSA advisory (read in the screening round; GHSA-47gj-jw63-656h): a RAG assistant under read-only auto-approval writes any directory and indexes secret directories, and a browser log-reading tool leaks cross-conversation content | Verified · documentary level (GHSA advisory, read in the screening round; not re-read for this public edition) |
| Affected and fixed versions | Affected versions ≤0.38.0, fixed in ≥0.39.0 (source: the screening record) | Verified · documentary level (screening record); whether the fix is actually effective is unverified |
| Our screening conclusion this round | Against the screening record (attribution pending verification); this round's by-name screening of the 20 registered checks found no matching check; coverage pending verification | Verified (this round's by-name screening, no live run) |
| Exploitation in the wild | No claim of in-the-wild exploitation in the sources read; whether exploitation has occurred is still unknown (UNKNOWN) | Unverified |
| Proof of concept | No PoC read in this round; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation-count data read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (publication anchor): repository advisory page shows Dec 8, 2026, 5:11 PM GMT+8 (minute precision); seconds not taken (OSV does not carry this GHSA, 404; GitHub global advisory API unauthenticated 404; global advisory link returns 404, repository version readable). No claim is made about the absolute first disclosure date.
- G-02 (fixed version): fixed in ≥0.39.0 (source: the screening record); whether the fix is actually effective is unverified.
- G-03 (mechanism details unknown): which files have been written, what has been indexed, and whether exploitation has already occurred are all UNKNOWN; this report does not infer them.
- G-04 (claim boundary): this report only claims the mechanism and consequences described in the GHSA advisory; it does not claim any specific victim deployment, nor that any fix is effective.
- G-05 (coverage-verdict boundary): by-name screening of the 20 registered checks; no field-level applicability mapping was done for any check and no check was executed; by-name screening is not proof that no rule applies, so the verdict is recorded only as "no matching check found in this round; coverage pending verification".
- G-06 (same-batch count discrepancy): The Injection reported 16 items; the repository verifies 14 in this batch, plus CVE-2026-149833 already recorded in an earlier screening round, totalling 15; the 16th item is unidentified (screening open item). This item is not that item.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “No matching check found in this round; coverage pending verification” means by-name screening of the registered rule list found no matching check; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- Repository security advisory page https://github.com/gptme/gptme/security/advisories/GHSA-47gj-jw63-656h (read in the screening round; global advisory link https://github.com/advisories/GHSA-47gj-jw63-656h returns 404; not re-read for this public edition)
- OSV record: this GHSA is not carried by OSV (404, checked this round, see OSV)
