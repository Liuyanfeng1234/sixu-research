# Single-Event Security Report: GitHub Copilot CLI Uncontrolled Search Path Element (CVE-2026-132567)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-154 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-08 (the CNA record publication date — CNA record published 2026-12-08T17:59:20.228Z; the actual first public disclosure is not verified) |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-06-05: fix version 1.0.60 was released (official release page, read directly this run: https://github.com/github/copilot-cli/releases/tag/v1.0.60 — Release 1.0.60 dated 2026-06-05). The version was released earlier than the public dates listed below. No claim is made that the vendor intentionally delayed disclosure, and no claim is made about the specific fix mechanism of version 1.0.60 — the release page was read only for the release date (see G-01/G-02).
- 2026-12-08T16:00:00.000Z (UTC): CNA datePublic field for CVE-2026-132567 (Microsoft CNA original, read directly this run; assigner microsoft, state PUBLISHED).
- 2026-12-08T17:59:20.228Z (UTC): CNA record published (cveMetadata.datePublished, Microsoft CNA original, read directly this run; dateUpdated 2026-12-08T20:49:19.774Z).
- 2026-12-08 (date only): the screening record records the event date as 2026-12-08 (recording date, not an asserted absolute first-disclosure timestamp; see G-01).
- 2026-12-08T18:22:03.403Z (UTC): NVD published CVE-2026-132567 (vulnStatus Awaiting Analysis, lastModified 2026-12-08T21:20:47.007Z, read directly this run via the NVD API 2.0; source secure@microsoft.com).
- 2026-12-08: the MSRC advisory page for CVE-2026-132567 (https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132567) was not read this run — the fetch returned no extractable text (see G-01). This draft's public-date anchors are the CNA datePublic 2026-12-08T16:00:00.000Z, the CNA record publication 2026-12-08T17:59:20.228Z, and the NVD record publication 2026-12-08T18:22:03.403Z; no absolute first-disclosure date is asserted.

## 2. Technical mechanism

- Component: GitHub Copilot CLI for Windows (CNA original, Microsoft assigner: product GitHub Copilot CLI, cpe includes windows; the NVD record read this run names the product only as "Github Copilot", see G-01).
- Flaw (CWE-427 Uncontrolled Search Path Element, per the NVD record): an uncontrolled search path element in GitHub Copilot allows an unauthorized attacker to execute code locally (per the NVD description, read directly this run).
- Mechanism detail: the NVD description states only that an uncontrolled search path element allows an unauthorized attacker to execute code locally. Which search path is uncontrolled, which element an attacker controls, and how the element is planted are UNKNOWN beyond the NVD description (see G-03). The MSRC advisory page was not read this run, so no vendor mechanism text was available (see G-01). The official release page for version 1.0.60 was read this run only to verify the release date 2026-06-05; no fix-mechanism claim is drawn from it (see G-01).
- Preconditions: local execution requiring user interaction (per the screening record); the NVD CVSS 3.1 vector records attack vector LOCAL, privileges required NONE, user interaction REQUIRED. Further preconditions UNKNOWN.
- What is NOT claimed: no claim is made about which search path is uncontrolled, which element an attacker controls, or how the element is planted — the NVD description states only that an uncontrolled search path element allows an unauthorized attacker to execute code locally. This draft does not extend the claim.
- Proof of concept: no PoC was read this run; the event was not reproduced by this draft. No reproducible operation steps are included.

## 3. Impact

- Confidentiality: CVSS 3.1 scores confidentiality impact HIGH (vector cited in §6, not independently recomputed). What data the local code execution exposes beyond the vector is undisclosed, recorded as UNKNOWN.
- Integrity: CVSS 3.1 scores integrity impact HIGH (vector cited in §6, not independently recomputed). What the local code execution can change beyond the vector is undisclosed, recorded as UNKNOWN.
- Availability: CVSS 3.1 scores availability impact HIGH (vector cited in §6, not independently recomputed). The NVD description states no availability-specific claim; any availability effect beyond the vector is undisclosed, recorded as UNKNOWN.
- Preconditions: local execution requiring user interaction (per the screening record); other preconditions UNKNOWN.
- Affected scope: GitHub Copilot CLI for Windows (CNA original, Microsoft assigner: product GitHub Copilot CLI, cpe includes windows); affected versions are those below 1.0.60 (CNA original: versions lessThan 1.0.60, status affected; versionEndExcluding 1.0.60 — see G-02); deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: the NVD record states no in-the-wild exploitation claim; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found this round, coverage pending verification** — name screening of the registered rule list's 20 checks found no check whose name matches an uncontrolled search path element in a CLI tool. No search-path check appears among the registered rule list's 20 check names. No field-by-field applicability mapping was performed this run, and name screening is not proof that no rule applies. The screening record maps this event to a candidate new gap (uncontrolled search path element); the gap is recorded as a candidate new gap only — a first example does not establish a new category, and no "new category established" claim is made. This is NOT a prediction hit. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name only. No check source was executed against this event; no inspected exhibit was run through any check this run. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether the Copilot CLI's search path contains an element writable or plantable by an unauthorized local party; whether launching the CLI loads code from that element.
- Mitigation: fix version 1.0.60, released 2026-06-05 (official release page, read directly this run — read only for the release date; no claim about the specific fix mechanism; see G-02). Upgrade to 1.0.60 or later; fix effectiveness was not independently verified (see G-02).
- Vendor side: the MSRC advisory page was not read this run; the CNA original (Microsoft assigner) states versions below 1.0.60 as affected and carries the same description as the NVD record; no vendor fix text was read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after any vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (uncontrolled search path element allows an unauthorized attacker to execute code locally) | NVD description, read directly this run (CVE-2026-132567, published 2026-12-08T18:22:03.403Z) | Verified · documentary (NVD record) |
| CVSS 3.1 7.8 HIGH | Vector CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H (source secure@microsoft.com); cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CWE | CWE-427 Uncontrolled Search Path Element (source secure@microsoft.com) | Verified · documentary (NVD record) |
| MSRC advisory publication | MSRC page https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132567 not read this run — the fetch returned no extractable text (see G-01); no vendor advisory text is available to this draft. The Microsoft CNA original is a separate source and was read (see the CNA row below) | Not read (fetch returned no extractable text); CNA original read separately |
| CNA datePublic 2026-12-08T16:00:00.000Z; CNA record published 2026-12-08T17:59:20.228Z | Microsoft CNA original, read directly this run (datePublic 2026-12-08T16:00:00.000Z; cveMetadata.datePublished 2026-12-08T17:59:20.228Z; dateUpdated 2026-12-08T20:49:19.774Z; assigner microsoft, state PUBLISHED) | Verified · documentary (CNA original) |
| NVD record publication time 2026-12-08T18:22:03.403Z | NVD record published 2026-12-08T18:22:03.403Z, lastModified 2026-12-08T21:20:47.007Z, vulnStatus Awaiting Analysis, read directly this run via NVD API 2.0; NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| Screening record date 2026-12-08 | Screening record entry for this event (recording date, not first disclosure) | Verified · documentary (screening record entry) |
| Fix version 1.0.60, released 2026-06-05 | Official release page (github.com/github/copilot-cli/releases/tag/v1.0.60), read directly this run — Release 1.0.60 dated 2026-06-05; the version was released earlier than the public dates listed below; no claim of vendor intent or delay, and no claim about the specific fix mechanism | Verified · documentary (official release page, release date only); fix mechanism not verified |
| Affected versions | Versions below 1.0.60 affected (CNA original, Microsoft assigner: versions lessThan 1.0.60, status affected; versionEndExcluding 1.0.60; Windows) | Verified · documentary (CNA original) |
| Fix effectiveness (live run) | Not run live | Not verified |
| Preconditions | Local execution requiring user interaction (per the screening record); further preconditions UNKNOWN | Verified · documentary (preconditions per NVD record and screening record); further preconditions unknown |
| Affected scope | GitHub Copilot CLI for Windows, versions below 1.0.60 (CNA original, Microsoft assigner: versions lessThan 1.0.60, status affected; Windows); deployment scale UNKNOWN | Verified · documentary (CNA original); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found this round, coverage pending verification — name screening of the registered rule list's 20 checks found no matching check; no search-path check among the 20 check names; no field mapping performed; a candidate new gap recorded as a candidate only, not established | Screening result verified; coverage not verified (registered-list name screen, 20 checks; no check executed; name screening is not proof that no rule applies); not run live — not a prediction hit |
| In-the-wild exploitation | No exploitation claim in the NVD record; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the source read); occurrence unknown |
| Proof of concept | No PoC was read this run; not reproduced by this draft | Unknown (no PoC read); not reproduced |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication anchors and sources read this run): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-132567, published 2026-12-08T18:22:03.403Z, lastModified 2026-12-08T21:20:47.007Z, vulnStatus Awaiting Analysis, source secure@microsoft.com); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-132567) was not read this run — the API record is the NVD evidence for this draft. The Microsoft CNA original was read directly this run (raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/132xxx/CVE-2026-132567.json; assigner microsoft, state PUBLISHED; datePublic 2026-12-08T16:00:00.000Z; datePublished 2026-12-08T17:59:20.228Z; dateUpdated 2026-12-08T20:49:19.774Z; affected versions lessThan 1.0.60). The official release page for version 1.0.60 was read directly this run (https://github.com/github/copilot-cli/releases/tag/v1.0.60 — Release 1.0.60 dated 2026-06-05) for the release date only; no fix-mechanism claim is drawn from it. The MSRC advisory page (https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132567, the sole reference in the NVD record) was not read this run: the fetch returned no extractable text, and no retry was made. The screening record records the event date as 2026-12-08 (date only). This draft's public-date anchors are the CNA datePublic 2026-12-08T16:00:00.000Z, the CNA record publication 2026-12-08T17:59:20.228Z, and the NVD record publication 2026-12-08T18:22:03.403Z. No absolute first-disclosure date is asserted. This draft states only that version 1.0.60 was released earlier than the listed public dates; it does not repeat the screening record's lag phrase and makes no vendor-intent or delay claim.
- G-02 (Fix and affected range, verified against primary sources): the fix version 1.0.60 was released 2026-06-05 (official release page, read directly this run, date only); versions below 1.0.60 are affected (CNA original, Microsoft assigner: lessThan 1.0.60, status affected; the NVD record read this run carries the same affected block). Fix effectiveness is not verified live. No claim is made about the specific fix mechanism of version 1.0.60, and no claim is made that the vendor intentionally delayed disclosure. The version was released earlier than the listed public dates — that ordering is the only timing claim made.
- G-03 (Mechanism detail unknown): the NVD description states the flaw as an uncontrolled search path element allowing an unauthorized attacker to execute code locally. Which search path is uncontrolled, which element an attacker controls, and how the element is planted are UNKNOWN beyond the NVD description; this draft does not infer them.
- G-04 (Claim boundary): the NVD description claims only that an uncontrolled search path element allows an unauthorized attacker to execute code locally. This draft claims no specific uncontrolled path, no attacker-controlled element, and no planting method.
- G-05 (Deployment scale): UNKNOWN — the number of Copilot CLI for Windows installations in the affected versions is not verified and not estimated; no installation counts were read this run.
- G-06 (Coverage-verdict boundary): the registered rule list was screened by name only (20 checks). No search-path check appears among the registered rule list's 20 check names, and no field-by-field applicability mapping was performed, so no "no rule applies" proof is made. The candidate new gap is recorded as a candidate only (uncontrolled search path element); a first example does not establish a new category. No check was executed against this event this run; the verdict is a name-screening result only, not a prediction hit.
- G-07 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) the header evidence wording was narrowed — the phrase "rule-coverage-level static verification" was removed from the header evidence line and the coverage verdict is recorded as "Screening result verified; coverage not verified"; (2) the §6 Affected scope row cites the CNA original (versions below 1.0.60, Microsoft assigner) rather than the screening record; (3) the screening record's own wording is not quoted verbatim in this edition — its lag phrase is not carried, and the text states only that version 1.0.60 was released earlier than the listed public dates. The internal review records themselves are retained with the internal edition.
- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- Microsoft CNA original for CVE-2026-132567 (read directly this run; assigner microsoft, state PUBLISHED; datePublic 2026-12-08T16:00:00.000Z; datePublished 2026-12-08T17:59:20.228Z; dateUpdated 2026-12-08T20:49:19.774Z; affected versions lessThan 1.0.60, status affected; CVSS 3.1 7.8 HIGH, CWE-427)
- Official release page for version 1.0.60, https://github.com/github/copilot-cli/releases/tag/v1.0.60 (read directly this run; Release 1.0.60 dated 2026-06-05; read only for the release date — no fix-mechanism claim drawn)
- NVD API 2.0 record for CVE-2026-132567 (read directly this run; published 2026-12-08T18:22:03.403Z, lastModified 2026-12-08T21:20:47.007Z, vulnStatus Awaiting Analysis; CVSS 3.1 7.8 HIGH, CWE-427; affected block: versions lessThan 1.0.60, same range as the CNA original)
- NVD CVE-2026-132567 record page https://nvd.nist.gov/vuln/detail/CVE-2026-132567 (not read this run — see G-01)
- MSRC advisory page https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132567 (NVD reference; NOT read this run — fetch returned no extractable text, see G-01)
