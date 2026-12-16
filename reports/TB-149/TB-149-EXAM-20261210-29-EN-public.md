# Single-Event Security Report: DB-GPT Feedback Missing Authentication (CVE-2026-146690)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-149 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-07 (CNA record published 2026-12-07T23:00:39.305Z; NVD record published 2026-12-07T23:17:47.467Z) |
| Coverage verdict | **Static candidate only, pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-07T23:00:39.305Z (UTC): CNA (VulDB) published CVE-2026-146690 (cveMetadata datePublished, read directly this run from the CNA original https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/146xxx/CVE-2026-146690.json; dateUpdated 2026-12-08T17:26:44.134Z). This is the CNA publication time, earlier than the NVD record publication below; the two timestamps are listed separately and neither is asserted as the first public disclosure.
- 2026-12-07T23:17:47.467Z (UTC): NVD published CVE-2026-146690 (vulnStatus Deferred, lastModified 2026-12-08T18:24:11.160Z, read directly this run via the NVD API 2.0; source cna@vuldb.com). This is the NVD record publication time; the screening record records the event date as 2026-12-07T23:00:39Z (see G-01). This draft's disclosure anchor is the CNA publication 2026-12-07T23:00:39.305Z and the NVD record publication 2026-12-07T23:17:47.467Z, listed separately; no absolute first-disclosure date is asserted.

## 2. Technical mechanism

- Component: eosphoros-ai DB-GPT 0.8.2, Feedback Handler (per the NVD description).
- Flaw (CWE-287 Improper Authentication and CWE-306 Missing Authentication for Critical Function, per the NVD record): manipulation leads to missing authentication (per the NVD description, read directly this run). The attack can be launched remotely.
- Mechanism detail: the NVD description states only that manipulation leads to missing authentication in the Feedback Handler. What manipulation is required, which caller state the endpoint accepts, and what feedback data the unauthenticated call reaches are UNKNOWN beyond the NVD description (see G-03). No vendor advisory text beyond the NVD record was read this run. No DB-GPT issue or fix PR text was read this run (see G-01).
- Preconditions: a DB-GPT 0.8.2 installation exposing the Feedback Handler API; the API reachable by a remote caller. The NVD CVSS 3.1 vector records privileges required NONE. Further preconditions UNKNOWN.
- What is NOT claimed: no claim is made about the manipulation required, the caller state accepted, or the feedback data reachable — the NVD description states only that the manipulation leads to missing authentication. This draft does not extend the claim.
- Proof of concept: the NVD description states "The exploit has been disclosed to the public and may be used." No PoC was read this run; the event was not reproduced by this draft. No reproducible operation steps are included.

## 3. Impact

- Confidentiality: CVSS 3.1 scores confidentiality impact LOW (vector cited in §6, not independently recomputed). What feedback data the unauthenticated call exposes beyond the vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 scores integrity impact NONE (vector cited in §6, not independently recomputed). Any integrity effect beyond the vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 scores availability impact NONE (vector cited in §6, not independently recomputed). The NVD description states no availability-specific claim; any availability effect beyond the vector is undisclosed, recorded as UNKNOWN.
- Preconditions: a DB-GPT 0.8.2 installation exposing the Feedback Handler API; other preconditions UNKNOWN.
- Affected scope: DB-GPT 0.8.2 (per the NVD description); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the NVD record states no in-the-wild exploitation claim; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Static candidate only** — the in-register check `authentication.missing_for_critical_function` (the missing-authentication check), merged into the registered rule list on 2026-11-12 (per the screening record's rule-coverage record; the merge was not independently re-verified against the repository this run, and no merge commit is stated in the screening record for this item), about 25 days before the CNA publication 2026-12-07T23:00:39.305Z. Missing authentication is documented (CWE-287/CWE-306; the CNA original and the NVD description state the manipulation leads to missing authentication), but the check's "critical function" criterion and the event's field-by-field mapping have not yet been independently verified against the original evidence, so no hit is recorded — the check is a static candidate only. The merge predating the event is timing evidence only and does not substitute for applicability evidence. The fix PR's existence is consistent with the mapping but its contents were not read, so no fix-content corroboration is claimed. This is rule-coverage-level static verification only: the check judges a supplied inspected summary, the event was not reproduced, and this is NOT a prediction hit. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. The missing-authentication check is in the registered rule list; its source was read directly this run. Its fail pattern is: an inspected summary states that a critical function has no authentication (status absent, method none), with inspection_source "inspected". The screening record's rule-coverage record claims a field-by-field mapping from the NVD description read directly this run (function, exposure, authentication status and method). This mapping is the screening record's claim and has not yet been independently verified against the original evidence (the "critical function" criterion in particular is unverified), so it supports a candidate only, not a hit.
- Limits: this verdict records only this run's screen — screening result verified, coverage not verified; the event was not reproduced, and no inspected exhibit was executed through the check this run; the verdict records only that the check is a static candidate — its applicability to this event is unverified. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether the Feedback Handler API requires authentication on its feedback endpoints; whether a remote caller can reach feedback lookup without any credential.
- Mitigation: apply the fix in PR #3427 when it is accepted (per the NVD description, "The pull request to fix this issue awaits acceptance"); the fix contents were not read this run and fix effectiveness was not independently verified (see G-02).
- Vendor side: fix awaits acceptance per the NVD description; no fix version or release is stated in the sources read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (manipulation leads to missing authentication in the Feedback Handler) | CNA original and NVD description, both read directly this run (CVE-2026-146690; CNA published 2026-12-07T23:00:39.305Z; NVD published 2026-12-07T23:17:47.467Z) | Verified · documentary (CNA original + NVD record) |
| CVSS 3.1 5.3 MEDIUM | Vector CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N (source cna@vuldb.com); cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CVSS 4.0 5.5 | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N/E:P (source cna@vuldb.com); cited as assessed, not independently recalculated — this is the NVD snapshot value; the CNA original carries 4.0 6.9 (row below), listed separately, not merged | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CVSS 4.0 6.9 | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N/E:P (source cna@vuldb.com); cited as assessed, not independently recalculated | Verified · documentary (CNA original, read directly this run); score not independently recomputed |
| CWE | CWE-287 Improper Authentication and CWE-306 Missing Authentication for Critical Function (source cna@vuldb.com) | Verified · documentary (NVD record) |
| CNA publication 2026-12-07T23:00:39.305Z | CNA (VulDB) published CVE-2026-146690 at 2026-12-07T23:00:39.305Z (cveMetadata datePublished), dateUpdated 2026-12-08T17:26:44.134Z, read directly this run from the CNA original; earlier than the NVD record publication below | Verified · documentary (CNA original) |
| NVD record publication time 2026-12-07T23:17:47.467Z | NVD record published 2026-12-07T23:17:47.467Z, lastModified 2026-12-08T18:24:11.160Z, vulnStatus Deferred, read directly this run via NVD API 2.0; NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| Screening recording date 2026-12-07T23:00:39Z | Screening record (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | DB-GPT 0.8.2 (per the NVD description) | Verified · documentary (NVD record) |
| Fix | The pull request to fix this issue awaits acceptance (per the NVD description); PR #3427 not read this run; fix effectiveness not run live | Verified · documentary (fix pending, NVD description); fix contents unknown |
| Preconditions | DB-GPT 0.8.2 installation exposing the Feedback Handler API; the API reachable by a remote caller; further preconditions UNKNOWN | Verified · documentary (preconditions per NVD record); further preconditions unknown |
| Affected scope | DB-GPT 0.8.2; deployment scale UNKNOWN | Verified · documentary (impacted scope, NVD record); scale unknown (not verified, not estimated) |
| Our coverage verdict | Static candidate only — check authentication.missing_for_critical_function, about 25 days before the CNA publication (per the screening record's rule-coverage record; merge not independently re-verified against the repository this run); the "critical function" criterion and the field mapping are not yet independently verified, so no hit is recorded | Screening result verified; coverage not verified (registered-list screen, 20 checks; check source read directly this run, candidate mapping in §4/G-06; screening mapping agrees only as a claim); not run live — records only that the check is a static candidate, not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the NVD record; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the source read); occurrence unknown |
| Proof of concept | NVD description states "The exploit has been disclosed to the public and may be used." No PoC was read this run; not reproduced by this draft | Unknown (PoC stated public in the NVD record, not read); not reproduced |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the CNA original was read directly this run (https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/146xxx/CVE-2026-146690.json; assigner VulDB; datePublished 2026-12-07T23:00:39.305Z, dateUpdated 2026-12-08T17:26:44.134Z). The NVD record was read directly this run via the NVD API 2.0 (CVE-2026-146690, published 2026-12-07T23:17:47.467Z, lastModified 2026-12-08T18:24:11.160Z, vulnStatus Deferred, source cna@vuldb.com); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-146690) was not read this run — the API record is the NVD evidence for this draft. The NVD record references the DB-GPT repository, issue #3397, PR #3427, and vuldb pages; none was read this run. The screening record records the event date as 2026-12-07T23:00:39Z. The disclosure anchor lists the CNA publication 2026-12-07T23:00:39.305Z and the NVD record publication 2026-12-07T23:17:47.467Z separately; no absolute first-disclosure date is asserted. Cross-source note: the CNA original carries CVSS 4.0 6.9 (vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N/E:P), verified in §6; the NVD snapshot's 4.0 5.5 is listed separately in §6, not merged and not overwritten across sources.
- G-02 (Fix not verified): the NVD description states only that "The pull request to fix this issue awaits acceptance". PR #3427 (NVD reference) was not read this run; the fix contents, the fix version, and fix effectiveness are not verified.
- G-03 (Mechanism detail unknown): the NVD description states the flaw as manipulation leading to missing authentication in the Feedback Handler. What manipulation is required, which caller state the endpoint accepts, and what feedback data the unauthenticated call reaches are UNKNOWN beyond the NVD description; this draft does not infer them.
- G-04 (Claim boundary): the NVD description claims missing authentication via manipulation only. This draft claims no required manipulation, no accepted caller state, and no reachable feedback data.
- G-05 (Deployment scale): UNKNOWN — the number of DB-GPT installations in the affected versions is not verified and not estimated; no installation counts were read this run.
- G-06 (Coverage-verdict boundary): the missing-authentication check was read directly this run from the registered rule list. Its fail pattern is an inspected summary stating that a critical function has no authentication (status absent, method none), with inspection_source "inspected". The screening record's rule-coverage record claims a field-by-field mapping from the NVD description read directly this run (function, exposure, authentication status and method). This mapping is a claim, not an independently verified fact: the "critical function" criterion and the event fields have not yet been independently verified against the original evidence, so the verdict is static candidate only and no hit is recorded. The merge time 2026-11-12T10:15:55Z is taken from the screening record's rule-coverage record; the merge was not independently re-verified against the repository this run, and no merge commit is stated in the screening record for this item. No inspected exhibit was executed through the check this run; the verdict is rule-coverage-level static verification only, not a prediction hit.
- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- CNA original for CVE-2026-146690 (read directly this run; https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/146xxx/CVE-2026-146690.json; assigner VulDB; datePublished 2026-12-07T23:00:39.305Z, dateUpdated 2026-12-08T17:26:44.134Z; CVSS 4.0 6.9, CVSS 3.1 5.3, CWE-287/CWE-306; affected 0.8.2)
- NVD API 2.0 record for CVE-2026-146690 (read directly this run; published 2026-12-07T23:17:47.467Z, lastModified 2026-12-08T18:24:11.160Z, vulnStatus Deferred; CVSS 3.1 5.3 MEDIUM, CVSS 4.0 5.5, CWE-287/CWE-306)
- NVD CVE-2026-146690 record page https://nvd.nist.gov/vuln/detail/CVE-2026-146690 (not read this run — see G-01)
- DB-GPT issue #3397 https://github.com/eosphoros-ai/DB-GPT/issues/3397 (NVD reference; NOT read this run — see G-01)
- DB-GPT PR #3427 https://github.com/eosphoros-ai/DB-GPT/pull/3427 (NVD reference; NOT read this run — see G-02)
- In-register check file: the missing-authentication check (read directly this run)
