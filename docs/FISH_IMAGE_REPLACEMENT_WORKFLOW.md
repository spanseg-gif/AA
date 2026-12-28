# Aquarium Adventures — fish image replacement procedure

This workflow applies only to image collection and replacement.

## Required replacement behaviour

- Replace the image on the existing canonical fish ID; never create a duplicate fish.
- Prefer an exact-species photograph. A close lookalike may be used when it is clearly identified as a different species and the user accepts it.
- Never use a photo unless its reuse rights are verified. Record the exact source page, photographer/creator and licence.
- Preserve whether the image is exact, a lookalike, an illustration or awaiting review.
- Keep a replacement history through Git commits; do not discard the previous attribution/licence record.

## Replacement record fields

Update the existing profile's `imageUrl`, `imageSourceUrl`, `imageCredit`, `imageLicense`, `imageStatus`, `imageReviewedAt` and `imageNotes`. Keep the canonical fish ID and all species/profile data unchanged.

## Verification gates

1. Confirm target fish identity and image match type.
2. Confirm original-source reuse licence and required attribution.
3. Check the image URL is reachable and returns a usable image.
4. Run regression/catalogue tests, type-check and production build.
5. Publish to GitHub Pages.
6. Confirm the deployed commit and visually verify the image in the live app/browser.

## Current app limitation

The existing Image Search panel is for discovery and preview; it does not save or replace catalogue images. ChatGPT can currently apply a replacement directly in the GitHub catalogue when the user asks, updating the same fish ID and redeploying. A self-service in-app replacement control remains unimplemented and must not be described as available until it is built and verified.
