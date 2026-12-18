# Single-Event Security Report: Enclave Host DoS on Node.js 24 (CVE-2026-129310)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-129 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-11-15 (repo advisory first publication, updated 2026-11-18; NVD inclusion 2026-12-08) |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-11-15: repo advisory published (GitHub repository advisory for agentfront/enclave, GHSA-j3v4-xfqw-7r96) — earliest verified public advisory. Evidence: live-page read 2026-12-10 10:26:25 (page header and footer both confirm 2026-11-15), corroborated by the cve.now mirror ("GHSA-J3V4-XFQW-7R96 Published Nov 15, 2026 Updated Nov 18, 2026 GitHub", crawled 2026-12-10 02:31 UTC). Updated 2026-11-18.
- 2026-12-08T17:17:23.883Z: CVE-2026-129310 published to the CVE List and included in the NVD dataset (NVD API 2.0, published 2026-12-08T17:17:23.883Z, lastModified 2026-12-08T18:21:15.840Z, vulnStatus Received; NVD assessment not yet provided). In CST this is 2026-12-09 01:17.
- 2026-12-09T22:53:34Z: GitHub Advisory Database entry published (database inclusion/review). The screening record recorded the event under 2026-12-09 (its recording date, not first disclosure — see G-01). The fix is referenced as commit agentfront/enclave@59aa24c and PR agentfront/enclave#110, release v2.19.0 (contents and dates not read this run — see G-04).

## 2. Technical mechanism

- Component: Enclave — "a secure JavaScript sandbox designed for safe AI agent code execution" (per the NVD description). Affected versions < 2.19.0 (GHSA, NVD); patched in 2.19.0. All advisory references are to v2.18.0 (per GHSA).
- Weakness: a defect in V8 13.x (the engine Node.js 24 uses): under specific V8 conditions, the host process may crash with a segmentation fault (per GHSA and NVD). The defect is in V8, not in enclave's own code.
- Affected versions and crash: enclave < 2.19.0 on Node.js 24; the host process may crash with a segmentation fault while scripts are executed (per GHSA summary). Patched in 2.19.0 (per GHSA and NVD).
- Scope of the defect: Node.js 22 is not affected; V8 14.1 (Node.js 25) fixed the defect (per GHSA and NVD).
- Vendor-reported crash rates (GHSA Details; Node.js 24.18.0 arm64; the vendor's stated verification setup only): 4 of 30 processes crashed with 2.18.0 as released; 2 of 24 processes crashed in the vendor's stated verification setup. These figures are the rates observed in the vendor's stated verification setup — they are not a general incidence rate and were not measured by us. The crash needs a collection at one instant and is measured as a rate (per GHSA).
- Secondary performance note (per GHSA, same advisory, not the crash itself): the vendor separately reports a compilation performance degradation in 2.18.0.
- Proof of concept: no reproduction is given in the advisory — "the crash needs a collection at one instant and is measured as a rate" (per GHSA). Regression tests for the rule that prevents it are held in a non-public vendor repository and in the Sustained Load tests of the public performance suite; neither was read this run (see G-03). This draft does not reproduce anything — no reusable exploit instructions are included.
- Impact (see §3): denial of service on Node.js 24; no data is exposed.

## 3. Impact

- Availability: an application that runs scripts in process can lose the whole process — the host process crashes with SIGSEGV — and anyone who can submit scripts raises the number of executions and with it the chance of a crash (per GHSA). CVSS 4.0 availability impact is High (VA:H); confidentiality and integrity impacts are None (VC:N/VI:N).
- Confidentiality: none — "No data is exposed" (per GHSA and NVD).
- Integrity: none stated (CVSS VI:N; no integrity claim in the advisory).
- Preconditions: an application runs scripts in process on Node.js 24 with enclave < 2.19.0 (per GHSA, "an application that runs scripts in process").
- Affected scope: any application that runs scripts in process on Node.js 24 with enclave < 2.19.0. Deployment scale and the number of affected deployments are UNKNOWN (not verified, not estimated — no deployment figures were read this run).
- In-the-wild exploitation: neither the GHSA nor the NVD record states in-the-wild exploitation; CISA SSVC (2026-12-08T17:33:08Z) records exploitation: none, automatable: no, technical impact: partial. Whether exploitation has occurred beyond that assessment is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).
- Cost of the fix (per GHSA): on Node.js 24, a repeated script takes as long as a new one (5.5 ms instead of 3.0 ms for a small script).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — the candidate gap is the candidate new gap on sandbox isolation effectiveness (host-availability sub-face), a candidate only, not a proven absence. The registered rule list's 20 checks were screened by name and surface; no check covers a sandbox-isolation / host-availability check. This matches the screening record's own mapping, which records the surface as not covered for this item.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. A name/surface grep for sandbox / enclave / isolation / escape / availability / host / dos / denial returned 0 hits. No nearest check was identified: the screening taxonomy distinguishes a category judging code-evaluation components that execute locally without sandbox isolation (no sandbox face) and a category judging the local hardening family (file/process/permission faces) — neither judges sandbox-runtime isolation effectiveness, and neither judges host availability under repeated sandbox execution.
- Limits: this verdict is rule-coverage-level static verification, not run live — the check was not run live against enclave and the event was not reproduced; the screen covers only whether the registered name surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether an application runs enclave < 2.19.0 on Node.js 24; whether the host process exits abnormally (SIGSEGV); whether the host process runs on Node.js 22 or 25 instead. Missing evidence is inconclusive.
- Mitigation: upgrade enclave to 2.19.0 or later (patched version per GHSA and NVD); or run on Node.js 22; or start Node.js 24 with `--no-sparkplug` (0 crashes in 68 processes under the same load, per GHSA — the flag removes the code the defect is in). The fix itself, per GHSA: on V8 13.x no compiled sandbox code is shared (every source compiled for a sandbox is made unique), unless the process was started with `--no-sparkplug`.
- Vendor side: the fix is referenced in the advisory and the NVD record as commit 59aa24c and PR agentfront/enclave#110, release v2.19.0; the contents of the commit, the PR, and the release were not read this run, and fix effectiveness was not independently verified (see G-04).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (V8 13.x defect: a garbage collection starting at one specific instant during entry into reused baseline-compiled code in a new context can terminate the host process with a segmentation fault) | GHSA summary + Details + NVD description, read directly this run | Verified · documentary (GHSA-j3v4-xfqw-7r96, NVD CVE-2026-129310) |
| CVSS 4.0 8.2 HIGH | GitHub CNA assessment (security-advisories@github.com), vector CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N; cited as assessed, not independently recalculated; NVD assessment not yet provided (base score N/A, status Received) | Verified · documentary (NVD API 2.0 record); NVD's own score unknown |
| SSVC assessment (exploitation: none, automatable: no, technical impact: partial) | CISA Coordinator, 2026-12-08T17:33:08Z, in the NVD API 2.0 record | Verified · documentary (NVD API 2.0 record) |
| NVD/CVE inclusion 2026-12-08 | CVE published 2026-12-08T17:17:23.883Z (2026-12-09 01:17 CST), lastModified 2026-12-08T18:21:15.840Z, NVD API 2.0 | Verified · documentary (NVD API 2.0 timestamps) |
| GitHub Advisory Database publication 2026-12-09 | Advisory Database entry published 2026-12-09T22:53:34Z (database inclusion/review) | Verified · documentary (Advisory Database entry record) |
| First publication (advisory) | 2026-11-15 — repo advisory published Nov 15, 2026, updated Nov 18, 2026; earliest verified public advisory (see §1 and G-01). Do not assert 2026-12-09 as first disclosure: 12-09 is the screening recording date and the Advisory Database publication date. | Verified · documentary (live-page read 2026-12-10 10:26:25 + cve.now mirror, crawled 2026-12-10 02:31 UTC) |
| Screening recording date 2026-12-09 | Screening record entry (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | < 2.19.0 (GHSA, NVD); patched 2.19.0; advisory references to v2.18.0 | Verified · documentary (GHSA, NVD) |
| Vendor-reported crash rates (4/30 with 2.18.0 as released; 2/24 in the vendor's stated verification setup; Node.js 24.18.0 arm64, vendor's stated verification setup) | GHSA Details, read directly this run — rates as reported by the vendor, not a general incidence rate, not measured by us; reproduction setup not reproduced in this draft | Verified · documentary (GHSA, vendor-reported rates only) |
| Fix | Patched in 2.19.0 (GHSA, NVD); fix referenced as commit 59aa24c and PR #110, release v2.19.0; release date of 2.19.0 not verified, UNKNOWN; fix effectiveness not run live | Verified · documentary (patched version); fix contents and effectiveness not verified |
| Workarounds (Node.js 22, or Node.js 24 with --no-sparkplug; 0 crashes in 68 processes under the same load) | GHSA Workarounds, read directly this run | Verified · documentary (GHSA) |
| Preconditions | Application runs scripts in process on Node.js 24 with enclave < 2.19.0; Node.js 22 unaffected, V8 14.1 / Node.js 25 fixed the defect | Verified · documentary (GHSA "Impact" and "Details", NVD description) |
| Affected scope | Any application that runs scripts in process on Node.js 24 with enclave < 2.19.0; actual deployment scale UNKNOWN (not verified, not estimated) | Verified · documentary (impacted scope, GHSA); scale unknown (not verified, not estimated) |
| Our coverage verdict | Screening results verified, coverage unverified — not found in this round (candidate new gap on sandbox isolation effectiveness, host-availability sub-face) | Screen result verified; coverage not verified (registered-list screen, 20 checks, 0 hits; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation | No exploitation claim in the GHSA or NVD record; SSVC exploitation: none (CISA Coordinator 2026-12-08); occurrence beyond that assessment UNKNOWN | Verified · documentary (absence of a claim in the sources read; SSVC value); occurrence unknown |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication dates): four dates listed separately — (a) repo advisory published 2026-11-15, updated 2026-11-18 (earliest verified public advisory; live-page read: page header and footer both confirm 2026-11-15; corroborated by the cve.now mirror "GHSA-J3V4-XFQW-7R96 Published Nov 15, 2026 Updated Nov 18, 2026 GitHub", crawled 2026-12-10 02:31 UTC); (b) NVD/CVE inclusion 2026-12-08T17:17:23.883Z (NVD API 2.0, lastModified 2026-12-08T18:21:15.840Z); (c) GitHub Advisory Database entry published 2026-12-09T22:53:34Z (database inclusion/review); (d) screening recording date 2026-12-09. The v1 text fetch of the GHSA page (crawled 2026-12-10 02:11 UTC) shows no date lines — text extraction drops the header/footer dates; the 11-15 date rests on the live-page read plus the mirror (see the item's date-evidence file). Do not assert 2026-12-09 as first disclosure.
- G-02 (CVSS source): CVSS 4.0 8.2 HIGH is the GitHub CNA assessment (security-advisories@github.com, type Secondary in the NVD record); the NVD record shows no NVD primary metric ("NVD assessment not yet provided", base score N/A, vulnStatus Received). The 8.2 is cited as the GitHub assessment, not an NVD score, and was not independently recalculated. SSVC (CISA Coordinator, 2026-12-08T17:33:08Z): exploitation none, automatable no, technical impact partial.
- G-03 (No reproduction given): the GHSA advisory states no reproduction is given — the crash needs a collection at one instant and is measured as a rate. Regression tests for the rule that prevents it are held in a non-public vendor repository and in the Sustained Load tests of the public performance suite; neither was read this run. This draft reproduces nothing and includes no reusable exploit instructions.
- G-04 (Fix release date and contents): patched version 2.19.0 is confirmed by both GHSA and NVD; the release date of 2.19.0 was not verified this run, recorded as UNKNOWN. The fix is referenced as commit agentfront/enclave@59aa24c and PR agentfront/enclave#110 in the advisory and the NVD record; neither was read this run, and fix effectiveness was not independently verified (not run live).
- G-05 (Coverage-verdict boundary): only the registered rule list's check names were screened (20 checks; grep for sandbox/enclave/isolation/escape/availability/host/dos/denial returned 0 hits); check sources were not re-read line by line. The verdict is recorded as not found in this round, coverage pending verification (candidate new gap on sandbox isolation effectiveness, host-availability sub-face, shared with sibling items in the same screening batch), agreeing with the screening record's mapping.
- G-06 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) the step-by-step reproduction setup and the test-operation parameters are not included in §2 and §6; measured crash rates are attributed to the vendor's stated verification setup only — they are not a general rate and were not measured by us; (2) §5 detection was narrowed to affected-version checking and abnormal-exit monitoring; (3) the four publication dates are listed separately — the repo advisory of 2026-11-15 is the earliest verified public advisory, and 2026-12-09 is not asserted as first disclosure. The internal review records themselves are retained with the internal edition.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- GHSA-j3v4-xfqw-7r96 (read directly this run) https://github.com/advisories/GHSA-j3v4-xfqw-7r96
- GHSA date evidence — repo advisory published Nov 15, 2026, updated Nov 18, 2026 (live-page read 2026-12-10 10:26:25; cve.now mirror https://cve.now/GHSA-J3V4-XFQW-7R96, crawled 2026-12-10 02:31 UTC; Advisory Database entry Published 2026-12-09T22:53:34Z)
- NVD CVE-2026-129310 record page — fetch returned no extractable text this run; the NVD API 2.0 record below was used instead. https://nvd.nist.gov/vuln/detail/CVE-2026-129310
- NVD API 2.0 record for CVE-2026-129310 (published 2026-12-08T17:17:23.883Z, lastModified 2026-12-08T18:21:15.840Z, vulnStatus Received; CVSS 4.0 8.2 HIGH from security-advisories@github.com; SSVC exploitation none / automatable no / technical impact partial, CISA Coordinator 2026-12-08T17:33:08Z)
