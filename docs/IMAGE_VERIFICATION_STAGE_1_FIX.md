# Stage 1 — Catalogue image verification repair

Date: 2026-12-21  
Target repository: `spanseg-gif/AA`  
Baseline run: GitHub Actions run #853 (`50865502167`)  
Repair branch: `fix/stage-1-image-verification`

## Confirmed defect in run #853

The previous Playwright check only visited three freshwater fish groups (Puffers, Loaches and Cichlids). It did not systematically traverse all water types, categories, subcategories, or organism detail entries. It also compared the browser's loaded `currentSrc` against assigned URLs as exact strings, which can miss the same image when a CDN or redirect changes the query string or URL form.

Therefore the reported `renderedCatalogueImages: 1` was not a reliable measure of overall image rendering. It was not evidence that only one catalogue image worked.

## Changes prepared on the repair branch

- Replaced the three-group smoke test with UI traversal across Freshwater, Marine and Brackish; every visible category and group; nested Catfish groups; and every compact organism entry opened into its detail view.
- Scrolls image elements into view, triggers lazy loading, waits for image completion/decode, and records image dimensions and source URLs.
- Matches loaded images to assigned image URLs by normalized origin and path, rather than exact query-string equality.
- Reports route coverage, detail entries opened, rendered image elements, matched assigned URLs, and assigned URLs not observed rendered.
- Fails verification if no assigned image is confirmed rendered after traversal, or if detail entries cannot be opened.
- Keeps rate-limited 429/503 image hosts as inconclusive/unverified rather than broken; checks sequentially, uses a descriptive User-Agent, GET range requests, and honours numeric or date-form Retry-After headers with backoff.
- Counts image assignments per record separately from unique image URLs.
- Preserves the mobile-home screenshot expected by the workflow artifact.
- Adds a 60-minute cap to the live-verification job.
- Upgrades GitHub Actions to current major releases to remove the Node.js 20 runtime deprecation warning: checkout v7, setup-node v7, upload-artifact v7, upload-pages-artifact v5 and deploy-pages v5.
- Diagnoses the separate Run #853 research-image-discovery failure: it scanned 645 records but attached no images because 139 eligible records had no licensed observations; it then failed when attempting to manually dispatch Pages without `actions: write`. Since a successful push to `main` already triggers the Pages workflow, the redundant manual dispatch and its extra permission have been removed to avoid duplicate deployments and follow least privilege.

## Baseline protection

Existing baseline comparison remains in place: records removed, prior image assignments removed, category record totals decreased, and detailed profiles removed cause verification failure. The existing durable `catalogue-inventory` branch remains the historical baseline; this repair does not reset it.

## Follow-up after first live attempt

- Deployment run `50884186982` built and published commit `fedcabc22a5211d431824bc36f1c535fc033710d` successfully.
- The first exhaustive test attempt failed before catalogue traversal because it waited for an overly specific CSS selector (`button.home-world-card.freshwater-world`). The existing run #853 screenshot shows the three water-type cards, but the failed run did not save its own screenshot or startup diagnostics.
- Follow-up branch `fix/stage1-mobile-route-detection` now waits for network idle, checks the generic `.home-world-card` collection, selects the requested water type by its visible label, and records root text/HTML and a screenshot if startup fails.
- The research-image workflow no longer performs a redundant manual Pages dispatch after pushing; a main-branch push already triggers Pages.

## Status

- First repair: merged in PR #19.
- First post-merge live attempt: build and deployment passed; exhaustive test failed at water-type launcher detection, before image traversal.
- Follow-up source changes: implemented on `fix/stage1-mobile-route-detection`.
- Follow-up build and live verification: pending.
- Image coverage: unchanged by this repair. The last known source inventory had 1,113 records, 181 image assignments and 932 records without images. This work repairs verification; it does not fabricate or add photographs.
- External-host 429 responses: still may remain inconclusive even after the improved checker. They must be reported separately from confirmed broken URLs.

## Acceptance criteria for the next deployment

1. Pull-request build and type-check pass.
2. Main deployment source commit matches the published Pages deployment.
3. The live verifier visits all three water types and every visible category/group route.
4. Detail entries are opened and lazy images are scrolled into view and decoded.
5. The report separates assigned URLs, checked URLs, confirmed working URLs, broken URLs, rate-limited/unverified URLs, rendered image elements, and assigned URLs actually observed rendered.
6. No existing record or image assignment count decreases without an explicit, documented removal.
7. Workflow actions no longer emit the Node.js 20 deprecation warning.
8. Live verification report and mobile screenshot are uploaded as run artifacts.


## Rate-limit efficiency follow-up

- The first full verifier attempt was designed to retry every 429/503 URL several times. With many URLs on one image host, that can extend the run unnecessarily and amplify the host's rate limit.
- Follow-up branch `fix/image-check-rate-limit-cooldown` changes this to one bounded GET range request per URL. On the first 429/503 from a host, that URL is recorded as unverified and the remaining URLs on the same host are skipped during a host cooldown. These are never counted as broken.
- Other hosts continue to be checked. Requests have a 12-second timeout and a small inter-request pause. Lazy-image decode waits are capped at five seconds.
- This makes the verifier faster and more respectful of external image hosts while preserving the distinction between confirmed broken and unverified.
- Build and live verification for this follow-up are pending.
