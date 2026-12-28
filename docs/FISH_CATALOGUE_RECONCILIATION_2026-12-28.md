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
- Strict image assignment audit: **25 exact-taxon fish images** meet the app's automatic assignment gate (URL, original source, creator, licence, `cleared` status, user-confirmed identity, and exact returned taxon match). Two additional registry records marked `cleared` are withheld because the exact-identity confirmation gate is not met. Seven more canonical fish matches are `needs_review`. These are candidate/assignment counts, not a live-render verification.
- Batch 12 profiles remain research-incomplete, not completed care profiles or stocking approvals.
- South African legal/import/collection status remains unresolved where the species profile says it has not been verified.

## Verification state

- Source and parser repair: implemented. 830-row inventory and water-type counts have been reconciled in regression expectations.
- Latest pre-repair run failed because regression expectations still used the previous 820-row inventory and water-type counts. Runtime common-name validation has also been corrected from 820 to 830; rerun and live-app verification remain pending.
- Do not mark Batch 12 completed or begin the next research batch until all checks pass and the deployed app visibly lists the restored entries.
