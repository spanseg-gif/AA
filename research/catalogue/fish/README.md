# Fish catalogue — directory index

This is the research home for freshwater, brackish and marine fish. Common names are primary display labels; accepted scientific names, former combinations, synonyms and trade names support identity resolution.

## Files
- `../supplier-candidate-quick-lookup.md`: recovered supplier fish/invertebrate candidate names, quick research, trade-morph handling and unresolved source gaps.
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


## Live identification photographs — 18 December 2026

The seven current freshwater preview cards now include live-fish photographs, with image-source links and creator/licence labels:
- Guppy: Holger Krisp, CC BY 3.0 — [Commons file](https://commons.wikimedia.org/wiki/File:Guppy_Poecilia_reticulata.jpg); female example.
- Neon tetra: Holger Krisp, CC BY 3.0 — [Commons file](https://commons.wikimedia.org/wiki/File:Neonsalmler_Paracheirodon_innesi.jpg).
- Betta: Funfood, CC BY-SA 3.0 — [Commons file](https://commons.wikimedia.org/wiki/File:Bettasplendens.jpg).
- Platy: Carlosar, CC BY-SA 3.0 — [Commons file](https://commons.wikimedia.org/wiki/File:Two_Xiphophorus_maculatus_in_aquarium.jpg).
- Zebra danio: Azul, Commons marks this file as copyrighted free use — [Commons file](https://commons.wikimedia.org/wiki/File:Zebrafisch.jpg). The image depicts a long-fin/fantail breeding form, not the standard short-fin form; the UI warns users.
- Bronze cory: Andrew Keller, CC0 1.0 — [Commons file](https://commons.wikimedia.org/wiki/File:Female_Bronze_Corydoras_(Corydoras_aeneus).jpg).
- Cherry barb: Jakub Friedl, CC BY-SA 3.0 — [Commons file](https://commons.wikimedia.org/wiki/File:Puntius_titteya.JPG); female example.

Images are served from Wikimedia Commons Special:FilePath and link back to their source pages. The app should retain attribution, licence, modification status and source URL if images are downloaded/optimised locally later. A species photo is a visual aid, not definitive identification: colour morphs, sex, age, lighting and hybrids can differ substantially. Where possible, future profiles should add multiple photos showing male/female, juvenile/adult, natural/ornamental morphs and distinguishing features.