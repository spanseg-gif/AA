# Marine mollusc research batch 102 — specialist feeders and small reef gastropods

**Date:** 1 January 2027  
**Scope:** Revisit 15 existing marine mollusc candidates, apply current species-level natural-history and aquarium evidence, remove out-of-scope legal discussion from the updated records, and complete profiles where the evidence supports practical care guidance.

## Outcome

- **15 existing AA identities researched and enriched.**
- **5 individual care profiles completed and connected to the application:** Lettuce Sea Slug (*Elysia crispata*), Wedge Sea Hare (*Dolabella auricularia*), Berghia Nudibranch (*Berghia stephanieae*), Common Dove Snail (*Columbella mercatoria*) and Mud Snail (*Nassarius arcularia*).
- **10 additional records updated with species-level evidence and clear husbandry limitations.**
- **0 new identities created and 0 duplicate records created.**
- **0 images assigned.** This batch was a husbandry and identity pass; no new exact-species live-animal image with cleared reuse terms was attached.

## Completed care profiles

### Lettuce Sea Slug — *Elysia crispata*
- The 2026 peer-reviewed laboratory-rearing study demonstrates successful multi-generation culture. Newly hatched juveniles fed on *Bryopsis*; older animals could also use *Acetabularia acetabulum*.
- A 2025 laboratory study used 25°C, salinity 35 ppt and a 12:12 light cycle while feeding *Bryopsis*. These are research-culture conditions, not a complete tolerance range or guaranteed home-aquarium prescription.
- The 2026 study reports maturity at about six months and laboratory lifespan around one year.
- The profile identifies it as a specialist living-macroalgae feeder, not a general-purpose nuisance-algae cleaner. No universal minimum aquarium volume or fixed feeding frequency is invented.

### Wedge Sea Hare — *Dolabella auricularia*
- Saltcorner reports a maximum size around 40 cm, a constant need for algae or nori, ink release when disturbed and an approximate one-year lifespan.
- Its aquarium reference lists 22–28°C, specific gravity 1.023–1.025, pH 8.0–8.4 and a 100-US-gallon minimum. These are source-specific recommendations, not controlled physiological limits.
- A 2024 Marine Biology study describes broad herbivory across red, brown and green algae and seagrass.
- The profile stresses constant suitable macroalgae supply, large adult size, pump-intake protection and preparation for defensive ink release.

### Berghia Nudibranch — *Berghia stephanieae*
- The species is a specialist predator of Aiptasia/Exaiptasia anemones. It is not an algae grazer and does not switch to prepared foods when its prey disappears.
- A 2026 *Aquaculture Reports* paper documents a controlled breeding protocol for both the nudibranch and its prey, producing up to 10,000 juveniles per month from five breeding pairs.
- The profile requires a sustained Aiptasia food source and protection from pump/filter intakes and predators. A universal display-tank minimum or exact home-aquarium water target is not asserted.

### Common Dove Snail — *Columbella mercatoria*
- Reef Cleaners reports a maximum size around 20 mm and grazing on film algae, diatoms, fine hair algae, algal detritus and some cyanobacteria.
- It prefers hard surfaces but also visits sand.
- Eggs hatch as fully formed juveniles without a planktonic larval stage, allowing small numbers to reproduce in aquaria.
- The profile avoids promising complete algae control and does not invent a feeding frequency or universal minimum volume.

### Mud Snail — *Nassarius arcularia*
- Tropical Fish Hobbyist reports an 18–40 mm size range, sand-burrowing behaviour and emergence when food enters the water.
- The same species account gives 23–28°C, specific gravity 1.024–1.026 and pH 8.1–8.2 as aquarium reference values.
- It scavenges detritus and uneaten meaty foods; it is **not** an algae eater. The profile advises controlled meaty-food portions when natural leftovers are insufficient and warns that hermit crabs may attack it.

## Additional records enriched

| Species | Applied research and decision |
|---|---|
| Walking Sea Hare — *Aplysia juliana* | Museum Victoria reports up to about 20 cm and habitat in tidal pools and seagrass beds. NIWA and a feeding study identify *Ulva lactuca* as its preferred food. It remains a specialist Ulva-feeder; no validated home-aquarium volume, temperature or feeding schedule was found. |
| Variable Cerith — *Cerithium lutosum* | SeaLifeBase reports a marine species around 2 cm and 0–8 m depth in the Western Central Atlantic. Natural habitats include reefs, bays, mangroves, seagrass, rock and sand. Generic dwarf-Cerith trade care was not transferred to this exact species. |
| Needle Snail — *Cerithium egenum* | WoRMS taxonomy and field references support a small Indo-Pacific species found under rocks, in tide pools and on shallow sand near coral. A regional shell-size report is around 12–20 mm. Exact minimum tank size, feeding frequency and breeding remain unsupported. |
| Spinose Cerith — *Cerithium echinatum* | Saltcorner reports about 5 cm and algae/diatom grazing, but says it is rarely seen in home aquaria. Its 22–28°C value is presented with husbandry guidance borrowed from *C. atratum*, so it is not treated as a verified species-specific thermal range. |
| Money Cowrie — *Monetaria moneta* | Aquarium sources report a typical size around 2–3 cm and algae, biofilm, detritus and uneaten-food consumption. Some natural-history records include sponge feeding. Retailer reef-safe and nano-volume claims are not treated as guarantees. |
| Ringed Money Cowrie — *Monetaria annulus* | Fauna Marin reports about 2–4 cm, 22–27°C and omnivory including algae and carrion. The 100 L figure is a retailer recommendation, not a controlled minimum. Diet descriptions conflict, so it is not described as an algae-only feeder or guaranteed coral-safe. |
| Rough Turban Snail — *Turbo setosus* | SeaLifeBase reports up to about 8.5 cm and herbivorous/detritus-feeding biology. Fauna Marin lists smaller specimens up to 6 cm and 22–27°C. The larger size is used for planning; the retailer's 50 L recommendation is not treated as an adult minimum. |
| Spurred Turban Snail — *Astralium calcar* | SeaLifeBase reports a maximum shell length around 6 cm and shallow Indo-West Pacific habitat. Aquarium retailer descriptions identify it as an algae grazer, but no validated minimum volume, fixed feeding schedule or guaranteed reef-safety claim is supported. |
| Obelisk Creeper — *Rhinoclavis sinensis* | FAO, SeaLifeBase and regional field sources report a 3–7 cm Indo-Pacific snail on sandy reef flats and coral rubble, often burrowing near reefs. Family-level cerithiid feeding descriptions are not presented as measured species-specific aquarium diet. Long-term home-aquarium suitability remains unverified. |
| Rose-petal Bubble Shell — *Hydatina physis* | Field sources report about 4 cm and a shallow sandy/seagrass habitat. It probes worm tubes for cirratulid polychaete worms using an eversible feeding tube. Its specialised live-worm diet makes it unsuitable as a routine cleanup snail; no substitute diet is claimed. |

## Application changes

- Updated all 15 existing candidate records in `src/data/catalogue-research.ts` with current summaries, cautions, references and research notes.
- Added full `FishDetailedProfile` data and changed the status to **Researched profile — care guidance available** for the five species listed above.
- The other ten retain research-candidate status because key species-specific husbandry fields remain unsupported; their identity, habitat, feeding ecology and exact evidence gaps are now recorded instead of leaving generic placeholder notes.
- No new candidate IDs were added, and no existing canonical identities were duplicated.
- Legal-status, permit and legal-screen discussion is excluded from this batch's app content, as requested.

## Sources

- *Elysia crispata* laboratory rearing: https://pmc.ncbi.nlm.nih.gov/articles/PMC12837971/
- *Elysia crispata* laboratory maintenance: https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2025.1580478/full
- *Aplysia juliana* species account: https://collections.museumsvictoria.com.au/species/14306
- NIWA sea-hare and Ulva account: https://niwa.co.nz/coasts/critter-week/critter-of-the-week-all-about-sea-hares
- *Aplysia juliana* feeding study: https://www.journals.uchicago.edu/doi/10.2307/1539550
- *Dolabella auricularia* aquarium account: https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2828
- Sea-hare herbivory study: https://link.springer.com/article/10.1007/s00227-024-04483-6
- *Berghia stephanieae* breeding protocol: https://www.sciencedirect.com/science/article/pii/S2352513426002760
- Common Dove Snail account: https://www.reefcleaners.org/dove-snail
- *Nassarius arcularia* aquarium account: https://www.tfhmagazine.com/articles/saltwater/nassarius-arcularius
- *Cerithium echinatum* species account: https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=3852
- *Cerithium lutosum* SeaLifeBase: https://www.sealifebase.org/FieldGuide/FieldGuideSummary.php?GenusName=Cerithium&SpeciesName=lutosum&print=&sps=
- *Cerithium egenum* SeaLifeBase: https://www.sealifebase.org/FieldGuide/FieldGuideSummary.php?GenusName=Cerithium&SpeciesName=egenum&print=&sps=
- *Monetaria moneta* aquarium source: https://charterhouse-aquatics.com/products/money-cowries
- *Monetaria annulus* aquarium source: https://www.faunamarincorals.de/en/Monetaria-annulus-Ringed-Money-Cowry/FMC-3253
- *Turbo setosus* SeaLifeBase: https://www.sealifebase.org/FieldGuide/FieldGuideSummary.php?GenusName=Turbo&SpeciesName=setosus&print=&sps=
- *Astralium calcar* SeaLifeBase: https://sealifebase.ca/FieldGuide/FieldGuideSummary.php?GenusName=Astralium&SpeciesName=calcar&print=&sps=
- *Rhinoclavis sinensis* WildSingapore: https://wildsingapore.com/wildfacts/mollusca/gastropoda/cerithiidae/obelisk.htm
- *Hydatina physis* field account: https://www.surg.org.au/species/hydatina-physis-linnaeus-1758/

**Batch 102 result:** 15 existing identities reviewed · 5 full care profiles applied · 10 detailed records enriched · 0 new identities · 0 duplicates · 0 images.
