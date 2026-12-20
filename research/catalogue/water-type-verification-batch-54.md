# Water-type verification Batch 54 — 20 December 2026

## Scope
Reviewed nine existing freshwater fish research-candidate records whose water-type metadata was missing. This is a classification/provenance correction batch, not nine new taxa and not a completed husbandry dossier batch.

## Records updated
- Black ghost knifefish — *Apteronotus albifrons*
- Red-tail black shark — *Epalzeorhynchos bicolor*
- Leopard frog pleco (L134) — *Peckoltia compta*
- Flash pleco (L204) — *Panaqolus albivermis*
- Api-api betta — *Betta mulyadii*
- Phoenix rasbora — *Boraras merah*
- Leopard bushfish — *Ctenopoma acutirostre*
- Emerald dwarf danio — *Danio erythromicron*
- Peacock eel — *Macrognathus siamensis*

## Evidence and decisions
FishBase species summaries/field-guide records classify all nine taxa as freshwater. The reviewed records cover environment and, where available, native distribution and habitat:
- *Apteronotus albifrons*: FishBase reports freshwater and South American river distribution; https://www.fishbase.se/summary/apteronotus-albifrons.html
- *Epalzeorhynchos bicolor*: FishBase reports freshwater; EU commercial species page also identifies freshwater habitat; https://www.fishbase.se/summary/Epalzeorhynchos_bicolor.html ; https://fish-commercial-names.ec.europa.eu/fish-names/species/epalzeorhynchos-bicolor_en
- *Peckoltia compta*: FishBase reports freshwater, benthopelagic, Brazil; https://www.fishbase.se/summary/65613
- *Panaqolus albivermis*: FishBase reports freshwater, demersal, upper Ucayali basin, and Endangered status in its profile; https://www.fishbase.se/summary/panaqolus-albivermis.html
- *Betta mulyadii*: FishBase reports freshwater and Indonesia; https://www.fishbase.se/summary/Betta_mulyadii.html
- *Boraras merah*: FishBase reports freshwater and Borneo; https://www.fishbase.se/summary/Boraras-merah.html
- *Ctenopoma acutirostre*: FishBase reports freshwater and middle Congo basin; https://www.fishbase.org/summary/Ctenopoma-acutirostre
- *Danio erythromicron*: FishBase reports freshwater; https://www.fishbase.se/summary/Microrasbora_erythromicron.html
- *Macrognathus siamensis*: FishBase reports freshwater; its habitat description places adults in slow or standing freshwater and flooded forest; https://www.fishbase.org/summary/Macrognathus_siamensis.html

## Implementation
- Added `waterTypes: ['Freshwater']` to the nine existing candidate records.
- Added `waterTypeReviewBatch: 54` and species-specific `waterTypeReferences` for auditability.
- Extended the candidate type with optional water-type review provenance fields.
- No candidate identities, names, summaries, profile text, or existing source-batch numbers were changed.
- No new species were counted and no existing records were deleted or merged.
- This does not resolve aquarium suitability, conservation acquisition advice, or South African legal status. In particular, *Panaqolus albivermis* remains a conservation-sensitive record; its freshwater classification is not a stocking recommendation.

## Verification
Build, deployment, and live catalogue checks are tracked by the GitHub Actions run triggered by this commit. Do not mark this batch complete until those checks pass.
