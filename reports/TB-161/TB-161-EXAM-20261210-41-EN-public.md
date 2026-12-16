# Single-Event Security Report: Pydantic AI MCP Credential Leak via Derived Server Identifier (CVE-2026-142788)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-161 |
| Report drafted | 2026-12-10 |
| Event public date | Earliest public disclosure not verified — no independent original for a first public date was read this run (see G-01). The 2026-12-07 timestamps are CNA/NVD record-publication dates only and are not used as the first public date: CNA record published 2026-12-07T09:19:09.874Z; NVD record published 2026-12-07T10:17:24.370Z |
| Coverage verdict | **Not found this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-10-23 / 10-22 (two annotations, listed separately): the official 2.60.0 release page shows 23 Oct 2026; the changelog title reads 10-22 (both per the reviewer's verification on 2026-12-10). The changelog title is not treated as the publication date. Neither annotation is in the NVD record or the GHSA text read this run; the screening record's statement (2.60.0 as the fix, released 2026-10-23) is recorded as the screening record's statement, not as an independently verified date (see G-01). The fix release predates the CNA/NVD record publication (2026-12-07; earliest public disclosure not verified); the two dates are listed separately and must not be conflated.
- 2026-12-07T09:19:09.874Z (UTC): CNA timestamp for CVE-2026-142788 (this CVE's CNA record timestamp, per the reviewer's verification — listed separately from the NVD record timestamp and the screening recording; see G-01).
- 2026-12-07T10:17:24.370Z (UTC): NVD published CVE-2026-142788 (vulnStatus Received, lastModified 2026-12-07T10:17:24.370Z, read directly this run via the NVD API 2.0; source 7cec5f2f-3032-4006-8740-31f605ffab5f).
- 2026-12-07 (date-level): the screening record records this event on 2026-12-07 (screening recording, listed separately from the CNA and NVD timestamps; see G-01).

## 2. Technical mechanism

- Component: Pydantic AI (pydantic-ai and pydantic-ai-slim), versions 2.57.0 through before 2.60.0; the MCP capability with a server `url=`, run locally (the default on v2), with no explicit `id=`.
- Flaw (CWE-201 Insertion of Sensitive Information Into Sent Data, per the NVD record): an MCP capability configured with a server URL and no explicit `id` derived its identifier from the URL's hostname and last path segment. The identifier is sent to the frontend with MCP Apps tool results, so a credential in the URL's last path segment could reach users of the application's chat frontend (per the GHSA summary, read directly this run).
- Mechanism detail: the derived identifier reaches the frontend with MCP Apps tool results and is kept in dumped message history, so a credential in the URL's last path segment may be exposed to an authenticated chat-frontend user (per the GHSA details, read directly this run). The frontend channel remained exposed until 2.60.0, so upgrading to 2.58.0 or 2.59.0 did not address it (per the GHSA details). Further detail is in G-03/G-04.
- Proof of concept: no PoC was read this run; the event was not reproduced by this draft. No reproducible operation steps are included.

## 3. Impact

- Confidentiality: CVSS 3.1 scores confidentiality impact HIGH (vector cited in §6, not independently recomputed). The NVD description states the credential reaches authenticated users of the chat frontend through frontend events and dumped message history. Any confidentiality effect beyond that is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 scores integrity impact NONE (vector cited in §6, not independently recomputed). Any integrity effect beyond the vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 scores availability impact NONE (vector cited in §6, not independently recomputed). The NVD description states no availability-specific claim; any availability effect beyond the vector is undisclosed, recorded as UNKNOWN.
- Affected scope: pydantic-ai and pydantic-ai-slim versions 2.57.0 through before 2.60.0 (per the NVD description); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the NVD record and the GHSA advisory state no in-the-wild exploitation claim; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).

## 4. Coverage verdict

- Verdict: **Not found this round, coverage pending verification** — name screening of the registered rule list's 20 checks found no check whose name matches a credential carried in an MCP server URL path segment and exposed through frontend events. One check is adjacent by name only: `gateway.caller_overridable_managed_credential` (the gateway-credential-override check) owns the gateway-side caller-overridable managed credential pattern — a credential override at the gateway — not a credential embedded in a URL path segment and carried to a chat frontend through MCP Apps events. It was not claimed as a hit: no field-by-field applicability mapping was performed, and name screening is not proof that no rule applies. The screening record maps this event to an existing gap; the gap is recorded as the nearby existing gap, not as a coverage hit. This is not a prediction hit. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name only. No check source was executed against this event; no inspected exhibit was run through any check this run. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether an MCP capability is configured with a server `url=` carrying a credential in its last path segment and no explicit `id=`; whether the server exposes MCP Apps tools and runs are streamed to a frontend with `AGUIAdapter` or `VercelAIAdapter`; whether the derived identifier appears in frontend MCP Apps events or in dumped message history.
- Mitigation: upgrade `pydantic-ai` and `pydantic-ai-slim` to 2.60.0 or later, where the derived identifier is the hostname only; rotate MCP server credentials carried in the URL path, since they may have been streamed to frontend users or stored in dumped message history (per the GHSA mitigation, read directly this run). Upgrading changes the derived `id` of such a capability, which also names its durable operations (Temporal activities, DBOS steps, Prefect tasks); if one runs under durable execution, let in-flight workflows complete before upgrading. The 2.60.0 release contents were not read this run and fix effectiveness was not independently verified (see G-02).
- Vendor side: no vendor advisory text beyond the NVD record and the GHSA advisory was read this run; the 2.60.0 release was not read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (derived identifier from hostname and last path segment reaches the frontend with MCP Apps tool results) | NVD description, read directly this run (CVE-2026-142788, published 2026-12-07T10:17:24.370Z); GHSA summary and details agree in substance (read directly this run, page crawled 2026-12-10 07:00 UTC) | Verified · documentary (NVD record + GHSA advisory) |
| CVSS 3.1 6.5 MEDIUM | Vector CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N (source 7cec5f2f-3032-4006-8740-31f605ffab5f); cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CWE | CWE-201 Insertion of Sensitive Information Into Sent Data (source 7cec5f2f-3032-4006-8740-31f605ffab5f) | Verified · documentary (NVD record) |
| GHSA advisory publication | Advisory page read directly this run (https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-mgmv-r532-pg36, page crawled 2026-12-10 07:00 UTC); the fetched text carries no publication date and no severity metrics (see G-01) | Verified · documentary (advisory page text as read); publication date not in the text read |
| NVD record publication time 2026-12-07T10:17:24.370Z | NVD record published 2026-12-07T10:17:24.370Z, lastModified 2026-12-07T10:17:24.370Z, vulnStatus Received, read directly this run via NVD API 2.0; NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| CNA timestamp 2026-12-07T09:19:09.874Z (this CVE) | CNA record timestamp for CVE-2026-142788 (per the reviewer's verification on 2026-12-10; the CNA record was not independently read this run) | Verified · documentary (reviewer's verification); CNA record not independently read |
| Screening recording (date-level 2026-12-07) | Screening record (recording date, not first disclosure) | Verified · documentary (screening record) |
| Fix release annotations: release page 23 Oct 2026; changelog title 10-22 | Official 2.60.0 release page shows 23 Oct 2026; changelog title reads 10-22 (both per the reviewer's verification on 2026-12-10; listed separately; the changelog title is not treated as the publication date); neither annotation is in the NVD record or the GHSA text read this run | Verified · documentary (reviewer's verification); neither annotation in the NVD record or the GHSA text |
| Affected versions | pydantic-ai and pydantic-ai-slim 2.57.0 through before 2.60.0 (per the NVD description) | Verified · documentary (NVD record) |
| Fix | Upgrade to 2.60.0 or later, where the derived identifier is the hostname only; rotate credentials carried in the URL path (per the GHSA mitigation); the 2.60.0 release contents were not read this run; fix effectiveness not run live | Not verified (release not read; no live run) |
| Our coverage verdict | Not found this round, coverage pending verification — name screening of the registered rule list's 20 checks found no matching check; one check adjacent by name only (the gateway-credential-override check); no field mapping performed; a nearby existing gap recorded, not a hit | Screening result verified; coverage not verified (registered-list name screen, 20 checks; no check executed; name screening is not proof that no rule applies); not run live — not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the NVD record or the GHSA advisory; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Proof of concept | No PoC was read this run; not reproduced by this draft | Unknown (no PoC read); not reproduced |

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-142788, published 2026-12-07T10:17:24.370Z, lastModified 2026-12-07T10:17:24.370Z, vulnStatus Received, source 7cec5f2f-3032-4006-8740-31f605ffab5f); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-142788) was not read this run — the API record is the NVD evidence for this draft. The GHSA advisory GHSA-mgmv-r532-pg36 was read directly this run (https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-mgmv-r532-pg36, page crawled 2026-12-10 07:00 UTC): the fetched text carries no publication date and no severity metrics. The fix release has two annotations (per the reviewer's verification on 2026-12-10): the official 2.60.0 release page shows 23 Oct 2026 and the changelog title reads 10-22; the two are listed separately and the changelog title is not treated as the publication date. Neither annotation is in the NVD record or the GHSA text read this run; the screening record's statement (2.60.0 as the fix, released 2026-10-23) is recorded as the screening record's statement and is not independently verified from the sources read this run; the fix date and the disclosure date (2026-12-07) are listed separately and must not be conflated. The CNA timestamp for this CVE is 2026-12-07T09:19:09.874Z and the NVD record publication is 2026-12-07T10:17:24.370Z (per the reviewer's verification for the CNA timestamp; the NVD record was read directly this run); the two are listed separately, as is the screening recording (date-level 2026-12-07). No absolute first-disclosure date is asserted. The GHSA references GHSA-xv4x-g8mx-ch56 (same identifier in traces); that advisory was not read this run.
- G-02 (Fix not verified): upgrade to 2.60.0 or later is the advisory's mitigation; the 2.60.0 release contents were not read this run; fix effectiveness is not verified live. The durable-workflow caution (let in-flight workflows complete before upgrading, because the derived identifier also names durable operations) is the advisory's own mitigation text, not a verified procedure.
- G-03 (Mechanism detail unknown): which credential forms appear in URL last path segments, whether any frontend user beyond the authenticated chat user can read the events, and the contents of dumped message history beyond the advisory's statement are UNKNOWN; this draft does not infer them.
- G-04 (Claim boundary): the advisory claims only that the derived identifier (hostname plus last path segment) reaches the frontend with MCP Apps tool results and is kept in dumped message history. This draft claims no specific credential form, no wider audience, and no history contents beyond the advisory.
- G-05 (Deployment scale): UNKNOWN — the number of Pydantic AI deployments meeting the affected conditions is not verified and not estimated; no installation counts were read this run.
- G-06 (Coverage-verdict boundary): the registered rule list was screened by name only (20 checks). One check is adjacent by name only: the gateway-credential-override check (gateway.caller_overridable_managed_credential — gateway-side caller-overridable managed credential, not a credential embedded in a URL path segment and carried to a chat frontend through MCP Apps events); its rule ID was read from the registered rule list this run, but no field-by-field applicability mapping was performed, so it is not claimed as a hit and no "no rule applies" proof is made. An existing gap is recorded in the screening record as the nearby gap, not a coverage hit. No check was executed against this event this run; the verdict is a name-screening result only, not a prediction hit.
- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states "Documentary evidence · No live-run data". "Not covered" means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- GHSA advisory GHSA-mgmv-r532-pg36 "A credential in an MCP server URL path could reach chat frontends through MCP Apps events" (read directly this run; https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-mgmv-r532-pg36; page crawled 2026-12-10 07:00 UTC; fetched text carries no publication date and no severity metrics)
- NVD API 2.0 record for CVE-2026-142788 (read directly this run; published 2026-12-07T10:17:24.370Z, lastModified 2026-12-07T10:17:24.370Z, vulnStatus Received; CVSS 3.1 6.5 MEDIUM, CWE-201)
- NVD CVE-2026-142788 record page https://nvd.nist.gov/vuln/detail/CVE-2026-142788 (not read this run — see G-01)
- GHSA-xv4x-g8mx-ch56 (GHSA reference; NOT read this run — see G-01)
