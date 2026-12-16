# Single-Event Security Report: Enclave Membrane-Leak Pair (CVE-2026-85282 / CVE-2026-85283)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-131 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-07-18 |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-07-18: both repo advisories published in agentfront/enclave — GHSA-grmc-r8vw-226r and GHSA-6mpw-63xj-mghh, each showing the page header 'Published Jul 18, 2026 in agentfront/enclave' and the footer 'frontegg-david published to agentfront/enclave Jul 18, 2026' (full-page HTML read this run; see G-01). This is the earliest verified public record for both CVEs.
- 2026-12-08T17:17:42.923Z: CVE-2026-85282 published to the CVE List and included in the NVD dataset (NVD API 2.0, published 2026-12-08T17:17:42.923Z, lastModified 2026-12-09T20:30:48.423Z, vulnStatus Received). In CST this is 2026-12-09 01:17:42.
- 2026-12-08T17:17:43.103Z: CVE-2026-85283 published to the CVE List and included in the NVD dataset (NVD API 2.0, published 2026-12-08T17:17:43.103Z, lastModified 2026-12-09T20:30:48.603Z, vulnStatus Received). In CST this is 2026-12-09 01:17:43.
- 2026-12-09: both advisories published to the GitHub Advisory Database and reviewed the same day — GHSA-grmc-r8vw-226r and GHSA-6mpw-63xj-mghh each show the page footer 'Published to the GitHub Advisory Database Dec 9, 2026, Reviewed, Dec 9, 2026, Last updated, Dec 9, 2026' (full-page HTML read this run; the v1 crawl had dropped the footer for GHSA-6mpw-63xj-mghh — see G-01).
- 2026-12-09: the event was recorded in the screening record (its recording date, not a first-disclosure claim — see G-01).

## 2. Technical mechanism

- Component: Enclave — "a secure JavaScript sandbox designed for safe AI agent code execution" (per the NVD descriptions). Package enclave-vm (npm) per each advisory's own header (Package: npm enclave-vm; Affected versions < 2.15.0; Patched versions 2.15.0 — full-page HTML read this run for both advisories; the v1 crawl had dropped these fields for GHSA-6mpw-63xj-mghh). Affected versions: prior to 2.15.0 (both CVEs, per NVD and per each advisory's own header); patched in 2.15.0 (both CVEs, per NVD and per each advisory's own header).
- Weakness: CWE-94 Improper Control of Generation of Code ('Code Injection') and CWE-693 Protection Mechanism Failure (both CVEs, per the NVD API 2.0 records, source security-advisories@github.com). Two distinct isolation-risk paths through the same membrane layer, fixed together (same fix commit agentfront/enclave@5fcc188, same PR agentfront/enclave#71, same release v2.15.0 — per the NVD references for both CVEs): (a) CVE-2026-85282 — isolation risk via a wrapped-function call (evidence: GHSA-grmc-r8vw-226r and the NVD description for CVE-2026-85282); (b) CVE-2026-85283 — isolation risk via the return-value sanitizer (evidence: GHSA-6mpw-63xj-mghh and the NVD description for CVE-2026-85283). The step-by-step paths are retained in the internal evidence library, not reproduced here.
- Isolation risk (per the NVD descriptions, in prose): in both paths, a leaked host object lets a sandboxed script execute arbitrary code in the host realm with the privileges of the Node.js process. The step-by-step chain is retained in the internal evidence library, not reproduced here.
- Preconditions: an application uses Enclave (enclave-vm prior to 2.15.0) to execute untrusted code in a sandboxed environment (per the NVD descriptions and GHSA-grmc-r8vw-226r). Whether other entry points reach the same risk is undisclosed, recorded as UNKNOWN.
- Proof of concept: each GHSA advisory contains a PoC code block (read directly this run). This draft does not reproduce either — no reusable exploit instructions are included; the chains are not described here (see G-03).
- Impact (see §3): sandbox escape; arbitrary code execution in the host realm with the privileges of the Node.js process.

## 3. Impact

- Integrity: untrusted code executed inside the sandbox can escape and execute arbitrary code in the host realm, breaking the sandbox's protection boundary (per the NVD descriptions for both CVEs).
- Confidentiality: arbitrary code execution in the host realm with the privileges of the Node.js process (per the NVD descriptions); the NVD records do not enumerate which host data is reachable beyond that code-execution consequence, so the specific data at risk is recorded as UNKNOWN (not estimated).
- Availability: UNKNOWN (undisclosed, not estimated — neither NVD record states an availability impact for either CVE; the CISA SSVC assessment records technical impact "total" for both CVEs, which is a CISA assessment value, not a vendor availability claim — see §6).
- Preconditions: an application uses Enclave (enclave-vm prior to 2.15.0) to execute untrusted code in a sandboxed environment; the documented chains start from the promise returned by `callTool()` (CVE-2026-85282) and from a sandboxed return value passed through the value sanitizer (CVE-2026-85283).
- Affected scope: any application using Enclave to execute untrusted code in a sandboxed environment (per the NVD descriptions). Deployment scale and the number of affected deployments are UNKNOWN (not verified, not estimated — npm usage figures were not read this run).
- In-the-wild exploitation: neither the GHSA advisories nor the NVD records state in-the-wild exploitation; the CISA SSVC assessment records exploitation "none" for both CVEs (2026-12-09T17:18Z, CISA Coordinator). Whether exploitation has occurred is UNKNOWN beyond these assessments (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — the candidate gap is a candidate new gap (sandbox isolation effectiveness), a candidate only, not a proven absence. The registered rule list's 20 checks were screened by name and surface; no check covers a sandbox-escape / membrane-leak / protection-mechanism check. This matches the screening record's own mapping (the case is among the 34 uncovered items, mapped to the same candidate gap, which also covers four other cases in the same screening batch). Screening result verified; coverage not verified.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. A name/surface grep for sandbox / enclave / isolation / escape returned 0 hits. No nearest check was identified: the command-injection check judges command-construction neutralization, not sandbox isolation.
- Limits: this verdict is rule-coverage-level static verification, not run live — the check was not run live against enclave-vm and the event was not reproduced; the screen covers only whether the registered name surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether sandboxed code can obtain host-realm objects despite the sandbox boundary; whether the sandbox's isolation holds; whether sandboxed code can execute code in the host realm. Missing evidence is inconclusive.
- Mitigation: upgrade enclave-vm to 2.15.0 or later (patched version per GHSA-grmc-r8vw-226r and both NVD records); treat code executed in the sandbox as untrusted; do not rely on a single sandbox layer as the only boundary (defense in depth).
- Vendor side: the fix is referenced in both NVD records as commit 5fcc188 and PR agentfront/enclave#71, and in release v2.15.0; the contents of the commit and the PR were not read this run, and fix effectiveness was not independently verified (see G-04).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism, CVE-2026-85282 (isolation risk via a wrapped-function call; arbitrary code execution in the host realm; patched in 2.15.0) | GHSA summary + NVD description, read directly this run; PoC code in the advisory not reproduced in this draft | Verified · documentary (GHSA-grmc-r8vw-226r, NVD CVE-2026-85282) |
| Event existence and mechanism, CVE-2026-85283 (isolation risk via the return-value sanitizer; arbitrary code execution in the host realm; patched in 2.15.0) | GHSA description + NVD description, read directly this run; PoC code in the advisory not reproduced in this draft | Verified · documentary (GHSA-6mpw-63xj-mghh, NVD CVE-2026-85283) |
| CVSS 3.1 10.0 CRITICAL, both CVEs | GitHub CNA assessment (security-advisories@github.com), vector CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H; cited as assessed, not independently recalculated; NVD assessment not yet provided (vulnStatus Received, no NVD metric) | Verified · documentary (NVD API 2.0 records); NVD's own score unknown |
| Repo advisory publication 2026-07-18, both CVEs | GHSA page header 'Published Jul 18, 2026 in agentfront/enclave' for each advisory; footer 'published to agentfront/enclave Jul 18, 2026' | Verified · documentary (GHSA pages, full HTML read this run) |
| NVD/CVE inclusion 2026-12-08, both CVEs | CVE-2026-85282 published 2026-12-08T17:17:42.923Z (2026-12-09 01:17:42 CST); CVE-2026-85283 published 2026-12-08T17:17:43.103Z (2026-12-09 01:17:43 CST); NVD API 2.0 | Verified · documentary (NVD API 2.0 timestamps) |
| GitHub Advisory Database publication/review 2026-12-09, CVE-2026-85282 | GHSA page footer, 'Published to the GitHub Advisory Database Dec 9, 2026, Reviewed, Dec 9, 2026, Last updated, Dec 9, 2026' (verified against the GHSA page this run) | Verified · documentary (GHSA page) |
| GitHub Advisory Database publication/review 2026-12-09, CVE-2026-85283 | GHSA page footer 'Published to the GitHub Advisory Database Dec 9, 2026, Reviewed, Dec 9, 2026, Last updated, Dec 9, 2026' (full-page HTML read this run; the v1 crawl had dropped the footer) | Verified · documentary (GHSA page) |
| Screening recording date 2026-12-09 | Screening record entry (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | Prior to 2.15.0 (both CVEs, per NVD and per each advisory's own header: Package npm enclave-vm, Affected < 2.15.0, Patched 2.15.0); patched 2.15.0 | Verified · documentary (GHSA, NVD) |
| Fix | Patched in 2.15.0 (GHSA-grmc-r8vw-226r, both NVD records); fix referenced as commit 5fcc188 and PR #71, release v2.15.0; release date of 2.15.0 not verified, UNKNOWN; fix effectiveness not run live | Verified · documentary (patched version); fix contents and effectiveness not verified |
| Preconditions | Application uses Enclave (enclave-vm prior to 2.15.0) to execute untrusted code in a sandbox; other entry points UNKNOWN | Verified · documentary (NVD descriptions, GHSA); other entry points unknown |
| Affected scope | Any application using Enclave to execute untrusted code in a sandboxed environment; deployment scale UNKNOWN | Verified · documentary (impacted scope, NVD); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification — a candidate new gap (sandbox isolation effectiveness) | Screening result verified; coverage not verified (registered-list screen, 20 checks, 0 hits; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation | No exploitation claim in the GHSA advisories or NVD records; CISA SSVC records exploitation "none" for both CVEs (2026-12-09T17:18Z); whether exploitation has occurred UNKNOWN beyond these assessments | Verified · documentary (absence of a claim in the sources read; SSVC value as assessed); occurrence unknown |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication dates — two timelines per CVE, observed dates only, no absolute first-publication claim): each CVE now has two separately verified timelines. CVE-2026-85282: repo advisory published 2026-07-18 (GHSA-grmc-r8vw-226r page header 'Published Jul 18, 2026 in agentfront/enclave'; footer 'frontegg-david published to agentfront/enclave Jul 18, 2026'); NVD inclusion 2026-12-08T17:17:42.923Z (2026-12-09 01:17:42 CST); GitHub Advisory Database publication/review 2026-12-09 (page footer). CVE-2026-85283: repo advisory published 2026-07-18 (GHSA-6mpw-63xj-mghh page header and footer, same wording, read independently — not inferred from the sibling); NVD inclusion 2026-12-08T17:17:43.103Z (2026-12-09 01:17:43 CST); GitHub Advisory Database publication/review 2026-12-09 (page footer). The screening record's 2026-12-09 is its recording date. An earlier text crawl of the advisory pages had dropped the page-header dates and, for GHSA-6mpw-63xj-mghh, the footer dates and the package/affected/patched fields; the full-page HTML of both advisories was read this run and corrects all three.
- G-02 (CVSS source and version): CVSS 3.1 10.0 CRITICAL is the GitHub CNA assessment (security-advisories@github.com) for both CVEs, vector CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H; the NVD records show vulnStatus Received with "NVD assessment not yet provided" and no NVD metric. The 10.0 is cited as the GitHub assessment, not an NVD score, and was not independently recalculated. Note the version: CVSS 3.1 here, not CVSS 4.0 as in the sibling event (CVE-2026-103934).
- G-03 (PoC not reproduced): each GHSA advisory contains a PoC code block (read directly this run); this draft does not describe the escape chains and does not reproduce either code block — no reusable exploit instructions are included. The screening record's "no PoC citation" note refers to the entry carrying no PoC citation, not to the advisories lacking one.
- G-04 (Fix release date and contents): patched version 2.15.0 is confirmed by GHSA-grmc-r8vw-226r and both NVD records; the release date of 2.15.0 was not verified this run, recorded as UNKNOWN. The fix is referenced as commit agentfront/enclave@5fcc188 and PR agentfront/enclave#71 in both NVD records; neither was read this run, and fix effectiveness was not independently verified (not run live).
- G-05 (Coverage-verdict boundary): only the registered rule list's check names were screened (20 checks; grep for sandbox/enclave/isolation/escape returned 0 hits); check source was not re-read line by line. The verdict is recorded as not found in this round, coverage pending verification — a candidate new gap (sandbox isolation effectiveness) — agreeing with the screening record's mapping.
- G-06 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) §2 states the isolation risk, the affected versions and the protection only — the two leak paths are kept as separate per-CVE evidence boundaries and the step-by-step paths were removed; §5's detection advice was narrowed to isolation checks only (the spliceable verification conditions and the cross-boundary object-source enumeration were removed), and §6's first rows and Preconditions row were rewritten the same way; (2) the evidence label for the version risk reads "Affected scope" in §6 and §3 — the version risk is attributable to the NVD descriptions (prior to 2.15.0) and the actual deployment scale remains UNKNOWN (not verified, not estimated); (3) the coverage wording states this round's screening result only ("Screening result verified; coverage not verified") and does not present screening as verified coverage. The internal review records themselves are retained with the internal edition.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- GHSA-grmc-r8vw-226r (read directly this run; full-page HTML read 2026-12-10) https://github.com/advisories/GHSA-grmc-r8vw-226r
- GHSA-6mpw-63xj-mghh (read directly this run; full-page HTML read 2026-12-10) https://github.com/advisories/GHSA-6mpw-63xj-mghh
- NVD CVE-2026-85282 API 2.0 record (read directly this run; published 2026-12-08T17:17:42.923Z, lastModified 2026-12-09T20:30:48.423Z, vulnStatus Received; CVSS 3.1 10.0 CRITICAL from security-advisories@github.com) — https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-85282
- NVD CVE-2026-85283 API 2.0 record (read directly this run; published 2026-12-08T17:17:43.103Z, lastModified 2026-12-09T20:30:48.603Z, vulnStatus Received; CVSS 3.1 10.0 CRITICAL from security-advisories@github.com) — https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-85283
- NVD CVE-2026-85282 detail page (text fetch returned no extractable content this run; the API 2.0 record above is the NVD source used) https://nvd.nist.gov/vuln/detail/CVE-2026-85282
