# Single-Event Security Report: Enclave Sandbox Escape (CVE-2026-103934)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-128 |
| Publication date | 2026-12-10 |
| Event public date | Advisory published 2026-07-26 (GHSA); NVD/CVE inclusion 2026-12-08; GitHub Advisory Database publication/review 2026-12-09 |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-07-26: GHSA-r2vf-x7cg-3g52 advisory published (per the GHSA page, "Published Jul 26, 2026"). The advisory was published to the GitHub Advisory Database on 2026-12-09 and reviewed the same day (per the GHSA page footer, "Published to the GitHub Advisory Database Dec 9, 2026, Reviewed, Dec 9, 2026, Last updated, Dec 9, 2026") — see G-01.

## 2. Technical mechanism

- Component: @enclave-vm/core (npm), package of Enclave — "a secure JavaScript sandbox designed for safe AI agent code execution" (per the NVD description). Affected versions <= 2.15.0 (GHSA) / < 2.15.1 (NVD); patched in 2.15.1.
- Weakness: CWE-693 Protection Mechanism Failure. Two weaknesses in the sandbox, combinable to escape it (per GHSA and NVD):
  1. Object property access is not sanitized properly: property names computed at runtime — for example a constructor string built with String.fromCharCode — were not checked by the static property access rules (per NVD).
  2. Proxy access is limited by depth of 10, which can be bypassed: the secure proxy that wraps host values returned the raw underlying object once its recursion depth exceeded 10, and the depth can be exceeded by accessing Function.prototype.bind many times (per GHSA and NVD).
- Escape chain (per the NVD description, in prose): starting from the then property of the promise returned by callTool, a script could read Function.prototype.bind repeatedly to exceed the proxy depth, obtain an unwrapped host function, and read its constructor to reach the host Function constructor. This allows untrusted code to execute arbitrary code outside the sandbox, for example to read the environment of the host process.
- Preconditions: an application uses enclave-vm (version < 2.15.1) to execute untrusted code in a sandboxed environment (per GHSA, "Who is impacted"); the documented chain starts from the promise returned by callTool. Whether other entry points reach the same chain is undisclosed, recorded as UNKNOWN.
- Proof of concept: the GHSA advisory contains a PoC code block (read directly this run). This report does not reproduce it — no reusable exploit instructions are included; the chain is described in prose per the NVD description (see G-03).
- Impact (see §3): sandbox escape; arbitrary code execution outside the sandbox.

## 3. Impact

- Integrity: untrusted code executed inside the sandbox can escape and execute arbitrary code outside it, breaking the sandbox's protection boundary (per GHSA and NVD).
- Confidentiality: the host process environment can be read from escaped code (per the NVD example); what other host data is reachable is undisclosed, recorded as UNKNOWN.
- Availability: UNKNOWN (undisclosed, not estimated — neither the GHSA nor the NVD record states an availability impact for this CVE; the separate Enclave host-DoS issue is TB-129).
- Preconditions: an application uses enclave-vm < 2.15.1 to execute untrusted code in a sandboxed environment; the documented chain starts from the promise returned by callTool.
- Actual exposure: any application using enclave-vm to execute untrusted code in a sandboxed environment (per GHSA, "Who is impacted"). Deployment scale and the number of affected deployments are UNKNOWN (not verified, not estimated — npm usage figures were not read this run).
- In-the-wild exploitation: neither the GHSA nor the NVD record states in-the-wild exploitation; whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — a candidate gap category (sandbox isolation effectiveness) only, not a proven absence. The 20 registered checks were screened by name and surface; no check covers a sandbox-escape / protection-mechanism check.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. A name/surface grep for sandbox / enclave / isolation / escape returned 0 hits. No nearest check was identified: the command-injection check judges command-construction neutralization, not sandbox isolation.
- Limits: this verdict is rule-coverage-level static verification, not run live — the check was not run live against enclave-vm and the event was not reproduced; the screen covers only whether the registered name surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether untrusted code inside the sandbox can reach host Function constructors (e.g. via runtime-computed property names); whether the proxy wrapping host values returns raw objects past a recursion depth; whether sandboxed code can read the host process environment. Missing evidence is inconclusive.
- Mitigation: upgrade @enclave-vm/core to 2.15.1 or later (patched version per GHSA and NVD); treat code executed in the sandbox as untrusted; do not rely on a single sandbox layer as the only boundary (defense in depth).
- Vendor side: the fix is referenced in the advisory and the NVD record as commit 140dbea and PR agentfront/enclave#76; the contents of the commit and the PR were not read this run, and fix effectiveness was not independently verified (see G-04).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (two sandbox weaknesses combine to escape: unsanitized runtime-computed property access + proxy depth limit bypassable via repeated Function.prototype.bind, reaching the host Function constructor) | GHSA summary + NVD description, read directly this run; chain described in prose per NVD; PoC code in the advisory not reproduced in this report | Verified · documentary (GHSA-r2vf-x7cg-3g52, NVD CVE-2026-103934) |
| CVSS 4.0 10.0 CRITICAL | GitHub CNA assessment (security-advisories@github.com), vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H; cited as assessed, not independently recalculated; NVD assessment not yet provided (base score N/A, status Received) | Verified · documentary (NVD API 2.0 record); NVD's own score unknown |
| First publication (advisory) 2026-07-26 | GHSA page, 'Published Jul 26, 2026' (verified against the GHSA page this run) | Verified · documentary (GHSA page) |
| NVD/CVE inclusion 2026-12-08 | CVE published 2026-12-08T17:17:22Z (2026-12-09 01:17 CST), NVD API 2.0 | Verified · documentary (NVD API 2.0 timestamps) |
| GitHub Advisory Database publication/review 2026-12-09 | GHSA page footer, 'Published to the GitHub Advisory Database Dec 9, 2026, Reviewed, Dec 9, 2026' (verified against the GHSA page this run) | Verified · documentary (GHSA page) |
| Affected versions | <= 2.15.0 (GHSA) / < 2.15.1 (NVD); patched 2.15.1 | Verified · documentary (GHSA, NVD) |
| Fix | Patched in 2.15.1 (GHSA, NVD); fix referenced as commit 140dbea and PR #76; release date of 2.15.1 not verified, UNKNOWN; fix effectiveness not run live | Verified · documentary (patched version); fix contents and effectiveness not verified |
| Preconditions | Application uses enclave-vm < 2.15.1 to execute untrusted code in a sandbox; documented chain starts from the promise returned by callTool; other entry points UNKNOWN | Verified · documentary (GHSA "Who is impacted", NVD description); other entry points unknown |
| Actual exposure | Any application using enclave-vm to execute untrusted code in a sandboxed environment; deployment scale UNKNOWN | Verified · documentary (impacted scope, GHSA); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification (a candidate gap category, sandbox isolation effectiveness) | Screen result verified; coverage not verified (a registered-list screen, 20 checks, 0 hits); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation | No exploitation claim in the GHSA or NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication dates — three distinct dates, verified against the GHSA page this run): the GHSA page shows 'Published Jul 26, 2026' (advisory publication, 2026-07-26), 'Updated Dec 9, 2026', and the page footer 'Published to the GitHub Advisory Database Dec 9, 2026, Reviewed, Dec 9, 2026, Last updated, Dec 9, 2026'. The NVD API 2.0 record shows the CVE published 2026-12-08T17:17:22.657Z (2026-12-09 01:17 CST), lastModified 2026-12-08T19:17:48.270Z. First publication is therefore 2026-07-26; the December dates are NVD inclusion (2026-12-08) and GitHub Advisory Database publication/review (2026-12-09), not first disclosure. The timeliness assessment follows the earliest seen public advisory (2026-07-26).
- G-02 (CVSS source): CVSS 4.0 10.0 CRITICAL is the GitHub CNA assessment (security-advisories@github.com); the NVD record shows base score N/A with "NVD assessment not yet provided" and vulnStatus Received. The 10.0 is cited as the GitHub assessment, not an NVD score, and was not independently recalculated.
- G-03 (PoC not reproduced): the GHSA advisory contains a PoC code block (read directly this run); this report describes the escape chain in prose per the NVD description and does not reproduce the code — no reusable exploit instructions are included.
- G-04 (Fix release date and contents): patched version 2.15.1 is confirmed by both GHSA and NVD; the release date of 2.15.1 was not verified this run, recorded as UNKNOWN. The fix is referenced as commit agentfront/enclave@140dbea and PR agentfront/enclave#76 in the advisory and the NVD record; neither was read this run, and fix effectiveness was not independently verified (not run live).
- G-05 (Coverage-verdict boundary): only the registered rule list's check names were screened (20 checks; grep for sandbox/enclave/isolation/escape returned 0 hits); check source was not re-read line by line. The verdict is recorded as not found in this round, coverage pending verification (a candidate gap category, sandbox isolation effectiveness). Nothing here claims a source re-read.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- GHSA-r2vf-x7cg-3g52 (read directly this run) https://github.com/advisories/GHSA-r2vf-x7cg-3g52
- NVD CVE-2026-103934 (read directly this run) https://nvd.nist.gov/vuln/detail/CVE-2026-103934
- NVD API 2.0 record for CVE-2026-103934 (published 2026-12-08T17:17:22.657Z, lastModified 2026-12-08T19:17:48.270Z, vulnStatus Received; CVSS 4.0 10.0 CRITICAL from security-advisories@github.com)
