# Single-Event Security Report: Server-Side Request Forgery in the F5 AI Guardrails / Red Team Web UI (CVE-2026-144435, Listed in CISA KEV)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-193 |
| Publication date | 2026-12-12 |
| Event public date | 2026-12-09 |
| Coverage verdict | **No matching check found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09: F5 disclosed this issue in its December quarterly security notification (13 CVEs in total), vendor advisory K000163962; F5 stated "we have learned that this vulnerability has been exploited" (source: screening-record quotation, corroborated by secondary reporting; the advisory page itself was not read directly in this round, see G-02).
- 2026-12-09: CISA added CVE-2026-144435 to the Known Exploited Vulnerabilities (KEV) catalog (source: official CISA KEV data, read directly in this round's verification); federal remediation due 2026-12-23 (BOD 26-04, same source).
- 2026-12-09T15:39:25.803Z (UTC): the CNA record submitted by F5 was published (source: CNA original record, read directly in this round's verification).
- 2026-12-09T15:56:15.900Z (UTC): NVD published CVE-2026-144435 (source: screening record; the NVD record page was not read directly in this round, see G-01).
- 2026-12-11: Press reported in-the-wild exploitation (BleepingComputer reported F5 disclosing multiple exploited zero-day flaws; source: secondary reporting, osintsights citing BleepingComputer).
- Precision note on the public date: the CNA publication time and the NVD ingestion time are listed separately above; the earliest publication time is not determined from them (no GHSA anchor).

## 2. Technical mechanism

- Component: F5 AI Guardrails and F5 AI Red Team (enterprise AI security products), Web UI.
- Flaw (CWE-918 server-side request forgery; source: NVD record as cited / secondary reporting): when the non-default setting that allows workflows to reference private URLs is enabled, the server dereferences private / internal targets referenced by workflow definitions instead of blocking them; an authenticated attacker with high-level administrative access can make the server send HTTP requests to internal services through the AI Guardrails / Red Team Web UI.
- Exploitation conditions (both must hold): ① the non-default setting is enabled (it is off by default; the path is not exploitable under the default configuration); ② the attacker holds a high-level administrative account on the Web UI.
- Consequence: access to HTTP services on the local network (source: NVD record description as cited); F5 rates the attack complexity as low (given an already-held high-privilege account, no unusual chain is required).
- Not claimed: this report does not claim specific internal targets, the scale of any data exfiltration, or the existence of a public proof of concept (see G-03).

## 3. Impact

- Confidentiality: SSRF can reach internal HTTP services; whether responses are readable is not established and is not claimed; the actual scope of any leak is UNKNOWN (no victim instance read).
- Integrity: impacts beyond SSRF reach were not disclosed; recorded as UNKNOWN.
- Availability: impacts beyond SSRF reach were not disclosed; recorded as UNKNOWN.
- Affected scope: F5 AI Guardrails and F5 AI Red Team, versions >= 10.102.0.7 and < 10.160.5.1 (upper bound of the affected range per the CNA record); secondary reporting lists 10.160.5.1 as the remediation version, without direct verification of the vendor statement on the fix or of its actual effect (source: secondary reporting, kev.5sn / plainsec in agreement; the F5 advisory page was not read directly in this round, see G-02). Deployment scale UNKNOWN (no installation-count data read; not estimated. The figure of 14,600 exposed BIG-IP APM instances belongs to a different product line and must not be reused for this item, see G-05).
- Exploitation in the wild: confirmed exploited. Three pieces of evidence: ① F5's vendor statement, "we have learned that this vulnerability has been exploited" (source: screening-record quotation); ② CISA listed it in KEV on 2026-12-09 (KEV listing itself presupposes evidence of in-the-wild exploitation); ③ press reporting that attacks were observed before the fixes were rolled out (source: secondary reporting). Ransomware involvement UNKNOWN (CISA records it as unknown). Public proof of concept: none found in monitored sources (source: secondary reporting, plainsec; not independently verified). Number of victims UNKNOWN.

## 4. Coverage verdict

- Verdict: **No matching check found in this round; coverage pending verification**. This report screens the registered rule surface item by item: screening the 20 registered checks by name found no in-register check matching "missing outbound-target constraint" (attribution pending verification). The check that should judge this case (missing outbound-target constraint) is not in the registered rule list, so there is no in-register check whose introduction time can be compared — the event was first published 2026-12-09; no "before / after" comparison exists and no after-the-fact coverage is claimed.
- The check that should judge this case (missing outbound-target constraint) is not in the registered rule list, so no check-introduction time can be bound; public-record date anchor 2026-12-09. No "check predates event" ordering can be claimed, and by-name screening does not prove that no other rule applies.
- This verdict is a static coverage level verification, with no live run and no check executed; it must not be described as "passed a live run". This item is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether AI Guardrails / Red Team has the non-default setting that allows workflows to reference private URLs enabled; review outbound-request logs from the appliance to internal hosts; check administrative accounts for anomalies (source: secondary-reporting advice; detection method not validated, no live run).
- Remediation: upgrade to 10.160.5.1 or later (the CNA record carries the affected-version boundary; the F5 advisory page was not read directly in this round, and this report does not claim it is the only complete fix); if not needed, disable the non-default setting that allows workflows to reference private URLs; rotate administrative credentials (source: as above). Federal agencies must remediate by 2026-12-23 (CISA BOD 26-04; binding only on federal civilian executive-branch agencies).
- Evidence level: all detection and remediation advice in this section is not validated (no live run; whether the fix is effective in practice is not validated).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (SSRF, CWE-918) | With the non-default setting enabled, an authenticated attacker with high-level administrative access can make the server send HTTP requests to internal services via the Web UI (source: screening record, corroborated by secondary reporting) | Validated · documentary level (screening-round NVD record read as cited + five secondary sources in agreement) |
| CVSS 4.0 8.5 HIGH / CVSS 3.1 6.5 MEDIUM | 4.0 8.5 and 3.1 6.5 are both carried by the CNA record (submitted by F5), cited side by side; neither score was independently recalculated | Validated · documentary level (CNA original record, read directly in this round's verification); scores not independently recalculated |
| Listed in CISA KEV + federal remediation due 2026-12-23 | KEV listing date 2026-12-09, federal remediation due 2026-12-23 (BOD 26-04) | Validated · documentary level (official CISA KEV data, read directly in this round's verification) |
| Confirmed exploited | F5 stated "we have learned that this vulnerability has been exploited"; CISA listed it in KEV on 2026-12-09; press reported attacks observed before the fixes were rolled out | Validated · documentary level (vendor statement as cited + KEV listing + press reporting) |
| Affected and remediation versions | >= 10.102.0.7 and < 10.160.5.1 (upper bound of the affected range per the CNA record); secondary reporting lists 10.160.5.1 as the remediation version, without direct verification of the vendor statement on the fix or of its actual effect; the path is not exploitable under the default configuration (source: secondary reporting in agreement; the F5 advisory page was not read directly in this round) | Validated · documentary level (secondary reporting); primary page not read directly |
| This round's screening conclusion | No matching check found in this round; coverage pending verification; the check that should judge this case (missing outbound-target constraint) is not in the registered rule list | Validated (name-based screening in this round, no live run) |
| Public proof of concept | None found in monitored sources (source: secondary reporting, plainsec; not independently verified) | Not validated |
| Deployment scale / number of victims | No installation-count or victim data read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (NVD record page not read directly): the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-144435) returned no extractable text when fetched in this round and was not read; the NVD record contents (publication time, CVSS, description, citations of F5 K000163962 and CISA KEV) are taken from the screening record of the screening round's direct NVD API 2.0 read. OSV does not carry this item (OSV returned HTTP 404).
- G-02 (F5 advisory page not read directly): the F5 advisory K000163962 page was not read directly in this round; the affected-version boundary and the two CVSS figures rest on the CNA original record (read directly in this round's verification), and the KEV listing and federal deadline on official CISA KEV data (read directly in this round's verification); the vendor's "has been exploited" statement rests on the screening record plus secondary reporting in agreement and remains secondary evidence. The CNA record cannot substitute for the unread F5 advisory to prove the fix is the only complete one, and this report makes no such claim.
- G-03 (mechanism and exploitation details unknown): specific internal targets, the scale of any data exfiltration, whether a public proof of concept exists, and the number of victims are all UNKNOWN; this report makes no inference.
- G-04 (two scoring versions): CVSS 4.0 8.5 and CVSS 3.1 6.5 are both carried by the CNA record (submitted by F5, read directly in this round's verification), cited side by side; the two versions differ, and reporting only one as the single score is not permitted; neither score was independently recalculated.
- G-05 (claim boundary): this report claims only the mechanism and consequences described consistently by the screening verification and secondary reporting; it does not claim specific victim deployments, impacts beyond SSRF reach, or that the fix is effective in practice; the figure of 14,600 exposed BIG-IP APM instances belongs to a different product and must not be reused as this item's deployment scale.
- G-06 (coverage-verdict boundary): the verdict rests on name-based screening of the 20 registered checks, with no field-level applicability mapping for any check and no check executed; name-based screening is not proof that "no rule applies". The verdict is recorded only as "no matching check found in this round; coverage pending verification", with the gap attribution pending verification.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “No matching check found in this round; coverage pending verification” means by-name screening of the registered rule list found no matching check; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD CVE-2026-144435 record page https://nvd.nist.gov/vuln/detail/CVE-2026-144435 (fetch in this round returned no extractable text — not read; see G-01; the screening round read it directly via NVD API 2.0, see the screening record)
- CNA original record submitted by F5 (CVE-2026-144435; read directly in this round's verification: publication time 2026-12-09T15:39:25.803Z, CVSS 4.0 8.5 / 3.1 6.5 both carried, affected-version boundary)
- F5 advisory K000163962 (not read directly in this round — see G-02; verified via the NVD record citation in the screening round)
- Official CISA KEV data (read directly in this round's verification; listing date 2026-12-09, federal remediation due 2026-12-23)
- OSV record: not carried (HTTP 404)
- Secondary reporting (retrieved in this round, 2026-12-12): two threatseye.io pieces on the CISA KEV update; exeo.net; kev.5sn.com; plainsec.com; osintsights.com citing BleepingComputer
