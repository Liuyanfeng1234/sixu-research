# Single-Event Security Report: GitLab Duo Agent Platform Model Unauthorized Use (CVE-2026-135063)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-143 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T22:17:45.213Z) |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T22:17:45.213Z (UTC): NVD published CVE-2026-135063 (vulnStatus Awaiting Analysis, lastModified 2026-12-09T22:17:45.380Z, read directly this run via the NVD API 2.0; source cve@gitlab.com). In CST this is 2026-12-10 06:17:45. This draft's publication anchor is the NVD record publication time; no absolute first-disclosure date is asserted.
- The screening record records the disclosure date as 2026-12-09 (day precision). No GHSA advisory exists for this CVE in the sources read; the NVD record references a GitLab patch release page and a GitLab work item, neither of which was read this run (see G-01).
- 2026-12-09T22:03:59.738Z (UTC): CNA record (GitLab) published CVE-2026-135063 (datePublished 2026-12-09T22:03:59.738Z, dateUpdated same, read directly this run from the CVEProject cvelistV5 raw record). The CNA record lists two affected version ranges — 19.5 before 19.5.10 and 19.6 before 19.6.3 — accepted as stated; listed separately from the NVD record publication time 2026-12-09T22:17:45.213Z.
- Affected versions: GitLab EE 19.5 before 19.5.10, and 19.6 before 19.6.3 (per the NVD record and the GitLab CNA record, which lists the same two ranges). The range endpoints imply remediation at 19.5.10 / 19.6.3, but the patch release page was not read this run, so the fix versions are recorded as range-implied, not independently verified (see G-02).

## 2. Technical mechanism

- Component: GitLab EE (vendor GitLab), Duo Agent Platform sessions and AI model use within those sessions.
- Flaw (CWE-472 External Control of Assumed-Immutable Web Parameter — Primary per the NVD record): improper input validation. Under certain conditions, an authenticated user could use AI models in GitLab Duo Agent Platform sessions that were not made available to them (per the NVD description, quoted in substance).
- Mechanism detail: the NVD description and the CNA record give no further mechanism detail — no affected endpoint, parameter, or session rule is stated, and no vendor advisory text was read this run. The specific input-validation failure is UNKNOWN beyond the NVD description (see G-03).
- Preconditions: an authenticated user; GitLab EE 19.5 before 19.5.10 or 19.6 before 19.6.3; the specific conditions are undisclosed in the vendor record (the NVD description states "under certain conditions" without further detail). The session-availability rules and which models are gated are UNKNOWN.
- What is NOT claimed: no unauthenticated access is claimed (the NVD description states an authenticated user); no data exfiltration, session takeover, or privilege escalation beyond model use is claimed — the NVD description claims model use only. This draft does not extend the claim.
- Proof of concept: none is mentioned in the NVD record and none was read this run; the event was not reproduced by this draft. No reproducible operation steps are included.

## 3. Impact

- Confidentiality: the CVSS 3.1 vector records no confidentiality impact (C:N, vector cited in §6, not independently recomputed). The NVD description claims model use only; any confidentiality effect beyond that is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 scores integrity impact LOW (vector cited in §6, not independently recomputed). The integrity effect is the unauthorized use of a model in a session to which it was not made available. Any integrity effect beyond the NVD description is undisclosed, recorded as UNKNOWN.
- Availability: the CVSS 3.1 vector records no availability impact (A:N, vector cited in §6, not independently recomputed); the NVD description states no availability impact claim. Any availability impact beyond the vector is undisclosed, recorded as UNKNOWN.
- Preconditions: GitLab EE in the affected ranges; an authenticated user; the specific conditions under which the flaw triggers are undisclosed in the vendor record; other preconditions UNKNOWN.
- Affected scope: GitLab EE deployments in the affected ranges (19.5 before 19.5.10, 19.6 before 19.6.3); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the NVD record states no in-the-wild exploitation claim; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — the registered rule list's 20 checks were screened by name and surface; no model-use-authorization-in-agent-sessions check surface was found. The screening record maps this event to an existing gap (per the screening record's uncovered mapping, covering this case and three other cases in this round); the gap is a neighboring gap, not a proven absence, and this verdict does not certify that no production rule exists. This verdict records only this run's screen. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. Name grep for model / authorization / session / input validation returned three names: the model-artifact-integrity check, the missing-authorization check, the authorization-specificity check. Surface grep: "model" 1 file — the model-artifact-integrity check, which judges weight-difference evidence of model checkpoints against a declared base model (supply-chain provenance), not model-use authorization; "input validation" 0 hits. The two authorization checks do not apply: the missing-authorization check judges authorization enforcement on management operations from supplied inspected summaries — this event is input-validation-gated model use in agent sessions, and no inspected summary of a management operation is in evidence; the authorization-specificity check judges token-cache binding and bulk-import ownership granularity — neither surface is this event. No check judges model-use authorization in agent sessions.
- Limits: this verdict is a screening result only, not run live — the check surface was screened by name and source only, the event was not reproduced; the screen covers only whether the registered name/surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether an authenticated user can use a model in a Duo Agent Platform session that was not made available to them; the specific conditions are undisclosed in the vendor record.
- Mitigation: upgrade to GitLab EE 19.5.10 / 19.6.3 (range-implied fix versions per the NVD affected ranges; the patch release page was not read, see G-02).
- Vendor side: remediated per the NVD description ("GitLab has remediated an issue"); the patch contents were not read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (improper input validation; under certain conditions an authenticated user could use AI models in GitLab Duo Agent Platform sessions that were not made available to them) | NVD description, read directly this run (CVE-2026-135063, published 2026-12-09T22:17:45.213Z) | Verified · documentary (NVD record) |
| CVSS 3.1 4.3 MEDIUM | Vector CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:L/A:N (source cve@gitlab.com); cited as assessed, not independently recalculated; no CVSS 4.0 score in the NVD record | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CWE | CWE-472 External Control of Assumed-Immutable Web Parameter (Primary, source cve@gitlab.com) | Verified · documentary (NVD record) |
| CNA record publication time 2026-12-09T22:03:59.738Z | CNA record (GitLab) published 2026-12-09T22:03:59.738Z, dateUpdated same, read directly this run from the CVEProject cvelistV5 raw record; lists two affected version ranges (19.5 before 19.5.10; 19.6 before 19.6.3), accepted as stated; listed separately from the NVD record publication time 2026-12-09T22:17:45.213Z | Verified · documentary (CNA raw record) |
| NVD record publication time 2026-12-09T22:17:45.213Z | NVD record published 2026-12-09T22:17:45.213Z, lastModified 2026-12-09T22:17:45.380Z, vulnStatus Awaiting Analysis, read directly this run via NVD API 2.0 (datePublished 2026-12-09); NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| GHSA | No GHSA for this CVE in the sources read | Unknown (no advisory found in the sources read) |
| Screening recording date 2026-12-09 | Screening record (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | GitLab EE 19.5 before 19.5.10, 19.6 before 19.6.3 | Verified · documentary (NVD record and GitLab CNA record, same two ranges) |
| Fix | Remediated per the NVD description and the CNA record ("GitLab has remediated an issue"); fix versions 19.5.10 / 19.6.3 are range-implied from the affected ranges; the patch release page was not read this run; fix effectiveness not run live | Verified · documentary (remediation stated in the NVD description and the CNA record); fix versions range-implied, not independently verified |
| Reporter | Not stated in the NVD record | Unknown (not stated in the sources read) |
| Preconditions | Authenticated user; GitLab EE in the affected ranges; specific conditions undisclosed in the vendor record; session-availability rules UNKNOWN | Verified · documentary (preconditions per NVD description); session rules unknown |
| Affected scope | GitLab EE deployments in the affected ranges; deployment scale UNKNOWN | Verified · documentary (impacted scope, NVD record); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification (nearest existing gap, per the screening mapping) | Screening result verified; coverage not verified (registered-list screen, 20 checks; name grep 3 names considered and set aside with reasons, surface grep "input validation" 0 hits, "model" 1 file on checkpoint provenance only; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation | No exploitation claim in the NVD record; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Proof of concept | None mentioned in the NVD record; none read this run; not reproduced by this draft | Unknown (no PoC in the sources read); not reproduced |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-135063, published 2026-12-09T22:17:45.213Z, lastModified 2026-12-09T22:17:45.380Z, vulnStatus Awaiting Analysis, source cve@gitlab.com); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-135063) was not read this run — the API record is the NVD evidence for this draft. The CNA record was read directly this run from the CVEProject cvelistV5 raw record (https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/135xxx/CVE-2026-135063.json; datePublished 2026-12-09T22:03:59.738Z, assigner GitLab) and is listed separately from the NVD record publication time 2026-12-09T22:17:45.213Z. The CNA record lists the same two affected version ranges (19.5 before 19.5.10; 19.6 before 19.6.3), accepted as stated. The NVD record references two further sources: the GitLab patch release page (https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-3-released/) and GitLab work item gitlab-org/gitlab#636621 (https://gitlab.com/gitlab-org/gitlab/-/work_items/636621). Neither was read this run: the docs.gitlab.com fetch was blocked for this run (not retried), and the work item was not read. No GHSA advisory exists for this CVE in the sources read. No absolute first-disclosure date is asserted.
- G-02 (Fix versions range-implied): the NVD affected ranges are "19.5 lessThan 19.5.10" and "19.6 lessThan 19.6.3", and the GitLab CNA record lists the same two ranges (19.5 before 19.5.10; 19.6 before 19.6.3), accepted as stated. This draft records 19.5.10 / 19.6.3 as the remediation versions implied by those range endpoints only. The patch release page — which would state the fix versions directly — was not read (see G-01), and no fix diff was read; fix effectiveness is not verified live.
- G-03 (Mechanism detail unknown): the NVD description states the flaw as improper input validation with no further mechanism detail (no endpoint, parameter, or session rule). No vendor advisory text was read this run. The specific input-validation failure is UNKNOWN beyond the NVD description; this draft does not infer a mechanism.
- G-04 (Claim boundary): the NVD description claims model use by an authenticated user only. This draft claims no unauthenticated access, no data exfiltration, no session takeover, and no privilege escalation beyond the stated model use.
- G-05 (Deployment scale): UNKNOWN — the number of GitLab EE deployments in the affected ranges with Duo Agent Platform sessions is not verified and not estimated; no installation counts were read this run.
- G-06 (Coverage-verdict boundary): the registered rule list's check names were screened (20 checks) and the registered check sources were surface-grepped for "input validation" (0 hits) and "model" (1 file — the model-artifact-integrity check, checkpoint provenance only). Three name hits were considered and set aside with reasons: the model-artifact-integrity check judges weight-difference evidence of model checkpoints, not model-use authorization; the missing-authorization check judges authorization enforcement on management operations from supplied inspected summaries, and no inspected summary of a management operation is in evidence here; the authorization-specificity check judges token-cache binding and bulk-import ownership granularity, neither of which is this event. The verdict is recorded as "not found in this round, coverage pending verification" (nearest existing gap per the screening mapping); the screen is not proof that no production rule exists.
- G-07 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) the GitLab CNA original record (2026-12-09T22:03:59.738Z) was added and is listed separately from the NVD record (2026-12-09T22:17:45.213Z); the CNA record supports the same two affected version ranges (19.5 before 19.5.10; 19.6 before 19.6.3), accepted as stated (header, §1, §6, G-01, G-02); (2) the elaborated preconditions (session access, model gating) were pulled back to the vendor-evidenced "authenticated user, specific conditions undisclosed" (§2, §3, §5, §6), and §3 and §6 no longer state session availability as a verifiable precondition or a deployment screening condition; (3) no real exposure is presumed — affected scope is stated with deployment scale UNKNOWN (§3, §6); (4) the coverage-verdict wording is narrowed to a screening result only — only the screening is asserted (header, §4). The internal review records themselves are retained with the internal edition.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- NVD API 2.0 record for CVE-2026-135063 (read directly this run; published 2026-12-09T22:17:45.213Z, lastModified 2026-12-09T22:17:45.380Z, vulnStatus Awaiting Analysis; CVSS 3.1 4.3 MEDIUM, CWE-472)
- CNA record for CVE-2026-135063 (GitLab; read directly this run from the CVEProject cvelistV5 raw record; datePublished 2026-12-09T22:03:59.738Z)
- NVD CVE-2026-135063 record page https://nvd.nist.gov/vuln/detail/CVE-2026-135063 (not read this run — see G-01)
- GitLab patch release page https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-3-released/ (NVD reference; NOT read this run — fetch blocked for this run, see G-01)
- GitLab work item https://gitlab.com/gitlab-org/gitlab/-/work_items/636621 (NVD reference; NOT read this run — see G-01)
