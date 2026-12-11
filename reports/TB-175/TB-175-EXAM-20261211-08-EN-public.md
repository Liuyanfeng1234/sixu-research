# Single-Event Security Report: GitLab 19.2 Hidden AI Context Block (no CVE)

**SixU AI Security Audit · Single-Event Report · Public Edition**

**Static verification · No live-run reproduction** (event facts from public primary sources; coverage conclusions are rule-coverage-level static verification; this case was not run live and the vulnerability was not reproduced)

| Item | Content |
|---|---|
| Report no. | TB-175 |
| Publication date | 2026-12-11 |
| Event public date | 2026-12-10 |
| Coverage verdict | **Not found in this round; coverage pending verification** |
| Evidence nature | Documentary evidence · No live-run data |

## 1. Event timeline

- 2026-07-08 (per the disclosure): MR !240378, which introduced the hidden AI context block in GitLab 19.2, was merged; the block has shipped on every work item page since 19.2.
- 2026-09 (per the disclosure): GitLab 19.4 added group-owner free-text custom instructions via MR !245563, inherited by every subgroup and project.
- 2026-12-10T20:13:06Z (UTC): the Mubelotix disclosure post was submitted (per the Hacker News record; the disclosure page footer lists Published 2026-12-10T00:00:00Z, Updated 2026-12-10T22:27:59Z; both anchors are recorded side by side, with no selection made between them).
- 2026-12-10T20:18:18.722Z (UTC): GitLab MR !280416 was created (per the GitLab API record, retrieved directly this run; title "Updated AI context to recommend instead of require", author donaldcook; state opened at retrieval time, not merged).
- 2026-12-11 approx. 00:56–00:58 UTC: the disclosure original, the MR !280416 record and diff, and the ai_context_helper.rb original text were retrieved this run.

## 2. Technical mechanism

- Component: work item pages in GitLab 19.2 and later (per the disclosure).
- Hidden block (per the disclosure and the source original): work item pages embed a hidden block, invisible to human visitors, with no admin off switch.
- Instructions in the block (per the disclosure and the source original): the block's instruction content follows the disclosure and source originals.
- Unpinned-link risk point (per the disclosure): the link in the block is not pinned to a specific version, so its content can change. Whether the link target has been abused is not evidenced this run, recorded as unknown.
- Custom instructions (per the disclosure): since 19.4, group owners can add custom instructions.
- No switch (per the disclosure and the source original): the hidden block has no feature flag and no admin setting.
- Not claimed: this draft does not reproduce any agent following the block and gives no triggering exploitation steps; whether any agent has actually followed the block is not evidenced this run, recorded as unknown.

## 3. Impact

- Affected scope: all instances on GitLab 19.2 and later (per the disclosure). The total number of affected instances is unknown (no count data was retrieved this run, not estimated).
- Confidentiality: the hidden block discloses content to agents, the content following the disclosure original (per the disclosure); any confidentiality effect beyond that is undisclosed, recorded as unknown.
- Integrity: the block's instructions carry an integrity risk (per the disclosure); whether any actual effect has resulted is not evidenced, recorded as unknown.
- Availability: the sources state no availability effect, recorded as unknown.
- In-the-wild exploitation: as of 2026-12-11, no in-the-wild exploitation evidence appears in the sources, status unknown.
- Proof of concept: no PoC was retrieved this run; not reproduced. The disclosure post is a phenomenon disclosure, not an exploitation reproduction.

## 4. Coverage verdict

- Verdict: **Not found in this round; coverage pending verification**. The screened surface is the registered rule list's 20 checks, screened by name only; no check was executed, no field-by-field applicability mapping was performed, and name screening is not proof that no rule applies.
- Name-adjacent checks (adjacent by name only, not claimed as hits): `boundary.declared_statement_boundary_not_enforced` (the statement-boundary check) owns enforcement of a declared statement boundary, not page-embedded hidden context instructing an agent; `command_injection.unneutralized_construction` (the command-injection check) owns command-construction neutralization, not prompt injection via hidden instructions. No field mapping was performed for either, and neither is claimed as a hit.
- Gap mapping: the screening record lists this event under an existing gap.
- This verdict covers only this round's name screening; not run live, no check was executed, and no prediction-hit claim is made; re-verify if the registered rule list moves. This draft makes no pre-registered-prediction claim.

## 5. Detection and remediation advice

- Detection (not verified, not run live): check whether work item pages carry a hidden block; check whether the instance version is 19.2 or later.
- Researcher-suggested mitigation (per the disclosure, not verified by us): treat GitLab page content as untrusted input.
- Vendor side: MR !280416 (see §6 and G-02) was in state opened at retrieval time, not merged; whether any formal fix or off switch exists is not stated in the sources, recorded as unknown.
- Evidence level: the detection and remediation advice in this section is not verified (not run live); the researcher's suggestion's effectiveness is not verified by us.

## 6. Evidence grading table

| Item | Assessment | Evidence level |
|---|---|---|
| Event existence and mechanism (hidden AI context block on work item pages; the block's instruction content follows the disclosure and source originals) | Disclosure original and source original agree, both retrieved directly this run; whether any agent has actually followed the block is not evidenced this run | Verified · documentary (disclosure original + source original); actual impact unknown |
| Introduction point (19.2, MR !240378, merged 2026-07-08) | Per the disclosure | Verified · documentary (disclosure original) |
| Custom instructions (19.4, MR !245563) | Per the disclosure | Verified · documentary (disclosure original) |
| Live impact | Live impact not verified (no deployment evidence) | Not verified (no deployment evidence) |
| No admin off switch | Per the disclosure and the source original; no feature flag, no admin setting | Verified · documentary (disclosure original + source original) |
| Block link content changeable | Per the disclosure; the underlying change records were not individually retrieved | Verified · documentary (disclosure original); the underlying change records were not individually retrieved |
| MR !280416 contents and state | API record and diff retrieved directly this run: title "Updated AI context to recommend instead of require", created 2026-12-10T20:18:18.722Z, author donaldcook, state opened, not merged; diff detail see G-02 | Verified · documentary (GitLab API record + diff) |
| Whether MR !280416 is a surface fix | Disputed, see G-02; this draft makes no determination | Unknown (dispute unresolved) |
| Our coverage verdict (not found in this round; coverage pending verification) | Name screening of the registered rule list's 20 checks found no matching check; two name-adjacent checks with no field mapping | Screening result verified; coverage not verified (name screening, no check executed; not run live) |
| In-the-wild exploitation | No exploitation evidence in the sources | Unknown (no evidence) |
| Proof of concept | No PoC was retrieved this run; not reproduced | Unknown (not retrieved); not reproduced |
| Total affected instance count | No count data was retrieved | Unknown (not estimated) |
| Researcher mitigation effectiveness | Stated as tested by the disclosure author, not verified by us | Not verified |

## Verification limits and unverified items

- G-01 (Regrade basis): Grade B was originally set (total 13/18, because the first-hand source links had not been retrieved that round). This run retrieved and verified: (1) the disclosure original (blog.dera.page; Hacker News record submitted 2026-12-10T20:13:06Z; page text retrieved 2026-12-11 00:56 UTC); (2) the GitLab MR !280416 API record and diff (retrieved 2026-12-11 approx. 00:55 UTC); (3) the ai_context_helper.rb master original text (retrieved 2026-12-11 approx. 00:58 UTC). First-hand sources are complete and the mechanism detail is verifiable, so the total moves to 14/18, regraded to Grade A. The regrade conclusion is provisional, awaiting independent review.
- G-02 (MR !280416 surface-fix dispute, recorded as stated, no determination made): the screening record records MR !280416 as "called a surface fix" at 20:18 UTC the same day. Facts from the API record and diff retrieved this run: the MR was in state opened at retrieval time, not merged; the diff changes wording and link targets only, does not remove the hidden block itself, and adds no feature flag or opt-out. The disclosure author describes the MR as a step in the right direction and followed up on the original issue asking for an instance-wide opt-out. The above are retrieved facts and the parties' stated positions; whether "surface fix" holds, this draft makes no determination, awaiting independent review.
- G-03 (Disclosure footer timestamps): the disclosure page footer lists Published 2026-12-10T00:00:00Z, which differs from the Hacker News submission time 2026-12-10T20:13:06Z; both anchors are recorded side by side; this draft's disclosure anchor is the Hacker News submission time, and the footer time is suspected to be a date placeholder, with no selection made.
- G-04 (Items not retrieved): the GitLab docs draft quoted in the disclosure (stating no tier or feature flag gate) was not retrieved in original text this run, so it rests on the disclosure's rendering; MRs !240378, !245563 and !245983 were not individually retrieved in original text this run; the GitLab engineering manager reply screenshot in the disclosure post was not downloaded, so it rests on the post's text rendering.
- G-05 (Coverage-verdict boundary): the screened surface is the registered rule list's 20 checks (count=20), by name only; the two name-adjacent checks had no field-by-field applicability mapping.

- **No live-run data**: all coverage conclusions in this report are rule-coverage-level static verification, not run live; the cover states “Documentary evidence · No live-run data”. “Not covered” means no registered check subsumes the case; it does not mean a live run found nothing.
- **Chinese edition**: this report is published in its English original edition in full; the Chinese edition is an internal case file.

## Primary source list

- Disclosure original: https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/ (page text retrieved directly this run, 2026-12-11 00:56 UTC)
- GitLab MR !280416 API record: https://gitlab.com/api/v4/projects/gitlab-org%2Fgitlab/merge_requests/280416 (retrieved directly this run, 2026-12-11 approx. 00:55 UTC)
- GitLab MR !280416 diff: https://gitlab.com/api/v4/projects/gitlab-org%2Fgitlab/merge_requests/280416/changes (retrieved directly this run)
- GitLab MR !280416 page: https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280416
- Source original: https://gitlab.com/gitlab-org/gitlab/-/raw/master/app/helpers/ai_context_helper.rb (retrieved directly this run)