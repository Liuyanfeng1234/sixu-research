# Single-Event Security Report: OpenAI4S Research Agent DNS Rebinding RCE (CVE-2026-79757)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-135 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-07-15 (vendor advisory published 2026-07-15, day precision) |
| Coverage verdict | **Static candidate only, listed singly for the later-stage command handling** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-07-15: vendor advisory GHSA-fm3g-2c7x-8qj8 public (vendor repository security-advisories index page, read directly this run, crawled 2026-12-10 06:50 UTC — entry 'GHSA-fm3g-2c7x-8qj8 published Jul 15, 2026'; the advisory page body re-read this run carries no date field — see G-01). To carding (2026-12-10) this is 148 days.
- 2026-11-12T10:20:43Z: the in-register check `command_injection.unneutralized_construction` (the command-construction check) was merged into the registered rule list (merge commit 7576007e) — after the vendor advisory was already public (2026-07-15); the check does not predate the event (see §4 for the coverage timing).
- 2026-12-09T16:16:51.117Z (2026-12-10 00:16:51 CST): NVD publishes the CVE-2026-79757 record (vulnStatus Received; lastModified 2026-12-09T22:17:59.643Z; sourceIdentifier security-advisories@github.com) — a later database record, not first publication. The screening record records the event under 2026-12-09 (its recording date — see G-01).
- 2026-12-09T22:03:10Z (2026-12-10 06:03:10 CST): CISA Coordinator SSVC assessment recorded in the NVD record (exploitation: poc; automatable: no; technicalImpact: total).
- Fix: version 0.1.0 (per the NVD description and references to the v0.1.0 release tag and fix commit 9b3bef7a); the fix release date is UNKNOWN (see G-04).

## 2. Technical mechanism

- Component: OpenAI4S (PKU-YuanGroup), "a pure-standard-library hybrid Code-as-Action scientific research agent" (per the NVD description). Affected versions < 0.1.0; fixed in 0.1.0.
- Weakness: CWE-78 Improper Neutralization of Special Elements used in an OS Command (OS Command Injection), and CWE-346 Origin Validation Error (per the NVD record).
- Flaw (per the NVD description and the GHSA advisory, in prose): an origin validation error (CWE-346) in the OpenAI4S daemon's protection of its mutating endpoints; separately, user-supplied input can reach an operating-system command without sanitization (OS command injection, CWE-78). Combined effect: arbitrary operating-system commands can run with the daemon user's privileges without authentication. Affected versions are < 0.1.0; fixed in 0.1.0.
- Preconditions: user interaction is required (CVSS 3.1 UI:R). Whether other entry points or non-default configurations are affected is undisclosed, recorded as UNKNOWN.
- Proof of concept: the GHSA advisory contains a PoC section. This draft does not reproduce it — no reusable exploit instructions are included (see G-03). The CISA SSVC assessment records exploitation: poc, which is an SSVC label, not a verified reproduction by this draft.
- Impact (see §3): unauthenticated remote code execution as the daemon user.

## 3. Impact

- Confidentiality: HIGH (CVSS 3.1 C:H) — arbitrary operating-system commands run with the daemon user's privileges; the exact data reachable is undisclosed, recorded as UNKNOWN, not estimated. The advisory states an attacker can read files accessible to the daemon user; which files those are in any given deployment is UNKNOWN.
- Integrity: HIGH (CVSS 3.1 I:H) — arbitrary command execution with the daemon user's privileges; the exact execution consequences are undisclosed, recorded as UNKNOWN.
- Availability: HIGH (CVSS 3.1 A:H) — arbitrary command execution; the exact availability consequences are undisclosed, recorded as UNKNOWN.
- Scope: CHANGED (CVSS 3.1 S:C) — the exploit escapes the web context into the host OS (per the advisory).
- Preconditions: user interaction is required (CVSS 3.1 UI:R).
- Affected scope: any user running `openai4s serve` is affected (per the GHSA advisory, "Impact"); the deployment surface (how many installations run an affected version) is unverified, recorded as UNKNOWN, not estimated.
- In-the-wild exploitation: UNKNOWN (not verified, as of 2026-12-10; the SSVC exploitation value "poc" records that a proof of concept exists — it is an SSVC assessment, not a verified claim of in-the-wild exploitation, and no exploitation-in-the-wild claim appears in the sources read in this run).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Static candidate only, listed singly for the later-stage command handling** — the in-register check `command_injection.unneutralized_construction` (the command-construction check) exists (merged 2026-11-12T10:20:43Z). The rule is listed singly as a static candidate for the later-stage command handling (user-supplied input reaching an operating-system command without neutralization); it does not represent coverage of the whole chain — the earlier stages of the chain are outside this check and are not covered by this verdict. This verdict is rule-coverage-level static verification only: the check was not run live against OpenAI4S and the vulnerability was not reproduced. It is not a prediction hit. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Field mapping for the later-stage command handling only (per the screening record's rule-coverage-hit entry #3): a post-stage command-handling candidate — whether this mapping matches the rule as implemented is not established by original evidence in this run; the verdict is a static candidate only.
- Timing: the check was merged on 2026-11-12T10:20:43Z (merge commit 7576007e) — after the vendor advisory was public on 2026-07-15. The check does not predate the event; the v1 claim "about 27 days before the public date" is withdrawn (2026-12-09 is a later database record, not first publication). No prediction claim is made.
- Limits: this verdict confirms only that the rule exists; whether its fail criterion matches this event's fields (its applicability) was not verified in this run. It does not certify detection effectiveness against a live OpenAI4S installation, and it does not claim the check was executed on this event. It does not represent coverage of the whole chain. The companion origin-validation surface (CWE-346) is a separate surface from the command-construction check and is not covered by this verdict; whether any in-registry check covers it is not asserted here. Re-verify if the registered rule list moves.

- Rule surface: the registered rule list's 20 checks were screened by name and surface. The command-construction check was merged on 2026-11-12T10:20:43Z (merge commit 7576007e5472188708868d99911e465f3a95401b, per the screening record's rule-coverage-hit entry #3); its rule identifier and fail logic were verified in a sibling run in this round against the same registered version. This verdict covers only the rule-level static determination for the registered version, not run live; re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Upgrade to OpenAI4S 0.1.0 (per the NVD description and the v0.1.0 release-tag reference); fix effectiveness is unverified (not run live).
- Detection: check whether a local daemon's mutating endpoints carry an origin validation defect (CWE-346); whether user-supplied input can reach an operating-system command without neutralization (CWE-78); whether token authentication is enforced for local access.
- Mitigation until upgrade: do not run the daemon with default loopback settings while browsing untrusted pages; require token authentication even in loopback mode; validate that the Host header resolves to a loopback address before accepting mutating requests; treat all caller-supplied input as untrusted.
- Evidence level: the upgrade and detection advice in this section is not verified (not run live); fix effectiveness is unverified (fixed version 0.1.0 per the NVD record, release date UNKNOWN, see G-04).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Vulnerability existence and mechanism (Origin/Host guard does not verify that the Host value resolves to a loopback address, CWE-346; user-supplied input can reach an operating-system command without neutralization, CWE-78; post-stage command-handling candidate; affected versions < 0.1.0; protection: enforce token authentication for local access, verify loopback resolution, never let user-supplied input reach an operating-system command without sanitization) | Risk as stated in §2, from the NVD description and the GHSA advisory read directly in this run; PoC in the advisory not reproduced in this draft | Verified · documentary (NVD API 2.0 record, GHSA-fm3g-2c7x-8qj8) |
| CVSS 3.1 8.3 HIGH | NVD record read directly in this run (vector CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:C/C:H/I:H/A:H, source security-advisories@github.com), not independently recalculated; GHSA summary states 8.6, see G-02 | Verified · documentary (NVD API 2.0 record); GHSA 8.6 noted as a discrepancy |
| CVE identifier CVE-2026-79757 | NVD record read directly in this run | Verified · documentary |
| CWE-78 and CWE-346 | NVD record read directly in this run (weaknesses, source security-advisories@github.com) | Verified · documentary |
| NVD record publication date (later database record) 2026-12-09T16:16:51Z | NVD published 2026-12-09T16:16:51.117Z per the bundled NVD JSON; vendor advisory was public 2026-07-15 (vendor repository advisory index, read directly this run), so the NVD record is a later record, not first publication (see G-01) | Verified · documentary |
| Vendor advisory publication date 2026-07-15 | Vendor advisory GHSA-fm3g-2c7x-8qj8 public 2026-07-15 (vendor repository security-advisories index page, read directly this run, crawled 2026-12-10 06:50 UTC); the advisory page body re-read this run carries no date field (see G-01) | Verified · documentary (vendor repository advisory index) |
| CISA SSVC assessment (exploitation: poc; automatable: no; technicalImpact: total) | NVD record, SSVC timestamp 2026-12-09T22:03:10Z, role CISA Coordinator | Verified · documentary (NVD API 2.0 record); an SSVC label, not a verified reproduction |
| Affected versions < 0.1.0 | CNA record affected range < 0.1.0 (vendor PKU-YuanGroup, product OpenAI4S), read directly in this run; listed separately: the project advisory's structured field lists only 0.0.1 — the two sources do not state the same range | Verified · documentary |
| Fixed version 0.1.0 | NVD description ("fixed in version 0.1.0") and references to the v0.1.0 release tag and fix commit 9b3bef7a; release date UNKNOWN (see G-04) | Verified · documentary for the version; Unknown for the release date |
| Our coverage verdict (static candidate only, later-stage command handling) | Check exists (merge commit 7576007e, 2026-11-12T10:20:43Z, after the advisory's 2026-07-15 publication); field mapping in §4 covers the later-stage command handling only; does not cover the whole chain | Candidate only (the screening record's entry #3 records a hit; this report records candidate only); static only, not run live |
| In-the-wild exploitation | UNKNOWN (not verified, as of 2026-12-10; SSVC exploitation "poc" is an SSVC assessment, not a verified exploitation claim) | Unknown (not verified) |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Disclosure-date anchor): the earliest verified public date is the vendor advisory's 2026-07-15 (GHSA-fm3g-2c7x-8qj8), confirmed from the vendor repository's security-advisories index page read directly this run (crawled 2026-12-10 06:50 UTC; entry reads 'GHSA-fm3g-2c7x-8qj8 published Jul 15, 2026'). The advisory page body re-read in full this run (580 lines, crawled 2026-12-10 06:42 UTC) carries no Published/Updated date field; the GitHub API returned 403, OSV returned 404 for this GHSA id, and the Wayback Machine holds no snapshot — so no finer timestamp than the day is available, and the date is used at day precision. The NVD published timestamp 2026-12-09T16:16:51.117Z (2026-12-10 00:16:51 CST) is a later database record, not first publication. The screening record's 2026-12-09 is its recording date. To carding (2026-12-10) the advisory's 2026-07-15 is 148 days, so timeliness ④ is 0 (see grading note).
- G-02 (CVSS discrepancy): the GHSA advisory summary states "CVSS Base Score: 8.6 (High)", while the NVD record's CVSS 3.1 metric from the same source (security-advisories@github.com) is baseScore 8.3 with vector CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:C/C:H/I:H/A:H. This draft cites 8.3 as the NVD record value (matching the exam entry) and records 8.6 only as the advisory's stated value; neither was independently recalculated. Which of the two the CNA intends as current is UNKNOWN.
- G-03 (PoC not reproduced): the GHSA advisory contains a PoC section. This draft does not reproduce any of it — no reusable exploit instructions, reproduction steps, or reproduction artifacts are included. The only PoC claim made here is the SSVC label "public PoC (SSVC exploitation: poc)" from the NVD record. The advisory's own reproduction claims are not repeated here and are not verified by this draft (not run live).
- G-04 (Fix release date and contents UNKNOWN): the fixed version 0.1.0 is confirmed by the NVD description and the release-tag reference, but the release date of 0.1.0 was not verified this run, recorded as UNKNOWN. The fix commit 9b3bef7aa38cb1cbc226cf45e64ebaf4149b1029 and the v0.1.0 release tag are listed as references in the NVD record; neither was read this run, and fix effectiveness was not independently verified (not run live).
- G-05 (Coverage-verdict boundary): the verdict is recorded as a static candidate only, listed singly for the later-stage command handling. The field mapping in §4 is a reading of the NVD description and the GHSA advisory read in this run plus the registered rule list (the command-construction check); the rule's applicability to this event is not established by original evidence in this run — the check source's rule identifier and fail logic were verified in a sibling run in this round against the same registered version, not re-read line by line in this run. The check was not executed live against OpenAI4S. The origin-validation aspect (CWE-346) is outside this check's field mapping and is not covered by this verdict; the verdict does not represent coverage of the whole chain. The screening record's hit record (#3) is not re-adjudicated here.
- G-06 (CISA KEV status UNKNOWN): the NVD record carries no KEV field and no KEV listing was found in the sources read in this run; KEV status is recorded as UNKNOWN, not inferred.
- G-07 (Source-read notes): the NVD record page https://nvd.nist.gov/vuln/detail/CVE-2026-79757 returned no extractable text to the reader this run, so all NVD facts here come from the NVD API 2.0 record (services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-79757, crawled 2026-12-10 03:31 UTC). The global advisory URL https://github.com/advisories/GHSA-fm3g-2c7x-8qj8 returned HTTP 404 to the reader this run; the repo-scoped advisory page https://github.com/PKU-YuanGroup/OpenAI4S/security/advisories/GHSA-fm3g-2c7x-8qj8 read in full (580 lines, crawled 2026-12-10 03:31 UTC). The 404 is a reader/fetch artifact, not a finding about the advisory.

- G-08 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) the timeline was corrected — the vendor advisory was public on 2026-07-15, the check was merged after the advisory, and the NVD record of 2026-12-09 is a later database record; the "about 27 days before the public date" claim was withdrawn (header, §1, §4, §6, G-01); (2) the coverage verdict was downgraded from a rule-coverage hit to a static candidate only, listed singly for the later-stage command handling, and does not cover the whole chain (§4, §6, G-05); (3) the disclosure-date provenance was confirmed from the vendor repository's security-advisories index page read directly this run, and the date is used at day precision; (4) §2, §3, §5 and §6 keep only the risk, the affected scope, the fixed version and the protection wording, and the §4 field mapping is recorded as a claimed mapping, not verified against the rule as implemented. The internal review records themselves are retained with the internal edition.
- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- NVD API 2.0 record for CVE-2026-79757 (read directly this run; published 2026-12-09T16:16:51.117Z, lastModified 2026-12-09T22:17:59.643Z, vulnStatus Received; CVSS 3.1 8.3 HIGH from security-advisories@github.com; SSVC exploitation: poc, CISA Coordinator, 2026-12-09T22:03:10Z; CWE-78, CWE-346) — https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-79757
- NVD record page https://nvd.nist.gov/vuln/detail/CVE-2026-79757 (no extractable text to the reader this run; facts taken from the API record instead — see G-07)
- GHSA-fm3g-2c7x-8qj8 (read directly this run, repo-scoped page) https://github.com/PKU-YuanGroup/OpenAI4S/security/advisories/GHSA-fm3g-2c7x-8qj8
- Vendor repository security-advisories index page (read directly this run, crawled 2026-12-10 06:50 UTC): 'GHSA-fm3g-2c7x-8qj8 published Jul 15, 2026' — first-hand source for the advisory publication date; the advisory page body (580 lines, crawled 2026-12-10 06:42 UTC) carries no date field
