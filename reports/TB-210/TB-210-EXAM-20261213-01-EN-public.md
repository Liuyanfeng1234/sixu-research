# Single-Event Security Report: Lightspeed Operator Potential Privilege Escalation (CVE-2026-150496)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-210 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-09 |
| Coverage verdict | **Unverified (static verification)** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09 16:16 UTC: Red Hat original published; 2026-12-11 23:57 UTC: Red Hat original updated.
- 2026-12-12 00:17:54 UTC: NVD ingested CVE-2026-150496 (an ingestion time, not first publication); on the Red Hat original's times, this item's attribution is re-judged as the supplementary sweep window, not counted in the main window.
- RHSB-2026-022 is an associated upstream advisory; it does not substitute for this CVE's affected-condition or fix conclusions.
- The OSV record for CVE-2026-150496 fetched directly this run returned 404 (Vulnerability not found), recorded as such; no fixed version is disclosed in the sources read, recorded as UNKNOWN.

## 2. Technical mechanism

- Component: Lightspeed Operator (per the screening record); affected versions are undisclosed, recorded as UNKNOWN.
- Flaw (conditional description): tenant resources may be handled under a privileged controller identity; if an external controller does not verify tenant authorization, credentials may be exposed or execution rights expanded (per the screening record). The description is conditional (potential/if); the confirmed defect and version boundary are unsettled.
- Consequence: credential exposure or expanded execution rights (per the screening record); any consequence beyond that description is undisclosed, recorded as UNKNOWN.
- Not claimed: this report claims no verified exploit chain, no specific affected versions or deployment counts, and no statement of the deployment shapes under which the condition holds (see G-02, G-03).

## 3. Impact

- Confidentiality: the Red Hat vector records C:H (CVSS 3.1 8.8, vector in the Event line, attributed directly to the Red Hat original; not independently recalculated; credentials may be exposed. Any confidentiality impact beyond the conditional description is undisclosed, recorded as UNKNOWN.
- Integrity: the Red Hat vector records I:H (same attribution); execution rights may be expanded (per the screening record). Any integrity impact beyond the conditional description is undisclosed, recorded as UNKNOWN.
- Availability: the Red Hat vector records A:H (same attribution); this report does not let vector components substitute for confirmed impact, and any availability impact beyond the conditional description is undisclosed, recorded as UNKNOWN.
- Affected scope: versions undisclosed, recorded as UNKNOWN; deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read as of 2026-12-13; whether exploitation has occurred is UNKNOWN.

## 4. Coverage verdict

- Verdict: **Unverified**.
- Basis: the adjacent the missing-authorization check surface only judges absent authorization for management operations; this item's description is conditional (potential/if), its version boundary and confirmed defect are unsettled, and the field mapping is incomplete, so no hit is judged and no gap is fabricated (per the screening record). This round's name screening of the 20 registered checks found no check whose fields map to this item; re-judge after vendor details settle the evidence.
- This verdict is this round's static verification, not run live; no check was executed; it must not be described as "passed by live run"; this verdict does not substitute for an applicability judgment, does not substitute for fix-effectiveness verification, and makes no prediction. This is not a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether tenant-authorization verification completes before tenant resources are handled under a privileged controller identity, and whether tenant boundaries are enforced (per the screening record; detection method not verified, not run live).
- Remediation: no fixed version is disclosed in the sources read, recorded as UNKNOWN; RHSB-2026-022 is an associated upstream advisory and does not substitute for this CVE's fix conclusion. As mitigation, external controllers should verify tenant authorization before handling tenant resources (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (tenant resources may be handled under a privileged controller identity; an external controller not verifying tenant authorization may expose credentials or expand execution rights) | The screening record, the screening record, and the Red Hat original's times; the OSV record fetched this run returned 404 | Not verified · documentary (screening-cited; no OSV record) |
| CVSS 3.1 8.8 and vector CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H | Attributed directly to the Red Hat original | Not verified · documentary (Red Hat original attribution); this report does not claim a recalculation |
| Affected and fixed versions | Versions undisclosed | Unknown (UNKNOWN, not estimated) |
| Our coverage verdict (unverified) | Conditional description, versions undisclosed, field mapping incomplete; this round's name screening of the 20 registered checks | Not verified · static coverage level (name screening, not run live); not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | Unknown (UNKNOWN, not estimated) |

## Verification limits and unverified items

- G-01 (Publication anchor): Red Hat original published 2026-12-09 16:16 UTC and updated 2026-12-11 23:57 UTC; 2026-12-12 00:17:54 UTC is the NVD ingestion time (not first publication), and this item's attribution is re-judged as the supplementary sweep window; the OSV record fetched directly this run returned 404 (Vulnerability not found). No absolute first-disclosure date is asserted.
- G-02 (Mechanism detail unknown): the confirmed defect, the conditions under which it holds, and the version boundary are not disclosed in the sources read, recorded as UNKNOWN; this report does not infer them. RHSB-2026-022 is an associated upstream advisory; it does not substitute for this CVE's affected-condition or fix conclusions.
- G-03 (Coverage-verdict boundary): this verdict is unverified — conditional description, versions undisclosed, field mapping incomplete; this round's name screening was not run live; no check was executed; re-judge after vendor details settle the evidence.
- G-04 (Unverified items): no CWE number is given in the sources read, recorded as UNKNOWN; deployment scale UNKNOWN; no PoC read; whether exploitation occurred is UNKNOWN.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. The coverage verdict is stated as recorded above; it does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV record for CVE-2026-150496 (fetched directly this run from https://api.osv.dev/v1/vulns/CVE-2026-150496; returned 404 Vulnerability not found, recorded as such)
- Red Hat CVE-2026-150496 original https://access.redhat.com/security/cve/CVE-2026-150496 (publication/update times and the CVSS 3.1 8.8 score and vector attribution rest on it); associated upstream advisory RHSB-2026-022 https://access.redhat.com/security/vulnerabilities/RHSB-2026-022 (does not substitute for this CVE's condition/fix conclusions)
- NVD CVE-2026-150496 record page https://nvd.nist.gov/vuln/detail/CVE-2026-150496 (2026-12-12 00:17:54 UTC is the NVD ingestion time)
