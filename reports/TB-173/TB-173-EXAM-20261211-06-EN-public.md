# Single-Event Security Report: Quarkus MCP Resource Template Availability Risk (CVE-2026-149279)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-173 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-10 (NVD record published 2026-12-10T10:17:32.490Z) |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-10T10:17:32.490Z (UTC): NVD published the CVE-2026-149279 record (per the NVD API 2.0 record, retrieved directly this run; vulnStatus Awaiting Analysis, lastModified 2026-12-11T00:17:10.300Z, source secalert@redhat.com).
- 2026-12-10T23:01:47.788471Z (UTC): CISA coordinator SSVC record timestamp (per the ssvcV203 field in the NVD record; exploitation none, automatable no, technicalImpact partial).
- 2026-12-11 00:57 UTC: the GHSA-f729-c3jp-xc43 advisory page text was retrieved directly this run (substantively consistent with the NVD description).

## 2. Technical mechanism

- Component: the Quarkus MCP server, io.quarkiverse.mcp:quarkus-mcp-server-core (per the GHSA advisory and the NVD description).
- Flaw (CWE-1333, per the NVD record): registered resource templates carry an availability risk, which can cause denial of service.
- Resource-exhaustion risk (per the GHSA advisory and the NVD description): an availability risk exists that can make the service unavailable; the affected scope is limited to the server side of registered resource templates.
- Range of presence (per the NVD description): the vulnerable code has been present since resource templates were introduced and ships in every release from 1.0.0.Alpha3 onwards.
- Not claimed: this draft does not reproduce the triggering process and gives no triggering instance; the number of affected deployments is unknown.

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact NONE (cited from the NVD record vector, not independently recomputed). Any confidentiality effect beyond the vector is undisclosed, recorded as unknown.
- Integrity: CVSS 3.1 integrity impact NONE (cited from the NVD record vector, not independently recomputed). Any integrity effect beyond the vector is undisclosed, recorded as unknown.
- Availability: CVSS 3.1 availability impact HIGH (cited from the NVD record vector, not independently recomputed). The exact extent of the impact is not quantified, recorded as unknown.
- Affected scope: Quarkus MCP server releases from 1.0.0.Alpha3 onwards (per the NVD description); deployment scale unknown (no installation-count data was retrieved this run, not estimated).
- In-the-wild exploitation: as of 2026-12-11, no in-the-wild exploitation evidence appears in the sources, status unknown; the SSVC field records exploitation none (per the ssvcV203 field in the NVD record, timestamp 2026-12-10T23:01:47.788471Z).
- Proof of concept: no PoC was retrieved this run; not reproduced.

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**. The screened surface is the registered rule list's 20 checks, screened by name only; no check was executed, no field-by-field applicability mapping was performed, and name screening is not proof that no rule applies.
- Name-adjacent checks (adjacent by name only, not claimed as hits): `guard.user_supplied_pattern_filter_incomplete_guard` (the supplied-pattern-filter check) owns user-supplied pattern/filter guard evidence; `resource.caller_parameter_without_server_limit` (the caller-parameter-resource-limit check) owns server-side resource limits for caller parameters. Both are adjacent by name only to this event's availability risk. No field mapping was performed for either, and neither is claimed as a hit.
- Gap mapping: the screening record lists this event as a candidate new gap (availability risk) only; this draft does not present it as an established new category.
- This verdict covers only this round's name screening; not run live, no check was executed, and no prediction-hit claim is made; re-verify if the registered rule list moves. This draft makes no pre-registered-prediction claim.

## 5. Detection and remediation advice

- Detection (not verified, not run live): check whether caps on request length and processing time are in place (whether the resource limit holds); check whether the deployment has upgraded to a fixed version (no fixed version appears in the sources retrieved this run, see the fix line).
- Mitigation (not verified): cap request length and processing time (resource limit; this draft's suggestion, with no source support, marked not verified); upgrade once the vendor publishes a fixed version (upgrade; no fixed version appears in the sources retrieved this run, and fix effectiveness is not verified).
- Fix: the sources retrieved this run state no fixed version (the screening record states "no fixed version"; the NVD references are only the Red Hat CVE page and Bugzilla 2596081, which state no fixed version); the fixed version is unknown, and fix effectiveness is not verified.
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the vendor fix state follows what the sources actually record.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (registered resource templates carry an availability risk, which can cause denial of service) | NVD description and GHSA advisory substantively agree, both retrieved directly this run | Verified · documentary (NVD record + GHSA advisory) |
| CVSS 3.1 5.3 MEDIUM | Vector CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:N/I:N/A:H (per the NVD record, source secalert@redhat.com); cited, not independently recomputed | Verified · documentary (NVD record); score not independently recomputed |
| CWE-1333 | Per the NVD record | Verified · documentary (NVD record) |
| NVD record published 2026-12-10T10:17:32.490Z | Per the NVD API 2.0 record, retrieved directly this run; lastModified 2026-12-11T00:17:10.300Z; vulnStatus Awaiting Analysis | Verified · documentary (NVD record) |
| GHSA advisory publication date | The retrieved GHSA page text carries no publication date and no severity metrics | Unknown (not in the text read) |
| Affected versions (every release from 1.0.0.Alpha3 onwards) | Per the NVD description | Verified · documentary (NVD record) |
| Fixed version | No fixed version in the sources | Unknown (not stated in the sources) |
| Our coverage verdict (not found in this round; coverage pending verification) | Name screening of the registered rule list's 20 checks found no matching check; two name-adjacent checks with no field mapping; a candidate new gap registration only | Screening result verified; coverage not verified (name screening, no check executed; not run live) |
| In-the-wild exploitation | No exploitation evidence in the sources; SSVC exploitation none (per the field in the NVD record); whether exploitation has occurred is unknown | Unknown (no evidence) |
| Proof of concept | No PoC was retrieved this run; not reproduced | Unknown (not retrieved); not reproduced |
| Deployment scale | No installation-count data was retrieved | Unknown (not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (GHSA publication anchor): the GHSA-f729-c3jp-xc43 page text was retrieved directly this run (2026-12-11 00:57 UTC) and carries no publication date and no severity metrics; the NVD record publication 2026-12-10T10:17:32.490Z is this draft's disclosure anchor. The Red Hat CVE page and Bugzilla 2596081 (NVD references) were not retrieved this run.
- G-02 (Fix not verified): no fixed version appears in the sources; fix effectiveness is not verified.
- G-03 (Mechanism boundary unknown): the exact occupiable thread duration and the number of affected deployments are unknown; this draft does not infer them.
- G-04 (Coverage-verdict boundary): the screened surface is the registered rule list's 20 checks (count=20), by name only; the two name-adjacent checks had no field-by-field applicability mapping; It is a candidate registration only, not a claim of an established category.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD API 2.0 record CVE-2026-149279: https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-149279 (retrieved directly this run, 2026-12-11 00:54 UTC)
- NVD record page: https://nvd.nist.gov/vuln/detail/CVE-2026-149279 (page text not retrieved this run; the API record is the NVD evidence for this draft)
- GHSA advisory: https://github.com/advisories/GHSA-f729-c3jp-xc43 (page text retrieved directly this run, 2026-12-11 00:57 UTC)