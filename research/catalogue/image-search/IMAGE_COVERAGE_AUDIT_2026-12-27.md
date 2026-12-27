# Aquarium Adventures — image coverage baseline audit

**Date:** 27 December 2026  
**Source of truth:** GitHub `spanseg-gif/AA`, branch `main`  
**Purpose:** Establish a GitHub-only image coverage baseline before expanding image discovery. This is a source-data audit, not a live-render or copyright-clearance certificate.

## Baseline: catalogue research candidates

The `CATALOGUE_RESEARCH_CANDIDATES_BASE` array in `src/data/catalogue-research.ts` contains **762 source entries**.

- **61** entries have a direct `imageUrl` in the catalogue source.
- **701** entries have no direct `imageUrl` in that source.
- One source entry did not expose a stable `id` in this audit and needs data-integrity review.
- Direct image-status values across the identified entries:
  - `cleared`: 27
  - `needs_review`: 32
  - `no_match_found`: 24
  - `rejected_identity`: 1
  - `permission_required`: 1
  - no explicit image status: 676

The `src/data/research-image-candidates.json` registry contains **157 ID-keyed image candidates**. All 156 have image URLs and recorded licence labels:

- `cleared`: 155
- `needs_review`: 2
- CC0: 28
- CC BY: 116
- CC BY-SA: 12

Only **31** of those 157 IDs match entries in the current `CATALOGUE_RESEARCH_CANDIDATES_BASE` array. Those 30 IDs have no direct image URL in the base source, and all 31 registry records are labelled `cleared`. Therefore, the current merged module has **92 image URLs assigned** (61 direct + 31 matching registry candidates) and **670 source entries without an assigned image URL**. The other 126 registry IDs do not match this source array; their app usage must be traced before they are counted as visible catalogue coverage.

> The word `cleared` above reports the repository's current status field. This audit has not independently rechecked every photograph, licence page, URL response, or rendered image. A stored URL is not proof that the correct species is shown or that the image renders.

## Individually reviewed Atlas-discovered image added

- Dwarf rasbora — `boraras-maculatus`: added to the GitHub image registry from an individual Aquarist Atlas species-page discovery. The exact Wikimedia Commons original was checked separately; creator Atulbhats and CC BY-SA 4.0 licence verified; 960 px thumb assigned. No Atlas-hosted copyrighted photo was copied. This is one additional matched catalogue image.

## Corydoras additions — kept separate to avoid double counting

`src/data/corydoras-research-additions.ts` contains nine additions. Eight have image URLs and are currently marked `needs_review`; one has `no_match_found`. Four IDs overlap records in the main catalogue array. Do not add these eight assignments to the overall total until the duplicate-ID/display path is reconciled.

## What this audit does not prove

- It does not cover every catalogue family or every item visible in every app route.
- It does not confirm live image loading, CDN responses, lazy-loaded images, or mobile rendering.
- It does not confirm that every image depicts the exact species, sex, morph, or trade form.
- It does not independently validate creator, licence version, attribution wording, share-alike obligations, or permission.
- It does not treat an image visible on a retailer, hobbyist site, Wikipedia page, or Aquarist Atlas page as automatically reusable.

## Source policy additions

- Wikimedia Commons and iNaturalist remain useful discovery/reuse sources, but each original file's species identity, creator, exact licence and conditions must be checked.
- Aquarist Atlas may be used to discover exact-taxon photo candidates and their photographer credits. Its permission to display a photograph is not permission for AA to reuse it. Only use an individual image with an explicit compatible licence or written permission from the rights holder. Do not scrape or bulk-copy the Atlas, reproduce its prose, or mirror its compiled selection.
- Search-engine thumbnails and AI summaries are discovery leads only, never image rights evidence.
- Prefer a verified, species-matched image. If no reusable exact-species image can be established, retain an honest internal `no_match_found` status rather than using a misleading lookalike.

## Next work

1. Reconcile the 126 registry IDs that do not match the current source array and trace their actual app data paths.
2. Review existing assigned URLs in batches: species identity, original source, creator, licence, URL health and rendered image.
3. Fill missing images in batches of ten suitable catalogue records, starting with priority fish, then molluscs/invertebrates, plants and remaining groups.
4. Keep image discovery, identity review, rights clearance and live rendering as separate statuses.
5. Update the inventory after each batch and preserve before/after counts. Do not claim complete coverage until every catalogue item is either displaying an approved image or is explicitly documented as having no suitable reusable image found.
