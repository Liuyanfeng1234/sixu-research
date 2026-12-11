# Single-Event Security Report: NVIDIA NeMo Automodel Deserialization of Untrusted Data (CVE-2026-24230)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-182 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-08 (NVD record published 2026-12-08T14:19:15.260Z; NVIDIA bulletin 5936 updated 2026-12-08) |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-08 (day precision): NVIDIA bulletin 5936 updated (per bulletin 5936.md, updated 2026-12-08); the GHSA advisory page records publication on 2026-12-08 (per the GHSA advisory page, read directly this run). The disclosure date is day-precision only, so disclosure within 72 hours cannot be asserted.
- 2026-12-08T14:19:15.260Z (UTC): NVD published CVE-2026-24230 (per the NVD API 2.0 record, read directly this run; lastModified 2026-12-08T18:24:18.997Z, vulnStatus Received, source psirt@nvidia.com).
- Fix: NVIDIA bulletin 5936 states a software update has been released and to clone or update to version 0.7.0 or later (per bulletin 5936.md, read directly this run); the screening record records "no fixed version", which conflicts with the bulletin's update statement, see G-02.

## 2. Technical mechanism

- Component: NVIDIA NeMo Automodel, all platforms (per the NVD record description).
- Flaw (CWE-502 Deserialization of Untrusted Data, per the NVD record): the product deserializes untrusted data without sufficiently ensuring that the resulting data will be valid (per the GHSA advisory page CWE-502 note).
- Consequence: a successful exploit might lead to code execution, data tampering, and information disclosure (per the NVD record description; NVIDIA bulletin 5936 states the same impacts).
- Not claimed: this draft claims no specific deserialization entry point, no trigger payload shape, and no in-the-wild exploitation (see G-03).

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact HIGH (per the NVD record vector; score not independently recomputed). Any confidentiality impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 integrity impact HIGH (per the same vector). Any integrity impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 availability impact HIGH (per the same vector). Any availability impact beyond that vector is undisclosed, recorded as UNKNOWN.
- Affected scope: NVIDIA NeMo Automodel, all platforms (per the NVD record description); affected versions and fixed versions are both recorded as Unknown on the GHSA advisory page (per the GHSA advisory page); deployment scale UNKNOWN (no installation counts were read this run, not estimated).
- In-the-wild exploitation: no in-the-wild exploitation claim appears in the sources read; the CISA SSVC assessment attached to the NVD record records exploitation none (per the NVD record SSVC data, timestamp 2026-12-08T17:36:10.462988Z); whether exploitation has occurred is still recorded as UNKNOWN (the SSVC entry is an assessment opinion, not in-the-wild evidence).

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**. Cross-checked against the screening record; this draft checked the registered rule surface item by item: name screening of the 20 registered checks found no in-registry check matching "deserialization of untrusted data".
- Adjacent check note (adjacent by name only, not claimed as a hit): `model_artifact_integrity` (the model-artifact-integrity check) owns model-artifact integrity — adjacent to the model-artifact surface, not to the untrusted-data deserialization mechanism; no field-by-field applicability mapping was performed between that check and this event this run, so no hit is claimed, and name screening does not prove that no rule applies. This round's screening conclusion rests jointly on the screening record's check conclusion and this run's name screening.
- This verdict is this round's name screening, not run live; no check was executed; it must not be described as "passed by live run". This is NOT a prediction hit.

## 5. Detection and remediation advice

- Detection: check whether the deployed NeMo Automodel version is below 0.7.0; check whether workflows load serialized data from untrusted sources (per NVIDIA bulletin 5936.md; detection method not verified, not run live).
- Remediation: NVIDIA bulletin 5936 states to clone or update to 0.7.0 or later (per bulletin 5936.md); the screening record records "no fixed version", which conflicts, so verify against the bulletin text before upgrading (see G-02). Until the fix lands, do not load serialized data from untrusted sources (mitigation advice not verified, not run live).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (deserialization of untrusted data, CWE-502) | NVD record description, read directly this run (CVE-2026-24230, published 2026-12-08T14:19:15.260Z); GHSA advisory description agrees in substance (read directly this run, page crawled 2026-12-11 00:55 UTC); NVIDIA bulletin 5936 states the same (read directly this run) | Verified · documentary (NVD record + GHSA advisory + NVIDIA bulletin) |
| CVSS 3.1 7.8 HIGH | Vector CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H (source psirt@nvidia.com); score cited, not independently recomputed | Verified · documentary (NVD record); score not independently recomputed |
| CWE-502 | CWE-502 Deserialization of Untrusted Data (source psirt@nvidia.com) | Verified · documentary (NVD record) |
| Fixed version | NVIDIA bulletin 5936 states update to 0.7.0 or later; the screening record records "no fixed version", conflicting (see G-02); the GHSA advisory page records the fixed version as Unknown | Not verified (verify against the bulletin text) |
| Our screening conclusion this round | Cross-checked against the screening record; name screening of the 20 registered checks this run found no matching check | Verified (this round's name screening, not run live) |
| In-the-wild exploitation | No exploitation claim in the sources read; SSVC assessment records exploitation none (2026-12-08T17:36:10.462988Z); whether exploitation has occurred is still UNKNOWN | Not verified |
| Proof of concept | No PoC was read this run; not reproduced | Unknown (no PoC read); not reproduced |
| Deployment scale | No installation counts read | UNKNOWN, not estimated |

## Verification limits and unverified items

- G-01 (Publication anchor): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-24230, published 2026-12-08T14:19:15.260Z, lastModified 2026-12-08T18:24:18.997Z, vulnStatus Received, source psirt@nvidia.com); the disclosure date is day-precision 2026-12-08 (NVIDIA bulletin 5936 updated 2026-12-08; GHSA advisory page published 2026-12-08), so disclosure within 72 hours cannot be asserted and the timeliness criterion (④) is scored 2. The NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-24230) was not read this run; the API record is the NVD evidence for this draft. No absolute first-disclosure date is asserted.
- G-02 (Fix wording conflict): bulletin 5936.md (read directly this run) states a software update has been released and to clone or update to 0.7.0 or later; the screening record records "no fixed version"; the GHSA advisory page records affected and fixed versions both as Unknown. The three conflict; this draft does not decide between them, takes the bulletin text as governing, and requires verification before upgrade; fix effectiveness is not verified live.
- G-03 (Mechanism detail unknown): the specific deserialization entry point, the trigger payload shape, and whether exploitation has occurred are UNKNOWN; this draft does not infer them.
- G-04 (Claim boundary): this draft claims only the mechanism and consequences described in the NVD record, the GHSA advisory, and the NVIDIA bulletin; it claims no specific victim deployment, no impact beyond the CVSS vector, and no fix already in effect.
- G-05 (Coverage-verdict boundary): the registered rule surface was screened by name only (20 checks); no field-by-field applicability mapping was performed for any check and no check was executed; name screening is not proof that no rule applies.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD API 2.0 record for CVE-2026-24230 (read directly this run; published 2026-12-08T14:19:15.260Z)
- NVD CVE-2026-24230 record page https://nvd.nist.gov/vuln/detail/CVE-2026-24230 (not read this run — see G-01)
- GHSA advisory page https://github.com/advisories/GHSA-g39h-mqq3-jrqg (read directly this run, page crawled 2026-12-11 00:55 UTC)
- NVIDIA bulletin 5936.md https://github.com/NVIDIA/product-security/tree/main/2026/5936 (raw file read directly this run)
