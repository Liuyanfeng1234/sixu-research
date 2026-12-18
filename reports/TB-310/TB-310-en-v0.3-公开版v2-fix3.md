# TB-310 | LiteLLM, 22 Advisories in One Batch: Five Read in the Original

> Evidence banner: documentary-examination report; no runtime (live-fire) data. All determinations are rule-coverage-level static assessments; no reproduction was performed. The batch as a whole is a static candidate pending verification and is NOT counted as a rule-coverage hit.
> Related item (separate card, not merged): CVE-2026-154864 (LiteLLM Assistants API endpoints missing authorization) is a same-product item disclosed separately via the VulDB CNA on 2026-12-17, carded as TB-314. It is mentioned here only as an out-of-batch relation and is not counted in the 22 advisories.
> Terminology note: "22" in the title and body of this report is an **advisory count** (GHSA advisories published in one batch) — not a count of proven failures, and not a single-cause count. This report triages only the five advisories read in the original this round; the remaining 17 are listed by identifier only, marked unverified, and enter no mechanism or severity conclusion.

## 1. Timeline

| Time | Event | Evidence grade |
|---|---|---|
| 2026-12-16 | 22 GHSA advisories published in one batch in the BerriAI/litellm repository (per the i10x item table and the OMUTSU full list; per-item first-disclosure times not checked item by item — this report does not fix a precise time window) | Unverified (second-hand; 5 of the 22 originals read this round, publication times not checked item by item) |
| 2026-12-17 | Batch ingested by global vulnerability databases (the global-DB ingestion date is not the disclosure date) | Unverified (second-hand; not checked item by item) |

## 2. Technical Mechanism (five advisories read in the original; component level only)

This section triages only the five advisories read in the original this round, grouped into four classes by component surface. Operational configuration values, request conditions, and hit chains have been removed; only component-level risk remains. The other 17 advisories do not appear in this section (identifier list in Section 6, unverified).

| GHSA | Class | Component | Failure type | Impact | Defense |
|---|---|---|---|---|---|
| GHSA-4gmp-6c2c-jx7g | 1 · Missing authentication | stdio-type MCP server component | Missing authentication under a pass-through authentication configuration; callable without authentication | Unauthenticated callers could list and call every tool of the server; tools execute locally under the proxy's user | Such servers must require a LiteLLM sign-in before use |
| GHSA-f67f-9557-458c | 1 · Missing authentication | pass-through endpoint component | The authentication switch was interpreted inconsistently between route registration and request handling, leaving the endpoint effectively without authentication protection | Unauthenticated requests were accepted; the proxy forwarded them with operator-configured headers (which can include upstream credentials) and returned the responses | The authentication switch must be interpreted identically at registration and at request handling |
| GHSA-jf5m-38r6-hv7v | 2 · Authorization scope overreach | Responses API component | Authorization checks did not cover every resource a request could reach, and were not repeated at tool execution time | A holder of a restricted key could call tools on registered MCP servers the key was not granted | Offer only servers the key can access, and re-check authorization before each tool run |
| GHSA-qrcj-4j5h-p4h3 | 3 · Cross-team isolation failure | Team-submitted guardrail component, effective after admin approval | Configuration references could cause proxy secrets to be read and sent out; a guardrail submitted as on-by-default applied to all teams' requests | Proxy secrets (up to the master key) could be sent to an address controlled by the submitting team; other teams' request content was sent to the submitting team | Configuration references in team guardrails are treated as literal text; a team guardrail applies only to its own team's keys |
| GHSA-xxg4-3v2c-w2vc | 4 · Credential/config injection and SSRF | SAP provider component | A caller-supplied service key was treated as the deployment configuration | The proxy could be made to send requests to caller-chosen hosts and return response content, reaching internal network services and cloud metadata endpoints | For every provider, reject caller-supplied service keys used in place of the deployment configuration (unless client-side credentials are explicitly enabled) |

Evidence grade for all five: verified (advisory read directly).

Mechanism summary (interpretation, no new facts): the common break across the four classes is that the enforced boundary was smaller than the declared boundary — across configuration interpretation, grant scope, tenant boundary, and credential provenance, the declared boundary was larger than the enforced one in each case.

## 3. Impact Surface

- Batch size: 22 advisories (advisory count; cross-read consistently between the i10x item table and the OMUTSU full list). 22 is not a count of proven failures and not a single-cause count.
- Severity: an unverified tally records High 7 (maximum 8.5) / Medium 12 / Low 3, no CVE identifiers — these values were not re-checked item by item this round and are **not a conclusion of this report**; scores for the five advisories read were not obtained (the advisory-page text carried no score box; see the unverified note in Section 6).
- Affected versions (listed per advisory; no batch-wide version assertion):

| GHSA | Affected versions | Fixed versions | Verification status |
|---|---|---|---|
| GHSA-4gmp-6c2c-jx7g | Not verified | Not verified | Advisory-page text extraction carried no version box; per-item ranges were not retrieved in this round |
| GHSA-f67f-9557-458c | Not verified | Not verified | Same as above |
| GHSA-jf5m-38r6-hv7v | Not verified | Not verified | Same as above |
| GHSA-qrcj-4j5h-p4h3 | Not verified | Not verified | Same as above |
| GHSA-xxg4-3v2c-w2vc | Not verified | Not verified | Same as above |
| Remaining 17 advisories | Not verified | Not verified | Originals not read item by item; version ranges not listed |

A batch-wide version range is also recorded elsewhere; this report does not adopt it and makes no batch-wide upgrade assertion. Per-item versions follow each advisory's own version box and are pending item-by-item completion.
- Affected parties: organizations deploying the LiteLLM proxy, varying by class — unauthenticated remote callers (Class 1), holders of restricted virtual keys (Class 2), other teams on the same proxy (Class 3), key holders able to call the relevant models (Class 4). Preconditions differ per item (e.g., stdio MCP enabled with a pass-through authentication configuration; a team guardrail approved by an admin); see each advisory's Impact section rather than generalizing.
- Exploitation in the wild: UNKNOWN. The batch makes no exploitation claim; this report makes none.

## 4. Coverage Determination

- Determination: **Static candidate pending verification; not counted as a rule-coverage hit.** The registered rule surfaces missing_authentication (Class 1), missing_authorization (Class 2), and authorization_specificity (Class 3) are directly relevant to multiple faces of this batch, but item-level field cross-checks and independent artifacts are not complete, so the whole batch is recorded as a static candidate pending verification.
- Nature: rule-coverage-level static assessment, not a runtime run; it must not be stated as "detected."
- Rule-surface mapping: chain face 8 (identity and authorization — the common face of all four classes), face 3 (execution trace — stdio tools executing locally as the proxy user), face 9 (input and scanning — request-supplied credentials changing proxy behavior).

## 5. Detection and Remediation Guidance

(Defensive restatement; per-item wording follows each advisory.)

1. Upgrade item by item, to the fixed version each advisory lists; this report makes no batch-wide version assertion and cites no unverified version range.
2. Pre-upgrade self-check on four surfaces (component level): (a) do not use a pass-through authentication configuration on stdio MCP servers; (b) audit the pass-through endpoints' authentication switch by its effective reading on the request-handling path, not by how it appears at registration; (c) review approved team-submitted guardrails, delete any you do not recognize, and rotate every secret they referenced (including the master key); (d) tighten the model scope callable by untrusted keys and teams, handling SAP-class providers item by item per their advisories.
3. Note the fix releases' "restore old behavior" class of settings: enabling one reintroduces the matching issue, so configuration audits should list such switches as standing check items, item by item per advisory.
4. Rotation scope: deployments that approved team guardrails on an affected version should rotate all secrets those guardrails referenced (per GHSA-qrcj); deployments that ran SAP models on an affected version with untrusted key holders should rotate credentials reachable from the proxy host (per GHSA-xxg4).

## 6. Evidence Grading Table + Primary Source List

Read in the original this round (5 items; grade: verified)

| GHSA | Class | Component | Failure type | Impact | Defense |
|---|---|---|---|---|---|
| GHSA-4gmp-6c2c-jx7g | 1 · Missing authentication | stdio-type MCP server component | Missing authentication under a pass-through authentication configuration; callable without authentication | Unauthenticated callers could list and call every tool of the server; tools execute locally under the proxy's user | Such servers must require a LiteLLM sign-in before use |
| GHSA-f67f-9557-458c | 1 · Missing authentication | pass-through endpoint component | The authentication switch was interpreted inconsistently between route registration and request handling, leaving the endpoint effectively without authentication protection | Unauthenticated requests were accepted; the proxy forwarded them with operator-configured headers (which can include upstream credentials) and returned the responses | The authentication switch must be interpreted identically at registration and at request handling |
| GHSA-jf5m-38r6-hv7v | 2 · Authorization scope overreach | Responses API component | Authorization checks did not cover every resource a request could reach, and were not repeated at tool execution time | A holder of a restricted key could call tools on registered MCP servers the key was not granted | Offer only servers the key can access, and re-check authorization before each tool run |
| GHSA-qrcj-4j5h-p4h3 | 3 · Cross-team isolation failure | Team-submitted guardrail component, effective after admin approval | Configuration references could cause proxy secrets to be read and sent out; a guardrail submitted as on-by-default applied to all teams' requests | Proxy secrets (up to the master key) could be sent to an address controlled by the submitting team; other teams' request content was sent to the submitting team | Configuration references in team guardrails are treated as literal text; a team guardrail applies only to its own team's keys |
| GHSA-xxg4-3v2c-w2vc | 4 · Credential/config injection and SSRF | SAP provider component | A caller-supplied service key was treated as the deployment configuration | The proxy could be made to send requests to caller-chosen hosts and return response content, reaching internal network services and cloud metadata endpoints | For every provider, reject caller-supplied service keys used in place of the deployment configuration (unless client-side credentials are explicitly enabled) |

Not read item by item (17 items; grade: unverified; identifiers only — they enter no mechanism or severity conclusion)

GHSA-3j2q-w3f4-h3qp / GHSA-4433-x472-8jp4 / GHSA-9g9p-q4rr-2ch5 / GHSA-4qv7-pqh5-76j2 / GHSA-c66c-rh2j-r8qc / GHSA-4m97-2326-7ghj / GHSA-cj9v-83wf-546w / GHSA-hpwv-qgxp-c4rw / GHSA-hhhc-pw35-9c3m / GHSA-66f6-xwjj-2w44 / GHSA-j6xq-gq5v-jr64 / GHSA-jq5f-ffpw-xj7v / GHSA-32cr-5g4j-jxgv / GHSA-64mg-x7c3-hgj7 / GHSA-3r6x-69x7-386g / GHSA-88j6-m55w-9whj / GHSA-grcm-25j3-jhgf (all 17 unverified).

Primary source list:
1. The five GHSA advisory originals listed above (github.com/BerriAI/litellm/security/advisories/…), read directly this round (4gmp and f67f re-read in full this round).
2. The remaining 17 GHSA advisory originals: **not read** — listed as unverified items.
3. Per-item version fetch record: the advisory-page text extraction carried no version box; per-item affected/fixed versions were not retrieved in this round, are marked unverified, and are not fabricated.
4. Related item CVE-2026-154864 record (cve.org): fetch this round yielded no readable text — listed as an unverified item; it is not relied on for any fact in this report.

Scope statement: verified conclusions extend only to the mechanisms (component level) and fix directions of the five advisories read in the original this round. The count of 22 advisories and the full list are secondary-compilation figures (i10x / OMUTSU cross-read); the severity distribution and per-item version ranges are unverified and are not concluded. The coverage determination for the whole batch is a static candidate pending verification; nothing was run.
