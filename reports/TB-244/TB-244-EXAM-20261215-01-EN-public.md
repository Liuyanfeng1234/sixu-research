# Single-Event Security Report: mcp-memory-service Store-Write Credential Bypasses Store Isolation via Indirect Extraction Path (as described in the advisory, CVE-2026-151186)

**SixU AI Security Audit · Single-Event Report · Public Edition v0.5 (Chinese documentary text L2-signed; triage 11/18, grade B; published 2026-12-15 with liu's approval)**

**Documentary evidence · No live-run data** (no sample downloaded or executed; no independent reproduction; coverage unverified and not counted as a hit; not a prediction hit)

| Item | Content |
|---|---|
| Report no. | TB-244 (EXAM-20261215-01) |
| Written | 2026-12-15 |
| Subject | doobidoo mcp-memory-service; vendor lists affected 12.4.0–12.10.0, CNA lists affected 12.4.0–<12.11.0 (attributed separately, not merged); vendor lists 12.11.0 as the fixed version (fix effectiveness unverified) |
| Category | Memory poisoning / memory-store isolation bypass (SE112 candidate classification; the classification does not prove coverage status) |
| Triage grade | **11/18, grade B (1 2 2 1 2 3 0)**, Chinese documentary text L2-signed |
| Coverage verdict | **Unverified (static verification); not counted as a hit** |

## 1. Timeline
- **2026-11-16**: Fixed version v12.11.0 released (not the disclosure date).
- **2026-11-20**: Public disclosure date (vendor advisory and CNA datePublic, same day).
- **2026-12-14**: NVD entry published (NVD Published 2026-12-14T03:17:45Z); this is the NVD entry date, not a CNA first disclosure.
- Recency: disclosure was about 25 days before 2026-12-15, well outside a 72-hour window; timeliness item = 1.

## 2. Mechanism
As described in vendor advisory GHSA-989p-hfjf-q97q: a holder of a per-store write credential may, via an indirect extraction write path, bypass store isolation and insert memories into, or supersede existing memories in, an unauthorized store (operational details not carried). CWE-863 (Incorrect Authorization), CVSS 7.1 High (CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:L/SC:N/SI:N/SA:N; CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:L).

In summary, supported by the advisory and fix diff: the indirect extraction/evolution write path did not propagate target-store ownership through downstream reads and writes, so extraction candidates could land in an unauthorized store or supersede its memories; the fix direction is store-scope propagation and fail-closed behavior where the backend does not support it. The stated precondition is holding a per-store write credential; unauthenticated exploitation is not inferred, and credential-acquisition difficulty is UNKNOWN. Whether paths outside the diff have similar defects is unverified.

## 3. Impact
- A per-store write-credential holder may insert or supersede memories across stores, harming store-level isolation and integrity of long-term memory (integrity-primary, consistent with VI:H/I:H; actual cases UNKNOWN).
- In-the-wild exploitation and CISA KEV listing: **not seen at search level in this round** (search boundary only), recorded UNKNOWN; this is not a finding of no exploitation.
- **The advisory includes validation material; we did not run it.** This is recorded separately from the search-level non-observation above; attached material is not our reproduction, and no operational details are carried.
- Victim/deployment scale and EPSS: UNKNOWN (no first-hand data; not estimated).

## 4. Coverage verdict
**Coverage unverified; not counted as a hit.** SE112 (memory/store/user isolation) is a candidate classification; classification alone neither proves nor disproves coverage. Static item-by-item verification was not completed in this report, so no "uncovered" verdict, no rule-coverage hit, and no prediction hit is claimed. Expected check: any indirect extraction/evolution memory write must authorize against target-store ownership and propagate it through all downstream reads/writes, failing closed where the backend lacks store scoping.

## 5. Detection and remediation
- Upgrade to the vendor-listed fixed version 12.11.0 (or a later vendor-listed version); fix effectiveness is unverified and not claimed as validated.
- Audit per-store write credentials and narrow them to minimum scope (unverified-level recommendation derived from the stated mechanism; not live-tested).
- Review stores for superseded records of unknown origin (unverified-level detection suggestion; no IOC on record).

Triage scoring (seven items): significance 1, novelty 2, rule relevance 2, timeliness 1, analyzability 2, audience relevance 3, risk discount 0; total **11, grade B**.

## 6. Evidence limits
- Mechanism and credential precondition: vendor advisory and fix-diff direct-read basis; no per-function trigger chain asserted.
- Version ranges: vendor and CNA fields read this round, attributed separately; only the recorded fields are proven, fix effectiveness unverified.
- Dates: vendor advisory date, CNA datePublic, and NVD Published fields; second-level timing UNKNOWN.
- Coverage: unverified, not counted as a hit; candidate classification does not prove coverage status.
- Unknowns: fix effectiveness, credential-acquisition difficulty, similar paths outside the diff, actual cases, deployment scale, coverage verdict.

## Primary sources
- Vendor advisory: https://github.com/doobidoo/mcp-memory-service/security/advisories/GHSA-989p-hfjf-q97q
- NVD: https://nvd.nist.gov/vuln/detail/CVE-2026-151186

Disclosure: drafted by Muse (agent) from the exam entry, triage, and direct-read supplement; not independently reproduced and not live-run. Chinese documentary text L2-signed; publication approved by liu on 2026-12-15. Coverage is not signed and not counted as a hit.
