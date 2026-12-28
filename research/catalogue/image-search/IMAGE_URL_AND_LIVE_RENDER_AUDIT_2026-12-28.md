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
- The 109 URL checks cover the 111 canonical matches in the dedicated candidate registry only. The other image-bearing records previously found in `src/data/fish-preview.ts` and `src/data/catalogue-research.ts` were not included in this URL batch.
- The audit did not visually identify every photographed specimen or re-audit licences/credits. Provisional candidates remain provisional; URL success does not promote them to cleared.
- No catalogue data, image assignment, image status, or application code was changed by this audit.

## Status

**URL reachability for the dedicated canonical candidate registry: Completed & verified (109/109).**

**Sampled live app rendering: Completed & verified for the inspected Corydoras & Aspidoras path.**

**Catalogue-wide rendered-image verification: Not completed.**

**44 assigned / 6 to confirm counter meaning: Completed & verified; it measures water-type assignment, not image coverage.**

**Next work:** test the remaining image-bearing sources and continue the in-app audit across other fish groups and water types. Preserve the existing exact/provisional/lookalike/permission distinctions.
