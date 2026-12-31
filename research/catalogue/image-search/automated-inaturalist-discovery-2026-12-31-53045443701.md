# Automated aquarium image discovery

**Run date:** 2026-12-31
**Sources:** iNaturalist public API, GBIF occurrence API and Wikimedia Commons API.
**Photo licences requested:** CC0, CC BY, CC BY-SA.

## Results

- Catalogue research records scanned: 106
- Records eligible for this pass: 11
- New image candidates attached to the ID-keyed JSON registry: 2
- No licensed exact-taxon iNaturalist observation returned: 11
- GBIF taxon and occurrence API requests: 21
- Exact-species GBIF image candidates attached for human review: 0
- No qualifying GBIF image candidate: 11
- Wikimedia Commons individual name searches completed: 17
- Commons candidates attached for human review: 2
- No matching reusable Commons image found: 3
- Skipped (already has image/candidate, excluded status, or unresolved/non-binomial identity): 95
- Commons records skipped after source rate limit: 5
- API errors: 1

iNaturalist resolves the accepted species taxon first and searches licensed research-grade observations. If none is found, GBIF is checked for an accepted exact species match and licensed occurrence media before Wikimedia Commons is used as the final fallback. Commons rate limiting no longer prevents the batch from continuing through the independent GBIF source. All new candidates remain needs_review; lookalikes are labelled and existing or user-approved images are never overwritten.

## API errors

- `caridina-caerulea`: HTTP 429 from commons.wikimedia.org; further requests to this source are paused for this run
