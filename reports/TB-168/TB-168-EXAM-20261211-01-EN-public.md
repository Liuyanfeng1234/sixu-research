# Single-Event Security Report: Gortex File Read Boundary Flaw (CVE-2026-87003)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-168 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-10 |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T17:16:40.965Z (UTC): OSV record published CVE-2026-87003 (per the OSV record, retrieved 2026-12-11; alias GHSA-6vhf-4wcm-2r83).
- 2026-12-10T19:22:04.367Z (UTC): NVD published CVE-2026-87003 (per the NVD API 2.0 record, vulnStatus Received; retrieved 2026-12-11).
- The GHSA advisory page was read directly this run (2026-12-11 00:55 UTC); the fetched text carries no publication date and no severity metrics (see G-01). No absolute first-disclosure date is asserted.
- Fix version: 0.63.0 fixes the issue (per the NVD record description).

## 2. Technical mechanism

- Component: the Gortex code-intelligence engine (zzet/gortex), versions before 0.63.0.
- Flaw (per the NVD record: CWE-59, CWE-200): the repository read boundary is missing — the read path can return content from outside the repository boundary.
- Scope note: the affected boundary is the read path only — the read boundary is the repository boundary, and content outside the repository boundary must not be returned through the read path. It is distinct from the earlier write-path flaw (CVE-2026-62964); the write-path fix did not touch this read path. Implementation detail and the reproduction section are withheld from this accompanying draft; the original evidence is retained by source number (GHSA-6vhf-4wcm-2r83; CVE-2026-87003). This draft did not reproduce the flaw and includes no reproducible operation steps. Fixed in 0.63.0; upgrade and remediation advice are in §5.

## 3. Impact

- Confidentiality: CVSS 3.1 5.5 (per the NVD record; score not independently recomputed), vector C:H. Any file readable by the daemon's OS user can be returned verbatim, including SSH keys, cloud credential files, and sibling repositories in a multi-repository daemon (per the GHSA advisory Impact section).
- Integrity: vector I:N (per the NVD record; score not independently recomputed); a pure read-path flaw, nothing is written (per the GHSA advisory).
- Availability: vector A:N (per the NVD record; score not independently recomputed); no availability claim.
- Affected scope: versions before 0.63.0 (per the NVD record description); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the sources read state no exploitation claim; whether exploitation has occurred is UNKNOWN (as of 2026-12-11); the NVD record carries no KEV reference.

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**.
- Name screening: the only adjacent check is `the path-validation-pinning check` (`filesystem.path_validation_without_pinning`, validation-to-use object consistency for a filesystem path) — its object is pinning a validated filesystem path to use, not confinement at the affected file read boundary; no field-by-field applicability mapping was performed, and it is not claimed as a hit. The other 19 checks have no adjacent item by name.
- The screening record lists this event as a candidate new gap (affected file read boundary) only; this draft does not present it as an established new category.
- This verdict is this round's name screening, not a live run; no check was executed, and no prediction-hit claim is made. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Upgrade to 0.63.0 or later (per the NVD record description, 0.63.0 fixes the issue).
- Walk-time: admit only file entries inside the read boundary, confirming the read target is within the repository boundary before admission (per the GHSA advisory Remediation section).
- Read-time (defense in depth): apply the same real-path boundary containment check already used by the other read paths, confirming the read target is within the repository boundary (per the GHSA advisory Remediation section).
- Detection: check whether the version is before 0.63.0; check the deployment logs to confirm the read path returned nothing from outside the repository boundary; re-check after upgrading to 0.63.0.
- Evidence level: the advice in this section is not verified (not run live); fix effectiveness was not independently verified (see G-02).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (read boundary missing: content outside the repository boundary can be returned through the read path) | GHSA advisory read in full directly this run (2026-12-11 00:55 UTC); NVD description agrees in substance | Verified · documentary |
| CVSS 3.1 5.5 MEDIUM | Vector CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:N/A:N (per the NVD record; score not independently recomputed) | Verified · documentary |
| CWE | CWE-59, CWE-200 (per the NVD record) | Verified · documentary |
| OSV publication time 2026-12-10T17:16:40.965Z | OSV record published field, read directly this run | Verified · documentary |
| NVD publication time 2026-12-10T19:22:04.367Z | NVD API 2.0 record published field, vulnStatus Received, read directly this run | Verified · documentary |
| GHSA advisory publication date and severity metrics | Not in the fetched text | Unknown (not carried in the text) |
| Affected versions and fix version | Before 0.63.0 affected, 0.63.0 fixes (per the NVD record description) | Verified · documentary |
| Fix effectiveness | Fix commit and release contents not read this run | Not verified |
| Our screening result this round | Name screening of the 20 registered checks found no matching check; the adjacent check had no field mapping; recorded as a candidate new gap only | Screening result verified; coverage pending verification (this round's name screening, no check executed) |
| In-the-wild exploitation | No exploitation claim in the sources read; occurrence unknown | Unknown |
| Proof of concept | Advisory PoC is a static trace; dynamic verification blocked by the reporter's sandbox toolchain gap; not reproduced by this draft | Unknown (not reproduced) |
| Deployment scale | No installation counts read | Unknown |

## Primary source list

- GHSA advisory GHSA-6vhf-4wcm-2r83 (repository file read boundary flaw) (read directly this run; https://github.com/zzet/gortex/security/advisories/GHSA-6vhf-4wcm-2r83; page crawled 2026-12-11 00:55 UTC; fetched text carries no publication date and no severity metrics)
- NVD API 2.0 record for CVE-2026-87003 (read directly this run; published 2026-12-10T19:22:04.367Z, lastModified 2026-12-10T19:22:04.367Z, vulnStatus Received; CVSS 3.1 5.5 MEDIUM, CWE-59 / CWE-200)
- OSV record for CVE-2026-87003 (read directly this run; published 2026-12-10T17:16:40.965Z, alias GHSA-6vhf-4wcm-2r83)
- NVD CVE-2026-87003 record page https://nvd.nist.gov/vuln/detail/CVE-2026-87003 (page text not read this run — see G-01; the API record is the NVD evidence for this draft)

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the NVD record was read directly this run via the NVD API 2.0 (published 2026-12-10T19:22:04.367Z, lastModified the same value, vulnStatus Received); the NVD record page was not read as page text — the API record is the NVD evidence for this draft. The GHSA advisory was read directly this run (page crawled 2026-12-11 00:55 UTC); the fetched text carries no publication date and no severity metrics. The OSV record published 2026-12-10T17:16:40.965Z. The three timestamps are listed separately. No absolute first-disclosure date is asserted. GHSA-w42c-h7hr-f67p (the write-path predecessor) and CVE-2026-62964, both referenced by the advisory, were not read this run.
- G-02 (Fix not verified): 0.63.0 is the fixing version per the NVD record description; the fix commit listed in the NVD record references and the release contents were not read this run; fix effectiveness was not verified live.
- G-03 (Mechanism detail unknown): which specific deployments have indexed repositories containing out-of-repo symlinks, and which file contents could actually be read, are UNKNOWN; this draft does not infer them.
- G-04 (Claim boundary): the advisory claims only the missing read boundary; this draft claims no specific deployment exploited and no specific file read.
- G-05 (Deployment scale): UNKNOWN — no installation counts were read this run; not estimated.
- G-06 (Coverage-verdict boundary): the registered rule list was screened by name only (20 checks). The adjacent check `the path-validation-pinning check` had its rule ID read from the registered rule list this run, but no field-by-field applicability mapping was performed for it, so it is not claimed as a hit and no "no rule applies" proof is made. It is recorded as a candidate new gap only, not as an established new category. No check was executed against this event this run; the verdict is a name-screening result only, not a prediction hit.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.
