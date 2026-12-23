# Base44 transfer audit

**Audit date:** 23 December 2026  
**Canonical destination:** GitHub repository `spanseg-gif/AA`  
**Source:** Read-only Base44 export in `src/data/base44-source-export.json`  
**Scope:** CatalogueEntry, FishProfile, FishGroup, CatalogueSourceBatch, import matching, source preservation and water-type placement.

## Source inventory

| Source entity | Rows |
|---|---:|
| CatalogueEntry | 655 |
| FishProfile | 114 |
| FishGroup | 29 |
| CatalogueSourceBatch | 12 |

The export contains 655 unique CatalogueEntry IDs and 114 unique FishProfile IDs. All 73 populated `linked_fish_profile_id` references point to an existing FishProfile. All 27 populated `duplicate_of_id` references point to an existing CatalogueEntry. Two FishProfiles are linked from two CatalogueEntry rows each (Panda Cory and Hoplo catfish); these need to remain one source profile each, not be counted twice.

The 655 entries include 34 repeated scientific-name groups covering 110 rows and 52 repeated display-name groups. These are review clusters, not automatic merge instructions. Some rows are exact retries; others use different common/trade names or represent varieties. Scientific-name equality alone is not sufficient to erase a recognised aquarium form or locality identity.

## Confirmed defects and safeguards

### Fixed in code

1. **Placeholder scientific identity collision.** Red Banded Snail and Red Sea Cucumber both carried `scientific_name: "unresolved"`. The importer previously indexed that placeholder as a genuine identity, allowing unrelated organisms to merge. The importer now treats known placeholder values as absent scientific identities.
2. **Corydoradinae placement mismatch.** The importer returned genus labels such as `Osteogaster`, `Hoplisoma` and `Gastrodermus`, although the current Catfish navigation exposes the combined `Corydoras` group. Recognised Corydoradinae source names now resolve to the `Corydoras` navigation group.
3. **Plant source preservation.** Newly imported plant records previously retained only a reduced PlantCatalogueRecord projection. They now also retain the complete original CatalogueEntry and linked FishProfile objects under `sourceRecord.base44SourceData`. Empty primary `source_records` arrays no longer prevent fallback to linked legacy profile sources.
4. **Build type error.** The Base44 profile-selection expression could infer `true | Row`, causing TypeScript errors at the profile-use and merge calls. The guard now returns a row or `undefined`, not a boolean.

### Open — must be resolved before declaring the transfer complete

1. **Ambiguous duplicate matching.** The importer uses last-write-wins Maps for canonical scientific names, common names and FishProfile lookups. Where several canonical records or legacy profiles share a scientific name, the selected match can depend on insertion order. This is unsafe for colour forms, trade variants and locality forms. Replace with candidate lists and an ambiguity hold; use explicit source links and reviewed identity decisions.
2. **Explicit duplicate links are not authoritative.** The importer does not directly resolve `duplicate_of_id`; it relies on scientific-name/common-name matching. Every one of the 27 explicit duplicate links should be reconciled to its named target and retained as provenance.
3. **Unknown water types.** Nineteen CatalogueEntry rows currently resolve to no water type: six plants, three snails, one other aquatic-life entry and nine shrimp. The app currently allows records with an empty `waterTypes` array into every selected water-type directory. This can show unclassified organisms in Fresh, Marine and Brackish views. These records need evidence-based classification or an unassigned review state; an empty value must not mean all water types.
4. **Source batch lineage.** The 12 CatalogueSourceBatch rows are present, but CatalogueEntry rows have no `source_batch_id` or `batch_id` field. Automatic entry-to-batch provenance cannot be reconstructed from a direct foreign key. Keep the source batch register and record the limitation; do not invent batch links.
5. **Image provenance.** None of the 655 CatalogueEntry rows contains direct image URL/creator/licence fields. Only one FishProfile row contains image metadata. Images must therefore be sourced and verified independently; the source export does not supply a complete image library.
6. **Imported plant batch number.** `toPlantRecord` assigns imported Base44 plants `batch: 18` regardless of source batch. That is not a Base44 batch reference and should be replaced with an explicit source/import provenance field before batch totals are presented.
7. **Excluded source rows merged into existing records.** New rows marked `excluded` become `legal-review`, but a matched existing record keeps its previous status. The source row is retained, but the exclusion decision/reason is not promoted into a clear review flag on the canonical record. Distinguish duplicate-only exclusions from genuine legal, conservation, size or suitability holds.
8. **Aquarium-scope review.** The source contains an `other_aquatic_life` Soldier Croaker label and unresolved invertebrate labels. They must not become public aquarium organisms without evidence of aquarium suitability. The mixed supplier OCR fragment remains source-only review.
9. **No migration regression test existed.** The normal build compiled TypeScript but did not execute the reconciliation function or assert source-accounting completeness. A dedicated import verification script is now included in the deployment build.

## Water-type snapshot

The current classification logic resolves 636 of 655 rows to one or more water types and leaves 19 unclassified. The importer currently classifies:
- 564 Freshwater only
- 12 Marine only
- 30 Freshwater + Brackish
- 9 Freshwater + Marine
- 5 Marine + Brackish
- 16 Freshwater + Marine + Brackish
- 19 Unclassified

These are importer-rule outputs, not independently verified biological classifications. The 19 unclassified rows must not be automatically displayed in every water-type directory.

## Image snapshot

The Base44 CatalogueEntry export contains no direct image metadata. Only one of 114 FishProfile rows contains image URL/source/credit/licence fields. Do not interpret the source record count as image coverage.

## Verification gate

The deployment workflow now runs `scripts/verify-base44-import.mjs`. It checks:
- exact source entity counts and unique IDs;
- every linked FishProfile, duplicate target and FishGroup reference;
- complete disposition of all 655 CatalogueEntry and 114 FishProfile rows;
- separate treatment of the two unrelated rows whose scientific name is `unresolved`;
- retention of raw source rows for imported plants.

A passing script verifies mechanical reconciliation and source preservation. It does **not** certify species identity, aquarium suitability, water-type classification, image rights, profile completeness or readiness for publication. Those remain separate evidence-based review tasks.

## Current status

- Source export preserved: **Completed**
- TypeScript build error correction: **Implemented; awaiting CI result**
- Placeholder identity collision guard: **Implemented; awaiting CI result**
- Corydoradinae navigation mapping: **Implemented; awaiting CI result**
- Raw plant source preservation: **Implemented; awaiting CI result**
- Automated source reconciliation regression check: **Added; awaiting CI result**
- Ambiguous identity matching: **Not yet resolved**
- Unknown water-type allocation: **Not yet resolved**
- Excluded-record handling: **Not yet resolved**
- Source batch lineage: **Not recoverable from current export fields**
- Image coverage and rights: **Not supplied by current Base44 export**
- Transfer sign-off: **Blocked pending open items and successful build/live verification**
