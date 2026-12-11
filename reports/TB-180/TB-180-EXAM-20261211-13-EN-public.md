# Single-Event Security Report: SGLang Inference-Engine Availability Impact (CVE-2026-149106)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-180 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T20:25:04.970Z) |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09T19:53:34Z (UTC): OSV intake time (per the screening record).
- 2026-12-09T20:25:04.970Z (UTC): NVD published CVE-2026-149106 (per the NVD API 2.0 record, read directly this run; lastModified 2026-12-10T20:21:20.177Z, vulnStatus Deferred, source disclosure@vulncheck.com).
- Fix direction: the NVD references list upstream issue 31597 and fix pull request 31908 (https://github.com/sgl-project/sglang/pull/31908); their contents and merge status were not read this run, see G-02.

## 2. Technical mechanism

- Component: SGLang (through 1.0.0, i.e. version 1.0.0 and earlier affected, per the NVD record description), inference engine (per the NVD record description).
- Flaw (CWE-129 Improper Validation of Array Index, per the NVD record): the server does not validate the range of client-submitted input (per the NVD record description).
- Consequence: the server process terminates and in-flight requests are aborted, leaving the service unavailable (per the NVD record description).
- Not claimed: this draft claims no specific kernel code line where the assert fires, no in-the-wild exploitation, and no fix pull request merged and in effect (see G-02, G-03).

## 3. Impact

- Confidentiality: CVSS 4.0 confidentiality impact NONE (per the NVD record vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N; score not independently recomputed). Any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 4.0 integrity impact NONE (per the same vector). Any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 4.0 availability impact HIGH (per the same vector). The server crashes and in-flight requests are aborted (per the NVD record description; not measured live); any availability impact beyond that vector (e.g. whether repeated triggering causes sustained unavailability) is undisclosed, recorded as UNKNOWN.
- Affected scope: SGLang through 1.0.0 (per the NVD record description); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read; whether exploitation has occurred is UNKNOWN (no confirming evidence either way, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**. Cross-checked against the screening record; this draft checked the registered rule surface item by item: name screening of the 20 registered checks found no in-registry check matching "inference-service input out of range causing a device assert denial of service".
- New-gap note: the screening record lists this event as a candidate new gap (inference-service input out of range causing a device-assert denial of service) only; this draft does not certify that a new category is established.
- Adjacent check note (adjacent by name only, not claimed as a hit): `caller_parameter_resource_limit` (the caller-parameter-resource-limit check) owns caller-parameter resource limits — adjacent to the input-value-range surface, not to the out-of-vocabulary device-side-assert mechanism; no field-by-field applicability mapping was performed between that check and this event this run, so no hit is claimed, and name screening does not prove that no rule applies. This round's screening conclusion rests jointly on the screening record's check conclusion and this run's name screening.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed SGLang version is 1.0.0 or earlier; check whether the inference-service endpoints validate the range of client-submitted input; check service logs for records of abnormal process termination (per the NVD record description; detection method not verified, not run live).
- Remediation: upstream fix pull request 31908 is listed in the NVD references; its merge and release status were not read this run (see G-02). Until the fix lands, apply server-side input range validation and protection, and run a process supervisor with automatic restart to shorten the outage window (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (inference-engine availability impact; the service becomes unavailable) | NVD record description, read directly this run (CVE-2026-149106, published 2026-12-09T20:25:04.970Z); VulnCheck advisory description agrees in substance (read directly this run, page crawled 2026-12-11 00:55 UTC) | Verified · documentary (NVD record + VulnCheck advisory) |
| CVSS 4.0 8.7 HIGH | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N (source disclosure@vulncheck.com); score cited, not independently recomputed | Verified · documentary (NVD record); score not independently recomputed |
| CWE-129 | CWE-129 Improper Validation of Array Index (source disclosure@vulncheck.com) | Verified · documentary (NVD record) |
| Affected versions | SGLang through 1.0.0 (per the NVD record description) | Verified · documentary (NVD record) |
| Fix | Fix pull request 31908 listed in the NVD references; contents and merge status not read this run | Not verified (fix status UNKNOWN) |
| Our screening conclusion this round | Cross-checked against the screening record; name screening of the 20 registered checks this run found no matching check | Verified (this round's name screening, not run live) |
| In-the-wild exploitation | No exploitation claim in the sources read; whether exploitation has occurred is UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | UNKNOWN, not estimated |

## Verification limits and unverified items

- G-01 (Publication anchor): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-149106, published 2026-12-09T20:25:04.970Z, lastModified 2026-12-10T20:21:20.177Z, vulnStatus Deferred, source disclosure@vulncheck.com); the OSV intake time 2026-12-09T19:53:34Z is cited from the screening record, the OSV record was not independently read. The NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-149106) was not read this run; the API record is the NVD evidence for this draft. The VulnCheck advisory page was read directly this run (page crawled 2026-12-11 00:55 UTC); the fetched text carries no publication date and no severity metrics. No absolute first-disclosure date is asserted.
- G-02 (Source code and fix not read): the upstream source locations listed in the NVD references, issue 31597, and fix pull request 31908 were not read this run; whether the fix is merged or released is UNKNOWN.
- G-03 (Mechanism detail unknown): the specific kernel code line where the assert fires, whether repeated triggering causes sustained unavailability, and whether exploitation has occurred are UNKNOWN; this draft does not infer them.
- G-04 (Claim boundary): this draft claims only the mechanism and consequences described in the NVD record and the VulnCheck advisory; it claims no specific victim deployment, no impact beyond the CVSS vector, and no fix already in effect.
- G-05 (Coverage-verdict boundary): the registered rule surface was screened by name only (20 checks); no field-by-field applicability mapping was performed for any check and no check was executed; name screening is not proof that no rule applies. It only records a newly opened gap number; it does not certify a new category as established.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD API 2.0 record for CVE-2026-149106 (read directly this run; published 2026-12-09T20:25:04.970Z)
- NVD CVE-2026-149106 record page https://nvd.nist.gov/vuln/detail/CVE-2026-149106 (not read this run — see G-01)
- VulnCheck advisory page https://www.vulncheck.com/advisories/sglang-through-1.0.0-denial-of-service-via-out-of-vocabulary-input-ids (read directly this run, page crawled 2026-12-11 00:55 UTC)
