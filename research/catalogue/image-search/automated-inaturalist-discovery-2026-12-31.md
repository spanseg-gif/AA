# Automated aquarium image discovery

**Run date:** 2026-12-31
**Sources:** iNaturalist public API, GBIF occurrence API and Wikimedia Commons API.
**Photo licences requested:** CC0, CC BY, CC BY-SA.

## Results

- Catalogue research records scanned: 159
- Records eligible for this pass: 35
- New image candidates attached to the ID-keyed JSON registry: 21
- No licensed exact-taxon iNaturalist observation returned: 35
- GBIF taxon and occurrence API requests: 63
- Exact-species GBIF image candidates attached for human review: 21
- No qualifying GBIF image candidate: 14
- Wikimedia Commons individual name searches completed: 12
- Commons candidates attached for human review: 0
- No matching reusable Commons image found: 3
- Skipped (already has image/candidate, excluded status, or unresolved/non-binomial identity): 124
- Commons records skipped after source rate limit: 10
- API errors: 1

iNaturalist resolves the accepted species taxon first and searches licensed research-grade observations. If none is found, GBIF is checked for an accepted exact species match and licensed occurrence media before Wikimedia Commons is used as the final fallback. Commons rate limiting no longer prevents the batch from continuing through the independent GBIF source. All new candidates remain needs_review; lookalikes are labelled and existing or user-approved images are never overwritten.

## API errors

- `za-marine-turbo-coronatus`: HTTP 429 from commons.wikimedia.org; further requests to this source are paused for this run
