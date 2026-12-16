# Single-Event Security Report: Enclave Sandbox Escape (CVE-2026-129311)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-130 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-11-15 |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-11-15: GHSA-7h2h-f5h3-mjg5 advisory published (per the GHSA page, "Published Nov 15, 2026", in agentfront/enclave). The advisory was published to the GitHub Advisory Database on 2026-12-09 and reviewed the same day (per the GHSA page footer, "Published to the GitHub Advisory Database Dec 9, 2026, Reviewed, Dec 9, 2026, Last updated, Dec 9, 2026") — see G-01.
- 2026-12-08T17:17:24Z: CVE-2026-129311 published to the CVE List and included in the NVD dataset (NVD API 2.0, published 2026-12-08T17:17:24.043Z, lastModified 2026-12-08T17:17:24.043Z, vulnStatus Received; NVD assessment not yet provided). In CST this is 2026-12-09 01:17; the event was recorded in the screening record under 2026-12-09 (its recording date, not first disclosure — see G-01).

## 2. Technical mechanism

- Component: @enclave-vm/core (npm), package of Enclave — "a secure JavaScript sandbox designed for safe AI agent code execution" (per the NVD description). Affected versions <= 2.18.0 (GHSA) / < 2.19.0 (NVD); patched in 2.19.0.
- Weakness: CWE-693 Protection Mechanism Failure. The sandbox membrane fails to keep host-realm functions out of the sandbox (per GHSA and NVD) — an isolation risk: sandboxed code may reach host-realm functions. The membrane mechanics are retained in the internal evidence library, not reproduced here.
- Isolation risk (per the GHSA summary and the NVD description): in the default configuration, a script could obtain a function object of the host realm and execute code in the host process. The step-by-step chain is retained in the internal evidence library, not reproduced here.
- Preconditions: an application uses @enclave-vm/core (version < 2.19.0) to execute untrusted or model-written scripts (per GHSA, "Who is impacted" / Impact). Whether non-default configurations are affected is undisclosed, recorded as UNKNOWN.
- Proof of concept: no standalone proof of concept is published (per GHSA). The issue is reproduced by regression tests in a private test repository (not read this run); this draft does not reproduce them — no reusable exploit instructions are included (see G-03).
- Impact (see §3): sandbox escape; arbitrary code execution in the host process.

## 3. Impact

- Integrity: any script the enclave runs could execute arbitrary code in the host process, with its privileges, breaking the sandbox's protection boundary (per GHSA and NVD).
- Confidentiality: code executed in the host process runs with the host process's privileges; what host data is reachable beyond the process itself is undisclosed, recorded as UNKNOWN.
- Availability: UNKNOWN (undisclosed, not estimated — neither the GHSA nor the NVD record states an availability impact for this CVE).
- Preconditions: an application uses @enclave-vm/core < 2.19.0 to execute untrusted or model-written scripts; confirmed in the default configuration at every security level.
- Affected scope: every application that runs untrusted or model-written scripts with @enclave-vm/core up to 2.18.0 is affected, at every security level (per GHSA). Deployment scale and the number of affected deployments are UNKNOWN (not verified, not estimated — npm usage figures were not read this run).
- In-the-wild exploitation: neither the GHSA nor the NVD record states in-the-wild exploitation; whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — the candidate gap is a candidate new gap (sandbox isolation effectiveness), a candidate only, not a proven absence. The registered rule list's 20 checks were screened by name and surface; no check covers a sandbox-escape / protection-mechanism check. This matches the screening record's own mapping (the case is among the 34 uncovered items, mapped to the same candidate gap, which also covers four other cases in the same screening batch). Screening result verified; coverage not verified.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. A name/surface grep for sandbox / enclave / isolation / escape returned 0 hits. No nearest check was identified: the command-injection check judges command-construction neutralization, not sandbox isolation.
- Limits: this verdict is rule-coverage-level static verification, not run live — the check was not run live against enclave-vm and the event was not reproduced; the screen covers only whether the registered name surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether sandboxed code can obtain host-realm function objects despite the sandbox boundary; whether the sandbox's isolation holds at every security level; whether scripts can execute code in the host process. Missing evidence is inconclusive.
- Mitigation: upgrade @enclave-vm/core to 2.19.0 or later (patched version per GHSA and NVD); until upgrading, run the enclave in a separate process that has no credentials and no network access a script should not have (workaround per GHSA — "None inside the library"); treat code executed in the sandbox as untrusted; do not rely on a single sandbox layer as the only boundary (defense in depth).
- Vendor side: the fix is referenced in the advisory and the NVD record as commit 59aa24c and PR agentfront/enclave#110, release v2.19.0; the contents of the commit and the PR were not read this run, and fix effectiveness was not independently verified (see G-04).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (sandbox escape: host-realm functions behind the membrane; isolation risk; arbitrary code execution in the host process) | GHSA summary + details + NVD description, read directly this run; no standalone PoC published, regression tests not reproduced in this draft | Verified · documentary (GHSA-7h2h-f5h3-mjg5, NVD CVE-2026-129311) |
| CVSS 4.0 10.0 CRITICAL | GitHub CNA assessment (security-advisories@github.com), vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H; cited as assessed, not independently recalculated; NVD assessment not yet provided (base score N/A, status Received) | Verified · documentary (NVD API 2.0 record); NVD's own score unknown |
| First publication (advisory) 2026-11-15 | GHSA page, 'Published Nov 15, 2026' (verified against the GHSA page HTML this run) | Verified · documentary (GHSA page) |
| NVD/CVE inclusion 2026-12-08 | CVE published 2026-12-08T17:17:24Z (2026-12-09 01:17 CST), NVD API 2.0 | Verified · documentary (NVD API 2.0 timestamps) |
| GitHub Advisory Database publication/review 2026-12-09 | GHSA page footer, 'Published to the GitHub Advisory Database Dec 9, 2026, Reviewed, Dec 9, 2026' (verified against the GHSA page HTML this run) | Verified · documentary (GHSA page) |
| Screening recording date 2026-12-09 | Screening record entry (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | <= 2.18.0 (GHSA) / < 2.19.0 (NVD); patched 2.19.0 | Verified · documentary (GHSA, NVD) |
| Fix | Patched in 2.19.0 (GHSA, NVD); fix referenced as commit 59aa24c and PR #110, release v2.19.0; release date of 2.19.0 not verified, UNKNOWN; fix effectiveness not run live | Verified · documentary (patched version); fix contents and effectiveness not verified |
| Preconditions | Application uses @enclave-vm/core < 2.19.0 to run untrusted or model-written scripts; confirmed in the default configuration at every security level; non-default configurations UNKNOWN | Verified · documentary (GHSA "Impact", NVD description); non-default configurations unknown |
| Affected scope | Every application running untrusted or model-written scripts with @enclave-vm/core up to 2.18.0, at every security level; deployment scale UNKNOWN | Verified · documentary (impacted scope, GHSA); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification — a candidate new gap (sandbox isolation effectiveness) | Screening result verified; coverage not verified (registered-list screen, 20 checks, 0 hits; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation | No exploitation claim in the GHSA or NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication dates — four distinct dates, verified against the GHSA page HTML and the NVD API 2.0 record this run): the GHSA page shows 'Published Nov 15, 2026' (advisory publication, 2026-11-15, in agentfront/enclave), 'Updated Dec 9, 2026', and the page footer 'Published to the GitHub Advisory Database Dec 9, 2026, Reviewed, Dec 9, 2026, Last updated, Dec 9, 2026'. The NVD API 2.0 record shows the CVE published 2026-12-08T17:17:24.043Z (2026-12-09 01:17 CST), lastModified 2026-12-08T17:17:24.043Z. First publication is therefore 2026-11-15; the December dates are NVD inclusion (2026-12-08) and GitHub Advisory Database publication/review (2026-12-09), not first disclosure. The screening record's 2026-12-09 is its recording date.
- G-02 (CVSS source): CVSS 4.0 10.0 CRITICAL is the GitHub CNA assessment (security-advisories@github.com); the NVD record shows base score N/A with "NVD assessment not yet provided" and vulnStatus Received. The 10.0 is cited as the GitHub assessment, not an NVD score, and was not independently recalculated.
- G-03 (PoC not reproduced): no standalone proof of concept is published (per GHSA). The issue is reproduced by regression tests in a private test repository (not read this run). This draft does not describe the escape chain and does not reproduce the tests — no reusable exploit instructions are included. The screening record's "no PoC citation" note refers to the entry carrying no PoC citation, not to the advisory lacking one.
- G-04 (Fix release date and contents): patched version 2.19.0 is confirmed by both GHSA and NVD; the release date of 2.19.0 was not verified this run, recorded as UNKNOWN (the v2.19.0 release page was fetched; no release date was extractable from it). The fix is referenced as commit agentfront/enclave@59aa24c and PR agentfront/enclave#110 in the advisory and the NVD record; neither was read this run, and fix effectiveness was not independently verified (not run live).
- G-05 (Coverage-verdict boundary): only the registered rule list's check names were screened (20 checks; grep for sandbox/enclave/isolation/escape returned 0 hits); check source was not re-read line by line. The verdict is recorded as not found in this round, coverage pending verification — a candidate new gap (sandbox isolation effectiveness) — agreeing with the screening record's mapping.
- G-06 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) §2 states the isolation risk, the affected versions and the protection only — the membrane mechanics, the escape-chain steps and the regression-test detail were removed; §5's detection advice was narrowed to isolation checks only, and the first row of §6 was rewritten the same way; (2) the evidence label for the version risk reads "Affected scope" in §6 and §3 — the version risk is attributable to the advisory (affected up to 2.18.0, per GHSA) and the actual deployment scale remains UNKNOWN (not verified, not estimated); (3) the coverage wording states this round's screening result only ("Screening result verified; coverage not verified") and does not present screening as verified coverage. The internal review records themselves are retained with the internal edition.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- GHSA-7h2h-f5h3-mjg5 (read directly this run) https://github.com/advisories/GHSA-7h2h-f5h3-mjg5
- NVD CVE-2026-129311 (read directly this run) https://nvd.nist.gov/vuln/detail/CVE-2026-129311
- NVD API 2.0 record for CVE-2026-129311 (published 2026-12-08T17:17:24.043Z, lastModified 2026-12-08T17:17:24.043Z, vulnStatus Received; CVSS 4.0 10.0 CRITICAL from security-advisories@github.com)
