# Single-Event Security Report: Platformatic MCP Authorization-Flow Boundary Flaw (CVE-2026-149207)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-172 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-10 |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T01:49:12.361Z (UTC): OSV record published CVE-2026-149207 (per the OSV record, retrieved 2026-12-11; aliases list only GHSA-2895-p8wj-5w38).
- 2026-12-10T02:17:33.130Z (UTC): NVD published CVE-2026-149207 (per the NVD API 2.0 record, vulnStatus Received; retrieved 2026-12-11; lastModified 2026-12-10T20:21:21.177Z).
- 2026-12-10T03:31:15Z (UTC): the recorded publication time for GHSA-3gq7-wc7v-hqjg (noted as "vulnlookup mirror"; that advisory page was not read directly this run — see G-01).
- The vendor advisory GHSA-2895-p8wj-5w38 was read directly this run (2026-12-11 00:55 UTC); the fetched text carries no publication date and no severity metrics (see G-01). No absolute first-disclosure date is asserted.
- Fix version: 2.5.3 fixes the issue (per the NVD record description; `@platformatic/mcp` 1.1.0 before 2.5.3 affected).

## 2. Technical mechanism

- Component: `@platformatic/mcp`, OAuth routes; versions 1.1.0 before 2.5.3 affected; 2.5.3 fixes.
- Flaw (per the NVD record: CWE-601): redirect authorization is missing on the OAuth authorization path — the authorization callback is not bound to a registered redirect target, so an issued access token can be sent to an attacker-controlled target.
- Authorization boundary (per the vendor advisory GHSA-2895-p8wj-5w38 and the NVD record, CWE-601): redirect authorization is missing, with a potential credential-exposure risk. The mechanism steps and the attack chain are withheld from this accompanying draft; the original evidence is retained by source number (GHSA-2895-p8wj-5w38; CVE-2026-149207). This draft did not reproduce the flaw and includes no reproducible operation steps.
- Risk: potential credential exposure. Affected versions are 1.1.0 before 2.5.3; 2.5.3 fixes. No PoC is attached in the sources read.

## 3. Impact

- Confidentiality: CVSS 3.1 8.1 (per the NVD record; score not independently recomputed), vector C:H. An issued access token can be sent to an unregistered target, and the attacker can impersonate the victim within the token's audience, scopes, and lifetime (per the vendor advisory Impact section).
- Integrity: vector I:H (per the NVD record; score not independently recomputed); acting as the victim.
- Availability: vector A:N (per the NVD record; score not independently recomputed); no availability claim.
- Affected scope: `@platformatic/mcp` 1.1.0 before 2.5.3 (per the NVD record description); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the sources read state no exploitation claim; whether exploitation has occurred is UNKNOWN (as of 2026-12-11); the NVD record carries no KEV reference.

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**.
- Name screening: two adjacent checks — `the missing-authorization check` (`authorization.missing_for_management_operation`, authorization-enforcement evidence for a management operation) and `the identity-assertion-propagation check` (`identity.unchecked_assertion_propagation`, identity assertion propagation evidence). The first owns missing authorization for management operations, not OAuth `redirect_uri` validation; the second owns identity assertion propagation, not token disclosure at an authorization callback. Neither had a field-by-field applicability mapping performed, and neither is claimed as a hit. The other 18 checks have no adjacent item by name.
- The screening record lists this event under an existing gap; this draft records only the mapping and does not sign the category's standing.
- This verdict is this round's name screening, not a live run; no check was executed, and no prediction-hit claim is made. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Upgrade to 2.5.3 or later (per the NVD record description).
- Fix points (per the fix commit and release cited in the NVD record, not independently verified by this draft): validate that the redirect target of an authorization request matches a registered target and reject unregistered targets; the authorization callback sends the token only to a validated target. The vendor advisory's Mitigation section reads only "Implement a different OAuth flow" and carries no finer fix text (see G-02).
- Mitigation until upgrade: check that the OAuth client's registered redirect-URI allowlist is enforced; tighten the audience and scopes of issued tokens and shorten their lifetime; monitor for anomalous redirect targets.
- Detection: check whether the `@platformatic/mcp` version is before 2.5.3; check whether redirect authorization is enforced (callbacks only to registered targets); check whether issued tokens were sent to unregistered targets.
- Evidence level: the advice in this section is not verified (not run live); fix effectiveness was not independently verified (see G-02).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (authorization-flow boundary missing: the authorization callback can send an issued token to an unregistered target) | Vendor advisory GHSA-2895-p8wj-5w38 read in full directly this run (2026-12-11 00:55 UTC); NVD description agrees in substance | Verified · documentary |
| CVSS 3.1 8.1 HIGH | Vector CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:N (per the NVD record; score not independently recomputed) | Verified · documentary |
| CWE | CWE-601 (per the NVD record) | Verified · documentary |
| OSV publication time 2026-12-10T01:49:12.361Z | OSV record published field, read directly this run | Verified · documentary |
| NVD publication time 2026-12-10T02:17:33.130Z | NVD API 2.0 record published field, vulnStatus Received, read directly this run | Verified · documentary |
| GHSA-3gq7-wc7v-hqjg publication time 2026-12-10T03:31:15Z | Recorded as "vulnlookup mirror"; that advisory page was not read directly this run | Not verified (as cited, not verified) |
| Vendor advisory publication date and severity metrics | Not in the fetched text | Unknown (not carried in the text) |
| Affected versions and fix version | 1.1.0 before 2.5.3 affected, 2.5.3 fixes (per the NVD record description) | Verified · documentary |
| Fix effectiveness | Fix commit and release contents not read this run; vendor advisory fix text is a single line | Not verified |
| Our screening result this round | Name screening of the 20 registered checks found no matching check; two adjacent checks had no field mapping; recorded as a mapping only | Screening result verified; coverage pending verification (this round's name screening, no check executed) |
| In-the-wild exploitation | No exploitation claim in the sources read; occurrence unknown | Unknown |
| Proof of concept | No PoC attached in the sources read; not reproduced by this draft | Unknown (not reproduced) |
| Deployment scale | No installation counts read | Unknown |

## Primary source list

- Vendor advisory GHSA-2895-p8wj-5w38 (authorization-flow boundary flaw) (read directly this run; https://github.com/platformatic/mcp/security/advisories/GHSA-2895-p8wj-5w38; page crawled 2026-12-11 00:55 UTC; fetched text carries no publication date and no severity metrics)
- GHSA-3gq7-wc7v-hqjg (cited in the screening record; https://github.com/advisories/GHSA-3gq7-wc7v-hqjg): two retrieval attempts this run both returned HTTP 404 (the global advisories URL and the repo-scoped URL, once each); not read — see G-01
- NVD API 2.0 record (source number CVE-2026-149207; read directly this run; published 2026-12-10T02:17:33.130Z, lastModified 2026-12-10T20:21:21.177Z, vulnStatus Received; CVSS 3.1 8.1 HIGH, CWE-601; neutral summary: authorization-flow boundary missing, an issued access token can be sent to an unregistered target; fixed in 2.5.3)
- OSV record for CVE-2026-149207 (read directly this run; published 2026-12-10T01:49:12.361Z, aliases list only GHSA-2895-p8wj-5w38)
- NVD CVE-2026-149207 record page https://nvd.nist.gov/vuln/detail/CVE-2026-149207 (page text not read this run — see G-01; the API record is the NVD evidence for this draft)

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the NVD record was read directly this run via the NVD API 2.0 (published 2026-12-10T02:17:33.130Z, lastModified 2026-12-10T20:21:21.177Z, vulnStatus Received); the NVD record page was not read as page text — the API record is the NVD evidence for this draft. The vendor advisory GHSA-2895-p8wj-5w38 was read directly this run (page crawled 2026-12-11 00:55 UTC); the fetched text carries no publication date and no severity metrics. The OSV record published 2026-12-10T01:49:12.361Z, and its aliases list only GHSA-2895-p8wj-5w38, not GHSA-3gq7-wc7v-hqjg. GHSA-3gq7-wc7v-hqjg returned HTTP 404 on two retrieval attempts this run (the global advisories URL and the repo-scoped URL, once each) and was not read; the recorded 2026-12-10T03:31:15Z publication time for it is noted as "vulnlookup mirror" and is cited here only as a quotation, not as verified. The four timestamps are listed separately. No absolute first-disclosure date is asserted. The VulnCheck advisory page was not read this run.
- G-02 (Fix not verified): 2.5.3 is the fixing version per the NVD record description; the fix commit listed in the NVD record references and release v2.5.3 were not read this run; fix effectiveness was not verified live. The vendor advisory's Mitigation section is a single line, "Implement a different OAuth flow", with no finer fix text.
- G-03 (Mechanism detail unknown): apart from the advisory's account of the missing redirect authorization and the credential-exposure risk, which deployments' OAuth clients can be exploited and the tokens' concrete audiences and scopes are UNKNOWN; this draft does not infer them.
- G-04 (Claim boundary): the advisory claims only that the attacker can impersonate the victim within the stolen token's audience, scopes, and lifetime; it claims no specific deployment exploited; this draft claims none.
- G-05 (Deployment scale): UNKNOWN — no installation counts were read this run; not estimated.
- G-06 (Coverage-verdict boundary): the registered rule list was screened by name only (20 checks). The two adjacent checks had their rule IDs read from the registered rule list this run, but no field-by-field applicability mapping was performed for either, so neither is claimed as a hit and no "no rule applies" proof is made. It records only the mapping and does not sign the category's standing. No check was executed against this event this run; the verdict is a name-screening result only, not a prediction hit.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.
