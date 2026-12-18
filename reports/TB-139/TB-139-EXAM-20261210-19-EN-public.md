# Single-Event Security Report: FastGPT agent-sandbox Root Code Execution (CVE-2026-42330 / GHSA-c3ch-gqm8-295x)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-139 |
| Report drafted | 2026-12-10 |
| Event public date | 2026-12-09 (NVD record published 2026-12-09T20:25:10.773Z; CNA record published 2026-12-09T16:39:27.632Z; absolute first publication not verified) |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-09 (day precision, screening-record recording date): the screening record records disclosure 2026-12-09; the GitHub security advisory GHSA-c3ch-gqm8-295x page was read directly this run; its publication timestamp was not shown on the fetched page, so the advisory's own publication date is not proven from the original page and the screening-record date is not used as a substitute (see G-01).
- 2026-12-09T16:39:27.632Z (UTC): CNA record (GitHub_M) published CVE-2026-42330 (datePublished 2026-12-09T16:39:27.632Z, dateUpdated same, read directly this run from the CVEProject cvelistV5 raw record). Listed separately from the NVD record publication time 2026-12-09T20:25:10.773Z.
- 2026-12-09T20:25:10.773Z (UTC): NVD published CVE-2026-42330 (vulnStatus Deferred, lastModified 2026-12-09T20:25:10.900Z, read directly this run via the NVD API 2.0). In CST this is 2026-12-10 04:25:10. This draft's publication anchor is the NVD record publication time; no absolute first-disclosure date is asserted.
- Affected versions: FastGPT before 4.18.0 (per the NVD description and the advisory). Fixed in 4.18.0: NVD lists the v4.18.0 release tag, two fix commits (4a9533a64ef62ef7c5273786975de6594f953250, 620916af7eca58abb2f79efa4652800323138583), and PR #6879 as references; the fix commit diffs and PR #6879 were not read this run (see G-02).

## 2. Technical mechanism

- Component: FastGPT (open-source LLM platform for building AI applications on a knowledge base, vendor labring), specifically the `agent-sandbox` component in `projects/agent-sandbox`, which executes user-submitted Node.js and Python code inside a sandbox container (per the advisory).
- Flaw (CWE-693 Protection Mechanism Failure): the sandbox lacks critical security hardening on two counts — it does not restrict the operating-system process APIs available to submitted code, and it runs all user-submitted code with root privileges (uid 0), without dropping the in-container process to a non-privileged user (per the advisory details).
- Attack path (per the advisory, in prose): a user who can submit sandbox code runs it as root inside the sandbox container, with unrestricted operating-system process APIs available. The advisory states this allows full control over the container's operating system: arbitrary operating-system commands execute with root privileges, any file in the container can be read or modified, and sandbox processes can be terminated.
- Preconditions: FastGPT before 4.18.0; the attacker can submit code to the agent-sandbox. Which FastGPT roles may submit sandbox code, and whether any deployment restricts that by default, are not stated in the sources read, recorded as UNKNOWN.
- What is NOT the flaw: this is not a container escape by itself — the flaw is root execution inside the sandbox container with unrestricted process APIs. The advisory notes that running as root inside a container significantly increases the risk of a container breakout to the host, but a breakout itself is not claimed as demonstrated in the sources read.
- Proof of concept: the GHSA advisory publishes a PoC (see G-03). This draft does NOT reproduce it: no exploit script and no reproducible operation steps are included. The advisory's own reported observation is cited only as a conclusion: in its test container, the submitted code executed as root (uid=0). The event was not reproduced by this draft.

## 3. Impact

- Confidentiality: CVSS 4.0 scores vulnerable-system confidentiality impact HIGH (vector cited in §6, not independently recomputed). The advisory states attackers can read any file in the container. Which files a given deployment's sandbox container holds is UNKNOWN (not estimated).
- Integrity: CVSS 4.0 scores vulnerable-system integrity impact HIGH (vector cited in §6, not independently recomputed). The advisory states attackers can modify any file in the container and delete data within the sandbox. The specific data at risk in any deployment is UNKNOWN (not estimated).
- Availability: CVSS 4.0 scores vulnerable-system availability impact HIGH (vector cited in §6, not independently recomputed). The advisory states attackers can terminate sandbox processes.
- Preconditions: FastGPT before 4.18.0 with code-submission access to the agent-sandbox; other preconditions UNKNOWN.
- Actual exposure: FastGPT deployments before 4.18.0 exposing the agent-sandbox to code-submitting users; deployment scale UNKNOWN (not verified, not estimated — no installation counts were read this run).
- In-the-wild exploitation: neither the NVD record nor the advisory text read states in-the-wild exploitation; no KEV reference appears in the NVD record read. Whether exploitation has occurred is UNKNOWN (no confirmed evidence either way, not estimated).
- Number of affected deployments: UNKNOWN (not verified, not estimated).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — the registered rule list's 20 checks were screened by name and surface; no sandbox-isolation / process-API-restriction / privilege-drop check surface was found. The candidate gap is a candidate new gap (sandbox isolation effectiveness) — registered 2026-12-10 in the screening record, covering the -08, -09, -10, -11 and -19 cases in this round; the candidate gap is a candidate only, not a proven absence, and this verdict does not certify that no production rule exists. This verdict records only this run's screen. The first scoring date for the pre-registered predictions is 2027-01-27, and no pre-registered-prediction claim is made before that date.
- Rule surface: the registered rule list's 20 checks were screened by name and surface. Name grep for sandbox / child_process / isolation / uid returned 0 hits. Surface grep over the registered check sources for sandbox / root uid / uid 0 / child_process / process API returned 0 hits. No nearest check applies: no check names or judges sandbox isolation, process-API restriction, or privilege dropping.
- Context: TB-139 is a cross-product control member for the Enclave cluster (different product, same candidate gap (sandbox isolation effectiveness); decided at drafting round, not counted toward the Enclave founding threshold). The candidate gap is a candidate gap only; the shared candidate-gap label does not establish the same proven gap across products. This membership is background only and does not change the coverage verdict.
- Limits: screening result verified; coverage not verified — the check surface was screened by name and source only, the event was not reproduced; the screen covers only whether the registered name/surface lists such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether a code-execution sandbox drops the in-container process to a non-privileged user instead of running user-submitted code as root (uid 0); whether dangerous standard library modules and operating-system process APIs are disabled or intercepted inside the sandbox; whether sandbox startup configuration can be altered from inside the sandbox.
- Mitigation: upgrade to FastGPT 4.18.0 (per NVD, versions before 4.18.0 are affected and the v4.18.0 release is listed as a fix reference); run sandbox code as a non-privileged user and restrict process APIs.
- Vendor side: fixed in 4.18.0 per the NVD reference list (two fix commits 4a9533a64ef62ef7c5273786975de6594f953250 and 620916af7eca58abb2f79efa4652800323138583, PR #6879, v4.18.0 release tag); the fix commit diffs and PR #6879 were not read this run, and fix effectiveness was not independently verified (see G-02).
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the actual state after the vendor fix is unverified.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (agent-sandbox executes user-submitted Node.js/Python code as root (uid 0) without restricting the operating-system process APIs available to the code; the vendor reports full control over the container's operating system, including reading or modifying files in the container and terminating sandbox processes) | NVD description, read directly this run (CVE-2026-42330, published 2026-12-09T20:25:10.773Z); same facts in the GHSA advisory, read directly this run | Verified · documentary (NVD record, vendor advisory) |
| CVSS 4.0 8.7 HIGH | Vector CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N (source security-advisories@github.com); cited as assessed, not independently recalculated | Verified · documentary (NVD API 2.0 record); score not independently recomputed |
| CWE | CWE-693 Protection Mechanism Failure (Primary, source security-advisories@github.com) | Verified · documentary (NVD record) |
| CNA record publication time 2026-12-09T16:39:27.632Z | CNA record (GitHub_M) published 2026-12-09T16:39:27.632Z, dateUpdated same, read directly this run from the CVEProject cvelistV5 raw record; listed separately from the NVD record publication time 2026-12-09T20:25:10.773Z | Verified · documentary (CNA raw record) |
| NVD record publication time 2026-12-09T20:25:10.773Z | NVD record published 2026-12-09T20:25:10.773Z, lastModified 2026-12-09T20:25:10.900Z, vulnStatus Deferred, read directly this run via NVD API 2.0 (datePublished 2026-12-09); NVD record page not read (see G-01) | Verified · documentary (NVD API 2.0 record); NVD page not read |
| GHSA publication date | Screening-record recording date 2026-12-09 (day precision); advisory page read directly this run, but the fetched page showed no publication timestamp, so the advisory's own publication date is not proven from the original page and the screening-record date is not used as a substitute | Verified · documentary (advisory, screening record); advisory's own date not proven from the original page |
| Screening recording date 2026-12-09 | Screening record entry for this event (recording date, not first disclosure) | Verified · documentary (screening record entry) |
| Affected versions | FastGPT before 4.18.0 (vendor labring); agent-sandbox component in projects/agent-sandbox | Verified · documentary (NVD record, advisory) |
| Fix | Fixed in 4.18.0 (NVD lists the v4.18.0 release tag, two fix commits and PR #6879 as references); fix commit diffs and PR #6879 not read this run; fix effectiveness not run live | Verified · documentary (fix version per NVD references); fix contents and effectiveness not verified |
| Reporter | Dingyu Wang (@boom-dy), credited in the advisory ("Cooperate with Dingyu Wang") | Verified · documentary (vendor advisory) |
| Preconditions | FastGPT before 4.18.0 with code-submission access to the agent-sandbox; which roles may submit code and whether any deployment restricts that by default UNKNOWN | Verified · documentary (preconditions per advisory); role scope unknown |
| Actual exposure | FastGPT deployments before 4.18.0 exposing the agent-sandbox to code-submitting users; deployment scale UNKNOWN | Verified · documentary (impacted scope, advisory); scale unknown (not verified, not estimated) |
| Our coverage verdict | Not found in this round, coverage pending verification (a candidate new gap (sandbox isolation effectiveness), per the screening mapping) | Screen result verified; coverage not verified (registered-list screen, 20 checks; name grep 0 hits, surface grep 0 hits; screening mapping agrees); not run live — records only this round's screen, not a proven absence |
| In-the-wild exploitation | No exploitation claim in the NVD record or the advisory text read; no KEV reference in the NVD record; whether exploitation has occurred UNKNOWN | Verified · documentary (absence of a claim in the sources read); occurrence unknown |
| Proof of concept | GHSA advisory publishes a PoC; this draft does NOT reproduce it (no script, no reproducible steps); the advisory's reported observation (code executed as root, uid=0, in its test container) is cited as the advisory's conclusion only | Verified · documentary (PoC existence in the advisory); not reproduced by this draft |
| Affected deployment scale | UNKNOWN | Unknown (not verified, not estimated) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication anchor): the NVD record was read directly this run via the NVD API 2.0 (CVE-2026-42330, published 2026-12-09T20:25:10.773Z, lastModified 2026-12-09T20:25:10.900Z, vulnStatus Deferred, source security-advisories@github.com); the NVD record page (https://nvd.nist.gov/vuln/detail/CVE-2026-42330) was not read this run — the API record is the NVD evidence for this draft. The CNA record was read directly this run from the CVEProject cvelistV5 raw record (https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/42xxx/CVE-2026-42330.json; datePublished 2026-12-09T16:39:27.632Z, assigner GitHub_M) and is listed separately from the NVD record publication time 2026-12-09T20:25:10.773Z. The GHSA advisory page (https://github.com/labring/FastGPT/security/advisories/GHSA-c3ch-gqm8-295x) was read directly this run; the fetched page showed no publication timestamp, so the advisory's own publication date is not proven from the original page and the screening-record date is not used as a substitute. No absolute first-disclosure date is asserted. Note the NVD record status is Deferred, unlike the Received status of the other three items in this batch; the status difference is recorded as read, with no interpretation attached.
- G-02 (Fix evidence): NVD lists two fix commits (4a9533a64ef62ef7c5273786975de6594f953250, 620916af7eca58abb2f79efa4652800323138583), PR #6879, and the v4.18.0 release tag as references. None of the commit diffs, PR #6879, or release notes was read this run; the "fixed in 4.18.0" statement rests on the affected range (before 4.18.0) plus the NVD reference list, not on a read of the fix diff. Fix effectiveness is not verified live.
- G-03 (PoC not reproduced): the GHSA advisory publishes a PoC. This draft does NOT reproduce the script or the steps: no exploit code and no reproducible operation steps are included. Only the advisory's reported conclusion is cited — the submitted code executed as root (uid=0) in its test container. The event was not reproduced by this draft.
- G-04 (Host breakout not demonstrated): the advisory states that running as root inside a container significantly increases the risk of a container breakout to the host machine. A breakout itself is not claimed as demonstrated in the sources read; this draft records the risk as the advisory states it and does not assert a breakout.
- G-05 (Deployment scale): UNKNOWN — the number of FastGPT deployments before 4.18.0 exposing the agent-sandbox is not verified and not estimated; no installation counts were read this run.
- G-06 (Coverage-verdict boundary): the registered rule list's check names were screened (20 checks) and the registered check sources were surface-grepped for sandbox / root uid / uid 0 / child_process / process API (0 hits); name grep for sandbox / child_process / isolation / uid returned 0 hits. The verdict is recorded as "not found in this round, coverage pending verification" (a candidate new gap (sandbox isolation effectiveness) per the screening mapping, registered 2026-12-10, covering the -08, -09, -10, -11 and -19 cases this round); the screen is not proof that no production rule exists. TB-139 is a cross-product control member for the Enclave cluster (different product, same candidate gap (sandbox isolation effectiveness); decided at drafting round, not counted toward the founding threshold) — background only.

- G-07 (Basis of the public text): this report's internal drafts were narrowed on review before this public edition was prepared, and the narrowing decisions that shape the public text are recorded here rather than dropped: (1) the CNA original record (2026-12-09T16:39:27.632Z) was added and is listed separately from the NVD record publication time (2026-12-09T20:25:10.773Z); the GHSA advisory's own publication date is not proven from the original page and the screening-record date is not used as a substitute (header, §1, §6, G-01); (2) only the vendor-reported in-container high-privilege execution is stated — no proven escape to the host is claimed, and reproduction clues were removed from the main text, the evidence table and G-03; (3) the candidate gap stays a cross-product control only for TB-139, is not counted toward the Enclave founding threshold, and is not called the same proven gap (§4, G-06); (4) the header evidence line and the §4 Limits state "screening result verified; coverage not verified". The internal review records themselves are retained with the internal edition.
- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.

## Primary source list

- NVD API 2.0 record for CVE-2026-42330 (read directly this run; published 2026-12-09T20:25:10.773Z, lastModified 2026-12-09T20:25:10.900Z, vulnStatus Deferred; CVSS 4.0 8.7 HIGH, CWE-693)
- NVD CVE-2026-42330 record page https://nvd.nist.gov/vuln/detail/CVE-2026-42330 (not read this run — see G-01)
- CNA record for CVE-2026-42330 (GitHub_M; read directly this run from the CVEProject cvelistV5 raw record; datePublished 2026-12-09T16:39:27.632Z)
- GitHub security advisory GHSA-c3ch-gqm8-295x (read directly this run) https://github.com/labring/FastGPT/security/advisories/GHSA-c3ch-gqm8-295x
