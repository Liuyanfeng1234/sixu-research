# Single-Event Security Report: Authenticated User Bypasses Administrator-Locked GitLab Duo Availability Settings (CVE-2026-107339)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-181 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T23:17:09.080Z; GHSA advisory published 2026-12-10) |
| Coverage verdict | **Static candidate (pending verification)** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T23:17:09.080Z (UTC): NVD published CVE-2026-107339 (per the NVD API 2.0 record, read directly this run; lastModified 2026-12-10T21:17:16.840Z, vulnStatus Undergoing Analysis, source cve@gitlab.com). The screening record records CVE published 2026-12-09T23:17:00Z (second-level rounding); the NVD record's 23:17:09.080Z governs, see G-01.
- 2026-12-10: GHSA-frch-f5mh-4mwf published to the GitHub Advisory Database (per the GHSA advisory page, read directly this run, page crawled 2026-12-11 00:55 UTC; severity Moderate, Unreviewed, updated Dec 10, 2026).
- Fixed versions: 19.4.12 / 19.5.10 / 19.6.3 (per the NVD record description; the GitLab patch-release page could not be retrieved this run, see G-02).

## 2. Technical mechanism

- Component: GitLab EE (affected range: all versions from 19.2 before 19.4.12, 19.5 before 19.5.10, and 19.6 before 19.6.3, per the NVD record description).
- Flaw (CWE-863 Incorrect Authorization, per the NVD record): under certain conditions, an authenticated user could override GitLab Duo availability settings locked by an administrator, due to missing authorization checks (per the NVD record description).
- Consequence: administrator-locked Duo availability settings are bypassed by an authenticated user (per the NVD record description).
- Not claimed: this draft claims no specific bypass operation steps, no in-the-wild exploitation, and no relation between the patch release's other 26 fixes and this item (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact NONE (per the NVD record vector CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:L/A:N; score not independently recomputed). Any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 integrity impact LOW (per the same vector). Administrator-locked settings being rewritable is an integrity impact; any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 availability impact NONE (per the same vector). Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: GitLab EE all versions from 19.2 before 19.4.12, 19.5 before 19.5.10, and 19.6 before 19.6.3 (per the NVD record description); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read; the CISA SSVC assessment attached to the NVD record records exploitation none (per the NVD record SSVC data, timestamp 2026-12-10T20:22:25.145930Z); whether exploitation has occurred is still recorded as UNKNOWN (the SSVC entry is an assessment opinion, not in-the-wild evidence).

## 4. Coverage verdict

- Verdict: **Static candidate (pending verification)**. This verdict is a claim pending review, NOT a settled conclusion — in the 2026-12-10 precedent, 8 of 9 static-candidate claims were downgraded on review; this item is settled only after independent review. Before review it must not be written as a settled conclusion, and must not be called a "prediction hit".
- Field-level mapping basis (per the screening record, plus this run's check of the registered rule list):
  - The in-registry check `authorization.missing_for_management_operation` (the missing-authorization check) was merged into the registered rule list on 2026-11-13T07:08:13Z, about 26 days before the NVD publication date 2026-12-09 (the GHSA advisory was published 2026-12-10; the two times are listed separately in §1).
  - Check-file existence verified this run: the check file is present in the registered rule list; its rule ID was read directly as `authorization.missing_for_management_operation`.
  - Field mapping: the administrator-locked GitLab Duo availability setting is a management operation; an authenticated user bypassing it means authorization for a management operation is absent (authorization_status absent, authorization_mechanism none), matching the rule's first failure mode "management operation executed without authorization" (per the check's decision logic and the screening record).
  - Merge-record verification boundary: the merge commit and timestamp are cited from the screening record and were not independently re-read from the public merge record this run; independent verification of the merge record awaits independent review, see G-04.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit; "static candidate" and "prediction hit" are different verdicts and must not be conflated.

## 5. Detection and remediation advice

- Detection: check whether the deployed GitLab EE version falls in the affected range (from 19.2 before 19.4.12, 19.5 before 19.5.10, 19.6 before 19.6.3); check whether administrator-locked Duo availability settings can be changed by a non-administrator authenticated user (per the NVD record description; detection method not verified, not run live).
- Remediation: upgrade to 19.4.12, 19.5.10, or 19.6.3 (per the NVD record description); the patch-release page could not be retrieved this run, so verify the fixed version for the corresponding branch against the vendor patch-release notes before upgrading (see G-02). Until upgrade, re-verify the actual effective state of Duo availability settings (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (authenticated user bypasses administrator-locked Duo availability settings, missing authorization checks) | NVD record description, read directly this run (CVE-2026-107339, published 2026-12-09T23:17:09.080Z) | Verified · documentary (NVD record) |
| CVSS 3.1 4.3 MEDIUM | Vector CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:L/A:N (source cve@gitlab.com); score cited, not independently recomputed | Verified · documentary (NVD record); score not independently recomputed |
| CWE-863 | CWE-863 Incorrect Authorization (source cve@gitlab.com) | Verified · documentary (NVD record) |
| Affected and fixed versions | Affected: from 19.2 before 19.4.12, 19.5 before 19.5.10, 19.6 before 19.6.3; fixed: 19.4.12 / 19.5.10 / 19.6.3 (per the NVD record description) | Verified · documentary (NVD record) |
| GHSA advisory | GHSA-frch-f5mh-4mwf, Moderate, Unreviewed, published Dec 10, 2026, updated Dec 10, 2026 (per the GHSA advisory page, read directly this run) | Verified · documentary (GHSA advisory page; fetched text is thin, see G-02) |
| Our static candidate (pending verification) | Check file present in the registered rule list, rule ID verified by direct read; field mapping holds (management operation + authorization absent); merge record cited from the screening record, not independently re-read | Claim pending review (file existence and field mapping verified this run; merge record and the settled static-candidate verdict await independent review); not run live, not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; SSVC assessment records exploitation none (2026-12-10T20:22:25.145930Z); whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | UNKNOWN, not estimated |

## Verification limits and unverified items

- G-01 (Publication anchor): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-107339, published 2026-12-09T23:17:09.080Z, lastModified 2026-12-10T21:17:16.840Z, vulnStatus Undergoing Analysis, source cve@gitlab.com); the screening record records CVE published 2026-12-09T23:17:00Z as second-level rounding, and the NVD record's 23:17:09.080Z governs. The NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-107339) was not read this run; the API record is the NVD evidence for this draft. No absolute first-disclosure date is asserted.
- G-02 (GHSA and vendor pages incomplete): the GHSA advisory page was read directly this run (page crawled 2026-12-11 00:55 UTC); the fetched text is thin, with only the title line as body, so the description rests on the NVD record; the GitHub REST API advisory endpoint returned rate-limit exceeded (not retried). The GitLab patch-release page https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-3-released/ could not be retrieved (domain blocked by policy, not retried); the work item and HackerOne report listed in the NVD references were not read this run.
- G-03 (Mechanism detail unknown): the specific bypass operation path and the details of the "certain conditions" are not disclosed in the sources read, recorded as UNKNOWN; this draft does not infer them. The screening record notes that of the GitLab 12-09 patch's 30 fixes only 4 Duo items were checked for AI relevance and the other 26 were not checked; that is unrelated to this item and is not folded into this draft.
- G-04 (Static-candidate-claim boundary): this item's "static candidate" is a claim pending independent review, NOT a settled conclusion; check-file existence and rule ID were verified by direct read this run, while the merge commit and timestamp are cited from the screening record and were not independently re-read from the public merge record; the settled verdict rests with independent review. Before review it must not be written as a settled conclusion and must not be called a "prediction hit".
- G-05 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the field mapping rests on the check-file logic as read and the NVD record description.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD API 2.0 record for CVE-2026-107339 (read directly this run; published 2026-12-09T23:17:09.080Z)
- NVD CVE-2026-107339 record page https://nvd.nist.gov/vuln/detail/CVE-2026-107339 (not read this run — see G-01)
- GHSA advisory page https://github.com/advisories/GHSA-frch-f5mh-4mwf (read directly this run, page crawled 2026-12-11 00:55 UTC)
- GitLab patch-release page https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-3-released/ (could not be retrieved — see G-02)
