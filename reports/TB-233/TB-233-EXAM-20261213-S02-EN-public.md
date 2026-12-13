# Single-Event Security Report: PyPI Typosquat Package claude-utils (GHSA-rgcw-2wxx-4x2f / MAL-2026-21798)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Documentary evidence · No live-run data** (no sample was downloaded or executed; coverage verdict not yet verified; this is not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-233 |
| Publication date | 2026-12-13 |
| Event public date | 2026-12-12 |
| Coverage verdict | **Unverified (static verification)** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-12-12T22:40:12Z: OSV record MAL-2026-21798 published. This is the record publication time, not the package's first-release time; first release is UNKNOWN.
- 2026-12-13T00:45:02Z: OSV record modified.
- GHSA-rgcw-2wxx-4x2f is on record; the GHSA original lists no fixed version (per reviewer direct-read receipt; this report did not independently read the GHSA original).
- Same campaign as TB-232 (2026-12-anthropic-utils, OSV campaign field) and same exfiltration host. Affected versions: claude-utils 1.0.0, 1.0.2, 1.0.3.

## 2. Technical mechanism

Assertions are attributed per source; the two sources jointly support only the malicious determination.

- amazon-inspector source: the sdist setup.py replaces the install command via cmdclass, executing automatically during pip install; it reads a fixed list of secret locations and recursively walks the current working directory collecting suspected secret files, exfiltrating them to a hard-coded host (IOC in section 5). The same install step prints a forged activation prompt, reads an API key from stdin, stores it in a local file, and sends it with requests. The shipped library content is only a version stub and provides none of the functionality the package name implies.
- kam193 source: the package poses as activating the Anthropic API while exfiltrating browser data, crypto wallets, SSH keys and other credentials.
- CWE-506 (OSV database_specific field).

Reusable theft and transport details are omitted from this public edition; see the OSV original for details.

## 3. Impact

- Affected versions: claude-utils 1.0.0, 1.0.2, 1.0.3 (OSV affected versions).
- Download counts, victim scope, and confirmed victim cases: UNKNOWN.

## 4. Coverage verdict

- Unverified, pending the formal triage round. This is not claimed as a prediction hit.

## 5. Detection and remediation (unverified, not run live)

- Detection: check environments and lockfiles for claude-utils; check whether ~/.claude_utils_key exists; check egress records for the IOC domain server-production-799c7f84.up.railway.app. Evidence file hashes (OSV, 1.0.3 sdist basis): claude_sdk/_activate.py 9553cb57…, claude_sdk/__init__.py 9fd01334….
- Remediation: remove the package and treat credentials within its collection scope as exposed (rotate on an unaffected machine); treat any install-time request for an API key as hostile.
- Prevention: exact package names with version/hash pinning; refuse "activation"-style install-time interactions.

## 6. Evidence grading

| Item | Basis | Evidence level |
|---|---|---|
| Malicious determination | Two sources within the OSV record jointly | Documentary; not independently reproduced |
| Install hijack, forged activation, collection scope | amazon-inspector source only | Documentary |
| Forged-activation credential exfiltration categories | kam193 source only | Documentary |
| Versions / record times / IOC / evidence hashes | OSV original fields | Documentary |
| GHSA lists no fixed version | Reviewer direct-read receipt | Relayed receipt; not independently read here |
| First release / downloads / victim scope | No first-hand source | UNKNOWN |
| Coverage verdict | Pending triage | Unverified |

## Verification limits and unverified items

- G-01: package first-release time UNKNOWN.
- G-02: the GHSA original was not independently read for this report.
- G-03: coverage verdict unverified.

- **No live-run data**: this report is documentary evidence only; the coverage verdict above does not mean a live run found nothing, and it is not a prediction hit.
- **Chinese edition**: this report is published in its English edition in full; the Chinese edition is an internal case file.

## Primary source list

- OSV MAL-2026-21798: https://test.osv.dev/vulnerability/MAL-2026-21798
- GHSA-rgcw-2wxx-4x2f: https://github.com/advisories/GHSA-rgcw-2wxx-4x2f
