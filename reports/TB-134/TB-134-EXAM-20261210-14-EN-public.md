# Single-Event Security Report: MindsDB cowork-server Unauthenticated Local API Access via DNS Rebinding (CVE-2026-147804)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-134 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T15:56:18.803Z; absolute first publication not verified) |
| Coverage verdict | **Candidate only (static)** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-11-12T10:15:55Z: the in-register check `authentication.missing_for_critical_function` (the missing-authentication check) was merged into the registered rule list (merge commit ce9e83aa, per the screening record's rule-coverage hit entry) — earlier than the listed database records (NVD record 2026-12-09; see §4 for the coverage timing).
- 2026-12-09T15:56:18.803Z: NVD publishes CVE-2026-147804 (vulnStatus Received; lastModified 2026-12-09T22:17:53.717Z; source disclosure@vulncheck.com). In CST this is 2026-12-09 23:56. The screening record records the event under 2026-12-09 (its recording date, not first disclosure — see G-01).
- 2026-12-09T22:01:33Z: CISA Coordinator SSVC assessment recorded in the NVD record (exploitation: none; automatable: no; technicalImpact: total).
- Fix: version 0.26.12.7.1 (NVD references the v0.26.12.7.1 release tag, two fix commits and PR #674); the fix release date is UNKNOWN (see G-02).

## 2. Technical mechanism

- Component: MindsDB cowork-server, the local HTTP API backing the MindsHub desktop application, listening on a loopback address (127.0.0.1).
- Weakness: CWE-346 Origin Validation Error (per the NVD record, source disclosure@vulncheck.com).
- Flaw (per the NVD description, in prose): the server does not validate the HTTP Host header, and bearer-token authentication is disabled by default, so the local API is reachable without authentication (origin-validation error, CWE-346). Affected versions are cowork-server before 0.26.12.7.1; fixed in 0.26.12.7.1.
- Effect (per the NVD description): a remote attacker can read stored third-party provider API keys, the raw .env file, OAuth client secrets and conversation history, write files into user projects, and drive agent turns.
- Preconditions: the victim runs the MindsHub desktop application locally (user interaction is required: CVSS 3.1 UI:R; CVSS 4.0 UI:P).
- Proof of concept: no PoC is cited in the sources read in this run (see G-03). This draft does not reproduce any exploit material — no reusable exploit instructions are included; the mechanism is described in prose per the NVD description.
- Affected versions: cowork-server before 0.26.12.7.1 (NVD affected range: version 0, lessThan 0.26.12.7.1, custom); fixed in 0.26.12.7.1.
- Remediation: upgrade to 0.26.12.7.1 (per the NVD reference to the v0.26.12.7.1 release tag; fix effectiveness not run live, see §5 and §6).

## 3. Impact

- Confidentiality: HIGH (CVSS 4.0 VC:H; CVSS 3.1 C:H) — stored third-party provider API keys, the raw .env file, OAuth client secrets and conversation history are readable by a remote attacker (per the NVD description); the exact leaked content in any given deployment is undisclosed, recorded as UNKNOWN, not estimated.
- Integrity: HIGH (CVSS 4.0 VI:H; CVSS 3.1 I:H) — files can be written into user projects and agent turns can be driven (per the NVD description); the exact execution consequences are undisclosed, recorded as UNKNOWN.
- Availability: HIGH as rated by CVSS (CVSS 4.0 VA:H; CVSS 3.1 A:H) — the NVD description states no availability consequence explicitly; the exact availability consequences are undisclosed, recorded as UNKNOWN, not estimated.
- Preconditions: the victim runs MindsHub / cowork-server locally (per the NVD description and the CVSS vectors).
- Affected scope: users running the MindsHub desktop application with cowork-server before 0.26.12.7.1; the deployment surface (how many installations run an affected version) is unverified, recorded as UNKNOWN, not estimated.
- In-the-wild exploitation: UNKNOWN (not verified, as of 2026-12-10; no PoC is cited in the sources read in this run; SSVC exploitation is recorded as "none" by the CISA Coordinator on 2026-12-09, which is an SSVC assessment, not a verified absence claim).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Candidate only (static)** — the in-register check `authentication.missing_for_critical_function` (the missing-authentication check) exists (merged 2026-11-12T10:15:55Z, which proves the rule exists). Whether its applicability conditions directly match the advisory description is not established in this run: the advisory describes an origin-validation failure, and a source-validation failure is not the same as missing authentication for a critical function. No original evidence (plugin source read line by line against the advisory description) is presented here, so this is recorded as a candidate only, not a coverage hit. This verdict is rule-coverage-level static verification only: the check was not run live against cowork-server and the vulnerability was not reproduced. It is not a prediction hit. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Claimed field mapping (per the screening record's rule-coverage hit entry #2; claimed, not verified against original evidence in this run): the cowork-server local HTTP API is a critical function — it exposes stored third-party provider API keys, the raw .env file, OAuth client secrets and conversation history, file writes into user projects, and agent turns — and bearer-token authentication is disabled by default (auth absent). Under the check's fail logic as recorded in the screening record's entry, a critical function with authentication absent is the input combination the rule's applicability conditions cover (missing authentication for a critical function). Whether this mapping directly matches the advisory description is not established here: the advisory's stated flaw is an origin-validation error (CWE-346), and the source-validation failure it describes is not equated with missing authentication on the basis of "unauthenticated" alone.
- Timing: the check was merged on 2026-11-12T10:15:55Z (merge commit ce9e83aa, per the screening record's entry), earlier than the listed database records (NVD record published 2026-12-09). No first-publication date is asserted; the timing claim is limited to "earlier than the listed database records". No prediction claim is made.
- Limits: this verdict covers only whether the rule exists; whether its fail criterion matches this event's fields is not established in this run (candidate only). It does not certify detection effectiveness against a live cowork-server installation, and it does not claim the check was executed on this event. Re-verify if the registered rule list moves.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. The missing-authentication check was merged on 2026-11-12T10:15:55Z (merge commit ce9e83aa, short hash as recorded in the screening record's entry; the full hash was not recorded there and is not asserted here). This verdict covers only the rule-level static determination for the registered version, not run live; re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Upgrade to cowork-server 0.26.12.7.1 or later (per the NVD reference to the v0.26.12.7.1 release tag and fix commits 67d5593 and c3d7e1f, PR #674); fix effectiveness is unverified (not run live).
- Detection: whether the local API accepts requests without a bearer token; whether the HTTP Host header is validated; whether bearer-token authentication is enabled on the running instance.
- Mitigation until upgrade: enable bearer-token authentication if the running version offers it; do not run MindsHub / cowork-server while browsing untrusted pages; treat the local API as reachable from the browser and do not rely on loopback binding alone as an authentication boundary.
- Evidence level: the upgrade and detection advice in this section is not verified (not run live); fix effectiveness is unverified (fixed version 0.26.12.7.1 per the NVD reference, release date UNKNOWN, see G-02).

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Vulnerability existence and mechanism (origin validation error in the local HTTP API; affected versions < 0.26.12.7.1; protection: enable authentication, validate Host header / origin, bind to loopback only) | Mechanism as stated in §2, from the NVD description and the VulnCheck advisory read directly in this run | Verified · documentary (NVD record, VulnCheck advisory) |
| CVSS 4.0 7.7 / CVSS 3.1 7.5 | NVD record read directly in this run (4.0 vector CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N; 3.1 vector CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H; source disclosure@vulncheck.com, type Secondary), not independently recalculated; NVD assessment not yet provided | Verified · documentary (NVD record read directly in this run); NVD's own score unknown |
| CVE identifier CVE-2026-147804 | NVD record read directly in this run | Verified · documentary |
| CWE-346 Origin Validation Error | NVD record read directly in this run (weakness CWE-346, source disclosure@vulncheck.com) | Verified · documentary |
| NVD record publication date (observed) 2026-12-09T15:56:18Z | NVD published 2026-12-09T15:56:18.803Z per the bundled NVD JSON (see G-01) | Verified · documentary |
| Affected versions before 0.26.12.7.1 | NVD affected range read directly in this run (version 0, lessThan 0.26.12.7.1, custom) | Verified · documentary |
| Fixed version 0.26.12.7.1 | NVD references the v0.26.12.7.1 release tag, fix commits 67d5593 and c3d7e1f, and PR #674; release date UNKNOWN (see G-02) | Verified · documentary for the version; Unknown for the release date |
| Our coverage verdict (candidate only, static) | Check exists (merge commit ce9e83aa, 2026-11-12T10:15:55Z); applicability to this event not established by original evidence — the advisory describes an origin-validation failure, not a demonstrated missing-authentication check; timing earlier than the listed database records | Candidate only (the screening record's entry #2 records a hit; this report records candidate only); static only, not run live |
| In-the-wild exploitation | UNKNOWN (not verified, as of 2026-12-10; no PoC cited in the sources read; SSVC exploitation "none" is an SSVC assessment, not a verified absence claim) | Unknown (not verified) |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (NVD record publication time): the NVD record publication time is 2026-12-09T15:56:18.803Z. The VulnCheck advisory page read in this run carries the same description but no publication timestamp, reporter credit, PoC, or fix detail was visible on that page. The advisory's own timestamp is therefore UNKNOWN, and the absolute first publication date is not verified; the NVD timestamp is the anchor, not the advisory page. The screening record's 2026-12-09 is its recording date.
- G-02 (Fix release date UNKNOWN): the fixed version 0.26.12.7.1 is confirmed by the NVD references to the v0.26.12.7.1 release tag, fix commits 67d559362c03ee2b49e52fc46e47748a32d4939f and c3d7e1f6507d75ab0ed55b5ca081088771e6a2d8, and PR #674, but the release date is UNKNOWN — the release tag page and the fix commits were not read in this run. Do not cite a fix date until one is read from a primary source. Fix effectiveness was not independently verified (not run live).
- G-03 (PoC and exploitation status): no PoC is cited in the NVD record or the VulnCheck advisory as read in this run; whether one exists elsewhere is UNKNOWN. The SSVC exploitation value "none" (CISA Coordinator, 2026-12-09T22:01:33Z) is an SSVC assessment, not a verified absence claim.
- G-04 (Coverage-verdict boundary): the verdict rests on the screening record's rule-coverage hit entry #2 (merge commit ce9e83aa, merged 2026-11-12T10:15:55Z, check `authentication.missing_for_critical_function`); the plugin source was not re-read line by line in this run and the check was not executed live against cowork-server. The verdict is recorded as candidate only: the #313 merge proves the rule exists, but a source-validation failure is not equated with missing authentication, and the rule's applicability was not verified against the advisory description from original evidence. The screening record's hit record is not re-adjudicated here. The full merge-commit hash was not recorded in the screening record's entry and is not asserted here. Nothing here claims a live run or a prediction hit.
- G-05 (CISA KEV status UNKNOWN): the NVD record carries no KEV field and no KEV listing was found in the sources read in this run; KEV status is recorded as UNKNOWN, not inferred.

- G-06 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) the coverage verdict was downgraded from a rule-coverage hit to candidate only (static) — the merge proves the rule exists, but applicability to this event is not established by original evidence and a source-validation failure is not equated with missing authentication (§4, §6, G-04); (2) the field mapping in §4 is recorded as claimed, not verified; (3) the timing claim was narrowed to "earlier than the listed database records" and the "about 27 days before the public date" claim was withdrawn (§1, §4); (4) the §4 Timing text no longer carries an after-the-fact coverage statement, §3 uses "Affected scope", and §2, §5 and §6 keep only the risk level, the affected range and the protection wording; (5) G-01 is titled by the NVD record publication time. The internal review records themselves are retained with the internal edition.
- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- NVD record https://nvd.nist.gov/vuln/detail/CVE-2026-147804 (CVE-2026-147804, published 2026-12-09T15:56:18.803Z, lastModified 2026-12-09T22:17:53.717Z, vulnStatus Received; CVSS 4.0 7.7 / CVSS 3.1 7.5 from disclosure@vulncheck.com; CWE-346; affected cowork-server before 0.26.12.7.1)
- NVD API 2.0 record for CVE-2026-147804 (same timestamps; response timestamp 2026-12-10T03:31:23.590Z; SSVC CISA Coordinator 2026-12-09T22:01:33Z, exploitation none / automatable no / technicalImpact total; 5 references)
- VulnCheck advisory https://www.vulncheck.com/advisories/mindsdb-cowork-server-0.26.12.7.1-unauthenticated-local-api-access-via-dns-rebinding (same description as the NVD record; no publication timestamp, PoC, or fix detail visible on the page as read in this run)
- Fix references (listed in the NVD record, not read in this run): https://github.com/mindsdb/cowork-server/commit/67d559362c03ee2b49e52fc46e47748a32d4939f, https://github.com/mindsdb/cowork-server/commit/c3d7e1f6507d75ab0ed55b5ca081088771e6a2d8, https://github.com/mindsdb/cowork-server/pull/674, https://github.com/mindsdb/cowork-server/releases/tag/v0.26.12.7.1
- In-register check file: the missing-authentication check (per the screening record's rule-coverage entry #2; the check source was not re-read line by line this run — see G-04)
