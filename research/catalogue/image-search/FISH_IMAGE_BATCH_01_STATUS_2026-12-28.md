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
- **Horseface loach trade identity (*Acantopsis dialuzona* / “choirorhynchos”):** identity rejected pending taxonomic reconciliation. Do not allocate a possibly misidentified image.

## Replacement workflow

A better photograph replaces the existing image on the **same canonical fish ID**. It must never create a duplicate fish record.

For every replacement, update and preserve:
- image URL and original source-page URL;
- creator/photographer credit and exact licence;
- exact-species versus lookalike status and target fish ID;
- review date and concise notes explaining the replacement.

Keep the previous record in Git history. Before calling a replacement complete:
1. verify the new image's identity and reuse rights;
2. check that the image URL returns a usable image;
3. run catalogue tests, type-check and production build;
4. deploy to GitHub Pages;
5. verify the deployed commit and the image rendered in the live app/browser.

**Current app limitation:** Image Search supports discovery and preview; it does not yet provide a self-service save/replace control. Until that is implemented, ChatGPT can make replacements directly in the GitHub catalogue when asked, using the existing fish ID and the user's supplied image or source URL.

## Deployment checkpoint

- Verified commit before this checkpoint: `7a66a2605684cdab8249a113ccaefd29173fcdb1`
- GitHub Actions run: `52279280588`
- Build, regression/catalogue tests, type-check, GitHub Pages publication, live-site/deployed-commit checks and Chromium launch: **completed successfully**.
