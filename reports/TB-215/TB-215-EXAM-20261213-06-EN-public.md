# Single-Event Security Report: PostHog MCP Server Intrusion and Provider Key Exposure

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-215 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-11 |
| Coverage verdict | **Unverified (static verification)** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- The vendor timeline covers activity from 2026-12-06 to 12-08 (per the vendor original); the actual intrusion start is undisclosed, recorded as UNKNOWN, and is not guessed from the timeline's first entry; 12-08 is the last activity day in the vendor timeline.
- 2026-12-08 vendor response (per the vendor original): elevated access was restricted, the relevant internal entry was closed, MCP-server access to internal systems and external access to the data warehouse were blocked, everyone in the US and EU was signed out, the attacker's network addresses were blocked, and connected app tokens were revoked (including an additional 5,000 possibly affected EU tokens; figure per the vendor original).
- 2026-12-11: vendor public disclosure (per the screening record, public date 2026-12-11, time of day not taken); temporarily disabled features were restored the same day at 12:10 UTC (per the vendor original).

## 2. Technical mechanism

- Entry condition: a bug of undisclosed type in PostHog's MCP server let the internal-service boundary be crossed (per the vendor original); the specific type is recorded as UNKNOWN.
- Elevation condition: internal services carried a further validation-class flaw, through which elevated account access was obtained (per the vendor original); this report does not expand the chain construction.
- Exposure surface (attribution one, keys): 329 third-party AI provider keys had been present in plain text in internal records and were stolen (per the vendor original); by provider: Google 250, OpenAI 26, Anthropic 25, Groq 13, OpenRouter 12, xAI 3 (figures per the vendor original table).
- Exposure surface (attribution two, customer information): names and email addresses for 321 customers were viewed (per the vendor original); this figure is attributed separately from the 329 keys and is not merged into one affected set.
- Not claimed: this report claims no specific type for the MCP bug, no attacker identity, and no complete list of actions outside log coverage (the vendor original itself states its logs do not show every action; see G-02, G-03).

## 3. Impact

- Confidentiality: attribution one — 329 third-party AI provider keys were stolen (figure per the vendor original's key count); attribution two — names and email addresses for 321 customers were viewed (figure per the vendor original's customer-information count); the two figures are attributed separately. The vendor states it has no evidence that any customer's analytics events, session recordings, or other product data was downloaded (per the vendor original). Any confidentiality impact beyond the vendor original is recorded as UNKNOWN.
- Integrity: the elevated account access was used to query the internal project (per the vendor original); whether data was tampered with is not claimed in the vendor original, recorded as UNKNOWN.
- Availability: the vendor temporarily disabled some features and restored them on 2026-12-11 12:10 UTC (per the vendor original); any availability impact beyond that response is recorded as UNKNOWN.
- Affected scope: fewer than 0.5% of organizations that use PostHog were affected (figure per the vendor original); the vendor worked directly with each provider to revoke the exposed inference keys (per the vendor original; the exam entry records them as all revoked).
- In-the-wild exploitation: this item is itself a real intrusion that occurred (vendor-timeline activity from 2026-12-06 to 12-08, actual start undisclosed; per the vendor original); whether the attacker subsequently used the stolen keys is not disclosed in the vendor original, recorded as UNKNOWN.

## 4. Coverage verdict

- Verdict: **Unverified**.
- Basis: the vendor has not disclosed the specific type of the MCP bug; the vendor primary original was read directly this run and the type remains undisclosed, so the field mapping is incomplete and no hit is judged and no gap is fabricated (per the standard line of the screening record; verified against the vendor original read directly). This round's name screening of the 20 registered checks found no check whose fields map to this failure mode; re-judge after the bug type is disclosed.
- This verdict is this round's static verification, not run live; no check was executed; it must not be described as "passed by live run"; this verdict does not substitute for an applicability judgment, does not substitute for fix-effectiveness verification, and makes no prediction. This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether your own MCP server's boundary to internal services is minimized and whether internal services carry injection- or validation-class flaws; check whether provider keys are stored in plain text in internal records (per the vendor original and its response; detection method not verified, not run live).
- Remediation: the vendor states it has fixed every bug it knows the attacker used and continues to monitor (per the vendor original); for users, the vendor advises examining personal API keys, never putting secrets in prompts/events/traces, and examining organization members and connected services (per the vendor original). This report does not independently verify the fix state.
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the vendor response is the vendor's own account, not independently verified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (undisclosed-type MCP server bug crossed the internal boundary and elevated access was obtained) | Vendor primary original, read directly this run (https://posthog.com/blog/posthog-attack-dec-2026) | Verified · documentary (vendor's own account) |
| 329 provider keys stolen (attribution one) | Vendor original key count, with by-provider breakdown | Verified · documentary (vendor's own account); attributed separately from the 321 customers |
| Names/emails of 321 customers viewed (attribution two) | Vendor original customer-information count | Verified · documentary (vendor's own account); attributed separately from the 329 keys |
| CVSS | Not given in the sources read | Unknown (UNKNOWN, not estimated) |
| Affected scope and revocation | Fewer than 0.5% of organizations affected; exposed keys revoked with each provider (figures per the vendor original) | Verified · documentary (vendor's own account); not independently verified |
| Our coverage verdict (unverified) | MCP bug type undisclosed, field mapping incomplete; this round's name screening of the 20 registered checks | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | This item is itself a real intrusion that occurred (vendor-timeline activity 2026-12-06 to 12-08, actual start undisclosed; per the vendor original); subsequent use of stolen keys UNKNOWN | Verified · documentary |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Attacker identity | Not disclosed in the vendor original | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): public date 2026-12-11 (per the screening record; vendor disclosure time of day not taken and not guessed); the vendor original URL https://posthog.com/blog/posthog-attack-dec-2026 was read directly this run, and the PSA-2026-00003 identifier does not appear in it — that identifier is an exam-entry identifier, not a vendor number. No CVE was verified in this round. No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the specific MCP bug type, elevation-flaw details, the actual intrusion start, and actions outside log coverage are not disclosed in the vendor original, recorded as UNKNOWN; this report does not infer them and does not guess the start. The vendor original itself states its logs do not show every action and treats uncertain data as potentially exposed (per the vendor original).
- G-03 (Coverage-verdict boundary): this verdict is unverified — MCP bug type undisclosed, field mapping incomplete; this round's name screening was not run live; no check was executed; re-judge after the bug type is disclosed.
- G-04 (Unverified items): no CVSS given, recorded as UNKNOWN; attacker identity UNKNOWN; no PoC read; subsequent use of stolen keys UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- Vendor primary original https://posthog.com/blog/posthog-attack-dec-2026 (read directly this run; activity interval, the 329 and 321 figures (attributed separately), and the response all come from it)
