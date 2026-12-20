# GitHub main source-of-truth and catalogue reconciliation

**Audit date:** 20 December 2026  
**Repository:** `spanseg-gif/AA`  
**Branch:** `main`  
**Code/data snapshot:** `f2f9e84dac8628640f89f97c1994f25220a7063a`  
**Purpose:** Correct the project record after development and research updates continued to refer to Base44 after GitHub became the sole active target.

## 1. Controlling project rule

GitHub `main` is the sole active source of truth for Aquarium Adventures application code, catalogue data, research, documentation, and release work. Base44 is not an active development target. Do not edit, sync, query, or treat Base44 work as completed GitHub work. Historical Base44 notes may be retained as provenance only.

The catalogue target is **all identifiable items within the agreed Aquarium Adventures scope**. There is no fixed stopping cap of 540. Continue intake and research across freshwater, brackish and marine organisms, plants, crustaceans, snails/molluscs, corals, anemones, and other agreed aquatic categories. Keep source-label counts, candidate-record counts, canonical taxon counts, and completed profile counts separate.

## 2. Verified GitHub data inventory

Counts below were calculated from the current `main` source files, not copied from prior progress messages.

| Data layer | Current GitHub count | What the count means |
|---|---:|---|
| `src/data/catalogue-research.ts` | 637 records | Research-candidate entries with unique record IDs; not 637 unique species or completed profiles |
| Candidate category: Fish | 614 | Candidate records tagged Fish |
| Candidate category: Snails and molluscs | 23 | Candidate records tagged Snails and molluscs |
| Distinct scientific-name strings among those 637 candidates | 284 | A string count only; includes repeated names, genus-level labels and unresolved identities, so it is not a canonical species count |
| Candidate records with references, research notes and reviewed date | 615 | These fields are present on 615 entries |
| Candidate records without those three research-trace fields | 22 | Require provenance/research-field review |
| Candidate records without an internal batch number | 12 | Require batch/source provenance reconciliation |
| `src/data/plant-catalogue.ts` | 340 records | 17 plant batches × 20 records; 340 unique IDs |
| `src/data/fish-preview.ts` | 7 records | Unpublished fish research previews |
| Completed fish profiles reported by canonical catalogue | 0 | No completed/published fish profiles |
| Completed plant profiles reported by canonical catalogue | 0 | Plant records remain research previews |

### Candidate identity and duplication

The 637 candidate IDs are unique as record IDs, but the records are not 637 unique taxa. The current file contains repeated scientific-name strings, including many genus-level entries such as `Ancistrus sp.`, `Hypostomus sp.`, and `Peckoltia sp.`. The 284 distinct scientific-name strings must not be reported as 284 confirmed species either. Canonical identity reconciliation is still required: merge true synonyms/duplicates, preserve meaningful variants, and keep unresolved trade labels unresolved.

The candidate module currently contains 614 Fish and 23 Snails/molluscs records; it has no records tagged Crustaceans. Water-type metadata is also incomplete: 42 fish candidates have no water-type assignment, and all 23 mollusc candidates currently have no water-type assignment in that module.

### Plants and snails

The plant source contains 340 unique plant records across 17 batches. These are research-preview records, not completed care profiles. The previous statement that only 40 plants were present was caused by a counting method that missed records stored through the `makePlant()` helper; that count is withdrawn.

The directory defect audit identifies only two freshwater snail/mollusc candidates currently linked for freshwater browsing: *Clithon corona* and *Faunus ater*. The other 21 are forum-listed mollusc candidates; several listed identities appear marine, but none has water-type metadata in the research module, so they must not be treated as correctly classified yet. The directory wiring/count notice was corrected; the wider snail/mollusc coverage remains incomplete.

## 3. What has actually been completed

- GitHub README and a 19 December commit establish GitHub as the sole active source of truth.
- A canonical application catalogue read model exists in `src/data/aquarium-catalog.ts`.
- The GitHub source contains 637 fish/mollusc research-candidate records and 340 plant research-preview records.
- Fish research candidates are distinguished from completed profiles and are gated from My Aquarium selection until approved.
- Plant directory rendering, dynamic plant subcategory discovery, research-preview cards, legal-review separation, and catalogue-backed plant selection were added in source.
- Snail/mollusc directory counts and empty-group explanations were added; the freshwater candidate coverage remains sparse.
- GitHub Actions build/type-check and GitHub Pages deployment both passed for the audited head commit.

These are implementation and data-population milestones. They do **not** mean the catalogue enrichment process is complete.

## 4. What remains incomplete

1. Reconcile all original source labels and historical intake batches against the actual GitHub candidate data. Do not infer GitHub completion from a note saying an item was added to Base44.
2. Reconcile duplicate scientific-name strings, synonyms, old combinations, misspellings, trade labels, morphs, hybrids, locality forms, and genus-only identities into canonical records.
3. Resolve the 12 candidate records without batch provenance and the 22 records missing research-trace fields.
4. Assign verified water types and organism groups; review the 42 fish with missing water-type metadata and all 23 mollusc candidates with missing water-type metadata.
5. Continue coverage for shrimp and other crustaceans, marine fish, corals, anemones, plants, snails and other invertebrates. The current candidate module is not the whole project catalogue.
6. Turn candidate summaries and quick lookups into evidence-backed species dossiers. A candidate with a summary, caution and source URL is not a completed profile.
7. Complete species-specific care, identification, habitat, life cycle, breeding, health, compatibility, conservation, South African legal/invasive-risk, ethical sourcing, and image-rights research as applicable.
8. Keep completed/reviewed/published profile counts separate from research candidates and release readiness.
9. Complete browser/mobile checks, including manual phone review. Automated build and deployment success do not prove the user-facing screens work correctly on-device.

## 5. Historical wording that must not control current work

The current `docs/MASTER_REGISTER.md`, `docs/ROADMAP.md`, `docs/IMPLEMENTATION_STATUS.md`, and `research/catalogue/MASTER_CATALOGUE_INTAKE_REGISTER.md` contain older wording that describes Base44 as the reference app, says work should be added to Base44, or makes a Base44 audit a dependency. That wording conflicts with the GitHub-first decision and is superseded by this audit.

Batch notes that say records were created in Base44 are historical workflow statements only. They are not proof that the same record exists in GitHub. Only a record found and checked in the GitHub `main` source counts as present in the active project.

The earlier figure of 540 must not be used as a cap or completion target. The target is all identifiable catalogue items in the agreed scope, with raw labels, candidate records, canonical taxa and completed dossiers counted separately.

## 6. Build and deployment verification

Code/data audited at commit `f2f9e84dac8628640f89f97c1994f25220a7063a`. Subsequent audit/reconciliation commits update project documentation only; no application source files changed after this code/data snapshot.

- Build and type-check workflow: completed successfully (run 591).
- GitHub Pages deployment workflow: completed successfully (run 566).
- Browser/device and manual Redmi review: still pending.

## 7. Next working sequence

1. Treat this audit and GitHub `main` as the baseline.
2. Reconcile every intake batch and source label against actual GitHub records; preserve useful research but do not count Base44-only work.
3. Establish canonical identity and duplicate decisions before increasing counts.
4. Continue enriching every eligible item in batches of approximately 20, adding the researched information to GitHub as the work is completed.
5. Maintain explicit statuses: candidate, researching, identity/conflict review, research complete, image/licensing outstanding, profile ready, published, or restricted/excluded.
6. Verify each app change with build, route/data checks, and mobile/browser testing before calling it complete.

**Completion statement:** The source-intake and candidate-population work is substantial but partial. The process of turning every catalogue item from a source link into a fully researched, reviewed information record is not complete.


## Addendum — 20 December 2026 current-source recheck

The audit snapshot above is based on code/data commit `f2f9e84dac8628640f89f97c1994f25220a7063a`. A later current-`main` inspection of `src/App.tsx` (blob `255984d82580c69700e878bfb800acb9cc10af76`) confirms the Batch 001 fish mapping is now consumed by the Fresh Water fish-directory rendering path, with searchable, expandable preliminary-research cards. Current head `998cfbce891dfcc8b4e21985fd06140e952a8e7d` passed build run `50608893074` and Pages deployment run `50608892988`. Manual mobile/desktop acceptance remains pending; the historical inventory and counts in this audit were not recalculated by this source-path check.
