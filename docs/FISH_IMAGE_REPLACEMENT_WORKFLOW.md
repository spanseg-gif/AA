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

## Current verification status — 28 December 2026

The earlier document described the replacement panel as implemented, but the live application did not actually expose a working file-upload control. That statement was premature and has been corrected by the implementation recorded in the current GitHub change.

The fish detail view now includes an administrator-only **Replace Photo** panel for the signed-in administrator account. It accepts JPG, PNG, WebP and AVIF files up to 20 MB, resizes to at most 1600 × 1200, converts to WebP and strips embedded metadata through canvas re-encoding. It uploads to the existing public `aa-catalogue-images` Supabase Storage bucket and upserts the existing `catalogue_image_overrides` row. Database and Storage RLS policies restrict writes to the administrator email; public read access is used only so catalogue images can display to visitors.

The panel records photographer/creator credit, source URL, licence/rights, photograph versus AI-generated type, exact versus lookalike match and notes. It preserves the prior image and its metadata and offers a restore action. A successful upload updates the shared live catalogue immediately through the override layer. GitHub canonical sync remains a separate step; the browser does not receive a GitHub token.

Backend checks on 28 December 2026 confirmed:
- Storage bucket `aa-catalogue-images` exists and is public-read, with a 10 MB stored-file limit and allowed image MIME types.
- Storage insert/update/delete policies are restricted to the administrator account.
- `catalogue_image_overrides` has RLS enabled, public read and administrator-only write policies.
- The overrides table contained zero rows at inspection time, so no previous end-to-end user upload had been completed.

**Verification still required:** run a real photo upload from the live phone/browser, confirm it appears on the selected fish profile for another visitor, restore the previous image and verify all metadata, then sync the chosen image and profile into GitHub and verify the deployed asset. Do not mark the workflow complete until these steps pass.
