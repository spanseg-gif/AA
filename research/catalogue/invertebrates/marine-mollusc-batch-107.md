# Marine mollusc research batch 107 — cone snails
**Date:** 1 January 2027

## Outcome

- **3 outstanding marine cone-snail records researched and updated** in `src/data/catalogue-research.ts`.
- Populated the 12-section profile structure for all three, but retained research-candidate status because none is appropriate for routine home-aquarium stocking on the available evidence.
- **0 new identities, 0 duplicate records, 0 images assigned.**
- Key decision: do not present these cone snails as cleanup animals or ordinary community-aquarium species. Their prey specialisation and keeper-safety concerns make them unsuitable for routine home aquarium advice.

## Species decisions

### 1. Hebrew cone — *Conus ebraeus*
SeaLifeBase reports a maximum shell length around 6.2 cm, shallow Indo-Pacific habitat on sand and rock flats and lagoon reefs, and a vermivorous diet. Reeflex reports polychaete prey, describes it as unsuitable for aquarium keeping and flags high toxicity. DORIS identifies eunicid and nereid polychaetes among its prey.

**Source disagreement:** SeaLifeBase's threat-to-humans field says "harmless", while Reeflex flags high toxicity. The Australian Museum warns that cone snails can sting people and advises immediate medical attention after a sting. The app uses a conservative warning not to handle live specimens; it does not present the SeaLifeBase field as a guarantee of safety.

### 2. Namocanus cone — *Conus namocanus*
Hardy's Internet Guide reports shell size around 40–100 mm and localities from the Red Sea to the Transkei coast of South Africa and Oman, with *Conus laevigatus* listed as a synonym. SeaLifeBase's current summary lists a narrower distribution in the Seychelles and notes non-broadcast spawning, but gives little species-specific ecology. The available sources do not establish its exact prey, captive diet, temperature range or home-aquarium survival.

The profile explicitly leaves those husbandry fields unknown rather than borrowing values from other cone snails. General cone-snail safety guidance is identified as genus-level context, not a species-specific toxicity rating.

### 3. Bilious cone — *Conus biliosus*
SeaLifeBase reports maximum shell length around 5.2 cm; shell references report about 25–64 mm. Reeflex reports 2.5–6.4 cm, shallow subtidal marine habitat, predatory feeding, high toxicity and that it is not suitable for aquarium keeping.

**Diet disagreement:** A radular study reports that *C. biliosus* feeds on eunicid and nereid polychaetes, while Reeflex suggests it may feed mainly on marine molluscs, including other cone snails. The profile records this conflict rather than claiming a single exclusive prey type.

A 1991 Journal of Molluscan Studies paper documents egg capsules and planktotrophic veliger development from a Pakistan study. This is reproductive biology, not a repeatable home-aquarium breeding protocol.

## Implementation

- Updated all three existing records and marked them with `researchUpdateBatch: 107`.
- Added complete structured profile fields for identification, origin, habitat, aquarium suitability, substrate, filtration, lighting, water parameters, temperature, feeding, tankmates, problems, community suitability and reproduction.
- All three remain research candidates; no aquarium water targets, feeding schedules or stocking recommendations were invented.
- No new identities, duplicates or images were created.
- No legal-status information was added.

## References

- SeaLifeBase — *Conus ebraeus*: https://www.sealifebase.ca/FieldGuide/FieldGuideSummary.php?c_code=392&genusname=Conus&speciesname=ebraeus
- Reeflex — *Conus ebraeus*: https://en.reeflex.net/tiere/11431_Conus_ebraeus.htm
- DORIS — *Conus ebraeus* feeding ecology: https://doris.ffessm.fr/Especes/Conus-ebraeus-Cone-hebraique-4597
- Hardy's Internet Guide — *Conus namocanus*: https://conchology.be/?family=CONIDAE+CONINAE&fullspecies=Conus+(Rhizoconus)++namocanus&shellID=682&t=263
- SeaLifeBase — *Conus namocanus*: https://sealifebase.org/summary/Conus-namocanus.html
- SeaLifeBase — *Conus biliosus*: https://www.sealifebase.org/summary/94324
- Reeflex — *Conus biliosus*: https://reeflex.net/tiere/18367_Conus_biliosus.htm
- Radular morphology of *Conus* from India (2007): https://www.mapress.com/mr/content/v27/2007f/n3p122.pdf#page=6
- Zehra & Perveen (1991), egg capsules and larval development of *Conus biliosus*: https://academic.oup.com/mollus/article-abstract/57/2/239/1026153
- Australian Museum — cone snail safety and biology: https://australian.museum/learn/animals/molluscs/cone-shells-conus/

**Batch 107 result:** 3 existing records researched · 3 structured profiles populated · 3 remain research candidates · 0 new identities · 0 duplicates · 0 images.
