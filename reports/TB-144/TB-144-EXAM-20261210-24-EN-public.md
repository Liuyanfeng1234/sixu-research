# Single-Event Security Report: GitLab Duo Agent Platform Group Access Bypass (CVE-2026-108294)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-144 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-09 (GitLab CNA record published 2026-12-09T22:36:00.046Z) |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T22:36:00.046Z (UTC): GitLab CNA record for CVE-2026-108294 published (CVEProject cvelistV5, assigner GitLab, read directly this run) — the earlier of the two records seen this run; not asserted as the first disclosure.
- 2026-12-09T23:17:09.273Z (UTC): NVD published CVE-2026-108294 (vulnStatus Awaiting Analysis, lastModified 2026-12-09T23:17:09.420Z, read directly this run via the NVD API 2.0; source cve@gitlab.com). In CST this is 2026-12-10 07:17:09. The two records are listed separately (CNA 22:36:00.046Z; NVD 23:17:09.273Z); no absolute first-disclosure date is asserted.
- The screening record records disclosure 2026-12-09 (day precision). No GHSA advisory exists for this CVE in the sources read; the NVD record references a GitLab patch release page, a GitLab work item, and HackerOne report 4018825, none of which was read this run (see G-01).
- Affected versions: GitLab EE 18.8 before 19.4.12, 19.5 before 19.5.10, and 19.6 before 19.6.3 (per the NVD record). The range endpoints imply remediation at 19.4.12 / 19.5.10 / 19.6.3, but the patch release page was not read this run, so the fix versions are recorded as range-implied, not independently verified (see G-02).

## 2. Technical mechanism

- Component: GitLab EE (vendor GitLab), Duo Agent Platform features gated by group-based access rules.
- Flaw (CWE-863 Incorrect Authorization — Primary per the NVD record): incorrect authorization checks. Under certain conditions, an authenticated user could access GitLab Duo Agent Platform features restricted by group-based access rules (per the NVD description, quoted in substance).
- Mechanism detail: the NVD description gives no further mechanism detail — no affected endpoint, group rule, or access-check location is stated, and no vendor advisory text was read this run. The specific authorization-check failure is UNKNOWN beyond the NVD description (see G-03).
- Preconditions: an authenticated user; GitLab EE 18.8 before 19.4.12, 19.5 before 19.5.10, or 19.6 before 19.6.3. The group rules, which features are gated, and the "certain conditions" in the NVD description are UNKNOWN.
- What is NOT claimed: no unauthenticated access is claimed (the NVD description states an authenticated user); no data exfiltration, session takeover, or privilege escalation beyond access to the restricted features is claimed — the NVD description claims feature access only. This draft does not extend the claim.
- Proof of concept: none is mentioned in the NVD record and none was read this run; the event was not reproduced by this draft. No reproducible operation steps are included.

## 3. Impact

- Confidentiality: the CVSS 3.1 vector records no confidentiality impact (C:N, vector cited in §6, not independently recomputed). The NVD description claims feature access only; any confidentiality effect beyond that is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 scores integrity impact LOW (vector cited in §6, not independently recomputed). The integrity effect is the unauthorized access to group-restricted Duo Agent Platform features. Any integrity effect beyond the NVD description is undisclosed, recorded as UNKNOWN.
- Availability: the CVSS 3.1 vector records no availability impact (A:N, vector cited in §6, not independently recomputed); the NVD description states no availability impact claim. Any availability impact beyond the vector is undisclosed, recorded as UNKNOWN.
- Preconditions: an authenticated user; GitLab EE in the affected ranges; other preconditions UNKNOWN.
- Affected scope: GitLab EE deployments in the affected ranges (18.8 before 19.4.12, 19.5 before 19.5.10, 19.6 before 19.6.3) with Duo Agent Platform features under group-based access rules; deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the NVD record states no in-the-wild exploitation claim; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — the registered rule list's 20 checks were screened by name and surface; no group-based-access-rule check surface was found. The screening record maps this event to an existing gap (per the screening record's uncovered mapping, covering three other cases in this round); the gap is a neighboring gap, not a proven absence, and this verdict does not certify that no production rule exists. This verdict records only this run's screen. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. Name grep for group / authorization / access / duo returned four names: the missing-authorization check, the authorization-specificity check, the missing-authentication check, the gateway-credential-override check. Surface grep: "group" 2 files — the archive-byte-plan check and the nonfinite-score check, both code-internal uses only (evidence grouping and regex group matching), not access groups; "authorization" 9 files, none judging group-based feature access. The four authorization names do not apply: the missing-authorization check judges authorization enforcement on management operations from supplied inspected summaries — this event is group-based access-rule enforcement on agent-platform features, not a management operation, and no inspected summary of a management operation is in evidence; the authorization-specificity check judges token-cache binding and bulk-import ownership granularity — neither surface is this event; the missing-authentication check judges authentication existence for critical functions — the caller here is already authenticated, the defect is incorrect authorization checks; the gateway-credential-override check judges caller replacement of a gateway-managed upstream credential — not this event. No check judges group-based access-rule enforcement in agent-platform sessions.
- Limits: this verdict records only this round's screen; coverage not verified — the check surface was screened by name and source only, the event was not reproduced; the screen covers only whether the registered name/surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether access to a Duo Agent Platform feature is gated on the caller's group membership under the group-based access rules (authorization check on the feature-to-group binding); whether an authenticated user outside the entitled groups can invoke a restricted feature.
- Mitigation: upgrade to GitLab EE 19.4.12 / 19.5.10 / 19.6.3 (range-implied fix versions per the NVD affected ranges; the patch release page was not read, see G-02).
- Vendor side: remediated per the NVD description ("GitLab has remediated an issue"); the patch contents were not read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (incorrect authorization checks; under certain conditions an authenticated user could access GitLab Duo Agent Platform features restricted by group-based access rules) | NVD description, read directly this run (CVE-2026-108294, published 2026-12-09T23:17:09.273Z) | Verified · documentary (NVD record) |
| CVSS 3.1 4.3 MEDIUM | Vector CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:L/A:N (source cve@gitlab.com); cited as assessed, not independently recalculated; no CVSS 4.0 score in the NVD record | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CWE | CWE-863 Incorrect Authorization (Primary, source cve@gitlab.com) | Verified · documentary (NVD record) |
| NVD record publication time 2026-12-09T23:17:09.273Z | NVD record published 2026-12-09T23:17:09.273Z, lastModified 2026-12-09T23:17:09.420Z, vulnStatus Awaiting Analysis, read directly this run via NVD API 2.0 (datePublished 2026-12-09); NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| GitLab CNA record publication time 2026-12-09T22:36:00.046Z | CNA record (CVEProject cvelistV5, assigner GitLab), read directly this run; the earlier of the two records seen this run; not asserted as the first disclosure | Verified · documentary (CNA record) |
| GHSA | No GHSA for this CVE in the sources read | Unknown (no advisory found in the sources read) |
| Screening recording date 2026-12-09 | Screening record (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | GitLab EE 18.8 before 19.4.12, 19.5 before 19.5.10, 19.6 before 19.6.3 | Verified · documentary (NVD record) |
| Fix | Remediated per the NVD description; fix versions 19.4.12 / 19.5.10 / 19.6.3 are range-implied from the NVD affected ranges; the patch release page was not read this run; fix effectiveness not run live | Verified · documentary (remediation stated in the NVD description); fix versions range-implied, not independently verified |
| Reporter | HackerOne report 4018825 (NVD reference, not read this run) | Unknown (report not read; identity not stated in the sources read) |
| Preconditions | Authenticated user; GitLab EE in the affected ranges; group rules and the "certain conditions" UNKNOWN | Verified · documentary (preconditions per NVD description); group rules unknown |
| Affected scope | GitLab EE deployments in the affected ranges with Duo Agent Platform features under group-based access rules; deployment scale UNKNOWN | Verified · documentary (impacted scope, NVD record); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification (nearest existing gap, per the screening mapping) | Screening result verified; coverage not verified (registered-list screen, 20 checks; name grep 4 names considered and set aside with reasons, surface grep "group" 2 files code-internal only, "authorization" 9 files none on group-based feature access; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation | No exploitation claim in the NVD record; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Proof of concept | None mentioned in the NVD record; none read this run; not reproduced by this draft | Unknown (no PoC in the sources read); not reproduced |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the GitLab CNA record (CVEProject cvelistV5, https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/108xxx/CVE-2026-108294.json) was read directly this run: datePublished 2026-12-09T22:36:00.046Z, assigner GitLab, state PUBLISHED. The NVD record was read directly this run via the NVD API 2.0 (CVE-2026-108294, published 2026-12-09T23:17:09.273Z, lastModified 2026-12-09T23:17:09.420Z, vulnStatus Awaiting Analysis, source cve@gitlab.com); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-108294) was not read this run — the API record is the NVD evidence for this draft. The CNA and NVD records are listed separately; neither is asserted as the first disclosure. The NVD record references three further sources: the GitLab patch release page (https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-3-released/), GitLab work item gitlab-org/gitlab#633181 (https://gitlab.com/gitlab-org/gitlab/-/work_items/633181), and HackerOne report 4018825 (https://hackerone.com/reports/4018825). None was read this run: the docs.gitlab.com fetch was blocked by policy for this run, and the work item and the HackerOne report were not read. No GHSA advisory exists for this CVE in the sources read. No absolute first-disclosure date is asserted.
- G-02 (Fix versions range-implied): the NVD affected ranges are "18.8 lessThan 19.4.12", "19.5 lessThan 19.5.10" and "19.6 lessThan 19.6.3". This draft records 19.4.12 / 19.5.10 / 19.6.3 as the remediation versions implied by those range endpoints only. The patch release page — which would state the fix versions directly — was not read (see G-01), and no fix diff was read; fix effectiveness is not verified live.
- G-03 (Mechanism detail unknown): the NVD description states the flaw as incorrect authorization checks with no further mechanism detail (no endpoint, group rule, or access-check location). No vendor advisory text was read this run. The specific authorization-check failure is UNKNOWN beyond the NVD description; this draft does not infer a mechanism.
- G-04 (Claim boundary): the NVD description claims feature access by an authenticated user only. This draft claims no unauthenticated access, no data exfiltration, no session takeover, and no privilege escalation beyond the stated feature access.
- G-05 (Deployment scale): UNKNOWN — the number of GitLab EE deployments in the affected ranges with Duo Agent Platform features under group-based access rules is not verified and not estimated; no installation counts were read this run.
- G-06 (Coverage-verdict boundary): the registered rule list's check names were screened (20 checks) and the registered check sources were surface-grepped for "group" (2 files — the archive-byte-plan check and the nonfinite-score check, both code-internal uses only: evidence grouping and regex group matching) and "authorization" (9 files, none judging group-based feature access). Four name hits were considered and set aside with reasons: the missing-authorization check judges authorization enforcement on management operations, and no inspected summary of a management operation is in evidence here; the authorization-specificity check judges token-cache binding and bulk-import ownership granularity, neither of which is this event; the missing-authentication check judges authentication existence for critical functions, and the caller here is already authenticated; the gateway-credential-override check judges caller replacement of a gateway-managed upstream credential, not this event. The verdict is recorded as "not found in this round, coverage pending verification" (nearest existing gap per the screening mapping); the screen is not proof that no production rule exists.
- G-07 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) the GitLab CNA record (2026-12-09T22:36:00.046Z) is listed separately from the NVD record (2026-12-09T23:17:09.273Z), and neither is asserted as the first disclosure (header, §1, §6, G-01, source list); (2) the preconditions state only the authenticated user and the affected ranges — the group restriction is kept in the impact description only and is not written as a proven trigger condition, and the group rules and the "certain conditions" remain UNKNOWN (§2, §3, §6); (3) the coverage verdict is recorded as "screening result verified; coverage not verified" throughout, and §4 records only this round's screen. The internal review records themselves are retained with the internal edition.
- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- NVD API 2.0 record for CVE-2026-108294 (read directly this run; published 2026-12-09T23:17:09.273Z, lastModified 2026-12-09T23:17:09.420Z, vulnStatus Awaiting Analysis; CVSS 3.1 4.3 MEDIUM, CWE-863)
- GitLab CNA record for CVE-2026-108294 (read directly this run; datePublished 2026-12-09T22:36:00.046Z, assigner GitLab, state PUBLISHED)
- NVD CVE-2026-108294 record page https://nvd.nist.gov/vuln/detail/CVE-2026-108294 (not read this run — see G-01)
- GitLab patch release page https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-3-released/ (NVD reference; NOT read this run — fetch blocked by policy, see G-01)
- GitLab work item https://gitlab.com/gitlab-org/gitlab/-/work_items/633181 (NVD reference; NOT read this run — see G-01)
- HackerOne report 4018825 https://hackerone.com/reports/4018825 (NVD reference; NOT read this run — see G-01)
