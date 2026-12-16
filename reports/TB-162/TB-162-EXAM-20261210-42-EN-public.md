# Single-Event Security Report: Pydantic AI UI Adapters Execute a Client-Submitted Tool Call Without a Model Request (CVE-2026-142786)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-162 |
| Report drafted | 2026-12-10 |
| Event public date | Earliest public disclosure not verified — no independent original for a first public date was read this run (see G-01). The 2026-12-07 timestamps are CNA/NVD record-publication dates only and are not used as the first public date: CNA record published 2026-12-07T09:18:04.540Z; NVD record published 2026-12-07T10:17:24.193Z |
| Coverage verdict | **Not found this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-07T09:18:04.540Z (UTC): CNA timestamp for CVE-2026-142786 (this CVE's CNA record timestamp, per the reviewer's verification — listed separately from the NVD record timestamp and the screening recording; see G-01).
- 2026-12-07T10:17:24.193Z (UTC): NVD published CVE-2026-142786 (vulnStatus Received, lastModified 2026-12-07T10:17:24.193Z, read directly this run via the NVD API 2.0; source 7cec5f2f-3032-4006-8740-31f605ffab5f).
- 2026-12-07 (date-level): the screening record records this event on 2026-12-07 (screening recording, listed separately from the CNA and NVD timestamps; see G-01).

## 2. Technical mechanism

- Component: Pydantic AI UI adapters — Vercel AI (`VercelAIAdapter`) and AG-UI (`AGUIAdapter` / `Agent.to_ag_ui()`), versions 2.27.0 through 2.57.0 inclusive (version range confirmed per the reviewer's verification on 2026-12-10; 2.58.0 fixes the issue, per the NVD description).
- Flaw (CWE-670 Always-Incorrect Control Flow Implementation, per the NVD record): the adapters remove unresolved tool calls from the end of client-submitted history, so that a run without a new prompt does not execute a tool call the model never made — the protection fixed in GHSA-jpr8-2v3g-wgf9. When the application passes its own server-side `message_history`, the adapters also drop client-submitted compaction parts, and that drop ran after the unresolved-tool-call check. A client could arrange its history so that dropping a compaction-only message left an unchecked tool call at the end, and the agent then ran that tool with arguments the client chose, without a model request (per the GHSA summary, read directly this run). The failure is stated only as call constraints failing in the affected adapter scenarios; no tool-internal authorization or approval failure is claimed (see the Mechanism detail line).
- Mechanism detail and impact bounds (per the GHSA details, read directly this run): tool arguments are still validated against the tool's schema; tools that require approval (`requires_approval=True` or `ApprovalRequiredToolset`) are not executed by this path; only tools available to the agent can be reached, and a client can often obtain the same call by prompting the model. The difference from a model-produced call is that this call skips the model request: the model cannot decline it, and guardrails in `before_model_request` or `after_model_request` do not see it. Guardrails in `before_tool_execute` and authorization inside tool functions are unaffected.
- Proof of concept: no PoC was read this run; the event was not reproduced by this draft. No reproducible operation steps are included.

## 3. Impact

- Confidentiality: CVSS 3.1 scores confidentiality impact LOW (vector cited in §6, not independently recomputed). The NVD description states the flaw bypasses model-level controls and affects confidentiality and integrity. Any confidentiality effect beyond that is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 scores integrity impact LOW (vector cited in §6, not independently recomputed). Any integrity effect beyond the vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 scores availability impact NONE (vector cited in §6, not independently recomputed). The NVD description states no availability-specific claim; any availability effect beyond the vector is undisclosed, recorded as UNKNOWN.
- Affected scope: Pydantic AI versions 2.27.0 through 2.57.0 inclusive (per the NVD description); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the NVD record and the GHSA advisory state no in-the-wild exploitation claim; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).

## 4. Coverage verdict

- Verdict: **Not found this round, coverage pending verification** — name screening of the registered rule list's 20 checks found no check whose name matches a client-submitted tool call executing without a model request because history cleanup runs in the wrong order. Two checks are adjacent by name only: `authorization.missing_for_management_operation` (the missing-authorization check) owns missing authorization for management operations — not history-cleanup ordering or model-request provenance; and `authorization.insufficient_enforcement_specificity` (the authorization-specificity check) owns authorization enforcement specificity — not the ordering of the compaction-part drop against the dangling-call strip. Neither was claimed as a hit: no field-by-field applicability mapping was performed, and name screening is not proof that no rule applies. The screening record maps this event to a candidate new gap (model-request provenance of client-submitted tool calls); the gap is recorded as a candidate new gap only — this draft does not present it as a proven new category, and no "new category established" claim is made. This is not a prediction hit. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name only. No check source was executed against this event; no inspected exhibit was run through any check this run. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether an application serves an agent through the Vercel AI or AG-UI adapter with a non-empty server-side `message_history` and `manage_system_prompt` `'server'`; whether it relies on the model or a model-request hook, rather than the tool function or `before_tool_execute`, to constrain calls to tools that do not require approval; whether a client-submitted history can leave an unchecked tool call at the end after the compaction-part drop.
- Mitigation: upgrade to a patched version (version 2.58.0 fixes the issue, per the NVD description); the adapters now drop client-submitted compaction parts before checking the end of the history (per the GHSA mitigation). Until upgrade: enforce authorization inside each tool function, against the authenticated user carried in the dependencies; place tool-execution guardrails in `before_tool_execute`, which runs however a tool call entered the history; require approval for tools whose effects matter (per the GHSA mitigation, read directly this run). The 2.58.0 release contents were not read this run and fix effectiveness was not independently verified (see G-02).
- Vendor side: no vendor advisory text beyond the NVD record and the GHSA advisory was read this run; the 2.58.0 release was not read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (compaction-part drop runs after the dangling-call strip, so a client-arranged history can leave an unchecked tool call at the end) | NVD description, read directly this run (CVE-2026-142786, published 2026-12-07T10:17:24.193Z); GHSA summary and details agree in substance (read directly this run, page crawled 2026-12-10 07:00 UTC) | Verified · documentary (NVD record + GHSA advisory) |
| CVSS 3.1 5.4 MEDIUM | Vector CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:N (source 7cec5f2f-3032-4006-8740-31f605ffab5f); cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CWE | CWE-670 Always-Incorrect Control Flow Implementation (source 7cec5f2f-3032-4006-8740-31f605ffab5f) | Verified · documentary (NVD record) |
| GHSA advisory publication | Advisory page read directly this run (https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-5pfm-2g3g-gh85, page crawled 2026-12-10 07:00 UTC); the fetched text carries no publication date and no severity metrics (see G-01) | Verified · documentary (advisory page text as read); publication date not in the text read |
| NVD record publication time 2026-12-07T10:17:24.193Z | NVD record published 2026-12-07T10:17:24.193Z, lastModified 2026-12-07T10:17:24.193Z, vulnStatus Received, read directly this run via NVD API 2.0; NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| CNA timestamp 2026-12-07T09:18:04.540Z (this CVE) | CNA record timestamp for CVE-2026-142786 (per the reviewer's verification on 2026-12-10; the CNA record was not independently read this run) | Verified · documentary (reviewer's verification); CNA record not independently read |
| Screening recording (date-level 2026-12-07) | Screening record (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | Pydantic AI 2.27.0 through 2.57.0 inclusive (per the NVD description; version range confirmed per the reviewer's verification on 2026-12-10); fix version 2.58.0 stated by the NVD description | Verified · documentary (NVD record) |
| Fix | Upgrade to a patched version (2.58.0 fixes the issue, per the NVD description); the 2.58.0 release contents were not read this run; fix effectiveness not run live | Not verified (release not read; no live run) |
| Our coverage verdict | Not found this round, coverage pending verification — name screening of the registered rule list's 20 checks found no matching check; two checks adjacent by name only (the missing-authorization check, the authorization-specificity check); no field mapping performed; a candidate new gap recorded, not a proven new category | Screening result verified; coverage not verified (registered-list name screen, 20 checks; no check executed; name screening is not proof that no rule applies); not run live — not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the NVD record or the GHSA advisory; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Proof of concept | No PoC was read this run; not reproduced by this draft | Unknown (no PoC read); not reproduced |

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-142786, published 2026-12-07T10:17:24.193Z, lastModified 2026-12-07T10:17:24.193Z, vulnStatus Received, source 7cec5f2f-3032-4006-8740-31f605ffab5f); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-142786) was not read this run — the API record is the NVD evidence for this draft. The GHSA advisory GHSA-5pfm-2g3g-gh85 was read directly this run (https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-5pfm-2g3g-gh85, page crawled 2026-12-10 07:00 UTC): the fetched text carries no publication date and no severity metrics. The GHSA references GHSA-jpr8-2v3g-wgf9 (the earlier dangling-call protection); that advisory was not read this run. The CNA timestamp for this CVE is 2026-12-07T09:18:04.540Z and the NVD record publication is 2026-12-07T10:17:24.193Z (per the reviewer's verification for the CNA timestamp; the NVD record was read directly this run); the two are listed separately, as is the screening recording (date-level 2026-12-07). No absolute first-disclosure date is asserted.
- G-02 (Fix not verified): version 2.58.0 is stated as the fixing version by the NVD description; the release contents were not read this run; fix effectiveness is not verified live.
- G-03 (Mechanism detail unknown): which tool calls a client can arrange, the contents of any client-submitted history beyond the advisory's description, and whether any specific deployment meets all four affected conditions are UNKNOWN; this draft does not infer them.
- G-04 (Claim boundary): the advisory claims only that the compaction-part drop ran after the unresolved-tool-call check, so a client-arranged history could leave an unchecked tool call at the end that the agent then ran without a model request, within the stated impact bounds (schema validation still applies; approval-requiring tools are not executed by this path; only tools available to the agent are reachable). This draft claims no specific tool call, no specific deployment meeting the conditions, and no effect beyond the stated bounds. The failure is stated only as call constraints failing in the affected adapter scenarios; no tool-internal authorization or approval failure is claimed.
- G-05 (Deployment scale): UNKNOWN — the number of Pydantic AI deployments meeting the affected conditions is not verified and not estimated; no installation counts were read this run.
- G-06 (Coverage-verdict boundary): the registered rule list was screened by name only (20 checks). Two checks are adjacent by name only: the missing-authorization check (authorization.missing_for_management_operation — missing authorization for management operations, not history-cleanup ordering or model-request provenance) and the authorization-specificity check (authorization.insufficient_enforcement_specificity — authorization enforcement specificity, not the ordering of the compaction-part drop against the dangling-call strip); their rule IDs were read from the registered rule list this run, but no field-by-field applicability mapping was performed for either, so neither is claimed as a hit and no "no rule applies" proof is made. A candidate new gap is recorded in the screening record only, not as a proven new category. No check was executed against this event this run; the verdict is a name-screening result only, not a prediction hit.
- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states "Documentary evidence · No live-run data". "Not covered" means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- GHSA advisory GHSA-5pfm-2g3g-gh85 "UI adapters: a client-submitted tool call can execute because the compaction-part drop runs after the dangling-call strip" (read directly this run; https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-5pfm-2g3g-gh85; page crawled 2026-12-10 07:00 UTC; fetched text carries no publication date and no severity metrics)
- NVD API 2.0 record for CVE-2026-142786 (read directly this run; published 2026-12-07T10:17:24.193Z, lastModified 2026-12-07T10:17:24.193Z, vulnStatus Received; CVSS 3.1 5.4 MEDIUM, CWE-670)
- NVD CVE-2026-142786 record page https://nvd.nist.gov/vuln/detail/CVE-2026-142786 (not read this run — see G-01)
- GHSA-jpr8-2v3g-wgf9 (GHSA reference; NOT read this run — see G-01)
