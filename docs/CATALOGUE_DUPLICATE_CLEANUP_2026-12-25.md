# Catalogue duplicate-content cleanup — 25 December 2026

## Scope
Canonical source: `spanseg-gif/AA`, branch `main`.

Reviewed the active catalogue data sources for fish and plants across freshwater, brackish and marine water types:
- `src/data/catalogue-research.ts` — 625 fish research-candidate records.
- `src/data/catalogue-profiles.ts` — 19 detailed fish profiles.
- `src/data/fish-preview.ts` — 7 fish preview profiles.
- `src/data/plant-catalogue.ts` — 340 freshwater/brackish plant records.
- `src/data/marine-plant-catalogue.ts` — 4 marine macroalgae records.

Water-type assignment counts found in the reviewed source:
- Fish: 625 Freshwater assignments, 5 Brackish assignments, 2 Marine assignments. Some euryhaline fish have more than one water-type assignment.
- Plants in the main plant catalogue: 340 Freshwater assignments and 5 Brackish assignments.
- Marine macroalgae: 4 Marine records.

## Changes made
- Removed 545 exact repeats where a fish candidate's summary was copied verbatim into its `researchNotes` array. All distinct research notes, caution text, references, identities and records were retained.
- Removed 298 exact repeats where a plant's summary was copied verbatim into its care `notes` array. All distinct care notes and structured care fields were retained.
- Corrected the Aspidoras raimundi breeding profile so the Eggs or young and Parental care fields state their separate evidence gaps instead of repeating the same sentence.
- No fish, plant, taxon, trade form, water-type assignment or image record was deleted.

## Verification performed
- Re-scanned fish research notes for summary/caution repeats after editing: none remain.
- Checked exact repeated sentences across detailed fish profile sections: the Aspidoras repeat was corrected.
- Checked exact repeated sentences between plant summaries and care notes and across care-note entries: none remain after cleanup.
- Checked the marine macroalgae records for exact repeated sentences: none found.
- Near-duplicate screening was also run on the candidate summaries/notes and plant summaries/notes; it returned no high-similarity pairs at the screening threshold. This is a text-similarity screen, not a substitute for expert review of factual overlap.

## Deployment status
Source cleanup is committed to `main`. Build, GitHub Pages deployment and live-site verification must be checked separately before marking the cleanup as live.
