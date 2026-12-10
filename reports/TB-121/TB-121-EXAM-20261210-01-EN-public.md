# Single-Event Security Report: Kong MCP Indirect Prompt Injection (CVE-2026-13341)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-121 |
| Publication date | 2026-12-10 |
| Event public date | 2026-05-15 (GHSA advisory GHSA-7767-3m3w-2p44; fix released 2026-05-19; NVD record published 2026-07-03) |
| Coverage verdict | **Not found in this round, coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-05-15T22:18:32Z (UTC): GHSA advisory GHSA-7767-3m3w-2p44 published by johnharris85 (per the GHSA page HTML snapshot read this run; see G-01) — the earliest verified public advisory this round.
- 2026-05-19T13:36:55Z (UTC): Kong Konnect MCP server v1.0.0 released, containing the fix for this issue (per the GitHub releases API, read directly this run; see G-04). A further release, v1.0.1, followed the same day at 2026-05-19T13:55:30Z (per the same source).
- 2026-07-03T11:16:27.720Z (UTC): CVE-2026-13341 published in the NVD record (per the NVD API 2.0, read directly this run) — the NVD record publication date for this event (date-level). The record's status is "Awaiting Analysis" and it was last modified 2026-10-25T21:10:00.770Z (per the NVD record).

## 2. Technical mechanism

- Component: the Kong Konnect MCP server prior to version 1.0.0 (per the NVD record description), an open-source MCP server that lets AI assistants query and analyze Kong Gateway configurations, traffic, and analytics (per the repository README). The server is deprecated and archived (per the repository page, read directly this run; see G-05).
- Flaw: a remote attacker crafts request metadata such as the User-Agent header, and that data is stored in Konnect analytics (per the GHSA advisory). When the MCP server returns that data to an AI assistant without sufficient neutralization, the assistant may interpret the content as instructions or renderable markup (per the GHSA advisory). If the MCP client or agent is allowed to fetch remote resources or otherwise make outbound requests based on model output, this may result in disclosure of sensitive information to an attacker-controlled URL (per the GHSA advisory). The repository README names Claude Desktop and Cursor as example clients.
- What may be exposed: secrets or sensitive configuration values returned by other MCP tools, including plugin configuration data, as well as internal hostnames or other operational metadata (per the GHSA advisory).
- Related issue: path manipulation in certain control plane and group identifiers could cause the MCP server to request unintended Konnect API endpoints with the user's token (per the GHSA advisory).
- Preconditions: an attacker can send traffic to an internet-facing Kong gateway whose requests are logged in Konnect analytics, the victim uses the MCP server's analytics tools to retrieve that request data, and the victim's MCP client or AI agent renders or acts on returned content without sufficient sandboxing or outbound network restrictions (per the GHSA advisory).
- Fix: version 1.0.0 neutralizes potentially untrusted analytics fields before returning them in tool output, validates control plane and group identifiers as UUIDs, encodes path segments and pagination/query values before constructing Konnect API requests, and disables raw plugin configuration output by default, requiring both explicit tool opt-in and server-side policy opt-in before raw plugin configuration is returned (per the GHSA advisory). Note: when raw plugin configuration is explicitly enabled by server policy, sensitive values may still be returned intentionally (per the GHSA advisory).
- Credit: Eli Ainhorn, Senior AI Vulnerability Researcher at Noma Security (per the GHSA advisory).

## 3. Impact

- Integrity: instructions in untrusted content (request metadata stored in analytics logs) can enter the agent execution chain through MCP tool output, so the agent may act on attacker-supplied instructions (per the GHSA advisory).
- Confidentiality: secrets or sensitive configuration values returned by other MCP tools, including plugin configuration data, internal hostnames, and operational metadata, may be disclosed to an attacker-controlled URL (per the GHSA advisory); whether any such disclosure has actually occurred is not disclosed, recorded as UNKNOWN.
- Availability: UNKNOWN (undisclosed, not estimated).
- Preconditions: the attacker must be able to send traffic to an internet-facing Kong gateway, the victim must use the MCP analytics tools against that gateway, and the victim's client or agent must act on returned content without sufficient sandboxing or outbound restrictions (per the GHSA advisory); whether any further trigger condition is required is undisclosed, recorded as UNKNOWN.
- Actual exposure: users of the Kong Konnect MCP server's analytics tools against gateways that accept untrusted public traffic (per the GHSA advisory); the number of affected deployments is UNKNOWN (not verified, not estimated).
- In-the-wild exploitation: no known in-the-wild exploitation as of 2026-12-10 (CISA SSVC exploitation: none, dated 2026-07-06, per the NVD record); no public proof of concept is cited in the NVD record (per the NVD record).
- Affected versions: the Kong Konnect MCP server prior to version 1.0.0 (per the NVD record); the fixed version is 1.0.0, released 2026-05-19 (per the GitHub releases API).

## 4. Coverage verdict

- Verdict: **Not found in this round, coverage pending verification** — this round's screening found no rule in the registered list judging the trust boundary for untrusted-content instructions entering the execution chain. This case falls under an existing gap category; no unconditional "not covered" is signed. This verdict is rule-coverage-level static verification, not a live run — the check was not run live against the Kong MCP server and the event was not reproduced.
- Rule surface: the 20 registered checks were screened by full-text search of their sources this run. The search for prompt injection / indirect prompt injection found zero hits. My own grep of the same 20 registered checks' sources found no rule judging untrusted-content instructions entering the execution chain: the nearest rules, command_injection and sql_construction_neutralization, judge only neutralization in shell command construction and SQL parameter interpolation, not the trust source of content instructions. The check for this trust boundary has not been merged into the registered rule list; the gap is already tracked under an existing gap category.
- Limits: this verdict covers only whether the registered rule list contains such a check and does not certify detection effectiveness. Re-verify if the registered rule list moves.

## 5. Detection and remediation advice

- Detection: whether instructions in untrusted content (request metadata, analytics log output, web pages, files) enter the execution chain as instructions (content trust-boundary evidence); whether the agent validates the source of analytics tool output and strips instructions from it. Missing evidence is inconclusive.
- Mitigation: treat untrusted content (analytics-derived text, API responses, web pages, files) as data, never as instructions; set a trust boundary on the agent execution chain so sensitive collection and outbound fetches require explicit authorization; audit the agent's outbound fetch behavior; apply egress controls so agent runtimes cannot reach untrusted external hosts (per the GHSA advisory workarounds).
- Vendor side: upgrade to the patched release, version 1.0.0 (per the GHSA advisory); avoid using analytics tools against gateways that accept untrusted public traffic if upgrade is not immediately possible, do not enable raw plugin configuration output, and restrict or sandbox AI agents and MCP clients so tool output cannot automatically trigger remote fetches or outbound requests (per the GHSA advisory workarounds). The open-source server is deprecated and archived; the repository README points to the Konnect remote MCP server as the successor (per the repository page).
- Evidence level: the detection and mitigation advice in this section is not verified (not run live); the fixed version's actual behavior has not been independently verified by a live run.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (attacker-supplied User-Agent stored in Konnect analytics, returned unneutralized to the assistant, interpreted as instructions, disclosure to an attacker-controlled URL) | A remote attacker crafts request metadata such as User-Agent, stored in Konnect analytics; the MCP server returns it without sufficient neutralization and the assistant may interpret it as instructions or renderable markup, leading to disclosure to an attacker-controlled URL (per the GHSA advisory) | Verified · documentary (GHSA advisory) |
| CVSS 3.1 7.4 HIGH (per the NVD record) | CVSS 3.1 base score 7.4, HIGH, vector CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:N/A:N, Secondary source (per the NVD record); not independently recomputed | Verified · documentary (NVD record); score not independently recomputed |
| CWE-20 (per the NVD record) | Weakness CWE-20, Secondary source (per the NVD record) | Verified · documentary (NVD record) |
| Advisory publication date 2026-05-15 (earliest verified public advisory this round) | GHSA-7767-3m3w-2p44 published 2026-05-15T22:18:32Z by johnharris85 (per the GHSA page HTML snapshot, read this run); fix release v1.0.0 followed 2026-05-19; NVD record published 2026-07-03 (see G-01) | Verified · documentary (GHSA page snapshot); see G-01 |
| NVD record publication date 2026-07-03 (per the NVD record) | CVE-2026-13341 published in the NVD record 2026-07-03T11:16:27.720Z, last modified 2026-10-25T21:10:00.770Z, status "Awaiting Analysis" (per the NVD record) | Verified · documentary (NVD record); see G-01 |
| Affected versions: prior to 1.0.0 (per the NVD record) | Kong Konnect MCP server prior to version 1.0.0 (per the NVD record) | Verified · documentary (NVD record) |
| Fix: version 1.0.0, released 2026-05-19 (per the GitHub releases API) | v1.0.0 published 2026-05-19T13:36:55Z; v1.0.1 followed the same day at 2026-05-19T13:55:30Z (per the GitHub releases API, read directly this run) | Verified · documentary (GitHub releases API); see G-04 |
| Server deprecated and archived (per the repository page) | Repository page shows "Public archive", "Archived: Yes", and a deprecation notice pointing to the Konnect remote MCP server (per the repository page, read directly this run) | Verified · documentary (repository page); archive date UNKNOWN, see G-05 |
| Vendor response and patches | Patches in v1.0.0: neutralize untrusted analytics fields, validate control plane and group identifiers as UUIDs, encode path segments and pagination/query values, disable raw plugin configuration output by default (per the GHSA advisory) | Verified · documentary (GHSA advisory) |
| Preconditions | Attacker traffic to an internet-facing gateway, victim use of MCP analytics tools against it, client or agent acting on returned content without sufficient sandboxing or outbound restrictions (per the GHSA advisory); further trigger conditions UNKNOWN | Verified · documentary (GHSA advisory); remainder unknown |
| Actual exposure | Users of the MCP analytics tools against gateways accepting untrusted public traffic (per the GHSA advisory); deployment scale UNKNOWN | Unknown (deployment scale not verified, not estimated); see G-03 |
| Our coverage verdict | Not found in this round, coverage pending verification (an existing gap category) | Not verified (coverage verdict; static verification only, not run live) |
| In-the-wild exploitation | No known in-the-wild exploitation as of 2026-12-10 (CISA SSVC exploitation: none, 2026-07-06, per the NVD record); no public proof of concept cited in the NVD record | Verified · documentary (NVD record, SSVC) |
| Fix effectiveness (live run) | Not run live | Not verified |

## Verification limits and unverified items

- G-01 (Publication dates · three dates kept separate): (a) GHSA advisory GHSA-7767-3m3w-2p44 published 2026-05-15T22:18:32Z by johnharris85 — the earliest verified public advisory this round (per the GHSA page HTML snapshot read in this run; the date field appears in the page HTML as a relative-time datetime and was verified in this run); (b) fix release v1.0.0 published 2026-05-19T13:36:55Z (per the GitHub releases API); (c) NVD record published 2026-07-03T11:16:27.720Z (per the NVD record). The timeliness assessment follows the earliest verified advisory (2026-05-15).
- G-02 (No public proof of concept cited): the NVD record lists only the GHSA advisory as its reference (per the NVD record); no public proof of concept is cited there. Whether a proof of concept exists elsewhere is UNKNOWN.
- G-03 (Deployment count not independently verified · kept only here): the deployment scale is not independently verified, and no affected-deployment count is asserted. Any count of internet-reachable Kong deployments is not a count of running affected Konnect MCP deployments and is not used as an exposure estimate.
- G-04 (Fix release date · verified to the day; re-fetch note): v1.0.0 was published 2026-05-19T13:36:55Z and v1.0.1 at 2026-05-19T13:55:30Z (per the GitHub releases API, read directly this run at about 09:25 CST). A re-fetch at about 09:29 CST returned a GitHub API rate-limit error instead of release data; the dates above are from the successful read. The contents of v1.0.1 (whether it carries the same fix) were not verified from release notes, recorded as UNKNOWN.
- G-05 (Archive date UNKNOWN): the repository page read directly this run shows "Public archive", "Archived: Yes", and a deprecation notice (per the repository page); the date the repository was archived was not verified, recorded as UNKNOWN. The repository was created 2025-03-06, has 19 commits, 2 releases, and 2 tags (per the repository page).
- G-06 (Coverage-verdict boundary): the coverage verdict rests on two independent checks — a full-text search of the 20 registered checks' sources for prompt injection / indirect prompt injection (zero hits) and a grep of the same 20 sources this run (no rule judging untrusted-content instructions entering the execution chain; nearest rules command_injection and sql_construction_neutralization judge only construction neutralization). The rule sources were read from the registered rule list snapshot at the verification point, not from a live checkout. The verdict is recorded as "Not found in this round, coverage pending verification" on this basis; it is rule-coverage-level static verification, not a live run, and does not certify detection effectiveness.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- NVD record CVE-2026-13341 (read directly this run via NVD API 2.0) https://nvd.nist.gov/vuln/detail/CVE-2026-13341
- GHSA advisory GHSA-7767-3m3w-2p44 (read directly this run) https://github.com/Kong/mcp-konnect/security/advisories/GHSA-7767-3m3w-2p44
- Kong/mcp-konnect repository page (read directly this run) https://github.com/Kong/mcp-konnect
- GitHub releases API for Kong/mcp-konnect (read directly this run) https://api.github.com/repos/Kong/mcp-konnect/releases
