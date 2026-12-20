# Plant image verification Batch 59 — 20 December 2026

**Scope:** Add only species-matched plant images whose source page, attribution and reuse licence were individually checked.  
**Implementation:** `src/data/plant-catalogue.ts`  
**Counting rule:** Two existing plant records received image metadata. No new plant taxa or completed care profiles were created.

## Images cleared

1. `crepidomanes-minutum` — Miniature Filmy Fern (*Crepidomanes minutum*). Wikimedia Commons file [Crepidomanes minutum (4743439285).jpg](https://commons.wikimedia.org/wiki/File:Crepidomanes_minutum_%284743439285%29.jpg) identifies the exact species, credits David Eickhoff and records CC BY 2.0. The image depicts a Hawaiian population. It is a visual reference only; it does not establish submerged aquarium suitability.
2. `blyxa-aubertii` — Aubert’s Blyxa (*Blyxa aubertii*). Wikimedia Commons file [Blyxa aubertii 18393352.jpg](https://commons.wikimedia.org/wiki/File:Blyxa_aubertii_18393352.jpg) identifies the exact species, credits coenobita via iNaturalist and records CC BY 4.0. The photograph is from Queensland, Australia, not South Africa.

## Safeguards

- Both entries retain their existing IDs, common names, scientific names, water types, care notes, evidence and regulatory review.
- Image source URL, creator attribution, licence name and licence URL are stored separately from the display URL.
- Geographic origin is disclosed in the image note; neither image is represented as a South African specimen.
- No genus-level or visually similar substitute was used. No image was added where exact identity or licence could not be confirmed.
- The records remain research previews; adding an image does not complete a care profile or approve collection, trade, import or release.

## Result

- Plant records: 340 (unchanged).
- Records with image URLs: 96 (up from 94).
- Records still without image URLs: 244 (down from 246).
- No duplicate IDs or new taxa.
