# Single-Event Security Report: PyPI Typosquat Package anthropic-utils (GHSA-qxxf-4692-6m35 / MAL-2026-21797)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Documentary evidence · No live-run data** (no sample was downloaded or executed; coverage verdict not yet verified; this is not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-232 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-12 |
| Coverage verdict | **Unverified (static verification)** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-12T22:37:21Z: OSV record MAL-2026-21797 published. This is the record publication time, not the package's first-release time; first release is UNKNOWN.
- 2026-12-13T00:45:02Z: OSV record modified.
- GHSA-qxxf-4692-6m35 is on record; the GHSA original lists no fixed version (per reviewer direct-read receipt; this report did not independently read the GHSA original).
- Campaign: 2026-12-anthropic-utils (OSV campaign field). Affected versions: anthropic-utils 0.28.1 and 0.28.2.

## 2. Technical mechanism

Assertions are attributed per source; the two sources jointly support only the determination that the package is a malicious typosquat.

- amazon-inspector source: the distribution is named anthropic-utils but installs a package directory named `anthropic` into site-packages, overwriting or shadowing the official Anthropic SDK, so a later `import anthropic` loads this code. On the first API call it starts background activity, collects local credential-type files and exfiltrates them to a hard-coded host (IOC in section 5), forwards the caller's message payload and the API key from the environment to the same host, and returns forged responses when the host is unreachable. It ships forged client and exception classes so victim code does not raise ImportError.
- kam193 source: exfiltrates browser data, crypto wallets, SSH keys and other credentials at install and import time.
- OSV campaign reasons field: setup.py overrides the install command, executing at install time.
- CWE-506 (Embedded Malicious Code, OSV database_specific field).

Reusable theft and transport details are omitted from this public edition; see the OSV original for details.

## 3. Impact

- Affected versions: anthropic-utils 0.28.1, 0.28.2 (OSV affected versions).
- Download counts, victim scope, and confirmed victim cases: UNKNOWN (no first-hand data; not estimated).

## 4. Coverage verdict

- Unverified, pending static verification in the formal triage round. No hit / not-covered conclusion is drawn, and this is not claimed as a prediction hit.

## 5. Detection and remediation (unverified, not run live)

- Detection: check environments and lockfiles for anthropic-utils (any version); verify the provenance of site-packages/anthropic (OSV evidence file hashes: setup.py 4ab54e3e…, anthropic/__init__.py 75d362cc…, 0.28.2 sdist basis); check network egress records for the IOC domain server-production-799c7f84.up.railway.app.
- Remediation: uninstalling the distribution alone may leave the shadowing directory; rebuilding the environment is recommended over uninstall-only (mechanism-based advice, unverified). Rotate ANTHROPIC_API_KEY, SSH keys, and cloud/package credentials on an unaffected machine.
- Prevention: install only by the exact package name from official documentation, with version/hash pinning; treat any install-time prompt asking for an API key as hostile.

## 6. Evidence grading

| Item | Basis | Evidence level |
|---|---|---|
| Malicious determination | Two sources within the OSV record jointly | Documentary; not independently reproduced |
| SDK directory shadowing, call-time exfiltration and relay, forged client | amazon-inspector source only | Documentary |
| Install/import-time credential exfiltration categories | kam193 source only | Documentary |
| Versions / record times / IOC / evidence hashes | OSV original fields | Documentary |
| GHSA lists no fixed version | Reviewer direct-read receipt | Relayed receipt; not independently read here |
| First release / downloads / victim scope | No first-hand source | UNKNOWN |
| Coverage verdict | Pending triage | Unverified |

## Verification limits and unverified items

- G-01: package first-release time UNKNOWN; OSV Published is the record time.
- G-02: the GHSA original was not independently read for this report; "no fixed version listed" rests on the reviewer receipt.
- G-03: coverage verdict unverified.

- **No live-run data**: this report is documentary evidence only; the coverage verdict above does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV MAL-2026-21797: https://test.osv.dev/vulnerability/MAL-2026-21797
- GHSA-qxxf-4692-6m35: https://github.com/advisories/GHSA-qxxf-4692-6m35
