# Administrator photo upload

## Purpose
The live AA application includes an administrator-only photo uploader mounted beside the main application shell. It accepts image files selected from a phone or computer, previews them, and saves a versioned object plus an override record.

## Administrator
The browser control checks the signed-in Supabase Auth email. The database and Storage RLS policies independently enforce the same administrator email. Public visitors can read published image objects and override rows but cannot write them.

## Storage
- Bucket: `aa-catalogue-images` (public read)
- Accepted MIME types: JPEG, PNG, WebP, AVIF
- Maximum file size: 10 MiB
- Each upload receives a new path under the canonical fish ID. Previous files are not overwritten.
- Override metadata is stored in `public.catalogue_image_overrides`, keyed by `fish_id`.
- The record stores common name, current and previous image URLs/paths, creator credit, source URL, licence/tool terms, AI/photograph type, exact/lookalike classification and notes.

## Important scope boundary
This is the first upload/storage stage. It does not yet update the existing catalogue profile renderer, and it does not commit image bytes into the GitHub repository. The uploaded image is currently persisted in Supabase Storage. A later integration step must safely connect the override table to catalogue rendering and, if GitHub repository storage remains the desired canonical destination, add a server-side GitHub sync using a secret stored outside the browser. No GitHub credential may be embedded in the public app.

## Verification
The bucket, metadata table, RLS policies and admin-only write restrictions were applied to the existing AA Supabase project and checked by querying the resulting schema and policies. The application build and live browser verification remain pending for this commit.
