# Fish catalogue reconciliation checkpoint — 28 December 2026

## Canonical source repair

- Active source: `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md`, section `Complete fish inventory`.
- The app and regression tests now parse only that bounded section. Historical batch notes and superseded inventory snapshots elsewhere in the document are excluded.
- Canonical fish inventory after Brackish Batch 13: **830 rows, 830 unique IDs, 830 unique common names**.
- The repair restores 68 intake records that had been documented in batch notes but were absent from the active inventory: Batch 01 (10), Batches 05–11 (48), and Batch 12 (10).
- **Correction — Batch 04 allocation:** the earlier statement that six Batch 04 identities were excluded was incorrect. The freshwater Batch 04 source contains ten profile IDs, and all ten IDs are present in the active `Complete fish inventory` section. They are existing catalogue listings enriched with research profiles; no Batch 04 allocation is blocked.

## Water-type allocation

- Freshwater-assigned: **743**
- Brackish-assigned: **93**
- Marine-assigned: **58**
- Water type pending: **54**
- Assignments overlap where a species has documented occurrence in multiple water types. Pending entries are not represented as confirmed freshwater fish.
- New brackish/estuarine additions are assigned Brackish; additional Freshwater or Marine tags are retained only where the register records support them.

## Images and research

- Reserved fish photo slots: **830**.
- Reconciled image-source audit across fish preview records, catalogue research records and the image-candidate registry: **85 unique canonical fish IDs** have at least one sourced image record; **51 exact-taxon images are cleared**, **31 are exact-taxon provisional visual-review candidates**, **2 are lookalikes awaiting comparison and authorisation**, and **1 remains permission-required**. The two lookalike records are the Smallscale Archerfish comparison image and the L330 pleco comparison image; both are explicitly labelled and await individual authorisation. The provisional set includes exact-taxon observations awaiting visual review and previously sourced, attributed images now explicitly labelled `needs_review`. The app can also accept a deliberate lookalike candidate when its record includes `imageMatchType: lookalike`, the canonical `imageTargetId`, source, creator and licence; none are counted as confirmed until reviewed and authorised. **745 fish still have no sourced image candidate** in these three audited sources. Counts are unique canonical IDs and exclude non-canonical legacy IDs. These are source/assignment counts, not proof that every URL loads or renders live.
- Batch 12 profiles remain research-incomplete, not completed care profiles or stocking approvals.
- South African legal/import/collection status remains unresolved where the species profile says it has not been verified.

## Verification state

- Source and parser repair: implemented. 830-row inventory and water-type counts have been reconciled in regression expectations.
- Latest pre-repair run failed because regression expectations still used the previous 820-row inventory and water-type counts. Runtime common-name validation has also been corrected from 820 to 830; rerun and live-app verification remain pending.
- Do not mark Batch 12 completed or begin the next research batch until all checks pass and the deployed app visibly lists the restored entries.
