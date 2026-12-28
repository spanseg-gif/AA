# Fish image batch 01 — progress checkpoint

**Date:** 2026-12-28  
**Scope:** Photo and image collection only. This batch covers the first 50 fish IDs in `research/catalogue/image-search/FISH_IMAGE_BACKLOG_2026-12-27.md`. Species-care research is outside this batch.

## Current image status

| Status | Count | Meaning |
|---|---:|---|
| Exact species image cleared | 3 | Exact identity and reusable licence recorded |
| Exact image candidate, needs review | 6 | Exact-title or exact-species lead; identity/rendering still requires final verification |
| Close lookalike candidate | 39 | Different species; clearly labelled as a lookalike, with source species and licence recorded |
| Permission required | 1 | Exact photo exists, but the photographer/institute retains copyright |
| Identity rejected | 1 | Fish identity is unresolved; no image is assigned |
| **Total fish accounted for** | **50** | Every fish has an image-work status |

**Image URLs assigned:** 48 of 50.  
**Duplicate image URLs in this batch:** 0.  
**Assigned image records missing source, creator credit or licence metadata:** 0.

## Outstanding items

- **Border barb (*Amatolacypris trevelyani*):** FishBase lists an exact photograph by J.A. Cambray, but its reuse note says copyright remains with the photographer/institute. Status is `permission_required`; do not use until permission is obtained.
- **Horseface loach trade identity (*Acantopsis dialuzona* / “choirorhynchos”):** identity rejected pending taxonomic reconciliation. Do not allocate a possibly misidentified image. The replacement selector disables this entry until identity is resolved.

## Replacement workflow

The administrator-only **Replace Photo** panel is now connected to catalogue rendering:
- choose a fish by common name or enter another canonical ID manually;
- preview the current and replacement image;
- enter source, creator credit, licence/tool terms and exact/lookalike status;
- save the replacement, which displays immediately in the catalogue;
- restore the previous image together with its previous attribution/licence metadata.

Each upload is staged in Supabase Storage with a unique path. The browser does not write to GitHub. GitHub remains canonical: after an upload, ChatGPT must sync the image asset and profile metadata into `spanseg-gif/AA`, deploy, verify the live image and mark the override as synced. The in-app override remains marked pending until that step is complete.

**End-to-end upload caveat:** The replacement code passed build and Chromium launch checks, but the override table currently contains zero rows. A real upload and restore have not yet been exercised with a replacement photo.

## Deployment checkpoint

- Verified commit: `b5aa8ffcbb315f2296b94ad8707bed33f2577fe5`
- GitHub Actions run: `52282282732`
- Regression/catalogue tests, type-check, production build, GitHub Pages publication, live-site/deployed-commit checks and Chromium launch: **completed successfully**.
