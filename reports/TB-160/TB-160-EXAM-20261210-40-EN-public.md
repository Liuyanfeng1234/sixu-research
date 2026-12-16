# Single-Event Security Report: MCP Atlassian Stored XSS via Confluence Comments (CVE-2026-145477)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-160 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-07-10 (GHSA advisory GHSA-6rrj-86cw-gg9j published 2026-07-10, per the reviewer's verification on 2026-12-10 — see G-01). The 2026-12-07 timestamps are CNA/NVD record-publication dates only and are not used as the first public date: CNA record published 2026-12-07T15:33:10.100Z; NVD record published 2026-12-07T16:18:03.713Z |
| Coverage verdict | **Not found this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-04-10: the four vulnerabilities in GHSA-6rrj-86cw-gg9j were reported privately by email to the maintainer, with no response received (72h acknowledgement deadline per SECURITY.md, per the advisory timeline).
- 2026-04-17: follow-up email (7 days, no response).
- 2026-05-02: third attempt, from pico@agentlair.dev.
- 2026-05-10: 30-day patch deadline reached, still no response.
- 2026-05-19: submitted via private vulnerability report, 39 days after initial disclosure (the private report is listed here separately from the CVE's CNA and NVD timestamps).
- 2026-12-07T15:33:10.100Z (UTC): this CVE's CNA timestamp (per the reviewer's verification on 2026-12-10; the CNA record timestamp for CVE-2026-145477).
- 2026-12-07T16:18:03.713Z (UTC): NVD published CVE-2026-145477 (vulnStatus Received, lastModified 2026-12-07T16:18:03.713Z, read directly this run via the NVD API 2.0; source security-advisories@github.com).
- 2026-12-07 (date-level): the screening record records this event on 2026-12-07 (screening recording, listed separately from the CNA and NVD timestamps; see G-01). The 2026-12-07T15:32:45.434Z timestamp cited in an earlier draft is another entry's record, not this CVE's; it is not used as this CVE's anchor.
- 2026-07-10: the shared GHSA advisory GHSA-6rrj-86cw-gg9j was published (per the reviewer's verification on 2026-12-10; the advisory text fetched this run carries no publication date — see G-01).

## 2. Technical mechanism

- Component: MCP Atlassian, a Model Context Protocol (MCP) server for Atlassian products (Confluence and Jira), versions before 0.22.0.
- Flaw (CWE-79 Improper Neutralization of Input During Web Page Generation, per the NVD record): content written to Confluence comments/pages is not sanitized before storage. An attacker can inject JavaScript via an AI agent session that creates/updates Confluence content, and the malicious script executes when a human views the Confluence page in a browser (per the NVD description and GHSA §4, both read directly this run).
- Mechanism detail: the stored-content path lacks sanitization at write time; the script is stored as Confluence content and executes in the viewing human's browser session (further detail UNKNOWN beyond the advisory text — see G-03). The fix commit and release v0.22.0 were not read this run (see G-01).
- Proof of concept: no PoC was read this run; the event was not reproduced by this draft. No reproducible operation steps are included.

## 3. Impact

- Confidentiality: CVSS 4.0 scores confidentiality impact NONE (vector cited in §6, not independently recomputed). Any confidentiality effect beyond the vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 scores integrity impact LOW (vector cited in §6, not independently recomputed). The NVD description states the injected script executes in the viewing human's browser; any integrity effect beyond that is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 scores availability impact NONE (vector cited in §6, not independently recomputed). The NVD description states no availability-specific claim; any availability effect beyond the vector is undisclosed, recorded as UNKNOWN.
- Affected scope: MCP Atlassian versions before 0.22.0 (per the NVD record); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the NVD record and the GHSA advisory state no in-the-wild exploitation claim; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).

## 4. Coverage verdict

- Verdict: **Not found this round, coverage pending verification** — name screening of the registered rule list's 20 checks found no check whose name matches stored-content sanitization or cross-site scripting in an agent-written content path. No check is adjacent by name: none of the 20 check names covers markup sanitization, output encoding, or stored XSS. The screening record maps this event to an existing gap; the gap is recorded as the nearby existing gap, not as a coverage hit. This is not a prediction hit. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name only. No check source was executed against this event; no inspected exhibit was run through any check this run. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether Confluence content written through an AI agent session is sanitized before storage; whether a stored script executes when a human views the affected Confluence page in a browser.
- Mitigation: upgrade to MCP Atlassian 0.22.0 or later (per the NVD record and GHSA §4, "patched in version 0.22.0"); the release contents were not read this run and fix effectiveness was not independently verified (see G-02).
- Vendor side: no vendor advisory text beyond the NVD record and the GHSA advisory was read this run; the fix commit (b041733473f95119dd539542a43c280737a8e460) and release v0.22.0 were not read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (Confluence content not sanitized before storage; injected script executes when a human views the page) | NVD description, read directly this run (CVE-2026-145477, published 2026-12-07T16:18:03.713Z); GHSA §4 agrees in substance (read directly this run, page crawled 2026-12-10 06:57 UTC) | Verified · documentary (NVD record + GHSA advisory) |
| CVSS 4.0 6.9 MEDIUM | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:L/VA:N/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X (source security-advisories@github.com); cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CWE | CWE-79 Improper Neutralization of Input During Web Page Generation (source security-advisories@github.com) | Verified · documentary (NVD record) |
| GHSA advisory publication 2026-07-10 | Advisory page read directly this run (https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-6rrj-86cw-gg9j, page crawled 2026-12-10 06:57 UTC); the fetched text carries no publication date and no severity metrics; the publication date 2026-07-10 is per the reviewer's verification on 2026-12-10, not read from the fetched text (see G-01); section headers carry the advisory's own severity labels (Stored XSS Medium) | Verified · documentary (advisory page text as read); publication date per the reviewer's verification, not in the text read |
| NVD record publication time 2026-12-07T16:18:03.713Z | NVD record published 2026-12-07T16:18:03.713Z, lastModified 2026-12-07T16:18:03.713Z, vulnStatus Received, read directly this run via NVD API 2.0; NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| CNA timestamp 2026-12-07T15:33:10.100Z (this CVE) | CNA record timestamp for CVE-2026-145477 (per the reviewer's verification on 2026-12-10; the CNA record was not independently read this run) | Verified · documentary (reviewer's verification); CNA record not independently read |
| Screening recording (date-level 2026-12-07) | Screening record (recording date, not first disclosure); the 2026-12-07T15:32:45.434Z timestamp cited in an earlier draft is another entry's record, not this CVE's | Verified · documentary (screening record) |
| Affected versions | MCP Atlassian before 0.22.0 (per the NVD record); fix version 0.22.0 stated by the NVD record and the GHSA | Verified · documentary (NVD record + GHSA) |
| Fix | Version 0.22.0 stated as patched by the NVD record and the GHSA; the fix commit and release contents were not read this run; fix effectiveness not run live | Not verified (commit and release not read; no live run) |
| Our coverage verdict | Not found this round, coverage pending verification — name screening of the registered rule list's 20 checks found no matching check; no check adjacent by name; a nearby existing gap recorded, not a hit | Screening result verified; coverage not verified (registered-list name screen, 20 checks; no check executed; name screening is not proof that no rule applies); not run live — not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the NVD record or the GHSA advisory; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Proof of concept | No PoC was read this run; not reproduced by this draft | Unknown (no PoC read); not reproduced |

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-145477, published 2026-12-07T16:18:03.713Z, lastModified 2026-12-07T16:18:03.713Z, vulnStatus Received, source security-advisories@github.com); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-145477) was not read this run — the API record is the NVD evidence for this draft. The GHSA advisory GHSA-6rrj-86cw-gg9j was read directly this run (https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-6rrj-86cw-gg9j, page crawled 2026-12-10 06:57 UTC): the fetched text carries no publication date and no severity metrics; the section headers carry the advisory's own severity labels (SSRF via icon_url High, SSRF via attachment URL High, JQL Injection Medium, Stored XSS Medium) — those are the advisory's labels, not CVSS scores. The NVD record references the fix commit (https://github.com/sooperset/mcp-atlassian/commit/b041733473f95119dd539542a43c280737a8e460), release v0.22.0 (https://github.com/sooperset/mcp-atlassian/releases/tag/v0.22.0), and the GHSA advisory; the commit and the release were not read this run. The shared GHSA advisory was published 2026-07-10 (per the reviewer's verification on 2026-12-10; the fetched advisory text carries no publication date). This CVE's anchors are the CNA timestamp 2026-12-07T15:33:10.100Z and the NVD record publication 2026-12-07T16:18:03.713Z (per the reviewer's verification for the CNA timestamp; the NVD record was read directly this run). The 2026-12-07T15:32:45.434Z timestamp cited in an earlier draft as the recording date is another entry's record, not this CVE's; the screening recording for this event is listed separately in §1. The private report (2026-05-19 submission) is likewise listed separately from the CVE's timestamps. No absolute first-disclosure date is asserted. Note: the same GHSA advisory covers four vulnerabilities; this draft covers only §4 (stored XSS, CVE-2026-145477). The SSRF pair and the JQL injection in the same advisory are TB-158 and TB-159, not this draft.
- G-02 (Fix not verified): version 0.22.0 is stated as the patched version by the NVD record and the GHSA advisory. The release contents and the fix commit were not read this run; fix effectiveness is not verified live.
- G-03 (Mechanism detail unknown): which Confluence content fields are unsanitized, the privilege context in which the injected script executes, and whether any output encoding exists on the read path are UNKNOWN beyond the advisory text; this draft does not infer them.
- G-04 (Claim boundary): the advisory claims only that content written to Confluence comments/pages is not sanitized before storage and that the script executes when a human views the page. This draft claims no specific field list, no privilege context, and no read-path sanitization state.
- G-05 (Deployment scale): UNKNOWN — the number of MCP Atlassian deployments before 0.22.0 is not verified and not estimated; no installation counts were read this run.
- G-06 (Coverage-verdict boundary): the registered rule list was screened by name only (20 checks). No check is adjacent by name: none of the 20 check names covers markup sanitization, output encoding, or stored XSS, so no rule IDs are cited — no adjacent check was named. No field-by-field applicability mapping was performed, so no "no rule applies" proof is made. An existing gap is recorded in the screening record as the nearby gap, not a coverage hit. No check was executed against this event this run; the verdict is a name-screening result only, not a prediction hit.
- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states "Documentary evidence · No live-run data". "Not covered" means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- GHSA advisory GHSA-6rrj-86cw-gg9j "Multiple vulnerabilities: SSRF via icon_url + attachment URL, JQL injection, Stored XSS" (read directly this run; https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-6rrj-86cw-gg9j; page crawled 2026-12-10 06:57 UTC; fetched text carries no publication date and no severity metrics; this draft covers only §4, Stored XSS)
- NVD API 2.0 record for CVE-2026-145477 (read directly this run; published 2026-12-07T16:18:03.713Z, lastModified 2026-12-07T16:18:03.713Z, vulnStatus Received; CVSS 4.0 6.9 MEDIUM, CWE-79)
- NVD CVE-2026-145477 record page https://nvd.nist.gov/vuln/detail/CVE-2026-145477 (not read this run — see G-01)
- MCP Atlassian fix commit https://github.com/sooperset/mcp-atlassian/commit/b041733473f95119dd539542a43c280737a8e460 (NVD reference; NOT read this run — see G-01)
- MCP Atlassian release v0.22.0 https://github.com/sooperset/mcp-atlassian/releases/tag/v0.22.0 (NVD reference; NOT read this run — see G-01)
