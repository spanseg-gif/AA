# Aquarium Adventures — Existing Research Reuse Audit

**Audit date:** 23 December 2026  
**Repository:** `spanseg-gif/AA`  
**Base commit reviewed:** `fa1ca5af4053f23b12145ea6d36d6c7a796bc6c7`  
**Purpose:** Reuse research already collected in GitHub before commissioning or repeating external research. This is an internal audit, not a claim that profiles are complete or published.

## Executive result

The existing research must be reused. Do not restart the catalogue from zero and do not make the Base44 importer the main workstream.

The current plant source file contains **340 plant records across 17 batches**:
- Batches 1–2: 40 individually written records.
- Batches 3–17: 300 records generated through the `makePlant` helper.
- Of the 300 generated records, **200 (batches 3–12)** contain item-specific research text and/or evidence beyond the generic research placeholder.
- **100 records (batches 13–17)** currently have generic research-preview summaries and Kew POWO starting-point links only. These are candidate identities, not completed husbandry research.
- **220/340** plant records currently have no image URL in the plant source record.
- **284/340** have a South African regulatory field containing a pending / verify / hold instruction.
- **56/340** contain pond, wetland, marginal, emergent or paludarium wording in summary, placement or growth-form fields. This is a screening flag only; each record needs a species-specific aquarium-suitability decision.

The 340 count is confirmed by the source structure: 40 literal records in batches 1–2 plus 300 `makePlant(...)` records in batches 3–17 (20 per batch).

## Existing research assets to preserve and reuse

| Existing asset | What it contains | How it will be used |
|---|---|---|
| `src/data/plant-catalogue.ts` | 340 plant records, IDs, names, aliases, growth/care fields, evidence references, image metadata and regulatory notes | Primary existing plant research dataset; reconcile by stable ID and improve in place |
| `docs/CATALOGUE_POPULATION_REGISTER.md` | Plant batches 1–7, record lists, research and image progress | Historical batch evidence; update only after rechecking current code |
| `docs/CATALOGUE_POPULATION_STATUS.md` | Earlier population counts and image coverage checkpoints | Historical status; some dates/counts are stale and must not be repeated as current without recounting |
| `docs/AQUATIC_PLANTS_SA_TRADE_CATEGORIES_RESEARCH.md` | Aquatic Plants SA trade names, growth forms, cultivation states and taxonomy cautions | Match candidate names and aliases; retailer categories do not replace AA taxonomy |
| `docs/GLENBOGAL_AQUATIC_PLANT_LIST_RESEARCH.md` | Submerged/marginal/pond distinctions and candidate overlaps | Cross-reference existing records; do not import pond-only plants into aquarium scope |
| `docs/LIVE_PLANTS_BEGINNER_GUIDE_RESEARCH.md` | Beginner-care topics and Anubias / Staurogyne notes | Reuse as a topic checklist and secondary evidence only |
| `docs/SA_AQUATIC_PLANT_BIOSECURITY_GUIDE_RESEARCH.md` | South African plant biosecurity research | Retain legal/biosecurity holds and verify against current official instruments |
| `src/data/catalogue-research.ts` | Existing fish, mollusc and crustacean candidate research notes, references and image candidates | Reuse existing research notes and stable IDs; candidates remain distinct from complete profiles |
| `src/data/catalogue-profiles.ts` | Existing individually researched detailed profile drafts | Reuse profile content and identify missing fields; do not duplicate profiles |
| `research/catalogue/fish/verified-fishprofile-inventory-batch-01.md` through `-06.md` | Full 114-row legacy inventory and prior match/merge/hold decisions | Preserve all source labels and decisions; use as a reconciliation checklist, not as 114 completed dossiers |
| `research/catalogue/MASTER_CATALOGUE_INTAKE_REGISTER.md` | Supplier-derived candidates, aliases, taxonomic uncertainties and source provenance | Preserve as discovery/intake layer; reconcile to canonical organism records |

## Plant data quality findings

### Research that should be reused

- The first 40 plant records have individually authored summaries and structured care fields.
- Batches 3–12 contain 200 generated records with individualised species descriptions, source references and/or species-specific notes. They still need a field-by-field evidence check before being treated as complete.
- Existing image attribution and licence metadata must be retained. An image URL alone is not clearance.
- Existing South African regulatory notes and precautionary holds must be retained until checked against current official sources.

### Work still required

1. **Batches 1–12:** reuse the stored information; audit each record for aquarium suitability, accepted name/synonyms, growth form, permanent submersion evidence, light, CO2, temperature, water chemistry, adult size, planting, propagation, source quality, image rights and South African legal status. Research only missing or conflicting fields.
2. **Batches 13–17:** retain the 100 names as intake candidates, but replace generic summaries and generic Kew-only taxonomic starting points with species-specific evidence before profile completion.
3. **Images:** investigate the 220 records without image URLs. Reuse previously verified images where the source and licence remain valid; search only for genuinely missing images.
4. **Scope:** do not automatically publish pond, wetland, marginal, emergent, paludarium or terrestrial plants. Include only plants with evidence that they can genuinely be kept in an aquarium. Exclude unsuitable entries from the public aquarium catalogue while retaining their audit/provenance records.
5. **Profiles:** plant records currently have preview-level care fields. No completed plant profiles are reported by the existing population status. Do not label previews as completed profiles.

## Other catalogue research

- The current `src/data/catalogue-research.ts` contains 628 candidate ID declarations in the source file. This is a source-code scan, not a verified count of distinct accepted taxa.
- The existing detailed-profile map in `src/data/catalogue-profiles.ts` must be reconciled by stable ID with those candidates. The map and candidate attachment count are not interchangeable.
- The 114 legacy profile inventory is already preserved in six batch files. Its previous decisions include new candidates, reused/enriched records, variant aliases and identity/review holds. Re-open the original row-level notes before repeating any research.
- Previous supplier and specialist research is a discovery and evidence source, not automatic proof of aquarium suitability, taxonomic identity, legality or profile completion.

## Reconciliation workflow — now controlling

For every existing research record:

1. Preserve its stable ID and source provenance.
2. Match it to the existing GitHub canonical record before creating anything new.
3. Reuse all supported existing research and citations.
4. Mark each field as supported, conflicting, missing or not applicable.
5. Research only missing or conflicting fields, prioritising authoritative taxonomy, species-specific aquarium husbandry, conservation and South African official legal sources.
6. Verify aquarium-only suitability. Exclude out-of-scope organisms from public catalogue content without losing the audit trail.
7. Verify the image's organism identity, source, creator, licence and reuse terms independently.
8. Update the canonical profile and its status register; do not leave completed research stranded in a batch note.
9. Run type-check/build, catalogue count reconciliation, duplicate checks, image checks and live visual verification before marking a deployment complete.

## First execution order

1. **Plants 1–12:** audit and reuse the existing 240 records first; do not repeat their research wholesale.
2. **Plants 13–17:** resolve the 100 generic candidate records in manageable batches, retaining only aquarium-suitable plants.
3. **Fish and invertebrates:** use the existing 114-row legacy inventory and candidate research files to map prior findings into canonical profiles before fresh research.
4. **Image verification:** work from the current image inventory and resolve missing/broken/duplicate/mismatched images without replacing valid verified assets.

## Status

- Existing research inventory inspected: **Completed for this audit**.
- Reuse rules and priority order recorded: **Completed for this audit**.
- Individual plant profile enrichment: **Not yet implemented**.
- Fish/invertebrate profile migration from historical research: **Not yet implemented**.
- New external research: **Not started by this audit**.
- Build, deployment and live verification: **Not run by this audit**.

This document is an execution checkpoint. It does not mark any organism profile complete and does not change public catalogue content.
