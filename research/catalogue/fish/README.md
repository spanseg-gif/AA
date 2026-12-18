# Fish catalogue — directory index

This is the research home for freshwater, brackish and marine fish. Common names are primary display labels; accepted scientific names, former combinations, synonyms and trade names support identity resolution.

## Files
- `freshwater-preview-research.md`: first sourced freshwater preview batch.
- `brackish-research-queue.md`: brackish fish scope and evidence gaps.
- `marine-research-queue.md`: marine fish scope and evidence gaps.
- Future reviewed individual profiles should use accepted scientific-name filenames, e.g. `poecilia-reticulata.md`.

## Rules
1. Search existing IDs, scientific names, former names and synonyms before adding a record.
2. One canonical species ID may appear in multiple environment views; do not duplicate it.
3. Verify freshwater/brackish/marine suitability separately. Record salinity and life-stage requirements.
4. Keep captive-bred strains, hybrids and trade names separate from species identity.
5. Preview records are not published advice.
6. Retain sources, review date, evidence quality, conflicts, South African legal/sourcing status and image rights.
7. Never copy species photos without recorded permission/licence.

## Current GitHub preview
Seven research-preview freshwater records are implemented: Guppy, Neon tetra, Betta, Platy, Zebra danio, Bronze cory and Cherry barb. This is a limited test sample, not a complete fish catalogue. The app labels these records as research previews.

## Application links
- Structured preview data: `src/data/fish-preview.ts`
- Shared navigation taxonomy: `src/domain/taxonomy.ts`
- Product preview data: `src/data/aquarium-products.ts`
- Research notes remain here; do not duplicate them inside React components.
