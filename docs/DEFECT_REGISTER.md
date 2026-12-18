# Aquarium Adventures — Defect Register

Record every defect with evidence, severity, affected route/data, owner, fix reference and retest outcome. Do not close a defect until it is retested.

| Defect ID | Finding / observed behaviour | Required investigation or fix | Status |
|---|---|---|---|
| DEF-001 | Plants category/tab appears empty. | Audit FishGroup/category mapping, profile group_slug, publication filters, query logic and actual records. Publish only reviewed records. | OPEN |
| DEF-002 | Snails category/tab appears empty. | Audit snail records, category classification, group mapping and public filters. Ensure Sea Hare and Red Sea Cucumber are not misclassified as freshwater snails. | OPEN |
| DEF-003 | Crustaceans category lacked subcategories. | Create validated subcategory hierarchy and map records without duplicates. | OPEN |
| DEF-004 | Fish directory category illustrations were drawings rather than actual photographs. | Replace with relevant rights-cleared photos and attribution/licence metadata. | OPEN |
| DEF-005 | Subcategory tiles lacked cover photographs. | Add full-tile imagery, dark left-to-right gradient and left-aligned category label. | OPEN |
| DEF-006 | Puffers page returned “Invalid URL string.” | Trace route/link construction and validate route; test direct and in-app navigation. | OPEN |
| DEF-007 | Loaches page returned “Invalid URL string.” | Trace route/link construction and validate route; test direct and in-app navigation. | OPEN |
| DEF-008 | Cichlids page returned “Invalid URL string.” | Trace route/link construction and validate route; test direct and in-app navigation. | OPEN |
| DEF-009 | Category pages appeared to contain no profiles. | Determine whether drafts are being filtered correctly, whether group slugs match, and whether reviewed/published records exist. Do not expose drafts to public users. | OPEN |
| DEF-010 | User reports that the separately requested new page was not included in the rebuild/register. | Recover exact page request, register as P-037, implement and test. | OPEN — HIGH |
| DEF-011 | Existing profile records may be incomplete and all were previously reported as drafts. | Recount all FishProfile records and classify by research/profile/publication state; do not bulk-publish. | AUDIT REQUIRED |
| DEF-012 | Previously submitted five catalogue batches may not all have been reconciled/imported. | Locate each original batch, record source and item count, reconcile aliases/duplicates and report imported/missing totals. | AUDIT REQUIRED |

## Severity guidance
- Critical: safety, privacy, data loss, unauthorised access, Marketplace exposure.
- High: core navigation, search, My Aquarium data separation, incorrect livestock advice or missing requested page.
- Medium: broken category, filter, image, content or workflow that has a workaround.
- Low: cosmetic issue with no functional impact.

## Retest record
For every defect add: date, environment, test steps, expected result, actual result, evidence/reference, regression check and final status.


| DEF-013 | Water-type pages/directories do not consistently cross-list Plants and Snails by their applicable water environment. | Implement and test many-to-many water-type ↔ organism classification; avoid duplicate canonical records. | OPEN — HIGH |
| DEF-014 | Marine catalogue scope does not explicitly provide a dedicated Coral group. | Add Coral directory and Marine classification for Soft, LPS, SPS and other validated coral groups; keep anemones separate. | OPEN — HIGH |
| DEF-015 | Catalogue “complete” status could be confused with research being finished. | Track release catalogue readiness separately from ongoing research; keep research intake open indefinitely. | OPEN — PROCESS |
