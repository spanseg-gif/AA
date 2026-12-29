# Administrator photo replacement

## Purpose

The live Aquarium Adventures app now includes an administrator-only **Replace Photo** panel. It lets the administrator select a fish by common name, preview the current image and a replacement, record the new image's attribution/licence, and save the replacement against the same canonical fish ID.

## Fish selection

- The selector is generated directly from the complete canonical GitHub fish catalogue, so every existing fish listing is searchable by common name, scientific name, alias or catalogue ID.
- Freshwater moray (`gymnothorax-polyuranodon`) is intentionally excluded from the photo-assignment selector at the owner's request; its catalogue record remains intact.
- An advanced manual catalogue-ID option remains available for other fish records.
- The horseface-loach trade entry is disabled until its identity is taxonomically reconciled.

## Upload and display

- Bucket: `aa-catalogue-images` (public read; administrator-only writes)
- Accepted MIME types: JPEG, PNG, WebP, AVIF
- Maximum file size: 10 MiB
- Each upload gets a new timestamped path under the fish ID. Existing files are not overwritten.
- The override row in `public.catalogue_image_overrides` is read by the catalogue renderer. The replacement is displayed immediately after saving.
- Exact photographs require a source URL, creator/photographer credit and licence. AI-generated illustrations require a creator/tool credit and terms. Lookalikes are explicitly marked as not being the exact species.

## Replacement history and restore

The override row stores the previous image URL and storage path plus previous creator credit, source URL, licence/tool terms, image type, exact/lookalike match type and notes. **Restore previous image and metadata** swaps the previous version back into the live catalogue and marks it for GitHub sync.

## GitHub remains canonical

Supabase Storage is a staging layer for the in-app upload. The browser does not contain a GitHub credential and does not write to the repository directly.

After an upload, `sync_status` is set to `pending`. ChatGPT must complete the repository sync:
1. retrieve the staged image and metadata;
2. add the image asset to the GitHub repository;
3. update the existing fish profile on the same canonical ID;
4. commit and deploy;
5. verify the live image and deployed commit;
6. update the override row with the GitHub image URL, commit SHA/path and `sync_status='synced'`.

Until this sync is complete, the app displays the staged Supabase image override. No GitHub credential is exposed in the browser.

## Security and verification

- The bucket is public-read for catalogue images; Storage write policies are administrator-only.
- The override table is public-read and administrator-only for insert/update/delete.
- No My Aquarium tank data is stored in this image workflow.
- The code passed regression/catalogue tests, type-check, production build, GitHub Pages publication, live-site/deployed-commit checks and Chromium launch on commit `b5aa8ffcbb315f2296b94ad8707bed33f2577fe5` (workflow run `52282282732`).
- The live override table currently has zero rows. The upload/restore path has not yet been exercised with a real replacement image; do not describe that end-to-end action as fully verified until one is tested.
