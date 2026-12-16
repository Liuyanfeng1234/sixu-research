# Single-Event Security Report: Pydantic AI Harness Egress-Policy Bypass (CVE-2026-148141)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-132 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-09 |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09: GHSA-7rc6-jpf2-2wcw advisory published (vendor advisory; publication date 2026-12-09 as shown on the live advisory page (live-page read) — see G-01). The crawled text extraction of the advisory page itself carries no publication-date line, so the date is recorded from the live-page read plus corroborating advisory logs, not from the extraction.
- 2026-12-09T15:18:55Z: CVE-2026-148141 published to the CVE List and included in the NVD dataset (NVD API 2.0, published 2026-12-09T15:18:55.470Z, lastModified 2026-12-09T15:56:21.230Z, vulnStatus Received; NVD assessment not yet provided). In CST this is 2026-12-09 23:18; the event was recorded in the screening record under 2026-12-09 (its recording date, not first disclosure — see G-01). The NVD timestamp is listed separately from the GHSA publication date above.
- GHSA-7rc6-jpf2-2wcw advisory: read directly this run at its repo-scoped URL (https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-7rc6-jpf2-2wcw, the URL given in the NVD references). The advisory was published 2026-12-09 (see above). The generic advisory URL https://github.com/advisories/GHSA-7rc6-jpf2-2wcw returns 404; the advisory lives under the pydantic-ai repository.

## 2. Technical mechanism

- Component: pydantic-ai-harness (PyPI package, repository github.com/pydantic/pydantic-ai); PlaywrightBrowser (from 0.24.0) and CDPBrowser (from 0.74.0). Affected versions 0.24.0–0.79.0 (per GHSA and NVD); patched in 0.80.0 — the vendor-designated patched version. 0.80.0 does not close every egress path (see "What the patched versions do not cover" below); it is recorded as the advisory's designated patched version, not as a claim that all egress boundaries are closed.
- Weakness: CWE-918 Server-Side Request Forgery.
- Policy under test: the two browsers apply an egress policy that refuses requests to loopback, private-network and link-local addresses by default, with allowed-domain and blocked-domain lists. The policy's coverage is incomplete: some browser traffic is not checked, and read tools can return pages from refused hosts (per the GHSA Details section).
- Assumed attacker: a third party who controls a page the agent opens — a URL a user supplies or a link in content the agent processes — with the default configuration (per GHSA and NVD).
- Bypass paths before the fix (per GHSA and NVD, at category level only — no reproducible steps; this report keeps the vendor's stated limitations and defensive advice, not per-path bypass instructions):
  - PlaywrightBrowser:
    1. Redirects. Requests that follow a redirect can reach hosts the egress policy refuses.
    2. Workers. Worker traffic can skip the policy, and the page can read the responses.
    3. Speculation rules. A refused URL prefetched or prerendered under speculation rules can be served to the browser outside the policy.
    4. Custom policies. A custom egress policy can be skipped by the page's own requests; only the tool's own navigation applies the policy.
  - CDPBrowser (pauses the requests of each page it attaches to, but Chrome sends some requests outside any page):
    5. Speculation rules. A refused URL prefetched or prerendered under speculation rules can be served outside the policy.
    6. Reporting API and Payment Request API. Report uploads and payment-method checks can reach a refused host. They send data out and return nothing to the page.
  - These requests also skip the allowed-domain and blocked-domain lists (per GHSA and NVD).
- Defense summary for what the patched version 0.80.0 still leaves open (per the GHSA section "What the patched versions do not cover" and the NVD description — the vendor's stated limitations, summarised here as a risk category with the vendor's stated defense only, without operating conditions; 0.80.0 is the designated patched version, not a claim of full closure): the vendor states that some browser traffic remains outside the application-layer egress policy's coverage; upgrade to 0.80.0 as designated by the advisory, but still enforce egress at the network level independently — for example with a proxy or firewall that refuses the same hosts (per GHSA). The itemised vendor list is retained in the internal revision record and is not reproduced here.
- Proof of concept: no PoC code block appears in the GHSA advisory text as crawled this run (75 lines read in full), and the NVD record carries no PoC reference. This draft contains no exploit instructions (see G-03). The mechanism is kept at the qualitative level — that the policy can be bypassed — with the vendor's stated limitations and defensive advice only.
- Impact (see §3): a page the agent opens can make the browser send requests to loopback, private-network and link-local addresses and, in most cases, read the responses, which can then reach the model.

## 3. Impact

- Confidentiality: a page the agent opens can make the browser send requests to private addresses the egress policy refuses and, in most cases, read the responses, which can then reach the model (per GHSA and NVD). The CVSS confidentiality impact is HIGH (C:H).
- Integrity: LOW per the CNA CVSS assessment (I:L); the sources do not further specify an integrity effect beyond the score, so none is elaborated here.
- Availability: NONE per the CNA CVSS assessment (A:N); no availability impact is stated in either source.
- Preconditions: an application uses PlaywrightBrowser (from 0.24.0) or CDPBrowser (from 0.74.0) to open pages an attacker can influence, with the default configuration; the assumed attacker controls such a page.
- Actual exposure: any application using PlaywrightBrowser or CDPBrowser to open attacker-influenced pages (per GHSA, "This affects applications that..."). Deployment scale and the number of affected deployments are UNKNOWN (not verified, not estimated — no deployment figures were read this run).
- In-the-wild exploitation: neither the GHSA nor the NVD record states in-the-wild exploitation; whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — near the existing gap on egress-policy coverage completeness, whose check has not been merged into the registered rule list. The registered rule list's 20 checks were screened by name and surface; a grep for egress/outbound/redirect/worker/speculation/reporting/early/hints/private/ssrf/browser/cdp/playwright returned only the outbound-trace check. The outbound-trace check (`outbound.trace_policy_consistency`) checks offline origin/peer policy consistency of one supplied request trace — it does not enforce an egress policy on browser traffic and does not cover redirects, workers, speculation rules, the Reporting API, or 103 Early Hints. This matches the screening record's own mapping (the case is among the 34 uncovered items, mapped to the same existing gap; the gap covers "policy present but channel/parsing/address-class coverage incomplete", while the gap on unconstrained outbound with no target constraint is a different gap — the two must not be conflated).
- Rule surface: the registered rule list's 20 checks were screened by name and surface. A name/surface grep for the egress keywords above returned 1 hit (the outbound-trace check), which does not cover this mechanism (see above). No egress-policy enforcement check was found.
- Limits: this verdict is rule-coverage-level static verification, not run live — the check was not run live against pydantic-ai-harness and the event was not reproduced; the screen covers only whether the registered name surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Monitoring: verify the deployed pydantic-ai-harness version against 0.80.0 (the vendor-designated patched version per GHSA and NVD); review outbound logs for requests to refused addresses that left despite the egress policy. Missing evidence is inconclusive.
- Protection: upgrade pydantic-ai-harness to 0.80.0 or later (the vendor-designated patched version per GHSA and NVD — recorded as the designated version, not as a claim that all egress boundaries are closed); enforce egress at the network level (see the §2 defense summary) — for example with a proxy or firewall that refuses the same hosts — or do not open untrusted URLs with PlaywrightBrowser or CDPBrowser (per GHSA and NVD).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (multi-path egress bypass in PlaywrightBrowser and CDPBrowser; eight still-open paths after 0.80.0) | GHSA advisory + NVD API 2.0 description, read directly this run; bypass paths listed per browser at category level only (no reproducible steps); still-open paths summarised as a defense summary in §2 (itemised vendor list retained in the internal revision record) | Verified · documentary (GHSA-7rc6-jpf2-2wcw, NVD CVE-2026-148141) |
| CVSS 3.1 7.5 HIGH | Pydantic CNA assessment (source 7cec5f2f-3032-4006-8740-31f605ffab5f), vector CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:H/I:L/A:N; cited as assessed, not independently recalculated; NVD assessment not yet provided (vulnStatus Received) | Verified · documentary (NVD API 2.0 record) |
| NVD/CVE publication 2026-12-09 | CVE published 2026-12-09T15:18:55.470Z (2026-12-09 23:18 CST), lastModified 2026-12-09T15:56:21.230Z (NVD API 2.0) | Verified · documentary (NVD API 2.0 timestamps) |
| GHSA advisory publication date | Published 2026-12-09 (vendor advisory; live-page date (live-page read), corroborated by advisory-log mirrors; see G-01) | Verified · documentary (vendor advisory live-page date; corroborating mirrors) |
| Screening recording date 2026-12-09 | Screening record entry (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | 0.24.0–0.79.0 (PlaywrightBrowser from 0.24.0; CDPBrowser from 0.74.0); patched 0.80.0 | Verified · documentary (GHSA, NVD) |
| Still-open paths after 0.80.0 | GHSA "What the patched versions do not cover" + NVD description, summarised in §2 as a defense summary (risk category with the vendor's stated defense); the itemised vendor list is retained in the internal revision record and is not reproduced here | Verified · documentary (GHSA, NVD) |
| Fix | Patched in 0.80.0 — the vendor-designated patched version (GHSA, NVD); 0.80.0 does not close all egress paths (vendor "What the patched versions do not cover"); no fix commit or PR listed in the sources read; release date of 0.80.0 not verified, UNKNOWN; fix effectiveness not run live | Verified · documentary (patched version); fix contents and effectiveness not verified |
| Preconditions | Application uses PlaywrightBrowser/CDPBrowser to open attacker-influenced pages; default configuration; assumed attacker controls such a page | Verified · documentary (GHSA, NVD) |
| Actual exposure | Any application using PlaywrightBrowser or CDPBrowser to open attacker-influenced pages; deployment scale UNKNOWN | Verified · documentary (impacted scope, GHSA); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification (near the existing gap on egress-policy coverage completeness) | Screen result verified; coverage not verified (registered-list screen, 20 checks, 1 name hit, the outbound-trace check, which does not cover the mechanism; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation | No exploitation claim in the GHSA or NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |
| PoC | No PoC code block in the advisory text as crawled this run (75 lines read in full); no PoC reference in the NVD record | Verified · documentary (advisory text read in full); absence of a PoC noted, not proven beyond the sources read |

## Verification limits and unverified items

- G-01 (Publication dates — GHSA 2026-12-09, NVD timestamp listed separately): the GHSA advisory was published **2026-12-09** — the vendor advisory page lists publication on 2026-12-09 (live-page read, 2026-12-10), corroborated by three independent mirrors (Arviser advisory log table row "2026-12-09 | GHSA-7rc6-jpf2-2wcw"; Enki dossier "Published Dec 9, 2026"; securityonline Watchtower timeline "Dec 9, 2026 Published"). Honest note: this run's own crawled extraction of the repo-scoped advisory page (browser.open, 2026-12-10 02:29 UTC, 75 lines) contains no publication-date line, the GitHub API returned 403 rate-limited for the shared egress IP, and the generic advisory URL https://github.com/advisories/GHSA-7rc6-jpf2-2wcw returns 404 — so the 12-09 date is recorded from the live-page read plus the mirrors, not from this run's extraction. The NVD API 2.0 record shows the CVE published 2026-12-09T15:18:55.470Z (2026-12-09 23:18 CST), lastModified 2026-12-09T15:56:21.230Z — the NVD receipt time, listed separately from the GHSA publication date. The screening record's 2026-12-09 is its recording date.
- G-02 (CVSS source): CVSS 3.1 7.5 HIGH is the Pydantic CNA assessment (source 7cec5f2f-3032-4006-8740-31f605ffab5f, type Secondary in the NVD record); the NVD record shows vulnStatus Received with no NVD assessment. The 7.5 is cited as the CNA assessment, not an NVD score, and was not independently recalculated.
- G-03 (PoC not reproduced; bypass steps removed): no PoC code block appears in the GHSA advisory text as crawled this run (75 lines read in full); the NVD record carries no PoC reference. This draft contains no exploit instructions. The per-path bypass steps and the remaining configuration and trigger details that appeared in internal drafts were removed on review and collapsed into risk categories with defenses; removed items are recorded in G-06 only as decisions, not reproduced. The mechanism is kept at the qualitative level — that the policy can be bypassed — with the vendor's stated limitations and defensive advice only.
- G-04 (Fix release date and contents): patched version 0.80.0 is confirmed by both GHSA and NVD; the release date of 0.80.0 was not verified this run, recorded as UNKNOWN. No fix commit or PR is listed in either source read this run, so none is cited; fix effectiveness was not independently verified (not run live).
- G-05 (Coverage-verdict boundary): only the registered rule list's check names were screened (20 checks; grep for egress/outbound/redirect/worker/speculation/reporting/early/hints/private/ssrf/browser/cdp/playwright returned only the outbound-trace check); the outbound-trace check's own description (read directly this run) states it checks offline origin/peer policy consistency of one supplied request trace — it does not enforce browser egress policy. Check sources were not re-read line by line beyond that description. The verdict is recorded as not found in this round, coverage pending verification (near the existing gap on egress-policy coverage completeness), agreeing with the screening record's mapping.
- G-06 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) §2's per-path bypass steps were removed, and the remaining configuration, trigger-condition and result details were collapsed into risk categories with the vendor's stated defenses; the itemised still-open vendor list was folded into a single defense summary in §2, retained in the internal revision record and not reproduced here; (2) the GHSA publication date 2026-12-09 rests on a live-page read plus three advisory-log mirrors, because this run's crawled extraction of the advisory page carried no publication-date line — the provenance and the routes that did not yield a date line are recorded in G-01 rather than smoothed over; (3) the coverage wording states this round's screening result only and does not present screening as verified coverage. The internal review records themselves are retained with the internal edition.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- GHSA-7rc6-jpf2-2wcw (read directly this run) https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-7rc6-jpf2-2wcw
- GHSA publication-date evidence (internal record — not independently verifiable by readers): live-page read of the advisory (publication date 2026-12-09) plus three advisory-log mirrors, with the routes that did not yield a date line (crawled extraction, GitHub API 403, generic URL 404) — see G-01
- NVD CVE-2026-148141 (read directly this run) https://nvd.nist.gov/vuln/detail/CVE-2026-148141 (page fetch returned no extractable text; record obtained via NVD API 2.0 instead, see next item)
- NVD API 2.0 record for CVE-2026-148141 (published 2026-12-09T15:18:55.470Z, lastModified 2026-12-09T15:56:21.230Z, vulnStatus Received; CVSS 3.1 7.5 HIGH from Pydantic CNA source 7cec5f2f-3032-4006-8740-31f605ffab5f; CWE-918; affected pydantic-ai-harness 0.24.0–0.79.0)
