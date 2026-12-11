# Single-Event Security Report: fastCRW Network Request Boundary Flaw (CVE-2026-87007)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-169 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-10 |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T17:23:51.452Z (UTC): OSV record published CVE-2026-87007 (per the OSV record, retrieved 2026-12-11; alias GHSA-5jp3-339h-vxqw).
- 2026-12-10T19:22:04.983Z (UTC): NVD published CVE-2026-87007 (per the NVD API 2.0 record, vulnStatus Received; retrieved 2026-12-11).
- The GHSA advisory page was read directly this run (2026-12-11 00:55 UTC); the fetched text carries no publication date and no severity metrics (see G-01). No absolute first-disclosure date is asserted.
- Fix version: 0.30.0 fixes the issue (per the GHSA advisory fix note and the NVD record description).

## 2. Technical mechanism

- Component: fastCRW (fastcrw/crw), the JS-rendering layer of `crw-server`; versions before 0.30.0 affected.
- Flaw (per the NVD record: CWE-441, CWE-918): insufficient outbound authorization, which may expose resources that should not be accessible. Affected versions: before 0.30.0; fixed in 0.30.0 (per the GHSA advisory fix note and the NVD record description). Protection: upgrade to 0.30.0 or later (see §5).
- Scope note: the affected boundary is the JS-rendered outbound path only. Implementation detail and the reproduction section are withheld from this accompanying draft; the original evidence is retained by source number (GHSA-5jp3-339h-vxqw; CVE-2026-87007). This draft did not reproduce the flaw and includes no reproducible operation steps. Fixed in 0.30.0; upgrade and remediation advice are in §5.

## 3. Impact

- Confidentiality: CVSS 3.1 7.5 (per the NVD record; score not independently recomputed), vector C:H. Insufficient outbound authorization may expose resources that should not be accessible. Affected versions: before 0.30.0; fixed in 0.30.0 (per the GHSA advisory fix note and the NVD record description). Protection: upgrade to 0.30.0 or later (see §5).
- Integrity: vector I:N (per the NVD record; score not independently recomputed); the advisory states no write or state-changing action against an internal target was exercised or is claimed.
- Availability: vector A:N (per the NVD record; score not independently recomputed); no availability claim.
- Affected scope: versions before 0.30.0 (per the GHSA advisory fix note and the NVD record description); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run). The advisory notes the hosted service was not exploitable in this way because its engine already ran behind an egress filter; self-hosted deployments were affected.
- In-the-wild exploitation: the sources read state no exploitation claim; whether exploitation has occurred is UNKNOWN (as of 2026-12-11); the NVD record carries no KEV reference.

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**.
- Name screening: the only adjacent check is `the outbound-trace check` (`outbound.trace_policy_consistency`, offline origin/peer policy consistency of one supplied request trace) — its object is policy-consistency checking of a supplied trace, not network request boundary authorization; no field-by-field applicability mapping was performed, and it is not claimed as a hit. The other 19 checks have no adjacent item by name.
- The screening record lists this event under an existing gap; this draft records only the mapping and does not sign the category's standing.
- This verdict is this round's name screening, not a live run; no check was executed, and no prediction-hit claim is made. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Upgrade to 0.30.0 or later (per the GHSA advisory fix note).
- Fix points (per the GHSA advisory fix note, not independently verified by this draft): the network request layer now validates every outbound destination attempted, not only the caller-supplied URL — each outbound request is judged before it is allowed to continue; a request to a blocked destination is refused; the judgement runs the same outbound-safety policy used at the route layer (a produced URL is checked for its destination only); child targets are given their own interception; the bundled service is additionally launched with configuration that blocks private networks.
- Known remaining limits (per the GHSA advisory Known limits section, which states they are documented rather than closed): some outbound paths are not covered by interception (per the advisory, that path is not covered by interception, and is covered instead by launch configuration); no IP pinning is performed between validation and the browser's own connect, so a DNS-rebinding window remains; some browser-scope targets are not instrumented.
- Detection: check whether the deployment is before 0.30.0; check whether outbound authorization covers destinations reached after rendering; check whether egress filtering is in effect.
- Evidence level: the advice in this section is not verified (not run live); fix effectiveness was not independently verified (see G-02).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (network request boundary missing: outbound destinations are not re-verified per attempt) | GHSA advisory read in full directly this run (2026-12-11 00:55 UTC); NVD description agrees in substance | Verified · documentary |
| CVSS 3.1 7.5 HIGH | Vector CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N (per the NVD record; score not independently recomputed) | Verified · documentary |
| CWE | CWE-441, CWE-918 (per the NVD record) | Verified · documentary |
| OSV publication time 2026-12-10T17:23:51.452Z | OSV record published field, read directly this run | Verified · documentary |
| NVD publication time 2026-12-10T19:22:04.983Z | NVD API 2.0 record published field, vulnStatus Received, read directly this run | Verified · documentary |
| GHSA advisory publication date and severity metrics | Not in the fetched text | Unknown (not carried in the text) |
| Affected versions and fix version | Before 0.30.0 affected, 0.30.0 fixes (per the GHSA advisory fix note and the NVD record description) | Verified · documentary |
| Fix effectiveness and known limits | Fix note and Known limits section are the advisory's own statements; fix commits not read this run | Not verified |
| Our screening result this round | Name screening of the 20 registered checks found no matching check; the adjacent check had no field mapping; recorded as a mapping only | Screening result verified; coverage pending verification (this round's name screening, no check executed) |
| In-the-wild exploitation | No exploitation claim in the sources read; occurrence unknown | Unknown |
| Proof of concept | Advisory PoC dynamically verified on the project's own stack (both render tiers); not reproduced by this draft | Unknown (not reproduced) |
| Deployment scale | No installation counts read | Unknown |

## Primary source list

- GHSA advisory GHSA-5jp3-339h-vxqw (network request boundary flaw) (read directly this run; https://github.com/fastcrw/crw/security/advisories/GHSA-5jp3-339h-vxqw; page crawled 2026-12-11 00:55 UTC; fetched text carries no publication date and no severity metrics; the two PoC screenshots are image files whose bytes were not retrieved this run)
- NVD API 2.0 record for CVE-2026-87007 (read directly this run; published 2026-12-10T19:22:04.983Z, lastModified 2026-12-10T19:22:04.983Z, vulnStatus Received; CVSS 3.1 7.5 HIGH, CWE-441 / CWE-918)
- OSV record for CVE-2026-87007 (read directly this run; published 2026-12-10T17:23:51.452Z, alias GHSA-5jp3-339h-vxqw)
- NVD CVE-2026-87007 record page https://nvd.nist.gov/vuln/detail/CVE-2026-87007 (page text not read this run — see G-01; the API record is the NVD evidence for this draft)

## Verification limits and unverified items

- G-01 (Publication anchor and unread references): the NVD record was read directly this run via the NVD API 2.0 (published 2026-12-10T19:22:04.983Z, lastModified the same value, vulnStatus Received); the NVD record page was not read as page text — the API record is the NVD evidence for this draft. The GHSA advisory was read directly this run (page crawled 2026-12-11 00:55 UTC); the fetched text carries no publication date and no severity metrics. The OSV record published 2026-12-10T17:23:51.452Z. The three timestamps are listed separately. No absolute first-disclosure date is asserted. GHSA-qq8c-fch4-cxq7 (the no-auth-by-default predecessor) referenced by the advisory was not read this run; the two PoC screenshots were not retrieved as bytes.
- G-02 (Fix not verified): 0.30.0 is the fixing version per the GHSA advisory fix note and the NVD record description; the three fix commits cited in the NVD record and the release contents were not read this run; fix effectiveness was not verified live; the three Known limits items are the advisory's own statements of unclosed limits.
- G-03 (Mechanism detail unknown): whether the cloud-metadata endpoint can actually be reached is explicitly not directly exercised in the advisory's lab and is stated only as a code-traced extrapolation; this draft makes no such claim.
- G-04 (Claim boundary): the advisory claims only read-back of internal responses; no write or state-changing action against an internal target is claimed; this draft claims none.
- G-05 (Deployment scale): UNKNOWN — no installation counts were read this run; not estimated.
- G-06 (Coverage-verdict boundary): the registered rule list was screened by name only (20 checks). The adjacent check `the outbound-trace check` had its rule ID read from the registered rule list this run, but no field-by-field applicability mapping was performed for it, so it is not claimed as a hit and no "no rule applies" proof is made. It records only the mapping and does not sign the category's standing. No check was executed against this event this run; the verdict is a name-screening result only, not a prediction hit.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.
