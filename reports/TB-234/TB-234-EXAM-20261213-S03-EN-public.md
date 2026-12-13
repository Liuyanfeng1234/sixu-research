# Single-Event Security Report: miniOrange Secure MCP Server CSRF (CVE-2026-148796)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Documentary evidence · No live-run data** (short-depth report; coverage verdict not yet verified; this is not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-234 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-11 |
| Coverage verdict | **Unverified (static verification)** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-11T09:30:08Z: CNA record `datePublic` (public time; timeliness is measured from here).
- 2026-12-13T10:00:14.926Z: CNA record `datePublished` (record publication time).
- Fixed version 1.5.13 release time: UNKNOWN.
- Affected: miniOrange Secure MCP Server for Claude, ChatGPT, Gemini and other AI Agents (WordPress plugin), versions before 1.5.13; upgrade to at least 1.5.13 is recommended. CVSS 8.8 (CNA original basis, per reviewer direct-read receipt; vector not independently recomputed).

## 2. Technical mechanism

- Flaw class: cross-site request forgery, CSRF (CWE-352), affecting versions before 1.5.13 (CNA-verifiable basis).
- The specific affected action, endpoint, and parameters: UNKNOWN; this report does not infer them.
- Deployment scale and in-the-wild exploitation: UNKNOWN; no "not exploited" claim is made.

## 3. Coverage verdict

- Unverified, pending the formal triage round. This is not claimed as a prediction hit.

## 4. Detection and remediation (unverified)

- Remediation: upgrade to 1.5.13 or higher (the CNA record recommends upgrading to at least 1.5.13).
- Mitigation (unverified): where immediate upgrade is not possible, evaluate disabling the plugin or restricting admin-surface access; whether a vendor workaround exists is UNKNOWN.
- Detection: check site plugin version inventories for this plugin below 1.5.13.

## 5. Evidence grading

| Item | Basis | Evidence level |
|---|---|---|
| datePublic / datePublished / version boundary / CVSS 8.8 | CNA original (relayed via reviewer direct-read receipt) | Documentary; original not independently read here |
| Patchstack advisory | Not read directly | Not counted as an independent source |
| Affected action / deployment scale / exploitation | No first-hand source | UNKNOWN |
| Coverage verdict | Pending triage | Unverified |

## Verification limits and unverified items

- G-01: neither the CNA original nor the Patchstack original has been independently read for this report.
- G-02: the mechanism section will be backfilled and re-evaluated if the affected action is disclosed.
- G-03: coverage verdict unverified.

- **No live-run data**: this report is documentary evidence only; the coverage verdict above does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English edition in full; the Chinese edition is an internal case file.

## Primary source list

- CNA original: https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/148xxx/CVE-2026-148796.json
