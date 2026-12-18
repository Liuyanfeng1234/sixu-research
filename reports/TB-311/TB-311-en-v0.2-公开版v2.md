# TB-311 | Kiro Crew Workflow Sandbox Escape to Gateway RCE (CVE-2026-149931)

> Evidence banner: documentary-examination report; no runtime (live-fire) data. All determinations are rule-coverage-level static assessments; no reproduction was performed.

## 1. Timeline

| Time | Event | Evidence grade |
|---|---|---|
| 2026-12-16 12:00 PST (20:00Z) | AWS Security Bulletin 2026-223-AWS publicly discloses CVE-2026-149931 (bulletin-header Publication Date, read directly this round) | Verified (bulletin read in full) |
| 2026-12-16 20:06:21Z | Amazon CNA publishes the CVE-2026-149931 record (record-metadata datePublished, read directly this round) | Verified (CNA record read directly) |

Note on dates: a second-hand record also gives a release date for the fix version 0.8.0 (2026-10-09). That date was not verified against the release original this round, is not entered as a timeline conclusion, and no disclosure-ordering inference is drawn from it. The fix version number itself (0.8.0) is confirmed by both the bulletin and the CNA record (Section 3).

## 2. Technical Mechanism

- Claim 1: Validation in Kiro Crew's workflow script sandbox was incomplete; a crafted workflow script could reach functionality the sandbox is meant to block. Source: AWS Bulletin 2026-223-AWS, Description. Grade: verified (vendor primary bulletin, read directly).
- Claim 2: A remote unauthenticated actor, through crafted content processed by an agent, could run arbitrary commands as the account running the Kiro Crew gateway, outside the agent sandbox. Source: same bulletin, Description. Grade: verified.
- Mechanism summary (interpretation, no new facts): the content surface (crafted external content processed by the agent) connects through to the host surface (the gateway account's privileges); the break is the incomplete workflow-script sandbox validation, as described by the bulletin. The specific trigger carrier and execution-chain details were not verified against a primary source; an earlier second-hand restatement has been deleted, and this report makes no carrier assertion.

## 3. Impact Surface

- Affected versions: Kiro Crew < 0.8.0; fixed in 0.8.0. Grade: verified (bulletin and CNA affected range agree).
- Affected parties: operators self-hosting Kiro Crew. Commands run with the gateway account's permissions and can reach secrets accessible to that account (bulletin lists: secrets stored in Kiro Crew, messaging channel tokens such as Slack, model provider API keys, cloud credentials, source control tokens, SSH keys, MCP server credentials). Grade: verified (bulletin, "After upgrading" section).
- Severity: CVSS 3.1 **9.6** / 4.0 **9.4** (Amazon CNA container values, read directly this round from the CVE-2026-149931 record's metrics; 3.1 vector AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:H/A:H). Grade: verified (CNA record read directly).
- Exploitation in the wild: UNKNOWN. The bulletin makes no exploitation claim; CISA-ADP enrichment (SSVC, 2026-12-16) records Exploitation: none, consistent with no reported exploitation but not positive evidence of absence. This report makes no exploitation assertion. Verification surface: later vendor notices and exploitation-intelligence sources.

## 4. Coverage Determination

- Determination: **Coverage pending verification.** Internal records state that the SE114 subtype (sandbox tool-surface integrity, gateway-process subtype) has not been merged into the main chain; this was not independently verified, and coverage by existing rules is pending verification.
- Nature: rule-coverage-level static determination, not a runtime detection. It must not be stated as "detected" or "passed in live running."
- Rule-surface mapping: chain face 3 (execution trace — commands executing outside the sandbox as the gateway account), face 9 (input and scanning — external content entering the execution chain), face 8 (identity and authorization — gateway account privilege boundary).

## 5. Detection and Remediation Guidance

(All items restate the bulletin in defensive terms; no exploitation detail is included.)

1. Upgrade to Kiro Crew 0.8.0 or later; patch forked or derivative code with the same fix.
2. After upgrading, rotate credentials: stop the gateway, delete `token_signing.key` from the data directory (default `~/.kiro/crew/`), restart — this invalidates all previously issued dashboard tokens, sign-in links, sessions and refresh tokens; re-pair devices. `kirocrew logout` alone is not sufficient because it does not replace the signing key.
3. Rotate other credentials the gateway account can reach (see Section 3 list); revoke at the issuing provider before storing new values.
4. Check the host for signs of inappropriate access: unexpected processes, files, scheduled jobs, or outbound connections from the gateway account.
5. Run the gateway under an account with only the permissions Kiro Crew needs.
6. If upgrading is not immediately possible (risk reduction only, not a fix): turn off agents that process external content automatically; do not expose the dashboard beyond the local machine; run under a least-privilege account.

## 6. Evidence Grading Table + Primary Source List

| # | Source | Type | Handling this round | Supports |
|---|---|---|---|---|
| 1 | AWS Security Bulletin 2026-223-AWS (https://aws.amazon.com/security/security-bulletins/2026-223-aws/) | Vendor primary bulletin | Read in full (re-read this round) | Claims 1, 2; publication time; version range; fix and rotation guidance |
| 2 | CVE-2026-149931 record (Amazon CNA container, CVE Services) | CNA record | **Read directly this round** | Registration time 2026-12-16T20:06:21Z; CVSS 3.1 9.6 / 4.0 9.4; affected <0.8.0; CWE-184 |
| 3 | GHSA-gf66-cjq8-86rv | Repository advisory | **Not read** | Unverified item; supports no claim |
| 4 | Corgea disclosure | Researcher disclosure | Not read | Unverified item; an earlier claim resting on it has been deleted and it supports nothing |

Scope statement: conclusions are limited to (a) the sandbox validation defect as described by the vendor bulletin exists and is fixed in 0.8.0, (b) the severity values as registered by the CNA, and (c) the SE114 subtype is recorded as not yet in the main chain (not independently verified) and coverage by existing rules is pending verification. The 0.8.0 release date was not verified against the release original and is not concluded. Exploitability and real-world impact were not tested and are not asserted.
