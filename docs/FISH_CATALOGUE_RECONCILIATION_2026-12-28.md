# Fish catalogue reconciliation checkpoint — 28 December 2026

## Canonical source repair

- Active source: `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md`, section `Complete fish inventory`.
- The app and regression tests now parse only that bounded section. Historical batch notes and superseded inventory snapshots elsewhere in the document are excluded.
- Canonical fish inventory: **821 rows, 821 unique IDs, 821 unique common names**.
- The repair restores 68 intake records that had been documented in batch notes but were absent from the active inventory: Batch 01 (10), Batches 05–11 (48), and Batch 12 (10).
- **Correction — Batch 04 allocation:** the earlier statement that six Batch 04 identities were excluded was incorrect. The freshwater Batch 04 source contains ten profile IDs, and all ten IDs are present in the active `Complete fish inventory` section. They are existing catalogue listings enriched with research profiles; no Batch 04 allocation is blocked.

## Water-type allocation

- Freshwater-assigned: **738**
- Brackish-assigned: **83**
- Marine-assigned: **51**
- Water type pending: **54**
- Assignments overlap where a species has documented occurrence in multiple water types. Pending entries are not represented as confirmed freshwater fish.
- New brackish/estuarine additions are assigned Brackish; additional Freshwater or Marine tags are retained only where the register records support them.

## Images and research

- Reserved fish photo slots: **821**.
- Cleared fish image assignments: **27**; this repair does not add or claim any newly cleared image.
- Batch 12 profiles remain research-incomplete, not completed care profiles or stocking approvals.
- South African legal/import/collection status remains unresolved where the species profile says it has not been verified.

## Verification state

- Source and parser repair: implemented in this commit.
- Regression tests, type-check, production build, Pages deployment and live-app verification: **pending GitHub Actions**.
- Do not mark Batch 12 completed or begin the next research batch until all checks pass and the deployed app visibly lists the restored entries.
