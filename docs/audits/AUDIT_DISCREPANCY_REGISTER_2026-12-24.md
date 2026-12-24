# Audit discrepancy register — 24 December 2026

**Remote `main` at this follow-up:** `e9cfe4d18c207a6f72284b253ba08cd93633980e`
**Scope:** Documentation only. Linked from Master Change Register v1.20, Part S (§71).

## Search performed for Audit 02, Audit 03 and the Audit 03 verification report

Searched, with no match for those references or titles: all git history on all branches (commit messages, file names, file content); all 29 pull requests (titles, bodies, comments, reviews); issue #2 and issue/PR comments repository-wide; both local checkouts; the local Copilot session folder. The only session-file hit for "audit 02/03" is this working session's own conversation, which is not evidence of those reports. Codex sessions are held outside the repository and are not accessible from this environment.

## Evidence classes used

- **Recovered:** original text retrieved unchanged (preserved in a separate document).
- **Reconstructed:** summary written by this reconciliation from a linked document; the linked document governs.
- **Unavailable:** not found; nothing has been inferred.

## Numbered discrepancy register

| # | Discrepancy | Evidence | Required correction | File affected | Status |
|---|---|---|---|---|---|
| 1 | Audit 02 report absent | Search above | User to supply report; do not infer | Register §71.2 | Blocked |
| 2 | Audit 03 report absent | Search above | User to supply report | Register §71.2 | Blocked |
| 3 | Audit 03 verification report absent | Search above | User to supply report | Register §71.2 | Blocked |
| 4 | Codex session feedback and corrections unrecovered | No transcripts in repo or environment | User to supply transcripts or restate feedback | Register §71.1 | Blocked |
| 5 | Two audit write-ups on PR #4 (19 and 20 Dec) were not preserved in docs or indexed | PR #4 comments 7875126641 and 7880735099 | Preserve verbatim and index | `docs/audits/PR4_TRANSFORMATION_AUDIT_2026-12-19.md`; Register §71.2 | Completed & verified (text compared to source) |
| 6 | Earlier report of a "newline-only" diff for the register | `git diff --stat` shows +72/−1: the single deletion is the old final line, which lacked an end-of-file newline; 71 added lines are real content in §20 and Part S | Record explanation | Register §71.5 | Completed & verified |
| 7 | Register §71.2 dated RUN-852 "21 Dec 2026" although the document is undated | `VERIFICATION_FIX_RUN_852.md` has no date; PR #18 merged 21 Dec | Reword to "undated; PR #18 merged 21 Dec" | Register §71.2 | Completed & verified |
| 8 | Register §71.2 listed B44-18-RECOVERY status as "See document" | Document states it is a reconciliation aid, not a completeness claim; ambiguous OCR labels left for follow-up | State status explicitly | Register §71.2 | Completed & verified |
| 9 | Documents state the v1.20 register is archived "verbatim" and "never overwrite", which now conflicts with the labelled Part S addendum | `FILE_DIRECTORY.md`, `MASTER_REGISTER.md` (§ on archive), `RECONCILIATION.md` item 1 | Clarify that original text is unchanged and Part S is an addendum | those three files | Completed & verified |
| 10 | `FILE_DIRECTORY.md` does not index the audit documents | Only `BASE44_AUDIT.md` is listed | Add audit document index | `docs/FILE_DIRECTORY.md` | Completed & verified |
| 11 | `FILE_DIRECTORY.md` contained literal `\\n` text and listed files that did not exist (`SOUTH_AFRICA.md`, `MARKETPLACE_PLAN.md`, `decisions/`) | Re-fetched `docs/FILE_DIRECTORY.md` on `main`; actual directory tree and audit index checked | Rewrite directory tree and index existing audit documents | `docs/FILE_DIRECTORY.md` | Completed & verified |
| 12 | Register version cited inconsistently | Previous header 2.3; archive paragraph 2.0; reconciliation top section 2.0 and later historical notes 2.2 | Set current controlling version to 2.4 and label older notes as historical | `MASTER_REGISTER.md`, `RECONCILIATION.md` | Completed & verified |
| 13 | Historical audit counts differ because they describe different record sets and dates | PR #4: 617 candidates + 40 plants + 7 previews; 20 Dec inventory: 637 candidates + 340 plants + 7 previews; deep audit #909: 1,115 records; fresh 24 Dec source audit: 1,598 canonical organism records | Preserve dated figures separately. Fresh audit compares against the previous successful baseline: fish 1,173→1,180 (+7); shrimp 23→22 (one source-row alias merged into existing Bamboo Shrimp); snails/molluscs 49→49; other invertebrates 10→9 (one unresolved mixed crayfish source row remains research-only); plants 338→338. Total 1,593→1,598 (+5). Audit run failed only because those two documented source-row dispositions were not registered in its allowlist; no baseline was saved. Allowlist repair committed; rerun required to verify. | `docs/CATALOGUE_POPULATION_STATUS.md`; `scripts/verify-catalogue-inventory.mjs` | Implemented not yet verified |
| 14 | `README.md` did not link the recovered PR #4 audit and discrepancy register | README documentation section | Add direct links to both supporting audit documents | `README.md` | Completed & verified (links added; remote paths checked) |
| 15 | Duplicate/contradictory audit-ID check on the register | Each ID in §71.2 appears once; §20 historical counts match `BASE44_AUDIT.md` | None | Register | Completed & verified |
| 16 | Open findings in linked audits remain only partly re-verified against current `main` | 24 Dec browser audit rendered 59 catalogue images across tested routes; 242 assigned image URLs were not observed in the bounded UI traversal; 301 unique image URLs were checked (172 working, 129 host-rate-limited/unverified, 0 classified broken). Prior identity, water-type, plant-evidence, run-852/Stage-1 and preview-review findings still need item-by-item checks. | Continue targeted verification; do not equate URL response with correct species identity, rights clearance or full live rendering | Linked audit documents and catalogue image records | Not implemented |
| 17 | Deep audits #907/#909 and deployment run #990 (24 Dec) were recorded on `main` after the first snapshot and not indexed in the register | `CATALOGUE_POPULATION_STATUS.md` and `IMPLEMENTATION_STATUS.md`, sections dated 24 Dec 2026 | Index as DEEP-AUDIT-2026-12-24 with status as stated there | Register §71.2 | Completed & verified (indexing only; underlying verification still Implemented not yet verified) |

## Totals

17 identified: 11 completed and verified (5–12, 14, 15, 17), 1 implemented not yet verified (13), 1 not implemented (16), and 4 blocked (1–4). Item 13 is implemented but awaits a successful rerun; item 16 remains not implemented. The audit repair is **not complete**: items 1–4 require the missing source material, item 13 requires a successful rerun, and item 16 requires further item-by-item verification.
