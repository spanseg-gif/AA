# Base44 → GitHub reconciliation register

**Updated:** 2026-12-23  
**Canonical app and deployment target:** `spanseg-gif/AA`  
**Live app:** https://spanseg-gif.github.io/AA/

## Authority and scope

GitHub remains the sole canonical app, catalogue structure and deployment target. The Base44 export is reference/source material only. Its category and subgroup labels must not create AA navigation categories; imported records are mapped into the existing GitHub taxonomy.

Only aquarium-suitable organisms may become catalogue items. Mixed supplier bundles, uncertain group labels and records without a single defensible organism identity remain in the internal source-review queue until split or verified. Source data and provenance are retained.

## Source snapshot

| Source table | Rows |
|---|---:|
| Base44 `CatalogueEntry` | 655 |
| Base44 `FishProfile` | 114 |
| Base44 `FishGroup` | 29 |
| Base44 `CatalogueSourceBatch` | 12 |

Source-integrity verification confirms unique source IDs, 73 explicit linked FishProfile references and 27 duplicate references. It also records 34 repeated scientific-name groups and 52 repeated common-name groups for identity-aware handling.

## Reconciliation implementation and audit

- Match explicit `linked_fish_profile_id` references before scientific-name or common-name fallback.
- Do not merge records on a common-name match when scientific identities conflict.
- Merge profile fields independently so a blank field in one source does not erase useful information in the other.
- Preserve source notes, synonyms, trade names, former names, research gaps and provenance.
- Map fish and plant records into existing AA water-type and subcategory taxonomy; do not expose Base44 subgroup labels as new navigation.
- Keep recognised variety records distinct where appropriate; merge collection-level summaries into a parent only when the parent identity is clear.
- Keep source accounting separate from profile completeness.

The source-integrity test, run with an empty canonical input set, passed with:

| CatalogueEntry disposition | Count |
|---|---:|
| Add path | 565 |
| Merge within source rows | 73 |
| Source-only review | 17 |
| Unaccounted | 0 |

All 114 legacy FishProfile rows also received a disposition in that test (33 add path, 81 merge path, 0 unaccounted). **These are integrity-test counts, not the final live GitHub merge counts.** The actual canonical merge/add totals are being added to the unified catalogue inventory report.

The code exposes a per-source-row `BASE44_RECONCILIATION_AUDIT`. `accountedFor` means every source row has a disposition; `fullyResolved` remains false while any source-only review item is open.

## Source-only review queue

These 17 rows are deliberately not emitted as separate public organism records. Their original data remains in `src/data/base44-source-export.json`, and their reasons are included in the audit manifest.

| Source label | Reason held for review |
|---|---|
| Other fishes — mudskipper, bumblebee goby, glass knifefish and goby fragments | Mixed, unrelated fish labels |
| Snails — Black/Zebra Thorn Nerites, Sulawesi King Snail, Antenna and Zebra Sun Snail | Multiple snail identities in one row |
| Rainbowfish — assorted and shortbody red forms | Multiple forms/identities |
| Other fishes — halfbeaks and Cuvier's Bichir | Different organisms bundled together |
| Licorice Gouramis — Parosphromenus group | Five explicit species are crosswalked to separate research candidates; one damaged pygmy/licorice trade label remains unresolved |
| Wild Betta group | Multiple Betta species |
| Koi variety group | Crosswalked to existing `cyprinus-carpio` candidate; remains held because koi are pond fish, not ordinary long-term aquarium stock |
| Shrimp variety group | Colour forms may represent multiple species |
| Tropheus supplier variety group | Multiple forms/possible species |
| Angelfish supplier variety group | Multiple Pterophyllum species and strains |
| Discus supplier variety group | Multiple strains/possible species |
| Brushmouth Pleco | Genus-level `Ancistrus sp.` candidate added; exact species not inferred |
| Borneo Hillstream Loach / Borneo Sucker | Spotted Borneo Sucker crosswalked to `Gastromyzon punctulatus`; generic Borneo Hillstream label remains ambiguous |
| Corydoras unresolved supplier group | Not a species; must not reappear as a Corydoras catalogue item |
| Pencilfish unresolved | No single species identified |
| Hatchetfish unresolved | No single species identified |
| Sea Hare | Family-level identity only |
| Soldier Croaker | Identified as `Nibea soldado`; 60 cm standard length and aquarium suitability not established, so held from stocking advice |

Five previously unclassified water-type rows have now been given evidence-based freshwater mapping (four known freshwater plant genera and Tarebia). The latest automated water-type review is pending; ambiguous snail, shrimp and broad Macrobrachium labels remain unclassified rather than guessed.

## Existing research and image work

The merged research-reuse audit is `docs/RESEARCH_REUSE_AUDIT_2026-12-23.md`. It records 340 plant source records, 220 without an image URL, 336 with regulatory review pending, and 61 flagged for pond/wetland/marginal/emergent/paludarium wording. Those 61 are screening flags, not automatic exclusions; each needs an aquarium-suitability decision.

The earlier successful inventory baseline (commit `3eac7cb1034912cbaff54e440eb5d78b80811c79`) covered 1,115 repository-source organism records and 181 image assignments. That run found 934 records without images. Its image check confirmed 57 URLs working and skipped 124 after a Wikimedia rate-limit response; skipped does not mean broken. It also did not observe 138 assigned URLs rendering in the sampled routes.

Manual review of that run's rendered observations found no repeated non-brand image URL on the same recorded route after the earlier duplicate-image fix. The verifier now explicitly counts repeated rendered image elements per route. The Base44 export itself contains no direct image metadata, so image discovery and licence/identity review remain separate from source reconciliation.

## Build and deployment checkpoint

| Check | Status |
|---|---|
| Base44 source-integrity verifier | Completed successfully |
| Importer taxonomy and provenance changes | Implemented |
| Unified inventory using the app's actual `AQUARIUM_CATALOG` | Implemented; latest verification pending |
| Per-page duplicate rendered-image detection | Implemented; latest verification pending |
| Desktop My Aquarium screenshot capture fix | Implemented; latest verification pending |
| Plant aquarium-scope flag report | Implemented; latest verification pending |
| Latest code commit at this snapshot | `a1d62f41a85b5bbfbab5c41abc3f8905a794eef9` |
| Latest workflow at this snapshot | Run `51334842061` — pending |
| Previous run `51332663134` | Build and deploy succeeded; live verification still running at last check |

Do not mark reconciliation complete or remove any source export/batch material until the latest unified inventory, live rendering, image verification and per-entry audit pass with zero unaccounted rows.

## Source-group identity recovery — 23 December 2026

The original Part 5/5, Part 3/5 and Part 4/5 supplier OCR was re-read. Seven new research candidates were added to `src/data/catalogue-research.ts`:

- `parosphromenus-filamentosus`
- `parosphromenus-gunawani`
- `parosphromenus-linkei`
- `parosphromenus-ornaticauda`
- `parosphromenus-parvulus`
- `gastromyzon-punctulatus`
- `ancistrus-sp` (genus-level only)

Existing `cyprinus-carpio` is now explicitly crosswalked to the koi variety source row. No species was invented for the shortbody red rainbowfish, generic pencilfish, generic hatchetfish, mixed Nerite/Sulawesi snail group, Sea Hare or remaining damaged supplier fragments.

The Soldier Croaker common name is taxonomically identifiable as `Nibea soldado`; FishBase reports marine, brackish and freshwater occurrence, shallow coastal/estuarine and lower-river habitat, feeding on small fish and invertebrates, and maximum 60 cm standard length. This is not enough to establish suitable home-aquarium husbandry, so it remains held from stocking advice.

All seven new research records have no image assigned. No generated or generic images were substituted. The candidates remain research-only and are not compatibility or stocking-advice records.
