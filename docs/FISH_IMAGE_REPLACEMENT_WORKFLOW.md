# Aquarium Adventures — fish image replacement workflow

This workflow applies only to fish photo/image collection and replacement. It does not include species-care research.

## In-app replacement

The administrator-only **Replace Photo** panel is implemented and connected to the catalogue renderer.

1. Select the fish by common name (first 50 image-batch entries) or use the manual catalogue-ID option.
2. Review the current image preview.
3. Choose a replacement file and preview it.
4. Record the creator/photographer, original source URL, licence/AI terms, and whether it is exact or a lookalike.
5. Save. The new image appears in the catalogue through the image-override layer.
6. Use **Restore previous image and metadata** to roll back the last replacement.

The horseface-loach trade entry is disabled until its canonical identity is reconciled.

## Provenance and history

Every replacement must preserve:
- previous image URL and storage path;
- previous creator/photographer credit and source URL;
- previous licence/tool terms;
- previous photograph/AI-generated type and exact/lookalike classification;
- previous notes.

New uploads use unique storage paths and never overwrite an earlier file. Restoring a previous image swaps the previous metadata back with it.

## GitHub canonical sync

Supabase Storage is only the in-app staging layer. GitHub `spanseg-gif/AA` remains the canonical project and catalogue source.

After an upload or restore, the override is marked `pending`. ChatGPT must sync it into GitHub by committing the image asset and updating the existing fish profile on the same canonical ID. After successful deployment and live image verification, update the override with the GitHub URL, commit SHA/path and `sync_status='synced'`. No GitHub token is placed in browser code.

## Verification gates

1. Confirm fish identity and exact-versus-lookalike match.
2. Confirm the original-source reuse licence and attribution.
3. Confirm the uploaded image URL is reachable.
4. Confirm the new image appears in the catalogue.
5. Confirm previous-image restore also restores its attribution/licence metadata.
6. Run regression/catalogue tests, type-check and production build.
7. Publish to GitHub Pages and verify the deployed commit.
8. Visually verify the image in the live app/browser.
9. Sync the asset/profile to GitHub and mark the override synced.

## Current verification status

The code and live application passed regression/catalogue tests, type-check, production build, Pages publication, live-site/deployed-commit checks and Chromium launch on commit `b5aa8ffcbb315f2296b94ad8707bed33f2577fe5` (run `52282282732`). The override table currently has zero rows, so a real photo upload and restore have not yet been exercised end-to-end.
