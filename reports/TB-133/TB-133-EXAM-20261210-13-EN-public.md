# Single-Event Security Report: Pydantic AI File URL Credential Resolution (CVE-2026-148247)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-133 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-09 |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T15:56:21Z: CVE-2026-148247 published to the CVE List and included in the NVD dataset (NVD API 2.0, published 2026-12-09T15:56:21.413Z, lastModified 2026-12-09T15:56:21.413Z, vulnStatus Received; NVD assessment not yet provided). In CST this is 2026-12-09 23:56; the screening record recorded the event under 2026-12-09 (its recording date, not first disclosure — see G-03).
- GHSA-hhg5-78fg-8wp7: published 2026-12-09 (vendor repository advisory; date per a live read of the advisory page, 2026-12-10 — the text extraction of the same page carries no date line; see G-01). The NVD record cites the GHSA URL as its sole reference and reproduces the advisory text; the NVD record's own publication timestamp is 2026-12-09T15:56:21Z.

## 2. Technical mechanism

- Component: Pydantic AI (Python) — pydantic-ai-slim / pydantic-ai, and pydantic-ai-harness. Affected versions (per NVD): pydantic-ai-slim and pydantic-ai 1.106.0–1.107.11 and 2.0.0b6–2.79.0; pydantic-ai-harness 0.65.0–0.79.0. Fixed in 2.80.0 (or 1.107.12 on the 1.x line) and 0.80.0.
- Weakness: CWE-441 (per NVD, type Secondary).
- Mechanism (per the vendor advisory, in prose; the NVD description reproduces the advisory text verbatim): a client-submitted file reference can reach the model provider, which resolves it with the application's credentials and reads a file stored under the application's account — a credential exposure risk. The affected references are provider-owned file references submitted through client message history or AskUser answer notes. The step-by-step conditions are retained in the internal evidence library, not reproduced here.
- Assumed attacker (per NVD): a user of the application who can submit message history.
- Affected condition (per NVD): an application is affected if it receives client-submitted message history and uses a model that passes file references on for its provider to resolve with the application's credentials. With pydantic-ai-harness, an application is also affected if a client answers AskUser questions and the agent uses such a model.
- The fix (per NVD): sanitize_messages refuses, in client-submitted history, file references that some model passes on for its provider to resolve with the application's credentials, keeping them only when the application opts in. Non-HTTP schemes stay governed by the application's configured scheme allowlist. The answer notes of Pydantic AI Harness's AskUser refuse the same references.
- Proof of concept: no PoC is cited in the NVD record; whether one exists elsewhere is UNKNOWN. This draft includes no exploit instructions; the mechanism is described in prose per the NVD description (see G-04).
- Impact (see §3): the provider reads a file stored under the application's account, including other users' files.

## 3. Impact

- Confidentiality: the model provider resolves the submitted file URL with the application's credentials and reads a file stored under the application's account, including files of other users under the same account (per NVD); which files are reachable depends on knowing the reference (random provider-generated file IDs vs predictable application-chosen names/paths, or references taken from another user's conversation).
- Integrity: none stated — the CVSS vector records I:N, and the NVD description states no integrity impact; not estimated.
- Availability: none stated — the CVSS vector records A:N, and the NVD description states no availability impact; not estimated.
- Preconditions: an application receives client-submitted message history through a UI adapter or sanitize_messages with its defaults and uses GoogleModel (Gemini API or Vertex AI) or GoogleInteractionsModel; with pydantic-ai-harness, the AskUser answer path also applies.
- Affected scope: pydantic-ai-slim / pydantic-ai 1.106.0–1.107.11 and 2.0.0b6–2.79.0; pydantic-ai-harness 0.65.0–0.79.0 (per NVD). Deployment scale and the number of affected deployments are UNKNOWN (not verified, not estimated — no deployment figures were read this run).
- In-the-wild exploitation: the NVD record states no in-the-wild exploitation; whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — a candidate gap (caller-supplied resource reference resolved with application credentials), a candidate only, not a proven absence. The registered rule list's 20 checks were screened by name and surface; no check covers a caller-supplied-reference / URL-scheme / file-reference check. This matches the screening record's own mapping (the case is among the 34 uncovered items, mapped to the same candidate gap, newly established this round and distinct from the credential-leak surface per the screening working notes). Screening result verified; coverage not verified.
- Rule surface: the registered rule list's 20 checks are: archive_byte_plan, archive_plan, authorization_specificity, cache_replay_admission, caller_parameter_resource_limit, channel_sender_verification, command_injection, gateway_credential_override, identity_assertion_propagation, index_absence, measured_zero_normal, missing_authentication, missing_authorization, model_artifact_integrity, nonfinite_score, outbound_trace, path_validation_pinning, sql_construction_neutralization, statement_boundary_enforcement, supplied_pattern_filter_guard. A name/surface grep for the screening terms (terms retained in the internal evidence library, not reproduced here) returned 0 hits. Nearest checks considered and set aside: gateway_credential_override judges how a caller-supplied upstream credential value is handled against the gateway's managed credential, not a model provider resolving a caller-supplied file reference with application credentials; caller_parameter_resource_limit judges server-side limits and range validation on caller parameters (resource exhaustion), not credential resolution; authorization_specificity judges cache keys binding credential dimensions, not file-reference resolution. None of them carries a check for caller-supplied resource references resolved with application credentials.
- Limits: this verdict is rule-coverage-level static verification, not run live — the check was not run live against Pydantic AI and the event was not reproduced; the screen covers only whether the registered name/surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether untrusted file references are filtered before the agent runs. Missing evidence is inconclusive.
- Mitigation: upgrade pydantic-ai-slim or pydantic-ai to 2.80.0 or later (1.107.12 or later on the 1.x line) and pydantic-ai-harness to 0.80.0 or later (fixed versions per NVD); until then, filter untrusted file references from client-submitted messages before running the agent (per NVD). The fix keeps such references only when the application opts in; non-HTTP schemes stay governed by the application's configured scheme allowlist.
- Vendor side: the fix versions are per the NVD record (which reproduces the advisory description, including the upgrade paragraph); the fix mechanism is confirmed in the vendor advisory text read directly this run (see G-01); fix effectiveness was not independently verified (see G-05).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (credential exposure risk: a client-submitted file reference is resolved by the model provider with the application's credentials, reading a file under the application's account) | Vendor advisory text and NVD API 2.0 description, both read directly this run; mechanism described in prose per the advisory | Verified · documentary (vendor advisory GHSA-hhg5-78fg-8wp7 + NVD API 2.0 CVE-2026-148247) |
| CVSS 3.1 5.3 MEDIUM | CNA assessment (source 7cec5f2f-3032-4006-8740-31f605ffab5f, type Secondary), vector CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:N/A:N; cited as assessed, not independently recalculated; NVD assessment not yet provided | Verified · documentary (NVD API 2.0 record); NVD's own score unknown |
| CWE-441 | NVD record, type Secondary | Verified · documentary (NVD API 2.0 record) |
| NVD/CVE publication 2026-12-09 | CVE published 2026-12-09T15:56:21.413Z (2026-12-09 23:56 CST), NVD API 2.0 | Verified · documentary (NVD API 2.0 timestamps) |
| GHSA publication date | Published 2026-12-09 (vendor advisory; date per a live-page read, 2026-12-10; advisory text read directly this run — see G-01) | Verified · documentary (vendor advisory; date anchored on a live-page read — the text extraction carries no date line) |
| Screening recording date 2026-12-09 | Screening record entry (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | pydantic-ai-slim / pydantic-ai 1.106.0–1.107.11 and 2.0.0b6–2.79.0; pydantic-ai-harness 0.65.0–0.79.0 | Verified · documentary (NVD API 2.0 record) |
| Fix | Fixed in 2.80.0 / 1.107.12 / 0.80.0 (NVD, reproducing the advisory description); fix mechanism confirmed in the vendor advisory text read directly this run; fix effectiveness not run live | Verified · documentary (fixed versions, NVD); fix mechanism verified · documentary (vendor advisory text); effectiveness not verified |
| Preconditions | Credential exposure risk: a client-submitted file reference resolved by the model provider with the application's credentials; entry, model, and combination conditions are not stated | Verified · documentary (NVD description) |
| Attacker assumption | A user of the application; no other attacker capability is asserted | Verified · documentary (NVD description) |
| Affected scope | Credential exposure risk on affected versions; deployment scale UNKNOWN | Verified · documentary (affected scope, NVD); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification (candidate gap (caller-supplied resource reference resolved with application credentials)) | Screening result verified; coverage not verified (registered-list screen, 20 checks, 0 hits; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation | No exploitation claim in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the source read); occurrence unknown |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (GHSA read directly this run; date anchored on a live-page read): the vendor repository advisory https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-hhg5-78fg-8wp7 was read directly this run (2026-12-10; page crawled 2026-12-10 02:45 UTC) and its full text is archived in the internal evidence library. The text extraction carries no publication-date line and no affected/patched version table (those live in the page sidebar, which text extraction does not include); the 12-09 publication date is therefore anchored on a live-page read of the same vendor advisory (2026-12-10), cited as such — not as a date line observed in the extraction. Earlier internal drafts recorded the advisory as not yet read, based on three failed routes (public short link https://github.com/advisories/GHSA-hhg5-78fg-8wp7 HTTP 404; GitHub REST API global advisory endpoint 404; repo-scoped endpoint 403); the short link still returned 404 and the repo-scoped API still returned 403 when re-tested this run. Those failures no longer support any "advisory unread" claim — the vendor advisory itself has now been read directly — and no "GHSA not read" wording remains in this report. Version ranges and fix versions rest on the NVD record (see G-03 and the source list); the advisory text confirms the mechanism, attacker assumption, affected condition, fix mechanism and mitigation verbatim.
- G-02 (CVSS source): CVSS 3.1 5.3 MEDIUM is the CNA assessment (source 7cec5f2f-3032-4006-8740-31f605ffab5f, type Secondary); the NVD record shows vulnStatus Received and no NVD assessment. The 5.3 is cited as the CNA assessment, not an NVD score, and was not independently recalculated.
- G-03 (Disclosure-date boundary): observed publication anchors are the GHSA publication on 2026-12-09 (vendor advisory, date per a live-page read, 2026-12-10) and the NVD record published 2026-12-09T15:56:21.413Z (2026-12-09 23:56 CST). The screening record's 2026-12-09 is its recording date. No first-publication claim beyond the observed GHSA 12-09 publication is made.
- G-04 (PoC): no PoC is cited in the NVD record; whether one exists elsewhere is UNKNOWN. This draft includes no exploit instructions; the mechanism is described in prose per the NVD description.
- G-05 (Coverage-verdict boundary): the registered rule list's 20 check names and full check sources were screened (grep for the screening terms — terms retained in the internal evidence library, not reproduced here — returned 0 hits); nearest checks (gateway_credential_override, caller_parameter_resource_limit, authorization_specificity) judge different surfaces — see §4. The verdict is recorded as not found in this round, coverage pending verification (candidate gap (caller-supplied resource reference resolved with application credentials), newly established this round per the screening mapping, distinct from the credential-leak surface per the screening working notes).
- G-06 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) §2, §3, §5 and §6 were narrowed to credential-exposure risk, version scope and protection only — the step-by-step conditions, the specific reference forms, entry names and combination conditions that appeared in internal drafts were removed and are retained in the internal evidence library, not reproduced here; (2) the coverage-screen grep terms were removed from the public text and are retained in the internal evidence library; the 0-hit screening result is retained; (3) the GHSA publication date 2026-12-09 rests on a live-page read because the advisory text extraction carries no date line (see G-01), and earlier drafts' "advisory unread" wording, which rested on three failed routes, was withdrawn once the advisory was read directly. The internal review records themselves are retained with the internal edition.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- Vendor repository advisory GHSA-hhg5-78fg-8wp7 (primary source, read directly this run 2026-12-10; full text archived in the internal evidence library; publication 2026-12-09 per a live-page read, 2026-12-10 — the text extraction carries no date line, see G-01)
- NVD API 2.0 record for CVE-2026-148247 (listed separately; read directly this run; response timestamp 2026-12-10T02:26:53.421Z; published 2026-12-09T15:56:21.413Z, lastModified same, vulnStatus Received) — source of the affected-version ranges and the fix-version numbers (its description reproduces the advisory description text, including the upgrade paragraph)
