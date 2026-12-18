# Base44 Baseline Audit — Required Before Migration

**Status:** Not yet re-audited against the live app. This document records the historical observations from the original v1.20 register and defines the next audit. Historical counts must not be treated as current.

## Historical checkpoint from Master Change Register v1.20
- Last recorded app version: `0f2daed410a35ebd989fc32aecd8d36030b6ff33` (may be stale).
- 114 FishProfile records were reported at the 16 December 2026 audit; all were drafts and none published at that audit.
- 12 separate shrimp CatalogueEntry research candidates had been seeded.
- 29 FishGroup records had previously been reported.
- A later update reported 17 published freshwater profiles and 3 Chemistry entries; this was a different audit point and must not be merged with the 114-draft snapshot.
- Plants and Snails had been reported empty and need a route/query/data audit.
- Five user-supplied catalogue batches need reconciliation.
- Aqua Marindo parts 1, 2, 4 and 5 were available in earlier working context; part 3 was unverified.
- Seven profile photos were reported missing.
- Marketplace screen-level hiding had been checked, but backend/API protection was not fully verified.
- Twelve legacy product records were present.
- My Aquarium had previously been confirmed working by the user.
- AI-assisted search build/lint had passed, but live responses were not verified.
- Integration credits were recorded as exhausted on 17 December 2026.

## Audit access constraint
The original register says not to retry Base44 sandbox tools until the user confirms credits have renewed or been added. Do not attempt Base44 tool calls until that confirmation. This does not prevent building the independent GitHub track.

## Audit checklist

### 1. App and release state
- [ ] Record current app ID, version/build, published/preview status and date.
- [ ] Capture current page/route inventory.
- [ ] Capture current feature flags and public access settings.
- [ ] Identify existing working functionality that must be preserved.

### 2. Entity schema and data inventory
For every entity, record name, fields, relationships, permissions, row count, created/updated dates and export capability.
- [ ] FishProfile
- [ ] FishGroup
- [ ] CatalogueEntry
- [ ] CatalogueSourceBatch
- [ ] ResearchRequest
- [ ] Aquarium
- [ ] AquariumInhabitant
- [ ] AccountProfile / User / recovery and deletion entities
- [ ] Marketplace entities (private development only)
- [ ] Any additional entities discovered

Report separate counts for:
- Existing FishProfile records.
- Draft profiles.
- In-review profiles.
- Reviewed profiles.
- Published profiles.
- CatalogueEntry research candidates.
- Imported supplier rows.
- Unresolved identity candidates.
- Duplicate/alias matches.

### 3. Plants and Snails
- [ ] Inspect records and canonical identity.
- [ ] Inspect group/category mapping.
- [ ] Inspect route construction.
- [ ] Inspect public publication filters.
- [ ] Inspect query filters and empty states.
- [ ] Confirm freshwater/brackish/marine classifications per organism.
- [ ] Confirm marine molluscs are not incorrectly displayed as freshwater snails.

### 4. Fish and Crustaceans
- [ ] Verify Fish water-type hierarchy: Freshwater, Saltwater/Marine, Brackish.
- [ ] Audit Catfish and Cichlid subcategories.
- [ ] Verify Crustaceans hierarchy: Shrimp, Crayfish, Crabs, Other Crustaceans.
- [ ] Resolve Ghost/Glass and Whisker/Long-arm shrimp identification issues only with evidence.
- [ ] Review South African legal/invasive restrictions for exact species.

### 5. Five research batches and supplier documents
- [ ] Locate all five original user-supplied batches.
- [ ] Record file name, upload date, item count and source.
- [ ] Reconcile each item to FishProfile, CatalogueEntry or unresolved queue.
- [ ] Record duplicates, aliases, rejected entries and omissions.
- [ ] Verify Aqua Marindo parts 1–5; specifically recover/verify Part 3.
- [ ] Preserve original source documents and supplier wording.

### 6. My Aquarium
- [ ] Reconfirm existing working workflows with test account.
- [ ] Verify multiple tank isolation.
- [ ] Verify fish, crustacean, snail and live plant inhabitants.
- [ ] Verify dimensions, volume, water readings, additives and activity history.
- [ ] Verify user ownership and server-side access rules.
- [ ] Do not migrate until record relationships and export integrity are understood.

### 7. Marketplace security
- [ ] Confirm no public navigation, homepage entry, placeholder or search result.
- [ ] Attempt direct public route access.
- [ ] Attempt ordinary-user backend/API actions.
- [ ] Confirm seller registration/listing endpoints are denied while disabled.
- [ ] Review 12 historical legacy product records and permissions.
- [ ] Record evidence. Do not activate Marketplace.

### 8. Output and sign-off
Produce:
- Entity and field inventory.
- Record counts by lifecycle.
- Relationship map.
- Permission matrix.
- Five-batch reconciliation report.
- Missing-image list.
- Route/defect report.
- Export/backup inventory.
- Data migration mapping.
- Risks and unresolved questions.

No production migration, destructive cleanup, bulk publication or Base44 retirement without a verified backup, reconciliation report and explicit approval.
