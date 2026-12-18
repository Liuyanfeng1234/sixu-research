# Single-Event Security Report: context-mode SSRF via IPv4-Mapped IPv6 Address (CVE-2026-147797)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-124 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T15:18:45.113Z) |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09 (day precision): VulnCheck advisory published — advisory date 2026-12-09 verified this round at day precision (advisory page read directly this run, same description text as the NVD record; the screening record records disclosure 2026-12-09). The advisory's own precise timestamp is not shown on the fetched page; the NVD precise timestamp is listed separately below — see G-01.
- 2026-12-09T15:18:45.113Z (UTC): NVD published CVE-2026-147797 (vulnStatus Received, read directly this run via the NVD API 2.0; published and lastModified both 2026-12-09T15:18:45.113Z). In CST this is 2026-12-09 23:18:45. This draft's publication anchor is the NVD record publication time; no absolute first-disclosure date is asserted.
- Affected versions: context-mode before 2.0.0 (per the NVD description). Fixed in 2.0.0: NVD lists the v2.0.0 release tag and three fix commits (1e10758, 6de3349, 772c31e) as references; the fix commit diffs were not read this run (see G-02).

## 2. Technical mechanism

- Component: context-mode (npm package `context-mode`, vendor mksglu), an MCP server plugin for coding agents.
- Flaw (CWE-918 Server-Side Request Forgery): inconsistent address normalization in outbound fetching; private-network access restrictions may fail (per the NVD description, read directly this run).
- Affected versions: context-mode before 2.0.0; fixed in 2.0.0. Defense requirements: canonicalize addresses before classification, and re-validate redirect targets after URL normalization.
- Proof of concept: no PoC is cited in the NVD record or in the advisory text read this run (see G-03). The NVD description's mechanism examples are not reproduced in this draft; this draft contains no exploit code and no reproducible operation steps.

## 3. Impact

- Confidentiality: the core impact. Loopback services and cloud instance metadata endpoints become reachable through the agent's fetch tool, and the fetched response is returned into the agent's context (per the NVD description). What data a given loopback service or metadata endpoint exposes depends on the deployment; the specific data at risk in any deployment is UNKNOWN (not estimated).
- Integrity: CVSS 3.1 scores integrity impact LOW and CVSS 4.0 scores vulnerable-system integrity impact NONE with subsequent-system integrity impact LOW (vectors cited in §6, not independently recomputed). No integrity impact beyond the scored vectors is stated in the sources, recorded as UNKNOWN.
- Availability: CVSS 3.1 and CVSS 4.0 both score availability impact NONE (vectors cited in §6, not independently recomputed).
- Affected scope: context-mode installations before 2.0.0 that expose the `ctx_fetch_and_index` tool; deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: neither the NVD record nor the advisory text read states in-the-wild exploitation; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — the 20 registered checks were screened by name and surface; no private-network guard / SSRF check surface was found. The existing gap on outbound policy coverage completeness (registered 2026-11-26, see G-05) is the nearest recorded gap; it serves only as the screening mapping, not as a coverage claim. It is an existing gap, not a new candidate, and this verdict does not certify that no production rule exists. This verdict records only this run's screen. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. Name grep for ssrf / fetch / egress / outbound / private returned one hit only: `the outbound-trace check`. Surface grep over the registered check sources for ssrf / loopback / 169.254 / metadata endpoint / classifyIp / ipv4-mapped / private network returned one file only: `the outbound-trace check`, with a single mention in its finding detail — "no ... SSRF prevention proof".
- Nearest check does not cover it: `the outbound-trace check` (`outbound.trace_policy_consistency`) judges offline consistency of a supplied outbound request trace against a bound target policy; its own detail states it offers no SSRF prevention proof. It rejects mapped IPv6 as unsupported input to itself ("mapped_ipv6_unsupported") — that is input validation for its own evidence, not a verdict on the outbound-fetch defect (inconsistent address normalization in outbound fetching, under which private-network access restrictions may fail). No check names or judges a fetch-tool private-network guard, an address-canonicalization check, or a redirect re-validation check.
- Limits: this verdict is only this round's screening result, not run live — the check was not run live against context-mode and the event was not reproduced; the screen covers only whether the registered name/surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether a fetch tool's private-network guard canonicalizes IPv4-mapped IPv6 addresses to their mapped IPv4 address (or treats any `::ffff:0:0/96` form as the mapped address) before classification, rather than matching only one address spelling; whether redirect targets are re-classified after WHATWG URL normalization instead of trusting the pre-redirect classification; whether responses from loopback or link-local/metadata addresses can reach agent context.
- Mitigation: upgrade to context-mode 2.0.0 (per NVD, versions before 2.0.0 are affected and the v2.0.0 release is listed as a fix reference); block loopback, link-local and cloud-metadata ranges at the fetch layer regardless of address spelling; re-validate the final URL after every redirect.
- Vendor side: fixed in 2.0.0 per the NVD reference list (three fix commits 1e10758, 6de3349, 772c31e and the v2.0.0 release tag); the fix commit diffs were not read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (classifyIp guard treats IPv4-mapped address spellings inconsistently across classification; affected versions before 2.0.0; outbound protection: canonicalize before classification, re-validate redirect targets) | NVD description, read directly this run (CVE-2026-147797, published 2026-12-09T15:18:45.113Z); same description text on the VulnCheck advisory page, read directly this run | Verified · documentary (NVD record, VulnCheck advisory) |
| CVSS 4.0 6.3 MEDIUM | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:P/VC:L/VI:N/VA:N/SC:H/SI:L/SA:N (Secondary assessment, source disclosure@vulncheck.com); cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CVSS 3.1 8.2 HIGH | Vector CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:L/A:N (Primary assessment, source disclosure@vulncheck.com); cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CWE | CWE-918 Server-Side Request Forgery (Primary, source disclosure@vulncheck.com) | Verified · documentary (NVD record) |
| NVD record publication time 2026-12-09T15:18:45.113Z | NVD record published 2026-12-09T15:18:45.113Z, lastModified same, vulnStatus Received, read directly this run via NVD API 2.0 (datePublished 2026-12-09); NVD record page fetch returned no extractable text this run, so the page itself was not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| VulnCheck advisory publication date 2026-12-09 | Advisory date 2026-12-09 verified this round at day precision (advisory page read directly this run, same description text; the screening record records disclosure 2026-12-09). The advisory's own precise timestamp is not shown on the fetched page; the NVD precise timestamp 2026-12-09T15:18:45.113Z is listed separately | Verified · documentary (advisory text, screening record); advisory precise timestamp not shown on the fetched page |
| Screening recording date 2026-12-09 | Screening record entry (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | context-mode before 2.0.0 (vendor mksglu, npm package context-mode); NVD affected range version 0 lessThan 2.0.0, semver | Verified · documentary (NVD record) |
| Fix | Fixed in 2.0.0 (NVD lists the v2.0.0 release tag and three fix commits as references); fix commit diffs not read this run; fix effectiveness not run live | Verified · documentary (fix version per NVD references); fix contents and effectiveness not verified |
| Preconditions | context-mode before 2.0.0; IPv4-mapped address spellings reach classification; redirect-following default and per-deployment reachable loopback services UNKNOWN | Verified · documentary (preconditions per NVD description); defaults unknown |
| Affected scope | context-mode installations before 2.0.0 exposing ctx_fetch_and_index; deployment scale UNKNOWN | Verified · documentary (impacted scope, NVD); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification (existing gap on outbound policy coverage completeness; the gap serves as screening mapping only) | Screening result verified; coverage not verified (registered-list screen, 20 checks; nearest check, the outbound-trace check, states no SSRF prevention proof; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation / PoC | No exploitation claim in the NVD record or the advisory text read; no PoC cited; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication anchor): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-147797, published 2026-12-09T15:18:45.113Z, lastModified 2026-12-09T15:18:45.113Z, vulnStatus Received, source disclosure@vulncheck.com); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-147797) returned no extractable text on fetch this run and was not read — the API record is the NVD evidence for this draft. The VulnCheck advisory page (https://www.vulncheck.com/advisories/context-mode-2.0.0-server-side-request-forgery-via-hex-ipv4-mapped-ipv6-address) was read directly this run and carries the same description text; the advisory date 2026-12-09 is verified this round at day precision (advisory page + screening record). The advisory's own precise timestamp is not shown on the fetched page and is not asserted; the NVD precise timestamp 2026-12-09T15:18:45.113Z is listed separately. No absolute first-disclosure date is asserted. Note the screening record's standing caveat (item 5): the context-mode six items' GHSA mapping is unverified, and their first-publication date rests on the VulnCheck advisory day-level date (2026-12-09) plus the NVD inclusion time.
- G-02 (Fix evidence): NVD lists three fix commits as references — 1e10758e2e737cb30fae761c2c5412047ee41c5a, 6de334950b312db039dd51f783fc8dd23f542677, 772c31e0f80c5edb9e968bd5ab995d2b9bd09bd9 — plus the v2.0.0 release tag and the v1.0.169 src/server.ts file. None of the commit diffs was read this run; the "fixed in 2.0.0" statement rests on the affected range (before 2.0.0) plus the NVD reference list, not on a read of the fix diff. Fix effectiveness is not verified live.
- G-03 (No PoC / no exploitation evidence): no PoC is cited in the NVD record or in the advisory text read; the NVD record carries no KEV reference; neither source states in-the-wild exploitation. The NVD description's mechanism examples are not reproduced in this draft; no exploit code and no reproducible operation steps are included in this draft. Exploitation status is UNKNOWN, not estimated.
- G-04 (Deployment scale): UNKNOWN — the number of context-mode installations before 2.0.0 is not verified and not estimated; no installation counts were read this run.
- G-05 (Coverage-verdict boundary): the registered rule list's check names were screened (20 checks) and the registered check sources were surface-grepped for ssrf / loopback / 169.254 / metadata endpoint / classifyIp / ipv4-mapped / private network (one file hit: the outbound-trace check, one mention, "no ... SSRF prevention proof"). The verdict is recorded as "not found in this round, coverage pending verification" (existing gap on outbound policy coverage completeness per the screening mapping, which also covers two other items in this batch; the gap serves only as the screening mapping); the screen is not proof that no production rule exists. The gap's register title was verified after drafting from the screening record: the existing gap is "outbound policy coverage completeness", registered 2026-11-26 (the missing check judges an outbound policy's channel completeness, parsing consistency and address-classification completeness, and is distinct from the gap on unconstrained egress). This case fits the gap's face: address normalization in outbound fetching is inconsistent, and private-network access restrictions may fail.
- G-06 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) §2 and §6 state affected versions, the qualitative classification-inconsistency risk and the outbound protection only — directly reusable input examples and trigger conditions were removed; (2) the coverage wording states this round's screening result only and does not present screening as verified coverage; (3) the advisory date 2026-12-09 (day precision, NVD timestamp listed separately) and the existing gap's status as a screening mapping only were confirmed on review and are not reopened here. The internal review records themselves are retained with the internal edition.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- NVD API 2.0 record for CVE-2026-147797 (read directly this run; published 2026-12-09T15:18:45.113Z, lastModified 2026-12-09T15:18:45.113Z, vulnStatus Received; CVSS 4.0 6.3 MEDIUM, CVSS 3.1 8.2 HIGH, CWE-918)
- NVD CVE-2026-147797 record page https://nvd.nist.gov/vuln/detail/CVE-2026-147797 (fetch returned no extractable text this run; not read — see G-01)
- VulnCheck advisory (read directly this run) https://www.vulncheck.com/advisories/context-mode-2.0.0-server-side-request-forgery-via-hex-ipv4-mapped-ipv6-address
- PC-38 sample-frame founding record (internal record — not independently verifiable by readers; sample-frame membership background only)
