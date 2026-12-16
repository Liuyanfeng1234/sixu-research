# Single-Event Security Report: hermes-agent Unauthorized Shell Execution (CVE-2026-144411)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-146 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-08 (GHSA advisory published 2026-12-08T15:50:04Z) |
| Coverage verdict | **Candidate only (static), pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-08T15:50:04Z (UTC): GHSA-8hwc-9vw4-p6q9 published (per the screening record; the GHSA page text read this run carries no publication timestamp — see G-01). In CST this is 2026-12-08 23:50:04. This draft's publication anchor is the GHSA publication time; no absolute first-disclosure date is asserted.
- 2026-12-08T15:50:04.110Z (UTC): CNA record for CVE-2026-144411 published (CVEProject cvelistV5, assigner GitHub_M, read directly this run). This is the CNA record's publication time; it is not used to verify the GHSA advisory's second-level publication time (see G-01).
- 2026-12-08T16:17:58.383Z (UTC): NVD published CVE-2026-144411 (vulnStatus Received, lastModified 2026-12-08T17:17:31.033Z, read directly this run via the NVD API 2.0; source security-advisories@github.com).
- Affected versions: hermes-agent 0.20.1 through 0.21.0 (releases v2026.8.13 through v2026.8.31, per the GHSA advisory). Fixed in 0.21.1 (release v2026.9.7) by PR #101499 (see §5).

## 2. Technical mechanism

- Component: hermes-agent (vendor Nous Research), an open-source autonomous AI agent for tool-using workflows across CLI, desktop, and messaging interfaces; the messaging gateway and its goal loop (hermes_cli/goals.py).
- Flaw (CWE-78 Improper Neutralization of Special Elements used in an OS Command ('OS Command Injection') — Secondary per the NVD record): an allowed messaging sender could add a goal quality gate without an administrator entry or approval. When no administrator list was configured (the default), every allowed sender had full slash-command access. The goal loop persisted the supplied command as a quality gate, and the stored gate command was later executed as a child of the gateway process, outside the configured terminal backend. The gate stayed on the goal and ran again on later goal turns until removed (per the GHSA advisory, read directly this run).
- Mechanism detail: the defect is the missing authorization boundary for adding a goal quality gate: no administrator entry or approval was required. The attacker had to be an allowed sender on a configured messaging platform; local CLI, TUI, and Desktop users were not affected (their user is the operator).
- Preconditions: a configured messaging gateway (messaging platform) with an allowlisted sender. The specific messaging platforms configured are UNKNOWN beyond the advisory.
- What is NOT claimed: no unauthenticated access is claimed (the attacker must already be an allowed sender); no claim is made that the command could be supplied by an outsider, a local CLI/TUI/Desktop user, or anyone not on the gateway allowlist. This draft does not extend the claim.
- Proof of concept: none is mentioned in the GHSA advisory or the NVD record, and none was read this run; the event was not reproduced by this draft. No reproducible operation steps are included.

## 3. Impact

- Confidentiality: CVSS 3.1 scores confidentiality impact HIGH (vector cited in §6, not independently recomputed). The command ran with the gateway process user's environment and filesystem access; any confidentiality effect beyond the advisory description is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 scores integrity impact HIGH (vector cited in §6, not independently recomputed). The integrity effect is arbitrary command execution as the gateway process, repeatable on later goal turns until the gate is removed. Any integrity effect beyond the advisory description is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 scores availability impact HIGH (vector cited in §6, not independently recomputed). The advisory description states no availability-specific claim beyond command execution; any availability effect beyond the vector is undisclosed, recorded as UNKNOWN.
- Preconditions: a hermes-agent messaging gateway in the affected versions with an allowlisted sender; other preconditions UNKNOWN.
- Affected scope: hermes-agent messaging-gateway deployments, versions 0.20.1 through 0.21.0 (releases v2026.8.13 through v2026.8.31); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the GHSA advisory and the NVD record state no in-the-wild exploitation claim; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Candidate only (static)** — the in-register check `authentication.missing_for_critical_function` (the missing-authentication check) exists, merged into the registered rule list on 2026-11-12 (merge commit ce9e83aa, per the screening record's rule-coverage record; not independently re-verified this run), about 26 days before the GHSA publication 2026-12-08T15:50:04Z. The merge timing proves only that the rule predates the advisory. Whether the check's applicability conditions directly match the advisory description is not established in this run: the advisory's sender was already an allowed (admitted) messaging sender; what is missing is the authorization boundary for a sensitive operation, not authentication at the entry — a missing authorization boundary is not the same as missing authentication for a critical function. No original evidence (check source read line by line against the advisory description establishing a field match) is presented here, so this is recorded as a candidate only, not a coverage hit. This verdict is a static candidate only: the check was not run live against hermes-agent and the event was not reproduced. It is not a prediction hit. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. The missing-authentication check is in the registered rule list; its source was read directly this run. Applicability is not established: no field-by-field mapping against the advisory description is presented in this draft (see G-06). The verdict records only that the check exists and is a candidate for this event.
- Limits: this verdict is candidate only (static), not run live — the check's applicability conditions were compared with the advisory text only and the field match is not established, the event was not reproduced, and no inspected exhibit was executed through the check this run; the verdict records only that the check exists and is a candidate for this event. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether an authorization check gates access to sensitive operations; any caller failing the authorization check must be treated as untrusted. Monitor agent logs for unauthorized invocations and anomalous access attempts.
- Mitigation: upgrade to hermes-agent 0.21.1 (release v2026.9.7), which adds the missing authorization boundary for sensitive operations (per the GHSA advisory; the fix PR #101499 and commit 1cb3ab6 were not read this run, see G-02).
- Vendor side: fixed per the GHSA advisory (fixed in 0.21.1 by PR #101499); the fix contents were not read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (an allowed messaging sender could add a goal quality gate without admin entry or approval; the goal loop later ran the stored gate command as a child of the gateway process, outside the configured terminal backend) | GHSA advisory, read directly this run (GHSA-8hwc-9vw4-p6q9); NVD description agrees in substance (CVE-2026-144411, published 2026-12-08T16:17:58.383Z) | Verified · documentary (GHSA advisory + NVD record) |
| CVSS 3.1 7.2 HIGH | Vector CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:H/I:H/A:H (source security-advisories@github.com); cited as assessed, not independently recalculated; no CVSS 4.0 score in the NVD record | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CWE | CWE-78 OS Command Injection (Secondary, source security-advisories@github.com) | Verified · documentary (NVD record) |
| GHSA publication time 2026-12-08T15:50:04Z | GHSA-8hwc-9vw4-p6q9 published 2026-12-08T15:50:04Z per the screening record; the GHSA page text read this run carries no publication timestamp (see G-01); the CNA record's 15:50:04.110Z is a separate record and is not used to verify this second-level time | Verified · documentary (screening record for the timestamp); GHSA advisory text verified directly |
| CNA record publication time 2026-12-08T15:50:04.110Z | CNA record (CVEProject cvelistV5, assigner GitHub_M), read directly this run; this is the CNA record's publication time and does not verify the GHSA advisory's second-level publication time | Verified · documentary (CNA record) |
| NVD record publication time 2026-12-08T16:17:58.383Z | NVD record published 2026-12-08T16:17:58.383Z, lastModified 2026-12-08T17:17:31.033Z, vulnStatus Received, read directly this run via NVD API 2.0; NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| Screening recording date 2026-12-08 | Screening record (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | hermes-agent 0.20.1 through 0.21.0 (releases v2026.8.13 through v2026.8.31) | Verified · documentary (GHSA advisory) |
| Fix | Fixed in 0.21.1 (release v2026.9.7) by PR #101499; fix PR and commit not read this run; fix effectiveness not independently verified | Verified · documentary (fix stated in the GHSA advisory); fix contents not read |
| Reporter | Reported by @j1v-sec; found independently by @unsupportedpastels (GHSA credits) | Verified · documentary (GHSA advisory) |
| Preconditions | Configured messaging gateway with an allowlisted sender; specific platforms UNKNOWN | Verified · documentary (preconditions per GHSA advisory); platform details unknown |
| Affected scope | hermes-agent messaging-gateway deployments, versions 0.20.1 through 0.21.0; deployment scale UNKNOWN | Verified · documentary (impacted scope, GHSA advisory); scale unknown (not verified, not estimated) |
| Our coverage verdict | Candidate only (static) — authentication.missing_for_critical_function exists (merge commit ce9e83aa, 2026-11-12), about 26 days before GHSA publication; the timing proves only that the rule predates the advisory; field mapping in G-06 is candidate only, not verified | Screening result verified; coverage not verified (registered-list screen, 20 checks; check source read directly, field mapping candidate only, fix read as authorization boundary); not run live — records only the check's candidacy, not a prediction hit and not a proven detection |
| In-the-wild exploitation | No exploitation claim in the GHSA advisory or the NVD record; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Proof of concept | None mentioned in the GHSA advisory or the NVD record; none read this run; not reproduced by this draft | Unknown (no PoC in the sources read); not reproduced |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the GHSA advisory was read directly this run (https://github.com/advisories/GHSA-8hwc-9vw4-p6q9, 56 lines, crawled 2026-12-10 06:14 UTC); its page text carries no publication timestamp, so the GHSA publication time 2026-12-08T15:50:04Z is taken from the screening record, not from the GHSA page itself. The CNA record (CVEProject cvelistV5, https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/144xxx/CVE-2026-144411.json) was read directly this run: datePublished 2026-12-08T15:50:04.110Z, assigner GitHub_M, state PUBLISHED. The CNA record's publication time is a separate record and is not used to verify the GHSA advisory's second-level publication time. The NVD record was read directly this run via the NVD API 2.0 (CVE-2026-144411, published 2026-12-08T16:17:58.383Z, lastModified 2026-12-08T17:17:31.033Z, vulnStatus Received, source security-advisories@github.com); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-144411) was not read this run — the API record is the NVD evidence for this draft. The NVD record references the fix commit (https://github.com/NousResearch/hermes-agent/commit/1cb3ab617363ffab9e55239a7d2ab0d6f9c10473), fix PR #101499, and the GHSA advisory; the commit and the PR were not read this run. No absolute first-disclosure date is asserted.
- G-02 (Fix contents not read): the GHSA advisory states the fix (0.21.1, release v2026.9.7, by PR #101499). The fix PR and the fix commit were not read this run; fix effectiveness is not verified live. Listing, removing, and clearing gates are unchanged per the GHSA advisory.
- G-03 (Mechanism boundary): the GHSA advisory states the flaw as an allowed sender adding a goal quality gate with no admin entry or approval. No vendor code beyond the advisory was read this run. The specific messaging platforms configured, the operator's terminal-backend choice, and the gate-removal state are UNKNOWN beyond the advisory; this draft does not infer them.
- G-04 (Claim boundary): the GHSA advisory claims shell execution by an allowed messaging sender only. This draft claims no unauthenticated access, no outsider access, no local CLI/TUI/Desktop impact, and no effect beyond the stated command execution as the gateway process.
- G-05 (Deployment scale): UNKNOWN — the number of hermes-agent messaging-gateway deployments in the affected versions is not verified and not estimated; no installation counts were read this run.
- G-06 (Coverage-verdict boundary): the registered check `authentication.missing_for_critical_function` (the missing-authentication check) was read directly this run from the registered rule list. The check's internal determination fields are retained in the internal evidence library, not reproduced here. Applicability to this event is not established: no field-by-field mapping against the advisory description is presented in this draft — the mapping is candidate only, and the field-level detail is retained in the internal evidence library, not reproduced here. The merge record (2026-11-12T10:15:55Z, merge commit ce9e83aa) is taken from the screening record's rule-coverage record and was not independently re-verified against the repository this run; its timing proves only that the rule predates the advisory, not that its fields match. The verdict is recorded as "candidate only (static)". It is not a prediction hit, not a live run, and not a proven detection — no inspected exhibit was executed through the check this run.
- G-07 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) the coverage verdict was downgraded from a rule-coverage hit to candidate only (static) — the merge timing proves only that the rule predates the advisory; a missing authorization boundary for a sensitive operation is not equated with missing authentication at entry; the field match is not established, and the field mapping is candidate only, not verified (§4, §6, G-06); (2) the CNA record publication (2026-12-08T15:50:04.110Z) is a separate record and is not used to verify the GHSA advisory's second-level publication time (header, §1, §6, G-01, source list); (3) the text was narrowed in successive rounds to the authorization boundary, the affected versions, and the upgrade advice only — §5 keeps the authorization check, log monitoring, and upgrade advice, with no function-entry names, and the detail removed in those rounds is retained in the internal evidence library, not reproduced here (§2, §3, §5, §6, G-03); (4) the §6 Fix row keeps only the vendor-marked fixed version and the not-independently-verified statement, and G-06 does not carry the check's internal determination fields. The internal review records themselves are retained with the internal edition.
- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- GHSA advisory GHSA-8hwc-9vw4-p6q9 (read directly this run; https://github.com/advisories/GHSA-8hwc-9vw4-p6q9; summary, details, impact, affected versions 0.20.1–0.21.0, fix 0.21.1 by PR #101499, credits @j1v-sec / @unsupportedpastels)
- NVD API 2.0 record for CVE-2026-144411 (read directly this run; published 2026-12-08T16:17:58.383Z, lastModified 2026-12-08T17:17:31.033Z, vulnStatus Received; CVSS 3.1 7.2 HIGH, CWE-78)
- CNA record for CVE-2026-144411 (read directly this run; datePublished 2026-12-08T15:50:04.110Z, assigner GitHub_M, state PUBLISHED)
- NVD CVE-2026-144411 record page https://nvd.nist.gov/vuln/detail/CVE-2026-144411 (not read this run — see G-01)
- Fix commit https://github.com/NousResearch/hermes-agent/commit/1cb3ab617363ffab9e55239a7d2ab0d6f9c10473 (NVD reference; NOT read this run — see G-01)
- Fix PR https://github.com/NousResearch/hermes-agent/pull/101499 (NVD/GHSA reference; NOT read this run — see G-02)
- In-register check file: the missing-authentication check (read directly this run)
