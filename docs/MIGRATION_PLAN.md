# Aquarium Adventures — Data Migration Plan

## Objective
Build the independent GitHub application without losing the existing Base44 app, user aquarium data, research candidates, supplier source material or audit history.

## Non-negotiable safeguards
- Base44 remains the reference application until the GitHub system is proven and a cutover is explicitly approved.
- No destructive cleanup, bulk publication or production cutover during initial development.
- Preserve original source files and immutable backups.
- Separate user data from public catalogue data.
- Preserve canonical IDs, aliases, source provenance and lifecycle states.
- Keep CatalogueEntry research candidates separate from FishProfile records and published profiles.
- Do not migrate secrets or unnecessary personal information into GitHub.

## Stages

### Stage 1 — Base44 audit
Complete `docs/BASE44_AUDIT.md` after Base44 access/credits are confirmed. Capture schema, counts, relationships, access rules, workflows, routes and exports.

### Stage 2 — Export and preserve
- Obtain authorised exports for each entity and source file.
- Store a dated, access-controlled backup outside the public source repository.
- Record checksums and export counts.
- Never commit private user data or raw private exports to this public GitHub repository.

### Stage 3 — Mapping
- Map Base44 entity and field names to the vendor-neutral data dictionary.
- Preserve original Base44 IDs in source-reference fields where appropriate.
- Map aliases to canonical organism IDs.
- Map publication states explicitly.
- Record every transformation and rejected/unresolved row.

### Stage 4 — Staging import
- Import to a non-production staging database.
- Run schema validation, duplicate detection and referential-integrity checks.
- Compare entity counts and lifecycle counts.
- Sample-check records, images, aliases, tank relationships and permissions.
- Reconcile all five historical catalogue batches.

### Stage 5 — Parallel validation
- Run Base44 and GitHub in parallel.
- Compare user workflows and data integrity.
- Test tenant isolation, role permissions, backup/restore and recovery.
- Keep Marketplace disabled.

### Stage 6 — Cutover decision
Cutover requires:
- User approval.
- Verified complete backup.
- Passed acceptance/security tests.
- Reconciled data counts and exceptions.
- Working account recovery.
- Documented rollback plan.
- No unresolved critical data-loss or privacy defects.

Base44 must not be retired merely because the GitHub UI is visually complete.
