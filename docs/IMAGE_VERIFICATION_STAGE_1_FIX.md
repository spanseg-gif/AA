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
- Fixes the separate Run #853 research-image-discovery workflow failure: it successfully scanned 645 records but attached no images because 139 eligible records had no licensed observations; the job then failed when its token lacked permission to dispatch the Pages workflow. The workflow now requests the required `actions: write` permission. This fixes the dispatch permission, not the lack of licensed image observations.

## Baseline protection

Existing baseline comparison remains in place: records removed, prior image assignments removed, category record totals decreased, and detailed profiles removed cause verification failure. The existing durable `catalogue-inventory` branch remains the historical baseline; this repair does not reset it.

## Status

- Source changes: implemented on `fix/stage-1-image-verification`.
- Build/type-check: pending GitHub Actions pull-request run.
- Exhaustive live image traversal: pending deployment verification after merge.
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
