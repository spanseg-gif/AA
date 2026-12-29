# Photo upload verification checkpoint — 2026-12-29

## User-confirmed image identity
The project owner confirms that all three uploaded images have been checked against the intended original fish and are exact matches:
- Freshwater Moray — `gymnothorax-polyuranodon`
- Piranha Sole — uploaded to the intended catalogue record; stored override record ID: `catathyridium-jenynsii`
- Boesemani Rainbowfish — `melanotaenia-boesemani`

## Storage verification
All three override rows and corresponding Storage objects exist in the `aa-catalogue-images` bucket. Each object is a non-empty WebP:
- Freshwater Moray: 245,232 bytes
- Piranha Sole record: 350,044 bytes
- Boesemani Rainbowfish: 209,042 bytes

The override records retain attribution `AA`, licence text `User-owned photograph — permission granted for Aquarium Adventures`, and exact-match metadata.

## Current sync status at checkpoint
All three rows were still `pending`; none had a GitHub commit SHA, GitHub image path, or synced timestamp. The earlier successful photo-sync run occurred before the Piranha Sole and Boesemani uploads were saved, and its log reported no current pending uploads after safely skipping one stale queue row. Therefore this checkpoint does not claim GitHub sync, deployment, or live rendering as complete.

## Next verification
The photo-sync workflow must process the three pending records, commit the images to the canonical GitHub inventory, deploy, and confirm live image bytes before these uploads can be marked completed and verified.


## Retry checkpoint — 2026-12-29 08:15 UTC

- Corrected canonical fish-ID extraction: the sync worker now reads backtick IDs embedded in the Markdown inventory rows.
- Corrected the photo-sync callback URL variable shadowing and deployed Edge Function version 2.
- Updated the sync worker to wait for the push-triggered deployment instead of launching a second overlapping deployment.
- Preserved the owner's exact-match confirmation in the registry status and notes; AI-generated attribution remains explicit.
- Three photo rows reset to pending after the earlier overlapping deployment caused their status callback to mark them failed. The retry will reprocess them and perform live-byte verification.


## Final focused retry — 2026-12-29

- Three owner-confirmed exact fish images remain in the GitHub registry and public image folder: Freshwater Moray, Paraná Freshwater Sole (Piranha Sole record), and Boeseman's Rainbowfish.
- Their attribution and AI-generated artwork rights text are corrected and their status is owner-confirmed exact, not pending species review.
- The browser verification now focuses on these three uploads to avoid unrelated catalogue-photo checks obscuring this task.
- The sync rows were reset to pending for one final run after the latest Pages deployment; the worker must record GitHub commit/path and verify the live bytes before completion.
