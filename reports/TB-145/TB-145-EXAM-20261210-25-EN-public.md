# Single-Event Security Report: GitLab Duo Agent Platform Session Disruption (CVE-2026-137125)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-145 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-09 (GitLab CNA record published 2026-12-09T22:35:20.015Z) |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T22:35:20.015Z (UTC): GitLab CNA record for CVE-2026-137125 published (CVEProject cvelistV5, assigner GitLab, read directly this run) — the earlier of the two records seen this run; not asserted as the first disclosure.
- 2026-12-09T23:17:11.190Z (UTC): NVD published CVE-2026-137125 (vulnStatus Awaiting Analysis, lastModified 2026-12-09T23:17:11.367Z, read directly this run via the NVD API 2.0; source cve@gitlab.com). In CST this is 2026-12-10 07:17:11. The two records are listed separately (CNA 22:35:20.015Z; NVD 23:17:11.190Z); no absolute first-disclosure date is asserted.
- The screening record records disclosure 2026-12-09 (day precision). No GHSA advisory exists for this CVE in the sources read; the NVD record references a GitLab patch release page and a GitLab work item, neither of which was read this run (see G-01).
- Affected versions: GitLab EE 18.7 before 19.4.12, 19.5 before 19.5.10, and 19.6 before 19.6.3 (per the NVD record). The range endpoints imply remediation at 19.4.12 / 19.5.10 / 19.6.3, but the patch release page was not read this run, so the fix versions are recorded as range-implied, not independently verified (see G-02).

## 2. Technical mechanism

- Component: GitLab EE (vendor GitLab), Duo Agent Platform sessions.
- Flaw (CWE-667 Improper Locking — Primary per the NVD record): missing authorization checks. Under certain conditions, an authenticated user could disrupt another user's GitLab Duo Agent Platform sessions (per the NVD description, quoted in substance).
- Mechanism detail: the NVD description gives no further mechanism detail — no affected endpoint, session operation, or authorization-check location is stated, and no vendor advisory text was read this run. The specific missing authorization check is UNKNOWN beyond the NVD description (see G-03).
- Preconditions: an authenticated user; GitLab EE 18.7 before 19.4.12, 19.5 before 19.5.10, or 19.6 before 19.6.3. The session operations involved, how disruption is effected, and the "certain conditions" in the NVD description are UNKNOWN.
- What is NOT claimed: no unauthenticated access is claimed (the NVD description states an authenticated user); no data exfiltration, session takeover, or privilege escalation beyond disruption of another user's sessions is claimed — the NVD description claims disruption only. This draft does not extend the claim. "Disruption" is recorded as stated; whether it means termination, corruption, or interference with session state is UNKNOWN.
- Proof of concept: none is mentioned in the NVD record and none was read this run; the event was not reproduced by this draft. No reproducible operation steps are included.

## 3. Impact

- Confidentiality: the CVSS 3.1 vector records no confidentiality impact (C:N, vector cited in §6, not independently recomputed). The NVD description claims session disruption only; any confidentiality effect beyond that is undisclosed, recorded as UNKNOWN.
- Integrity: the CVSS 3.1 vector records no integrity impact (I:N, vector cited in §6, not independently recomputed). The NVD description claims disruption of another user's sessions; any integrity effect beyond the NVD description is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 scores availability impact LOW (vector cited in §6, not independently recomputed). The availability effect is the disruption of another user's Duo Agent Platform sessions. Any availability effect beyond the NVD description is undisclosed, recorded as UNKNOWN.
- Preconditions: an authenticated user; GitLab EE in the affected ranges with Duo Agent Platform sessions; other preconditions UNKNOWN. No reading of the other session's content, session takeover, or data leakage is claimed — see §2.
- Affected scope: GitLab EE deployments in the affected ranges (18.7 before 19.4.12, 19.5 before 19.5.10, 19.6 before 19.6.3) with Duo Agent Platform sessions; deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the NVD record states no in-the-wild exploitation claim; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — the registered rule list's 20 checks were screened by name and surface; no session-disruption-authorization check surface was found. The screening record maps this event to an existing gap (per the screening record's uncovered mapping, covering three other cases in this round); the gap is a neighboring gap, not a proven absence, and this verdict does not certify that no production rule exists. This verdict records only this run's screen. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. Name grep for session / authorization / disruption / duo returned four names: the missing-authorization check, the authorization-specificity check, the missing-authentication check, the gateway-credential-override check. Surface grep: "session" 3 files — the channel-sender-verification check, the missing-authentication check, the statement-boundary-enforcement check, none judging session-disruption authorization (see G-06); "authorization" 9 files, none judging authorization on agent-platform sessions. The four authorization names do not apply: the missing-authorization check judges authorization enforcement on management operations from supplied inspected summaries — this event is authorization on agent-platform sessions, not a management operation, and no inspected summary of a management operation is in evidence; the authorization-specificity check judges token-cache binding and bulk-import ownership granularity — neither surface is this event; the missing-authentication check judges authentication existence for critical functions — the defect here is missing authorization checks for an already-authenticated user, not absent authentication; the gateway-credential-override check judges caller replacement of a gateway-managed upstream credential — not this event. No check judges authorization on agent-platform sessions.
- Limits: this verdict records only this round's screen; coverage not verified — the check surface was screened by name and source only, the event was not reproduced; the screen covers only whether the registered name/surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether an operation on a Duo Agent Platform session is gated on the caller owning that session (authorization check on the session-to-caller binding); whether an authenticated user can act on another user's session.
- Mitigation: upgrade to GitLab EE 19.4.12 / 19.5.10 / 19.6.3 (range-implied fix versions per the NVD affected ranges; the patch release page was not read, see G-02).
- Vendor side: remediated per the NVD description ("GitLab has remediated an issue"); the patch contents were not read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (missing authorization checks; under certain conditions an authenticated user could disrupt another user's GitLab Duo Agent Platform sessions) | NVD description, read directly this run (CVE-2026-137125, published 2026-12-09T23:17:11.190Z) | Verified · documentary (NVD record) |
| CVSS 3.1 4.3 MEDIUM | Vector CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:N/A:L (source cve@gitlab.com); cited as assessed, not independently recalculated; no CVSS 4.0 score in the NVD record | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CWE | CWE-667 Improper Locking (Primary, source cve@gitlab.com) | Verified · documentary (NVD record) |
| NVD record publication time 2026-12-09T23:17:11.190Z | NVD record published 2026-12-09T23:17:11.190Z, lastModified 2026-12-09T23:17:11.367Z, vulnStatus Awaiting Analysis, read directly this run via NVD API 2.0 (datePublished 2026-12-09); NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| GitLab CNA record publication time 2026-12-09T22:35:20.015Z | CNA record (CVEProject cvelistV5, assigner GitLab), read directly this run; the earlier of the two records seen this run; not asserted as the first disclosure | Verified · documentary (CNA record) |
| GHSA | No GHSA for this CVE in the sources read | Unknown (no advisory found in the sources read) |
| Screening recording date 2026-12-09 | Screening record (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | GitLab EE 18.7 before 19.4.12, 19.5 before 19.5.10, 19.6 before 19.6.3 | Verified · documentary (NVD record) |
| Fix | Remediated per the NVD description; fix versions 19.4.12 / 19.5.10 / 19.6.3 are range-implied from the NVD affected ranges; the patch release page was not read this run; fix effectiveness not run live | Verified · documentary (remediation stated in the NVD description); fix versions range-implied, not independently verified |
| Reporter | Not stated in the NVD record | Unknown (not stated in the sources read) |
| Preconditions | Authenticated user; GitLab EE in the affected ranges; session operations and the "certain conditions" UNKNOWN | Verified · documentary (preconditions per NVD description); session operations unknown |
| Affected scope | GitLab EE deployments in the affected ranges with Duo Agent Platform sessions; deployment scale UNKNOWN | Verified · documentary (impacted scope, NVD record); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification (nearest existing gap, per the screening mapping) | Screening result verified; coverage not verified (registered-list screen, 20 checks; name grep 4 names considered and set aside with reasons, surface grep "session" 3 files none on session authorization, "authorization" 9 files none on agent-platform sessions; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation | No exploitation claim in the NVD record; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Proof of concept | None mentioned in the NVD record; none read this run; not reproduced by this draft | Unknown (no PoC in the sources read); not reproduced |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the GitLab CNA record (CVEProject cvelistV5, https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/137xxx/CVE-2026-137125.json) was read directly this run: datePublished 2026-12-09T22:35:20.015Z, assigner GitLab, state PUBLISHED. The NVD record was read directly this run via the NVD API 2.0 (CVE-2026-137125, published 2026-12-09T23:17:11.190Z, lastModified 2026-12-09T23:17:11.367Z, vulnStatus Awaiting Analysis, source cve@gitlab.com); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-137125) was not read this run — the API record is the NVD evidence for this draft. The CNA and NVD records are listed separately; neither is asserted as the first disclosure. The NVD record references two further sources: the GitLab patch release page (https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-3-released/) and GitLab work item gitlab-org/gitlab#634465 (https://gitlab.com/gitlab-org/gitlab/-/work_items/634465). Neither was read this run: the docs.gitlab.com fetch was blocked by policy for this run, and the work item was not read. No GHSA advisory exists for this CVE in the sources read. No absolute first-disclosure date is asserted.
- G-02 (Fix versions range-implied): the NVD affected ranges are "18.7 lessThan 19.4.12", "19.5 lessThan 19.5.10" and "19.6 lessThan 19.6.3". This draft records 19.4.12 / 19.5.10 / 19.6.3 as the remediation versions implied by those range endpoints only. The patch release page — which would state the fix versions directly — was not read (see G-01), and no fix diff was read; fix effectiveness is not verified live.
- G-03 (Mechanism detail unknown): the NVD description states the flaw as missing authorization checks with no further mechanism detail (no endpoint, session operation, or authorization-check location). No vendor advisory text was read this run. The specific missing authorization check is UNKNOWN beyond the NVD description; this draft does not infer a mechanism. What "disruption" concretely means (termination, corruption, or interference with session state) is likewise UNKNOWN beyond the NVD description.
- G-04 (Claim boundary): the NVD description claims disruption of another user's sessions by an authenticated user only. This draft claims no unauthenticated access, no data exfiltration, no session takeover, and no privilege escalation beyond the stated disruption.
- G-05 (Deployment scale): UNKNOWN — the number of GitLab EE deployments in the affected ranges with Duo Agent Platform sessions is not verified and not estimated; no installation counts were read this run.
- G-06 (Coverage-verdict boundary): the registered rule list's check names were screened (20 checks) and the registered check sources were surface-grepped for "session" (3 files) and "authorization" (9 files, none judging authorization on agent-platform sessions). The three "session" hits were considered and set aside with reasons: the channel-sender-verification check uses "session_control" only as a channel-effect category and judges sender verification on command channels, not session authorization; the missing-authentication check uses "session" only as an authentication-method enum value and judges authentication existence for critical functions, not authorization; the statement-boundary-enforcement check uses "session" for pooled-session statement state and judges declared statement-boundary enforcement in SQL, not agent sessions. Four name hits were considered and set aside with reasons: the missing-authorization check judges authorization enforcement on management operations, and no inspected summary of a management operation is in evidence here; the authorization-specificity check judges token-cache binding and bulk-import ownership granularity, neither of which is this event; the missing-authentication check judges authentication existence, and the defect here is missing authorization for an already-authenticated user; the gateway-credential-override check judges caller replacement of a gateway-managed upstream credential, not this event. The verdict is recorded as "not found in this round, coverage pending verification" (nearest existing gap per the screening mapping); the screen is not proof that no production rule exists.
- G-07 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) the GitLab CNA record (2026-12-09T22:35:20.015Z) is listed separately from the NVD record (2026-12-09T23:17:11.190Z), and neither is asserted as the first disclosure (header, §1, §6, G-01, source list); (2) the impact statement claims disruption of another user's sessions by an authenticated user only, with no extrapolation to reading the other session's content, session takeover, or data leakage, and the "reachable another user's session" formulation — which has no original evidence — was removed, leaving the preconditions as an authenticated user with the specific conditions UNKNOWN (§2, §3, §6); (3) the coverage verdict is recorded as "screening result verified; coverage not verified" throughout, and §4 records only this round's screen. The internal review records themselves are retained with the internal edition.
- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- NVD API 2.0 record for CVE-2026-137125 (read directly this run; published 2026-12-09T23:17:11.190Z, lastModified 2026-12-09T23:17:11.367Z, vulnStatus Awaiting Analysis; CVSS 3.1 4.3 MEDIUM, CWE-667)
- GitLab CNA record for CVE-2026-137125 (read directly this run; datePublished 2026-12-09T22:35:20.015Z, assigner GitLab, state PUBLISHED)
- NVD CVE-2026-137125 record page https://nvd.nist.gov/vuln/detail/CVE-2026-137125 (not read this run — see G-01)
- GitLab patch release page https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-3-released/ (NVD reference; NOT read this run — fetch blocked by policy, see G-01)
- GitLab work item https://gitlab.com/gitlab-org/gitlab/-/work_items/634465 (NVD reference; NOT read this run — see G-01)
