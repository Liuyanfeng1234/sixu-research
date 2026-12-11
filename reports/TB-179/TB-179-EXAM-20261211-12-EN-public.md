# Single-Event Security Report: Witsy Rendered-Content Isolation Boundary Failure with Potential Remote Code Execution Impact (CVE-2026-149091)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-179 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T20:24:59.993Z) |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T19:53:52Z (UTC): OSV intake time (per the screening record).
- 2026-12-09T20:24:59.993Z (UTC): NVD published CVE-2026-149091 (per the NVD API 2.0 record, read directly this run; lastModified 2026-12-09T21:41:47.010Z, vulnStatus Received, source disclosure@vulncheck.com).
- Fix version: no fixed version; the NVD references list upstream issue 599 (https://github.com/Kochava-Studios/witsy/issues/599), whose contents were not read this run, see G-02.

## 2. Technical mechanism

- Component: Witsy (through 3.5.2, i.e. version 3.5.2 and earlier affected, per the NVD record description), rendered content (per the NVD record description).
- Flaw (CWE-94 Code Injection, per the NVD record): rendered content whose isolation boundary fails (per the NVD record description).
- Attack chain: the isolation boundary of rendered content fails, with potential remote code execution impact (per the NVD record description; the chain is stated only as attested, without restating call details).
- Key point: the qualitative impact of the isolation-boundary failure is remote code execution; the specific preload API function names and call details are not listed in this draft (per the NVD record description; the source locations listed in the NVD references were not read this run, see G-02).
- Not claimed: this draft claims no specific injection prompt text, no actual exploitation that has occurred, and no fix proposal (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact HIGH (per the NVD record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N; score not independently recomputed). An attacker can read files; any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact HIGH (per the same vector). An attacker can write files and edit MCP servers; any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact HIGH (per the same vector). Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: Witsy through 3.5.2 (per the NVD record description); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read; whether exploitation has occurred is UNKNOWN (no confirming evidence either way, not estimated).
- Preconditions: the attacker must control model output (malicious provider or indirect prompt injection), and passive user interaction is required (per the NVD record vector UI:P; PR:N means the attacker needs no prior privilege).

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**. Cross-checked against the screening record; this draft checked the registered rule surface item by item: name screening of the 20 registered checks found no in-registry check matching "rendered-content isolation-boundary failure with potential remote code execution impact".
- Adjacent check note (adjacent by name only, not claimed as a hit): `supplied_pattern_filter_guard` (the supplied-pattern-filter check) owns supplied-pattern filtering — adjacent to the prompt-injection input surface, not to a rendered-content isolation-boundary failure; no field-by-field applicability mapping was performed between that check and this event this run, so no hit is claimed, and name screening does not prove that no rule applies. This round's screening conclusion rests jointly on the screening record's check conclusion and this run's name screening.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed Witsy version is 3.5.2 or earlier; check whether rendered HTML artifacts are same-origin with the top-level page; check model output for unexpected artifact HTML (per the NVD record description; detection method not verified, not run live).
- Remediation: no fixed version. Mitigation directions: render artifact HTML in isolation (cross-origin from the top-level page), narrow the exposed preload API surface, and enable high-risk functions only for trusted content (mitigation advice not verified, not run live; vendor fix status follows issue 599, whose contents were not read this run, see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the vendor fix status is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (rendered-content isolation-boundary failure, with potential remote code execution impact) | NVD record description, read directly this run (CVE-2026-149091, published 2026-12-09T20:24:59.993Z); VulnCheck advisory description agrees in substance (read directly this run, page crawled 2026-12-11 00:55 UTC) | Verified · documentary (NVD record + VulnCheck advisory) |
| CVSS 4.0 8.7 HIGH | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N (source disclosure@vulncheck.com); score cited, not independently recomputed | Verified · documentary (NVD record); score not independently recomputed |
| CWE-94 | CWE-94 Code Injection (source disclosure@vulncheck.com) | Verified · documentary (NVD record) |
| Affected versions | Witsy through 3.5.2 (per the NVD record description) | Verified · documentary (NVD record) |
| Fix | No fixed version; upstream issue 599 contents not read this run | Not verified (fix status UNKNOWN) |
| Our screening conclusion this round | Cross-checked against the screening record; name screening of the 20 registered checks this run found no matching check | Verified (this round's name screening, not run live) |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | UNKNOWN, not estimated |

## Verification limits and unverified items

- G-01 (Publication anchor): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-149091, published 2026-12-09T20:24:59.993Z, lastModified 2026-12-09T21:41:47.010Z, vulnStatus Received, source disclosure@vulncheck.com); the OSV intake time 2026-12-09T19:53:52Z is cited from the screening record, the OSV record was not independently read. The NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-149091) was not read this run; the API record is the NVD evidence for this draft. The VulnCheck advisory page was read directly this run (page crawled 2026-12-11 00:55 UTC); the fetched text carries no publication date and no severity metrics. No absolute first-disclosure date is asserted.
- G-02 (Source code and fix not read): the upstream source locations listed in the NVD references and issue 599 were not read this run; the fix status rests on "no fixed version" (screening record) and was not independently verified against the latest upstream state.
- G-03 (Mechanism detail unknown): the specific injection prompt text, which deployments are actually reachable through this path, and whether exploitation has occurred are UNKNOWN; this draft does not infer them.
- G-04 (Claim boundary): this draft claims only the mechanism and consequences described in the NVD record and the VulnCheck advisory; it claims no specific victim deployment, no impact beyond the CVSS vector, and no fix already provided.
- G-05 (Coverage-verdict boundary): the registered rule surface was screened by name only (20 checks); no field-by-field applicability mapping was performed for any check and no check was executed; name screening is not proof that no rule applies.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD API 2.0 record for CVE-2026-149091 (read directly this run; published 2026-12-09T20:24:59.993Z)
- NVD CVE-2026-149091 record page https://nvd.nist.gov/vuln/detail/CVE-2026-149091 (not read this run — see G-01)
- VulnCheck advisory page https://www.vulncheck.com/advisories/witsy-through-3.5.2-code-execution-via-html-artifact-iframe-preload-api-access (read directly this run, page crawled 2026-12-11 00:55 UTC)
