# Single-Event Security Report: Autodesk Revit MCP Server Identity Impersonation via Self-Declared Process ID (CVE-2026-135466)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-136 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T20:23:46.290Z) |
| Coverage verdict | **Static candidate only, pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09 (day precision): Autodesk security advisory ADSK-SA-2026-0028 published (Original Publish 12/09/2026, Last Revised 12/09/2026, Revision 1.0 Initial Release; read directly this run, see G-01).
- 2026-12-09T20:23:46.290Z (UTC): NVD published CVE-2026-135466 (vulnStatus Received, lastModified 2026-12-09T21:41:26.590Z, read directly this run via the NVD API 2.0). In CST this is 2026-12-10 04:23:46. This draft's publication anchor is the advisory publication date (2026-12-09) plus the NVD record publication time; no absolute first-disclosure date is asserted.
- Affected versions: Autodesk Revit 2027 MCP Server Technical Preview (Experimental-Tools, Write-Tools, Read-Tools), versions 27.3.0.6 and earlier (per the advisory). Fixed in 27.3.0.7 (per the advisory); the fix contents were not read this run (see G-02).

## 2. Technical mechanism

- Component: Autodesk Revit MCP Server (the MCP Server connector for Revit 2027, Technical Preview), which connects a Revit instance to a requesting AI agent over a named pipe. The vendor is Autodesk; the reporter credited in the advisory is Abdul-lateef Yusuff Goke (Alpha Aquila) (per the advisory).
- Flaw (CWE-940 Improper Verification of Source of a Communication Channel): the connector does not sufficiently verify the server identity on the local channel before accepting it as the Revit endpoint (per the NVD description and the advisory description, which carry identical text).
- Attack path (risk only, per the NVD description): a same-user local process can impersonate a Revit instance to the MCP Server connector, because the connector trusts the pipe's self-declared process ID as the server's identity. No operation steps are given.
- Preconditions: Revit 2027 MCP Server Technical Preview at 27.3.0.6 or earlier; fixed in 27.3.0.7 (per the advisory).
- What is NOT the flaw: this is not a missing authentication credential — no credential is checked at all on this channel. The channel trusts the pipe's self-declared process ID as the sender's identity, so any same-user local process can claim to be the Revit instance.
- Proof of concept: no PoC is cited in the NVD record or in the advisory text read this run (see G-03). This draft contains no exploit code and no reproducible operation steps.

## 3. Impact

- Confidentiality: the core impact. Requests intended for a genuine Revit instance — including whatever project content the requesting AI agent asks the instance to read or act on — can be received by the impersonating process, and attacker-controlled content can be returned to the requesting AI agent in place of genuine Revit output (per the NVD description). Which project data a given deployment exposes through the connector is UNKNOWN (not estimated).
- Integrity: CVSS 3.1 scores integrity impact LOW (vector cited in §6, not independently recomputed). No integrity impact beyond the scored vector is stated in the sources, recorded as UNKNOWN.
- Availability: CVSS 3.1 scores availability impact HIGH (vector cited in §6, not independently recomputed); the advisory summary states exploitation could result in a denial-of-service condition, and the description states the genuine instance can be made unreachable (see G-04 for the advisory's user-interaction sentence, which the scored vector does not reflect).
- Preconditions: Revit 2027 MCP Server Technical Preview at 27.3.0.6 or earlier (fixed in 27.3.0.7 per the advisory).
- Actual exposure: Revit 2027 MCP Server Technical Preview installations at 27.3.0.6 and earlier; deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: neither the NVD record nor the advisory text read states in-the-wild exploitation; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Static candidate only** — the in-register check `channel.unverified_command_sender` (the channel-sender-verification check) exists in the registered rule list and was merged into it on 2026-11-14 (merge commit f7d3382e, verified against the local checkout this run; the platform merge timestamp 2026-11-14T23:52:36Z and the merge commit timestamp 2026-11-14T23:52:35Z are listed separately), about 25 days before the event's public date 2026-12-09. The direction does not match: the fixed rule checks the command sender — whether a channel verifies who sent a command — while this event's evidence concerns the identity of the server the connector trusts (the pipe claiming to be the Revit instance). The rule's input direction and the event's evidence direction have not been shown consistent, so this is recorded as a static candidate only, pending evidence that the direction matches the rule input; it is not counted as a hit. The screening record recorded this event as rule-coverage hit #4 for this round; that recording is superseded by this candidate-only verdict pending the direction evidence. This verdict is rule-coverage-level static verification only: the check was not run live against the Revit MCP Server, the event was not reproduced, and the verdict certifies no detection. It is NOT a prediction hit. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. The channel-sender-verification check is present in the registered rule list and its source was read directly this run: RULE_ID channel.unverified_command_sender; the fail branch returns `fail, "unverified_command_channel_sender"` when sender_verification_status is absent (population and effect do not gate the fail, and both are cited in the finding). The check judges a supplied inspected channel summary; it does not parse target source code, probe a live channel, impersonate a sender, or authenticate the inspector (per its own docstring). No other check names or judges channel sender verification: missing_authentication owns existence of authentication for a critical function, missing_authorization owns authorization enforcement on management operations, command_injection owns neutralization in shell command construction — none judges whether any local peer on a channel can impersonate a legitimate command sender (per the check's own docstring).
- Limits: screening result verified; coverage not verified — the check was not run live against the Revit MCP Server and the event was not reproduced; the screen covers only whether the registered name/surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether an MCP Server connector verifies that a named pipe belongs to a genuine Revit instance (for example by attesting the owning process) before accepting it as the Revit endpoint, rather than trusting the pipe's self-declared process ID; whether a same-user local process can publish a competing pipe and receive requests intended for the genuine instance.
- Mitigation: upgrade to Revit MCP Server 27.3.0.7 (per the advisory, versions 27.3.0.6 and earlier are impacted and 27.3.0.7 is the mitigated version); treat any self-declared process ID on a local channel as untrusted until attested.
- Vendor side: fixed in 27.3.0.7 per the advisory; the fix contents were not read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (a same-user local process can impersonate a Revit instance to the MCP Server connector because the server identity on the channel is not sufficiently verified; affected versions 27.3.0.6 and earlier, fixed in 27.3.0.7; protection: verify the server identity before accepting the channel endpoint and upgrade to 27.3.0.7) | NVD description, read directly this run (CVE-2026-135466, published 2026-12-09T20:23:46.290Z); same description text on the Autodesk advisory ADSK-SA-2026-0028, read directly this run | Verified · documentary (NVD record, vendor advisory) |
| CVSS 3.1 6.6 MEDIUM | Vector CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:H (no CVSS 4.0 score in the NVD record); cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CWE | CWE-940 Improper Verification of Source of a Communication Channel (Secondary, source psirt@autodesk.com) | Verified · documentary (NVD record) |
| NVD record publication time 2026-12-09T20:23:46.290Z | NVD record published 2026-12-09T20:23:46.290Z, lastModified 2026-12-09T21:41:26.590Z, vulnStatus Received, read directly this run via NVD API 2.0 (datePublished 2026-12-09); NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| Advisory publication date 2026-12-09 | Autodesk advisory ADSK-SA-2026-0028, Original Publish 12/09/2026, Last Revised 12/09/2026, Revision 1.0 Initial Release, read directly this run | Verified · documentary (vendor advisory) |
| Screening recording date 2026-12-09 | Screening record (recording date, not first disclosure) | Verified · documentary (screening record) |
| Affected versions | Autodesk Revit 2027 MCP Server Technical Preview (Experimental-Tools, Write-Tools, Read-Tools), 27.3.0.6 and earlier | Verified · documentary (vendor advisory) |
| Fix | Fixed in 27.3.0.7 (per the advisory); fix contents not read this run; fix effectiveness not run live | Verified · documentary (fix version per advisory); fix contents and effectiveness not verified |
| Reporter | Abdul-lateef Yusuff Goke (Alpha Aquila), credited in the advisory acknowledgements | Verified · documentary (vendor advisory) |
| Preconditions | Revit 2027 MCP Server Technical Preview at 27.3.0.6 or earlier (fixed in 27.3.0.7 per the advisory) | Verified · documentary (impacted scope, advisory) |
| Actual exposure | Revit 2027 MCP Server Technical Preview installations at 27.3.0.6 and earlier; deployment scale UNKNOWN | Verified · documentary (impacted scope, advisory); scale unknown (not verified, not estimated) |
| Our coverage verdict | Static candidate only: channel.unverified_command_sender (platform merge timestamp 2026-11-14T23:52:36Z; merge commit timestamp 2026-11-14T23:52:35Z, merge commit f7d3382e), about 25 days before public 2026-12-09; direction not shown consistent (rule checks the command sender; event evidence concerns the identity of the server the connector trusts); not counted as a hit, pending direction evidence | Screen result verified; coverage not verified (registered-list screen, 20 checks; check source read this run; screening rule-coverage hit #4 recording superseded by the candidate-only verdict); not run live — records only this round's screen, not a prediction hit and not a proven detection |
| In-the-wild exploitation / PoC | No exploitation claim in the NVD record or the advisory text read; no PoC cited; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication anchor): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-135466, published 2026-12-09T20:23:46.290Z, lastModified 2026-12-09T21:41:26.590Z, vulnStatus Received); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-135466) was not read this run — the API record is the NVD evidence for this draft. The Autodesk advisory page (https://www.autodesk.com/trust/security-advisories/adsk-sa-2026-0028) was read directly this run (Original Publish 12/09/2026, Last Revised 12/09/2026, Revision 1.0). No absolute first-disclosure date is asserted. Note the screening record's 2026-12-09 is its recording/disclosure date-level, not an asserted absolute first-disclosure timestamp.
- G-02 (Fix evidence): the advisory states the mitigated version is 27.3.0.7 and the impacted versions are 27.3.0.6 and earlier; no fix diff, release note, or mitigated build was read this run. The "fixed in 27.3.0.7" statement rests on the advisory's affected/mitigated version lines, not on a read of the fix. Fix effectiveness is not verified live.
- G-03 (No PoC / no exploitation evidence): no PoC is cited in the NVD record or in the advisory text read; the NVD record carries no KEV reference; neither source states in-the-wild exploitation. This draft contains no exploit code and no reproducible operation steps. Exploitation status is UNKNOWN, not estimated.
- G-04 (Advisory prose vs scored vector): the advisory summary states "Exploitation of these vulnerabilities requires user interaction", while the NVD CVSS 3.1 vector scores user interaction NONE (UI:N). The two were not reconciled this run; the advisory sentence may be template prose. The scored vector is cited as assessed, not independently recomputed, and the advisory sentence is recorded as read.
- G-05 (Deployment scale): UNKNOWN — the number of Revit 2027 MCP Server Technical Preview installations at 27.3.0.6 and earlier is not verified and not estimated; no installation counts were read this run.
- G-06 (Coverage-verdict boundary): the registered rule list's check names were screened (20 checks) and the channel-sender-verification check's source was read directly this run (RULE_ID channel.unverified_command_sender; fail branch `unverified_command_channel_sender` when sender_verification_status is absent). The merge commit f7d3382e (2026-11-14T23:52:35Z, merge commit timestamp) was verified against the local checkout this run; the platform merge timestamp is 2026-11-14T23:52:36Z — the two timestamps are listed separately; 2026-11-14 to 2026-12-09 is 25 days. The verdict is recorded as a static candidate only (direction not shown consistent: the fixed rule checks the command sender, the event evidence concerns the identity of the server the connector trusts); the screening record's rule-coverage hit #4 recording is superseded by this candidate-only verdict pending direction evidence. It is not a prediction hit and does not certify live detection.
- G-07 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) the coverage verdict was downgraded from a rule-coverage hit to a static candidate only — the direction has not been shown consistent (the registered check judges the command sender; the event evidence concerns the identity of the server the connector trusts) — and is not counted as a hit, pending evidence that the direction matches the rule input; the screening record's rule-coverage hit #4 recording is superseded (§4, §6, G-06); (2) the merge timestamps are listed separately — platform merge timestamp 2026-11-14T23:52:36Z and merge commit timestamp 2026-11-14T23:52:35Z (§4, §6, G-06); (3) §4 keeps only the identity-verification risk, the versions, and the defense — the field-mapping claim is removed; (4) the header evidence line and §4 Limits state "screening result verified; coverage not verified", and §2, §3 and §6 keep only the server-identity impersonation risk, the affected versions and the §5 protection — spliceable trigger conditions and the screening entry's trigger details were removed. The internal review records themselves are retained with the internal edition.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- NVD API 2.0 record for CVE-2026-135466 (read directly this run; published 2026-12-09T20:23:46.290Z, lastModified 2026-12-09T21:41:26.590Z, vulnStatus Received; CVSS 3.1 6.6 MEDIUM, CWE-940)
- NVD CVE-2026-135466 record page https://nvd.nist.gov/vuln/detail/CVE-2026-135466 (not read this run — see G-01)
- Autodesk security advisory ADSK-SA-2026-0028 (read directly this run) https://www.autodesk.com/trust/security-advisories/adsk-sa-2026-0028
- In-register check file: the channel-sender-verification check (read directly this run)
