# iNaturalist discovery run 146 — audit correction

**Date:** 28 December 2026  
**Workflow:** Research image discovery #146  
**Run commit:** `4beab40658e1a362ab8fcfda94a09182c38f2e95`

## Verified run output

- Catalogue research records scanned: 658.
- Eligible records: 150.
- iNaturalist exact-taxon licensed observations returned: 0 for those 150 eligible records.
- New candidate records attached: 0.
- Workflow API errors: 0.
- Records skipped as already covered, excluded, or unresolved/non-binomial: 508.

## Important limitation found after the run

The Commons fallback result from run 146 is **inconclusive**, not a verified 150-species no-match result. The discovery script contained over-escaped regular expressions in its Commons title-exclusion filter, licence filter and whitespace normaliser. In particular, the licence expression could reject valid CC0 / CC BY / CC BY-SA / Public-domain strings. The workflow therefore reported zero Commons candidates, but that zero must not be interpreted as evidence that no reusable Commons files exist.

The regex defects have been corrected in `scripts/discover-research-images.mjs`. The script now omits two undefined report fields that were not computed by this workflow and uses conditional wording for candidate licensing status. A fresh discovery run is required to verify the corrected Commons search results. Any candidates returned must remain `needs_review` pending image/specimen comparison; none may be promoted automatically to cleared.

**Status:** Run 146 execution completed successfully, but its Commons no-match result is **not verified**. Corrected discovery rerun: pending.
