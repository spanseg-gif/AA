# Automated iNaturalist image discovery

**Run date:** 2026-12-28
**Source:** iNaturalist public API; research-grade observations only.
**Photo licences requested:** CC0, CC BY, CC BY-SA.

## Results

- Catalogue research records scanned: 658
- Records eligible for this pass: 150
- New image candidates attached to the ID-keyed JSON registry: 0
- No licensed exact-taxon iNaturalist observation returned: 150
- Commons exact-name image candidates attached for human review: 0
- Commons fallback candidates accepted: 0 (no-match result inconclusive; see run-146 correction note)
- Skipped (already has image/candidate, excluded status, or unresolved/non-binomial identity): 508
- API errors: 0

No new candidates were attached in this run. Any candidate attached by a future pass must remain `needs_review`, with its original observation URL, attribution, and photo licence; no result is automatically promoted to `cleared`.

## API errors

None.

**Audit note:** The Commons fallback no-match count from this run is inconclusive because its title/licence regular expressions were over-escaped. See `INATURALIST_DISCOVERY_RUN146_CORRECTION_2026-12-28.md`. The script has been corrected and requires a fresh run.
