# Recovered audit text — PR #4 (19–20 December 2026)

**Evidence class:** Recovered verbatim. The two blockquotes below are the unedited bodies of two comments by `spanseg-gif` on pull request [#4](https://github.com/spanseg-gif/AA/pull/4) (`feat/structured-profile-foundation`, draft/open at recovery on 24 December 2026). Only the blockquote markers were added. Nothing has been summarised, corrected or re-verified.

**Not recovered / not claimed:** These are not "Audit 02" or "Audit 03". No document links them to those names. Counts are as stated at the time and have not been re-checked against current `main`.

## Comment 1 — posted 2026-12-19T21:36:14Z (comment 7875126641)

> Final transformation audit (2026-12-19): all 33 sequential batches have in-app research/profile integration recorded, including 20-item batches and the final 12-item batch. The app's canonical data modules now contain 617 research-candidate records, 40 aquatic plant records and 7 existing fish preview records (664 total); all 664 IDs are present in the master inventory, and none are missing from it. All 617 candidate IDs and all 7 fish preview IDs have `RESEARCHED_ORGANISM_NOTES` mappings. All 40 plant records have `researchSummary` and `researchReferences`; the profile builder maps their care fields into the structured in-app plant profile. A final source-code audit also recovered 12 records that existed in `catalogue-research.ts` but were absent from the old master inventory; these are now listed in the reconciliation addendum and included in the 664 total. Batch 001's existing ledger remains honest: 20 in-app research summaries are attached, but full care/breeding/legal/image/review gates are not complete and public stocking advice remains on hold. The latest GitHub Actions `Build and type-check` run passed on head `3acfcefb0cf3cfbe36557fd6bec3d910458fdf9d`. PR #4 remains draft/open and unmerged.

## Comment 2 — posted 2026-12-20T04:50:38Z (comment 7880735099)

> Follow-up integration and verification (20 December 2026):
>
> - Added `src/data/build-plant-profile.ts` and wired `src/App.tsx` so selecting any aquatic plant entry resolves to the shared structured profile detail view. The profile maps the plant catalogue's own care, growth form, placement, lighting, CO2, propagation, summary, research references and South African regulatory review into in-app fields; unknown plant-specific water/nutrient/legal details remain explicitly unresolved.
> - This closes the route gap where plant cards could be present in the directory but the profile action could fail to resolve through the animal catalogue.
> - Audited the canonical data: 617 research-candidate IDs, 40 plant IDs and 7 fish preview IDs (664 total). All 617 candidates have research-note mappings; all 40 plant entries have in-catalogue research summaries and references; all 7 fish preview IDs are represented in the notes data. All 664 inventory IDs are present in the master index.
> - Batches 002–030 each have a 20-entry research dossier and 20 matching in-app note mappings. Batch 031 and batches 032–033 include plant records, which use the dedicated plant catalogue/profile mapping rather than the animal-note dictionary. Batch 001 remains a separate 20-entry research ledger.
> - GitHub Actions `Build and type-check` passed on commit `a320c54957e69971397d8b14e6624d0e4dfec48a`.
>
> These are research-in-progress profiles, not reviewed or published care recommendations. Remaining work is field-level research, taxonomy/source conflict resolution, legal and image-rights review, and further UI/data tests. PR remains draft/open and unmerged.

Source: https://github.com/spanseg-gif/AA/pull/4#issuecomment-7875126641 and https://github.com/spanseg-gif/AA/pull/4#issuecomment-7880735099
