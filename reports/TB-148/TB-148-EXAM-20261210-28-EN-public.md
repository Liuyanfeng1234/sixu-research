# Single-Event Security Report: DB-GPT Evaluate Serve API Authorization Bypass (CVE-2026-146689)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-148 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-07 (CNA record published 2026-12-07T22:30:25.586Z; NVD record published 2026-12-07T23:17:47.157Z) |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-07T22:30:25.586Z (UTC): CNA (VulDB) published CVE-2026-146689 (cveMetadata datePublished, read directly this run from the CNA original https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/146xxx/CVE-2026-146689.json; dateUpdated 2026-12-08T18:05:58.804Z). This is the CNA publication time, earlier than the NVD record publication below; the two timestamps are listed separately and neither is asserted as the first public disclosure.
- 2026-12-07T23:17:47.157Z (UTC): NVD published CVE-2026-146689 (vulnStatus Deferred, lastModified 2026-12-08T19:18:48.480Z, read directly this run via the NVD API 2.0; source cna@vuldb.com). This is the NVD record publication time; the screening record records the event date as 2026-12-07T23:17:00Z (see G-01). This draft's disclosure anchor is the CNA publication 2026-12-07T22:30:25.586Z and the NVD record publication 2026-12-07T23:17:47.157Z, listed separately; no absolute first-disclosure date is asserted.

## 2. Technical mechanism

- Component: eosphoros-ai DB-GPT up to 0.8.3, Evaluate Serve API (per the NVD description).
- Flaw (CWE-285 Improper Authorization and CWE-639 Authorization Bypass Through User-Controlled Key, per the NVD record): manipulation causes authorization bypass (per the NVD description, read directly this run). The attack can be initiated remotely.
- Mechanism detail: the NVD description states only that manipulation causes authorization bypass in the Evaluate Serve API. Which authorization check is bypassed, what input value is required, and what data or operation the bypass reaches are UNKNOWN beyond the NVD description (see G-03). No vendor advisory text beyond the NVD record was read this run. No DB-GPT issue or fix PR text was read this run (see G-01).
- Preconditions: a DB-GPT installation in the affected versions (up to 0.8.3, per the NVD description) exposing the Evaluate Serve API; the API reachable by a remote caller. The NVD CVSS 3.1 vector records privileges required NONE; no authentication prerequisite is stated in the NVD description. Further preconditions UNKNOWN.
- What is NOT claimed: no claim is made about which authorization check is bypassed, what input value is required, or what data the bypass exposes — the NVD description states only that the manipulation causes authorization bypass. This draft does not extend the claim.
- Proof of concept: the NVD description states "The exploit has been published and may be used." No PoC was read this run; the event was not reproduced by this draft. No reproducible operation steps are included.

## 3. Impact

- Confidentiality: CVSS 3.1 scores confidentiality impact LOW (vector cited in §6, not independently recomputed). What data the bypass exposes beyond the vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 scores integrity impact NONE (vector cited in §6, not independently recomputed). Any integrity effect beyond the vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 scores availability impact NONE (vector cited in §6, not independently recomputed). The NVD description states no availability-specific claim; any availability effect beyond the vector is undisclosed, recorded as UNKNOWN.
- Preconditions: a DB-GPT installation in the affected versions (up to 0.8.3) exposing the Evaluate Serve API; other preconditions UNKNOWN.
- Affected scope: DB-GPT installations up to 0.8.3 (per the NVD description); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the NVD record states no in-the-wild exploitation claim; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — the registered rule list's 20 checks were screened by name and surface; no evaluate-serve authorization-bypass check surface was found. The screening record maps this event to an existing gap (per the screening record's uncovered mapping, covering only this case in this round); the gap is a neighboring gap, not a proven absence, and this verdict does not certify that no production rule exists. This verdict records only this run's screen. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. Name grep for auth / authorization / credential / evaluate returned four names: the authorization-specificity check, the gateway-credential-override check, the missing-authentication check, the missing-authorization check. Surface grep: the endpoint and argument names 0 hits; "authorization bypass" 0 hits; "bypass" 2 files — the gateway-credential-override check and the statement-boundary-enforcement check — neither on an evaluate-serve authorization bypass. The four names do not apply: the missing-authorization check judges authorization enforcement on management operations (absent enforcement or a self-assignable privileged scope) — the NVD description states argument manipulation causing bypass in an Evaluate Serve API function, not an unenforced management operation or a self-assignable scope; the authorization-specificity check judges token-cache binding and bulk-import ownership granularity — neither surface is this event; the missing-authentication check judges authentication existence for a critical function — the defect here is an authorization bypass, not an absent authentication check, and the NVD description does not state authentication is absent; the gateway-credential-override check judges caller override of a gateway-managed upstream credential (a caller-supplied value forwarded as the upstream credential) — this event has no caller-supplied credential value and no gateway route. No check judges an authorization bypass in an evaluate-serve API function.
- Limits: this verdict records only this round's screen — screening result verified, coverage not verified; the check surface was screened by name and source only, the event was not reproduced; the screen covers only whether the registered name/surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether the Evaluate Serve API enforces authorization on its evaluation endpoints; whether a remote caller can reach evaluation data without the authorization the endpoint is meant to require.
- Mitigation: apply the fix in PR #3451 when it is accepted (per the NVD description, "The pull request to fix this issue awaits acceptance"); the fix contents were not read this run and fix effectiveness was not independently verified (see G-02).
- Vendor side: fix awaits acceptance per the NVD description; no fix version or release is stated in the sources read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (manipulation causes authorization bypass in the Evaluate Serve API) | CNA original and NVD description, both read directly this run (CVE-2026-146689; CNA published 2026-12-07T22:30:25.586Z; NVD published 2026-12-07T23:17:47.157Z) | Verified · documentary (CNA original + NVD record) |
| CVSS 3.1 5.3 MEDIUM | Vector CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N (source cna@vuldb.com); cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CVSS 4.0 5.5 | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N/E:P (source cna@vuldb.com); cited as assessed, not independently recalculated — this is the NVD snapshot value; the CNA original carries 4.0 6.9 (row below), listed separately, not merged | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CVSS 4.0 6.9 | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N/E:P (source cna@vuldb.com); cited as assessed, not independently recalculated | Verified · documentary (CNA original, read directly this run); score not independently recomputed |
| CWE | CWE-285 Improper Authorization and CWE-639 Authorization Bypass Through User-Controlled Key (source cna@vuldb.com) | Verified · documentary (NVD record) |
| CNA publication 2026-12-07T22:30:25.586Z | CNA (VulDB) published CVE-2026-146689 at 2026-12-07T22:30:25.586Z (cveMetadata datePublished), dateUpdated 2026-12-08T18:05:58.804Z, read directly this run from the CNA original; earlier than the NVD record publication below | Verified · documentary (CNA original) |
| NVD record publication time 2026-12-07T23:17:47.157Z | NVD record published 2026-12-07T23:17:47.157Z, lastModified 2026-12-08T19:18:48.480Z, vulnStatus Deferred, read directly this run via NVD API 2.0; NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| Screening recording date 2026-12-07T23:17:00Z | Screening record (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | DB-GPT up to 0.8.3 (per the NVD description; CNA original lists 0.8.0–0.8.3 affected) | Verified · documentary (NVD record + CNA original) |
| Fix | The pull request to fix this issue awaits acceptance (per the NVD description); PR #3451 not read this run; fix effectiveness not run live | Verified · documentary (fix pending, NVD description); fix contents unknown |
| Preconditions | DB-GPT installation in the affected versions exposing the Evaluate Serve API; the API reachable by a remote caller; further preconditions UNKNOWN | Verified · documentary (preconditions per NVD record); further preconditions unknown |
| Affected scope | DB-GPT installations up to 0.8.3; deployment scale UNKNOWN | Verified · documentary (impacted scope, NVD record); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification (nearest existing gap, per the screening mapping) | Screening result verified; coverage not verified (registered-list screen, 20 checks; name grep 4 names considered and set aside with reasons, surface grep for the endpoint and argument names 0 hits, "authorization bypass" 0 hits, "bypass" 2 files neither on evaluate-serve authorization bypass; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation | No exploitation claim in the NVD record; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the source read); occurrence unknown |
| Proof of concept | NVD description states "The exploit has been published and may be used." No PoC was read this run; not reproduced by this draft | Unknown (PoC stated public in the NVD record, not read); not reproduced |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the CNA original was read directly this run (https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/146xxx/CVE-2026-146689.json; assigner VulDB; datePublished 2026-12-07T22:30:25.586Z, dateUpdated 2026-12-08T18:05:58.804Z). The NVD record was read directly this run via the NVD API 2.0 (CVE-2026-146689, published 2026-12-07T23:17:47.157Z, lastModified 2026-12-08T19:18:48.480Z, vulnStatus Deferred, source cna@vuldb.com); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-146689) was not read this run — the API record is the NVD evidence for this draft. The NVD record references the DB-GPT repository, issue #3396, PR #3451, and vuldb pages; none was read this run. The screening record records the event date as 2026-12-07T23:17:00Z. The disclosure anchor lists the CNA publication 2026-12-07T22:30:25.586Z and the NVD record publication 2026-12-07T23:17:47.157Z separately; neither the NVD timestamp nor the CNA dateUpdated timestamp is used to write a first publication. No absolute first-disclosure date is asserted. Cross-source note: the CNA original carries CVSS 4.0 6.9 while the NVD snapshot carries CVSS 4.0 5.5 for the same vector metrics — the two values are listed separately in §6, not merged and not overwritten across sources.
- G-02 (Fix not verified): the NVD description states only that "The pull request to fix this issue awaits acceptance". PR #3451 (NVD reference) was not read this run; the fix contents, the fix version, and fix effectiveness are not verified.
- G-03 (Mechanism detail unknown): the NVD description states the flaw as manipulation causing authorization bypass in the Evaluate Serve API. Which authorization check is bypassed, what input value is required, and what data or operation the bypass reaches are UNKNOWN beyond the NVD description; this draft does not infer them.
- G-04 (Claim boundary): the NVD description claims authorization bypass via manipulation only. This draft claims no specific bypassed check, no required input value, and no exposed data.
- G-05 (Deployment scale): UNKNOWN — the number of DB-GPT installations in the affected versions is not verified and not estimated; no installation counts were read this run.
- G-06 (Coverage-verdict boundary): the registered rule list's check names were screened (20 checks) and the registered check sources were surface-grepped for the endpoint and argument names (0 hits each) and for "authorization bypass" (0 hits); "bypass" hit 2 files (the gateway-credential-override check, the statement-boundary-enforcement check), neither on an evaluate-serve authorization bypass. Four name hits were considered and set aside with reasons: the missing-authorization check (management-operation authorization enforcement — the event is argument manipulation causing bypass, not an unenforced management operation or a self-assignable scope); the authorization-specificity check (cache-key/import granularity — not this event); the missing-authentication check (authentication existence for a critical function — the defect is authorization bypass, not absent authentication); the gateway-credential-override check (caller-supplied upstream credential replacement — no caller-supplied credential value here). The verdict is recorded as "not found in this round, coverage pending verification" (nearest existing gap per the screening mapping); the screen is not proof that no production rule exists.
- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- CNA original for CVE-2026-146689 (read directly this run; https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/146xxx/CVE-2026-146689.json; assigner VulDB; datePublished 2026-12-07T22:30:25.586Z, dateUpdated 2026-12-08T18:05:58.804Z; CVSS 4.0 6.9, CVSS 3.1 5.3, CWE-285/CWE-639; affected 0.8.0–0.8.3)
- NVD API 2.0 record for CVE-2026-146689 (read directly this run; published 2026-12-07T23:17:47.157Z, lastModified 2026-12-08T19:18:48.480Z, vulnStatus Deferred; CVSS 3.1 5.3 MEDIUM, CVSS 4.0 5.5, CWE-285/CWE-639)
- NVD CVE-2026-146689 record page https://nvd.nist.gov/vuln/detail/CVE-2026-146689 (not read this run — see G-01)
- DB-GPT issue #3396 https://github.com/eosphoros-ai/DB-GPT/issues/3396 (NVD reference; NOT read this run — see G-01)
- DB-GPT PR #3451 https://github.com/eosphoros-ai/DB-GPT/pull/3451 (NVD reference; NOT read this run — see G-02)
