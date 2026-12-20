# iNaturalist image-search integration — batch 01

**Date:** 21 December 2026  
**Repository:** `spanseg-gif/AA` · `main`  
**Purpose:** Add a secure, repeatable image-discovery path for organism catalogue work.

## Implemented

- Added `src/components/ImageSearchPanel.tsx` and connected it to the existing AI Search page.
- Added the authenticated `aquarium_image_search` task to the existing Supabase Edge Function `aa-ai`.
- Supabase function version 2 is ACTIVE and retains `verify_jwt: true`; the function continues to reject anonymous/public-role requests.
- The search resolves an exact iNaturalist taxon name before searching observations. If there is no exact match, it returns taxon suggestions without returning photos for an uncertain taxon.
- Photo candidates are limited to research-grade observations and these photo licences: CC0, CC BY and CC BY-SA. Non-commercial and no-derivatives licences are excluded from this initial workflow.
- Each candidate carries its observation URL, image URL, photographer attribution, licence label/link, observation date and matched taxon.
- Candidates are displayed as review-only. No image is automatically copied into or assigned to the public catalogue.
- iNaturalist public API use does not require the user's iNaturalist password or an iNaturalist OAuth connection. The AA feature still requires an authenticated Aquarium Adventures account because it calls the protected AI Edge Function.

## Verification and limitations

- The backend deployment returned ACTIVE, version 2, with JWT verification enabled.
- GitHub Actions run 783 is the build/deployment verification for commit `a650e922ecce06bb51a202586c467cd00f4ec27f`; final workflow result is pending at the time of this record.
- Live authenticated browser testing is still required. A user must sign in to Aquarium Adventures (not merely iNaturalist) before the image-search panel can call the protected function.
- iNaturalist community observations are candidate discovery evidence, not a guarantee of species identity or image suitability. Each candidate still needs visual identity review and licence/attribution checks against the original observation.
- No catalogue image counts are changed by this integration batch. The known plant image backlog remains a separate follow-up and must not be counted as resolved.

## Next steps

1. Confirm GitHub build, deployment and live verification for the latest commit.
2. Sign in to Aquarium Adventures and test exact common-name and scientific-name searches.
3. Review the returned candidate photographs individually; assign only cleared images with full metadata.
4. Continue the plant and snail image backlog in small verified batches, recording cleared, held and no-match outcomes separately.
