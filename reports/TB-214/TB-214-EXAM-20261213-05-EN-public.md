# Single-Event Security Report: Heym SSRF Guard Bypass via IPv6 Equivalent Forms (CVE-2026-150655)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-214 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-12 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-12T14:16:37.724Z (UTC): OSV published CVE-2026-150655 (per the OSV record, read directly this run; aliases CVE-2026-100863, GHSA-6rph-qqcv-jqh4).
- Fixed version: 0.0.91 (per the OSV record summary "0.0.73 before 0.0.91" and fix commit dd9c5548379122311e17e2b7b91b1a8f13acce28).

## 2. Technical mechanism

- Component: Heym's outbound-address validation function (per the OSV record details); affected versions from 0.0.73 before 0.0.91 (per the OSV record summary).
- Flaw: the SSRF guard handles only some IPv6 equivalent forms and does not fully cover IPv6 transition-address equivalent forms (per the OSV record details; CWE-918, per the OSV record cwe_ids).
- Consequence: an authenticated user may cause outbound requests to reach internal or cloud metadata services (per the OSV record details).
- Not claimed: this report claims no verified exploit chain, no specific count of affected deployments, and no differences in actual reachability among the equivalent forms (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact LOW (VC:L, subsequent-system SC:L; per the OSV record vector CVSS:4.0/AV:N/AC:H/AT:P/PR:L/UI:N/VC:L/VI:N/VA:N/SC:L/SI:N/SA:N; no numeric score given). Internal/metadata services are reachable; any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact NONE (VI:N; per the same vector. Any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact NONE (VA:N; per the same vector. Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: Heym from 0.0.73 before 0.0.91 (per the OSV record summary); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**.
- Basis: the check that (outbound-target constraints) is not in the registered rule list (per the screening record). This round's name screening of the 20 registered checks found no check whose fields map to this failure mode (IPv6 transition-address equivalent forms bypassing an SSRF guard). This item is additionally recorded under the attributed gap.
- This verdict is this round's static verification, not run live; no check was executed; it must not be described as "passed by live run"; this verdict does not substitute for an applicability judgment, does not substitute for fix-effectiveness verification, and makes no prediction. This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed Heym version falls in from 0.0.73 before 0.0.91; check whether outbound-address validation normalizes all IPv6 equivalent forms before judging public/internal (per the OSV record details; detection method not verified, not run live).
- Remediation: upgrade to 0.0.91 (per the OSV record summary and fix commit); until upgrade, normalize IPv6 equivalent forms at the outbound layer before validation (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (SSRF guard does not fully normalize IPv6 transition-address equivalent forms; outbound requests may reach internal/metadata services) | OSV record details, read directly this run (CVE-2026-150655, published 2026-12-12T14:16:37.724Z) | Verified · documentary (OSV record) |
| CVSS 4.0 vector | Vector CVSS:4.0/AV:N/AC:H/AT:P/PR:L/UI:N/VC:L/VI:N/VA:N/SC:L/SI:N/SA:N (per the OSV record); no numeric score given | Verified · documentary (OSV record); no numeric score given, not estimated |
| Affected and fixed versions | Affected: from 0.0.73 before 0.0.91; fixed: 0.0.91 (per the OSV record summary and affected range) | Verified · documentary (OSV record) |
| Our coverage verdict (no matching check found in this round; coverage pending verification) | Gap attribution pending verification; this round's name screening of the 20 registered checks found no field-mapping check | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): the OSV record was read directly this run (CVE-2026-150655, published 2026-12-12T14:16:37.724Z; aliases CVE-2026-100863, GHSA-6rph-qqcv-jqh4); the alias CVE-2026-100863 is suspected to be a duplicate number and the GHSA first-publication second was not taken (per the screening record), carried as open questions; the NVD record page was not read this run. The public-date anchor is 2026-12-12 (UTC, day precision; not a proven first disclosure). No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): differences in actual reachability among the equivalent forms are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them. The fix commit listed in the OSV record references was not read directly this run.
- G-03 (Coverage-verdict boundary): this verdict is this round's name screening, not run live; no check was executed; the attributed gap is an existing gap with this item additionally recorded.
- G-04 (Unverified items): deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-150655 (read directly this run from https://api.osv.dev/v1/vulns/CVE-2026-150655; published 2026-12-12T14:16:37.724Z; aliases CVE-2026-100863, GHSA-6rph-qqcv-jqh4)
- NVD CVE-2026-150655 record page https://nvd.nist.gov/vuln/detail/CVE-2026-150655 (not read this run — see G-01)
