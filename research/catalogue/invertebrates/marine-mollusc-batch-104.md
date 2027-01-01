# Marine mollusc research batch 104 — reef and sand-bed snails — 1 January 2027

## Outcome

- **15 existing marine gastropod records reviewed and updated** in the AA research catalogue.
- **9 records upgraded with populated care profiles:** Mexican Turbo (*Turbo fluctuosus*), Chestnut Turbo (*T. castanea*), Brown Pacific Turban (*T. bruneus*), East African Cerith (*Cerithium caeruleum*), Common Nassarius (*Nassarius vibex*), Florida Fighting Conch (*Strombus alatus*), Polished Nerite (*Nerita polita*), Maculated Top Shell (*Trochus maculatus*) and Funiculate Nerite (*Nerita funiculata*).
- **6 records received species-level identity, habitat, feeding and evidence-limit updates** but remain research candidates: West Indian star-shell (*Lithopoma tectum*), Windowed Turban (*Tectus fenestratus*), Banded Trochus (*Trochus histrio*), Lettered Cerith (*Cerithium litteratum*), Duckbill Limpet (*Scutus unguis*) and Tongan Nassarius (*Nassarius distortus*).
- **0 new identities and 0 duplicate records.**
- **0 images assigned**; this batch focused on husbandry and taxonomic correction, not visual verification.

## Species decisions

### 1. Mexican Turbo — *Turbo fluctuosus*
A large Eastern Pacific grazer reaching about 8.5 cm. Mostly nocturnal; consumes green/brown algae and diatoms. If food becomes inadequate, it can weaken and repeatedly fall from rock or glass. Supplement with nori or vegetable-based algae food when natural growth is insufficient. Large animals can dislodge loose frags. Published water values are trade guidance, not experimental limits. Full care profile applied.

### 2. West Indian star-shell — *Lithopoma tectum*
**Taxonomic correction applied:** ITIS recognises *Lithopoma tectum* as the valid name and *Astraea tecta* as a synonym. The existing canonical record ID was retained; the former name remains searchable. Natural-history sources report a typical shell around 4 cm and a maximum near 6 cm, with Caribbean reef and seagrass habitat. Aquarium sources describe algae/diatom grazing and difficulty righting after overturning. The retailer's small-tank figure is not adopted as a universal adult minimum. Research candidate retained.

### 3. Windowed Turban — *Tectus fenestratus*
The 53-day comparative aquarium study reported only 2 survivors among 20 tested *T. fenestratus*. Experimental water quality was unstable in parts of the study, so this is a serious warning about observed captive performance, not proof that failure is inevitable in every aquarium. The positive *Turbo bruneus* result is not transferred to this species. No routine stocking recommendation or full care profile is made.

### 4. Banded Trochus — *Trochus histrio*
BISMaL records intertidal occurrence in Japan. The source material reviewed does not provide species-specific aquarium survival, diet, water targets or breeding. Generic Trochus husbandry is not treated as proof of this species' suitability. Research candidate retained.

### 5. Chestnut Turbo — *Turbo castanea*
A smaller turbo, around 5 cm, that grazes film and hair algae on rock and glass. Multiple aquarium sources describe it as less likely than larger Turbo species to disturb aquascaping. Trade references give SG 1.023–1.025, pH 8.1–8.4, dKH 8–12 and 22–26°C; these are not controlled tolerance limits. Full care profile applied.

### 6. Lettered Cerith — *Cerithium litteratum*
Existing aquarium literature did not establish a distinct species-level adult size, diet, water range, feeding schedule or captive survival record. Generic Cerithium guidance is not copied across. Research candidate retained with the evidence gap made explicit.

### 7. East African Cerith — *Cerithium caeruleum*
Reef Cleaners reports up to about 30 mm, using sand, rock and glass, and consuming film algae, diatoms, hair algae, detritus and some cyanobacteria. Mostly nocturnal; may remain dormant for a period after introduction. The 72-hour observation is retailer guidance, not a guaranteed acclimation period. Full care profile applied.

### 8. Common Nassarius — *Nassarius vibex*
A sand-burrowing scavenger that emerges when it detects food. Reef Cleaners explicitly states it does **not** eat algae; it consumes detritus and leftover fish food. Reported size is about 15 mm. It needs an established aquarium with enough meaty food and suitable sand. Full care profile applied.

### 9. Florida Fighting Conch — *Strombus alatus*
A western Atlantic sand-bed gastropod reaching about 10 cm. It forages for detritus and algae in and on sand; open sand is important. Males may be territorial during mating. It is distinct from Queen Conch (*Strombus gigas*); no care or identity assumptions are transferred between them. A 30-gallon-per-animal seller guideline is not adopted as a universal minimum. Full care profile applied.

### 10. Polished Nerite — *Nerita polita*
An Indo-West Pacific marine nerite reported from about 13 mm to 40 mm. Grazes fine algae and biofilm, often at night. It can experience air and transient freshwater exposure in upper-shore habitats, but remains classified as Marine in AA; this is not a freshwater aquarium recommendation. Provide algae-bearing hard surfaces and a secure lid. Avoid prolonged low pH and copper exposure. Routine captive breeding is not established. Full care profile applied.

### 11. Duckbill Limpet — *Scutus unguis*
NParks describes intertidal rocky-shore and reef habitat, often under rocks, and explicitly lists the species' diet as unknown. Family-level feeding possibilities are not treated as species-specific proof. A retailer's 6 cm/200 L guidance is single-source trade advice, not proof of long-term aquarium success. Research candidate retained.

### 12. Tongan Nassarius — *Nassarius distortus*
A larger sand-burrowing Nassarius, with SeaLifeBase reporting shell height around 3.5 cm. Aquarium sources support scavenging of leftover meaty food and detritus, not algae grazing. A secondary source suggests target-feeding meaty food two or three times weekly when natural leftovers are inadequate; this is not adopted as a fixed universal schedule. Research candidate retained.

### 13. Brown Pacific Turban — *Turbo bruneus*
The strongest captive evidence in this batch: Watson et al. (2018) tested 20 animals at about 25°C for 53 days; all survived and mean body weight increased about 34%, with significantly stronger grazing than the other tested species. This is short-term evidence, not a multi-year lifespan or breeding study. Full care profile applied.

### 14. Maculated Top Shell — *Trochus maculatus*
An Indo-West Pacific species reaching about 7 cm. Aquarium sources describe grazing green, brown and red algae plus diatoms, and broadcast spawning. Published retailer water values and a 10-gallon minimum are not validated physiological limits or a universal adult-volume recommendation. Check overturned individuals. Full care profile applied.

### 15. Funiculate Nerite — *Nerita funiculata*
An eastern Pacific intertidal grazer reaching about 2.5 cm. Saltcorner describes feeding on filamentous algae, cyanobacteria, diatoms and film algae, but also warns of salinity sensitivity and climbing above the waterline. Use a secure lid and gradual acclimation. Its single-source temperature and volume figures are not adopted as definitive standards. Full care profile applied.

## Implementation

- Updated the 15 existing records in `src/data/catalogue-research.ts` and marked them with `researchUpdateBatch: 104`.
- Added nine populated care profiles; six records retain research-candidate status because exact species-level captive evidence is insufficient or a major uncertainty remains.
- Corrected the *Astraea tecta* record to accepted name *Lithopoma tectum* without changing its canonical ID or creating a second entry.
- Kept all species classified as Marine. No legal-status content was added.
- No new species, duplicates or images were created.

## Sources

- Saltcorner — *Turbo fluctuosus*: https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2770
- Saltcorner — Living Marine Aquarium Manual: https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23
- Quality Marine — Chestnut Turbo: https://www.qualitymarine.com/quality-marine/invertebrates/shell-snails/turbo/chestnut-turbo-57078/
- Reef Cleaners — Chestnut Turbo: https://www.reefcleaners.org/chestnut-turban-snail
- ITIS — *Lithopoma tectum*: https://www.itis.gov/servlet/SingleRpt/SingleRpt?print_version=PRT&search_topic=TSN&search_value=70119
- Live Rock n Reef — Astraea / *Lithopoma tectum*: https://www.liverocknreef.com/catalog/snails-and-conchs/astraea-turbo-snail-astraea-tecta-8873.html
- Watson et al. (2018), PLOS ONE — comparative aquarium study: https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0199516
- BISMaL — *Trochus histrio*: https://www.godac.jamstec.go.jp/bismal/e/view/9025467
- Reef Cleaners — East African Cerith: https://www.reefcleaners.org/east-african-cerith
- Reef Cleaners — Nassarius vibex: https://www.reefcleaners.org/100-nassarius-vibex
- LiveAquaria — Nassarius genus care: https://www.liveaquaria.com/blogs/species-spotlight/nassarius-sp-snails
- Sustainable Aquatics — Fighting Conch: https://sustainableaquatics.com/si-invertebrates/fighting-conch/
- SeaLifeBase — *Nerita polita*: https://www.sealifebase.ca/summary/Nerita-polita.html
- Aquarium Glaser — *Nerita polita*: https://www.aquariumglaser.de/en/31-crayfishes-shrimps-crabs-snails-mussels/nerita-polita-2/
- Saltcorner — *Nerita funiculata*: https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2758
- NParks — *Scutus unguis*: https://www.nparks.gov.sg/florafaunaweb/fauna/1/8/183
- SeaLifeBase — *Nassarius distortus*: https://www.sealifebase.ca/summary/Nassarius-distortus
- LiveAquaria — Maculated Top Shell: https://www.liveaquaria.com/products/maculated-top-shell-snail

**Batch 104 result:** 15 reviewed · 9 full care profiles applied · 6 evidence-limited records updated · 0 new identities · 0 duplicates · 0 images.
