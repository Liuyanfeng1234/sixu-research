# Single-Event Security Report: MetaMCP Cross-Account Credential Issuance Risk (CVE-2026-149102)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-176 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T20:25:03.660Z) |
| Coverage verdict | **Static candidate (pending verification)** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-11-12T19:26:47Z (UTC): landing commit cb16d21e of the in-register check authorization.missing_for_management_operation.
- 2026-11-13T07:08:13Z (UTC): the check was merged into the registered rule list (merge commit d8ebc559).
- 2026-12-09T20:25:03.660Z (UTC): NVD published the CVE-2026-149102 record (per the NVD API 2.0 record, retrieved directly this run; vulnStatus Received, lastModified 2026-12-10T19:21:32.420Z, source disclosure@vulncheck.com). The OSV record time is 20:25:03Z.
- 2026-12-10T16:20:21.951735Z (UTC): CISA coordinator SSVC record timestamp (per the ssvcV203 field in the NVD record; exploitation none, automatable no, technicalImpact total).
- Timing relation: the check's merge into the registered rule list predates the event publication date 2026-12-09 by about 26 days (counted from the 2026-11-13 merge date to the 2026-12-09 publication date).

## 2. Technical mechanism

- Component: MetaMCP through 2.4.22 (per the NVD description, "MetaMCP through 2.4.22").
- Flaw (CWE-639, per the NVD record): authorization bypass. An authenticated user can create API keys bound to other users (missing credential-issuance authorization boundary).
- Consequences (per the NVD description): missing credential-issuance authorization boundary, with a qualitative impact of cross-account credential issuance risk; the exact scope of any further impact is unknown.
- Sources (per the NVD record reference list; the original texts were not individually retrieved): issue metatool-ai/metamcp#387; VulnCheck advisory page.
- Authorization boundary (per the NVD description and vector): the attacker must be an authenticated user (PR:L).
- Not claimed: this draft did not retrieve the cited source or fix commit originals and does not reproduce the key-forging process; the exact scope of any further impact is unknown.

## 3. Impact

- Confidentiality: CVSS 3.1 confidentiality impact HIGH (cited from the NVD record vector, not independently recomputed). The qualitative impact is cross-account credential issuance risk; the leak scope is not quantified, recorded as unknown.
- Integrity: CVSS 3.1 integrity impact HIGH (cited from the NVD record vector, not independently recomputed). The qualitative impact is cross-account credential issuance risk; the exact scope of impact is unknown.
- Availability: CVSS 3.1 availability impact NONE (cited from the NVD record vector, not independently recomputed).
- Affected scope: MetaMCP through 2.4.22 (per the NVD description); deployment scale unknown (no installation-count data was retrieved this run, not estimated).
- In-the-wild exploitation: as of 2026-12-11, no in-the-wild exploitation evidence appears in the sources, status unknown; the SSVC field records exploitation none (per the ssvcV203 field in the NVD record).
- Proof of concept: no PoC was retrieved this run; not reproduced.

## 4. Coverage verdict

- Verdict: **Static candidate (pending verification)**. This sentence is a pending-verification claim and must not be written as a settled conclusion: screening material cannot substitute for independent same-head rule acceptance; in the 2026-12-10 precedent, 8 of 9 hit claims were downgraded on review, and field-level mapping counts as a conclusion only after review.
- In-register check (verified this run): the missing-authorization check exists in the registered rule list with rule ID authorization.missing_for_management_operation (read directly this run). Its docstring states the failure mode as: a missing management-operation authorization boundary.
- Mapping (per the screening record; the merge record was not independently re-verified this run, see G-02): credential issuance is a management operation, and the ownership relation between the caller's identity and the target identity was not authorization-checked; this mapping is the static candidate's basis only, pending independent review. The merge point per the screening record is 2026-11-13T07:08:13Z, about 26 days before the event publication date 2026-12-09.
- Gap mapping: the screening record lists this event under an existing gap; this draft opens no new gap.
- This verdict covers only this round's name screening; not run live, no check was executed, and no prediction-hit claim is made; re-verify if the registered rule list moves. This draft makes no pre-registered-prediction claim.

## 5. Detection and remediation advice

- Detection (not verified, not run live): check whether key creation verifies the ownership relation between the caller's identity and the target identity; check whether created keys can be owned by someone other than the caller.
- Fix: the NVD reference list includes a fix commit (metamcp repository); the fix commit original text was not retrieved this run, the fixed version is unknown (the NVD description only states through 2.4.22 is affected and gives no fixed version), and fix effectiveness is not verified.
- Mitigation (not verified): on key creation, take the server-side session identity as authoritative (this draft's suggestion, with no source support, marked not verified); re-audit existing keys for ownership (this draft's suggestion, marked not verified).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the vendor fix state follows what the sources actually record.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (missing credential-issuance authorization boundary; an authenticated user can create API keys for other users) | NVD description, retrieved directly this run | Verified · documentary (NVD record) |
| CVSS 3.1 6.8 MEDIUM / CVSS 4.0 7.6 HIGH | Vectors per the NVD record (source disclosure@vulncheck.com); cited, not independently recomputed | Verified · documentary (NVD record); scores not independently recomputed |
| CWE-639 | Per the NVD record | Verified · documentary (NVD record) |
| NVD record published 2026-12-09T20:25:03.660Z | Per the NVD API 2.0 record, retrieved directly this run; lastModified 2026-12-10T19:21:32.420Z; vulnStatus Received | Verified · documentary (NVD record) |
| Affected versions (through 2.4.22) | Per the NVD description | Verified · documentary (NVD record) |
| Fixed version | The NVD description gives no fixed version | Unknown (not stated in the sources) |
| In-register check file existence and RULE_ID | the missing-authorization check exists in the registered rule list; RULE_ID and VERSION verified by direct read this run | Verified · documentary (direct read) |
| merge record (cb16d21e / d8ebc559) | Per the screening record; not independently re-verified this run | Not verified (not independently re-verified) |
| Static-candidate mapping (missing credential-issuance authorization boundary) | Per the screening record; pending verification, must not be written as a settled conclusion | Not verified (awaiting review) |
| Our coverage verdict (static candidate, pending verification) | File existence verified; mapping and merge record await review | Not verified (awaiting review; not a settled conclusion; not run live) |
| In-the-wild exploitation | No exploitation evidence in the sources; SSVC exploitation none (per the field in the NVD record); whether exploitation has occurred is unknown | Unknown (no evidence) |
| Proof of concept | No PoC was retrieved this run; not reproduced | Unknown (not retrieved); not reproduced |
| Deployment scale | No installation-count data was retrieved | Unknown (not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Static candidate not settled): this draft's hit claim is received only as a static candidate (pending verification) and must not be written as a settled conclusion; in the 2026-12-10 precedent, 8 of 9 hit claims were downgraded on review, and field-level mapping counts as a conclusion only after review.
- G-02 (Merge record not independently re-verified): the landing commit cb16d21e (2026-11-12T19:26:47Z) and merge commit d8ebc559 (2026-11-13T07:08:13Z) are as stated in the screening record; this run did not independently re-verify that merge record from the repository; "about 26 days before the event publication date" is counted from the stated dates.
- G-03 (Source and commit not retrieved): the source, fix commit, issue, and advisory page in the NVD reference list were not individually retrieved in original text this run; mechanism detail follows the NVD description; this item retains only the authorization boundary and the static candidate, see §2/§4.
- G-04 (Fixed version unknown): the NVD description gives no fixed version; fix effectiveness is not verified.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD API 2.0 record CVE-2026-149102: https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-149102 (retrieved directly this run, 2026-12-11 00:54 UTC)
- NVD record page: https://nvd.nist.gov/vuln/detail/CVE-2026-149102 (page text not retrieved this run; the API record is the NVD evidence for this draft)
- In-register check file: the missing-authorization check (read directly this run)