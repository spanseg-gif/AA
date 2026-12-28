# Fish image URL and live-render audit — 28 December 2026

## Scope and method

This read-only audit used only the active GitHub `spanseg-gif/AA` repository and the public Aquarium Adventures app at `https://spanseg-gif.github.io/AA/`.

The bounded `Complete fish inventory` section contains 828 unique canonical IDs. The dedicated `src/data/research-image-candidates.json` registry has 111 records matching those canonical IDs. Those records contain 109 distinct direct image URLs after duplicate URL values are collapsed.

Each of the 109 distinct URLs was opened individually in a read-only browser session, in three batches:
- Items 1–30: 30/30 visibly loaded.
- Items 31–60: 30/30 visibly loaded.
- Items 61–109: 49/49 visibly loaded.

**URL result: 109/109 visible images; 0 errors, blocked responses, or empty images.** Observed intrinsic dimensions were positive for all returned images. This is a URL reachability result only. It does not establish correct species identity, licence validity, attribution completeness, suitability, or rendered success for every catalogue entry.

## Live app inspection

Public app inspected: `https://spanseg-gif.github.io/AA/` (read-only, 28 December 2026, approximately 18:06 UTC).

Observed:
- App shell loaded.
- Home screen showed Fresh Water, Marine Water and Brackish Water entry points.
- Navigation worked through Fresh Water → Fish → Catfish → Corydoras & Aspidoras and into fish detail views; back controls returned to expected catalogue views.
- Corydoras & Aspidoras showed `50 visible · 44 assigned · 6 to confirm`.
- After the catalogue settled and was scrolled, 41/50 rows had loaded image elements with positive intrinsic dimensions. Nine rows had labelled text-only states.
- Adolfo’s cory, Bronze Cory and Sterbai’s cory photographs rendered in both catalogue/detail contexts.
- Orange Stripe Cory (CW023) showed the explicit `No reusable image found yet` state. Axelrod’s cory showed `Photo coming soon` and `Water type to confirm`.
- No broken image element, broken-image icon, or unlabeled blank image frame was observed in this inspected group. Missing-photo states were labelled.

## Counter meaning — discrepancy resolved

The apparent 44-versus-41 discrepancy was a category error, not a catalogue defect. In `src/App.tsx`, `fishDirectoryCountLabel()` calculates `assigned` as `records.length - pending`, where `pending` counts only fish with `waterTypeAssignmentPending === true`. The label `50 visible · 44 assigned · 6 to confirm` therefore means 44 fish have a water-type assignment and six still need water-type confirmation. It is not an image assignment or rendered-image count.

The independent image observation remains: 41 of the 50 rows had loaded image elements, while nine displayed labelled text-only states. No broken image element was observed in this inspected group. No image-count defect is established by the 44/41 comparison.

## Limits

- The live UI check covered one Fresh Water group only. It does not verify every freshwater category, Marine, Brackish, plants, invertebrates or chemistry views.
- The 109 URL checks cover the 111 canonical matches in the dedicated candidate registry only. The 39 canonical image-bearing records in `catalogue-research.ts` and 7 image-bearing IDs in `fish-preview.ts` were not included in this URL batch.
- The audit did not visually identify every photographed specimen or re-audit licences/credits. Provisional candidates remain provisional; URL success does not promote them to cleared.
- No catalogue data, image assignment, image status, or application code was changed by this audit.

## Status

**URL reachability for the dedicated canonical candidate registry: Completed & verified (109/109).**

**Sampled live app rendering: Completed & verified for the inspected Corydoras & Aspidoras path.**

**Catalogue-wide rendered-image verification: Not completed.**

**44 assigned / 6 to confirm counter meaning: Completed & verified; it measures water-type assignment, not image coverage.**

**Next work:** test the remaining image-bearing sources and continue the in-app audit across other fish groups and water types. Preserve the existing exact/provisional/lookalike/permission distinctions.


## Cross-source canonical image-source reconciliation — 28 December 2026

A fresh direct parse of the bounded canonical fish inventory (828 unique IDs) and the three image-bearing sources found:

- Dedicated image-candidate registry: 111 canonical IDs.
- Fish preview source: 7 canonical IDs; 2 overlap the registry, leaving 5 preview-only IDs.
- Catalogue research source: 39 canonical IDs with non-empty image URLs; 9 overlap the registry, leaving 30 research-only IDs. All 39 have source URL, creator credit and licence fields; the 39 image URLs are unique within this canonical subset. Statuses: 24 cleared and 15 needs-review.
- No preview/catalogue-research overlap.
- Unique cross-source union: **146 canonical fish IDs**. Remaining without an image URL/source record in these three sources: **682 of 828**.

This corrects the earlier 145/683 total. It does not change the separate URL reachability result (109/109 for the dedicated registry) and does not establish live rendering for the other 35 image-bearing records or catalogue-wide visual identity.


## Freshwater photo batch 01 — source-only update, 28 December 2026

Five new provisional exact-taxon candidates have been added to the dedicated registry: Assimilis barb, Jack Dempsey, Malawi eyebiter, Red shoulder peacock and Sphenozona acara. Their source file pages and licences were inspected; image candidates remain `needs_review`. The new source records increase canonical registry matches from 111 to 116 and the cross-source union from 146 to 151, reducing the no-source-record gap from 682 to 677. All five stored image URLs were switched to their direct Wikimedia original-file URLs after opening the corresponding Commons media links. The selected Jack Dempsey original is 275 × 224 px; the earlier 600 × 418 px candidate URL could not be validated and was not retained.

**Not yet verified:** direct image URL reachability for these five, app bundle inclusion, live catalogue rendering, final visual suitability, or user authorisation. Do not include them in the previous 109/109 URL-load result or in the Corydoras live-render sample.


## Freshwater photo batch 02 — source-only update, 28 December 2026

Twelve additional provisional candidates were recorded and mapped to canonical fish IDs. The direct Wikimedia original-file URLs were opened during source inspection. Canonical dedicated-registry matches now total 128 and the three-source union is 163, leaving 665 canonical fish IDs without an image URL/source record. The new twelve remain `needs_review` and are not counted as cleared, user-confirmed, or live-render verified.

**Not yet verified:** app bundle inclusion, live catalogue rendering of these twelve, or final visual suitability. The Peppered Cory, Similis Cory and Longnose Corydoras candidates are lower-resolution or lower-contrast; the Bearded cory image is a cutout with uneven edges. These caveats are preserved in the candidate records.


## Freshwater photo batch 03 — source-only update, 28 December 2026

Six additional exact-taxon candidates and one explicitly uncertain lookalike have been recorded. Canonical dedicated-registry matches now total 135; the three-source union is 170, leaving 658 canonical fish IDs without an image URL/source record. Six new candidates remain `needs_review`; the Red terror image remains `lookalike_pending_authorisation` and must retain the persistent lookalike label.

**Not yet verified:** app bundle inclusion, live catalogue rendering of these seven, or final visual suitability. The Nicaraguan cichlid is a very low-resolution 275 × 160 image. All seven source file pages, attribution and licence statements were checked; this does not establish final species identity for the Red terror lookalike.
