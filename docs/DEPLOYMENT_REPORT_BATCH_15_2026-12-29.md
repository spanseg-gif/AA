# Aquarium Adventures — Batch 15 deployment report

**Date:** 29 December 2026  
**Repository:** `spanseg-gif/AA`  
**Pull request:** [#79](https://github.com/spanseg-gif/AA/pull/79)  
**Merge/deployed commit:** `47d2d4d3e7a98631ea1deb14f4517b8353e17f12`  
**Deployment workflow:** [#52482495579](https://github.com/spanseg-gif/AA/actions/runs/52482495579)  
**Live application:** https://spanseg-gif.github.io/AA/

## Result

<badge>Completed & verified</badge>

- Regression tests: passed.
- TypeScript and production build: passed.
- GitHub Pages artifact upload and publication: passed.
- Live homepage, app bundle and exact deployed-commit checks: passed.
- Chromium app-shell launch: passed.
- Existing Brackish-to-Freshwater search regression: passed.
- Selected existing fish detail-page image rendering: passed.

## Batch 15 changes

- 14 research-incomplete profiles connected to existing canonical fish records.
- No new fish rows added.
- *Ambassis productus* merged into *Ambassis ambassis*. “Longspine Glassy” and “Ambassis productus” remain searchable aliases on one canonical Commerson’s Glassy record.
- *Giuris margaritacea* corrected to *Giuris margaritaceus* under the existing stable ID.
- Freshwater-primary placement removed from Cape moony, Southern mullet and River bream; marine adult and estuarine life-stage use are distinguished.
- The unidentified *Brachygobius* record remains genus-level and Not assessed for compatibility.

## Reconciled inventory

| Measure | Verified count |
|---|---:|
| Unique fish rows | 836 |
| Freshwater assignments | 796 |
| Brackish assignments | 105 |
| Marine assignments | 62 |
| Overlapping water-type memberships | 963 |
| Water-type-pending records | 0 |
| New catalogue rows in Batch 15 | 0 |
| New research profile records | 14 |
| Duplicate Ambassis row removed | 1 |

## Images and remaining research

- No image files were uploaded or assigned in Batch 15. No exact-identity image with verified reuse permission was cleared, so image counts remain unchanged.
- South African legal/trade status and species-specific captive-care unknowns remain open research items.
- The automated Chromium check verified the app shell and selected existing fish detail pages, but did not individually open all 14 new Batch 15 fish detail pages. Do not treat that as individual page-render verification.
- The wider catalogue research programme remains in progress.

**Final status:** Batch 15 code, inventory reconciliation, automated tests, production build and deployment are completed and verified.