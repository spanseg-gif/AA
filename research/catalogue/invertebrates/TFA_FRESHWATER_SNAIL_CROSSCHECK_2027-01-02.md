# Tropical Fish & Aquariums freshwater snail comparison — 2 January 2027

Repository: `spanseg-gif/AA`  
Comparison page: https://tropicalfishandaquariums.com/snails/

## Comparison outcome

TF&A's 11-row freshwater snail comparison was checked against the current AA research catalogue by accepted name and existing candidate ID.

| TF&A entry | AA reconciliation |
|---|---|
| Bladder Snail — *Physella acuta* | Existing exact species candidate; TF&A population and egg-cluster guidance applied |
| Nerite Snail — *Vittina natalensis* | Existing exact species candidate; grazing-food and larval-development cautions applied |
| Ramshorn Snail — *Planorbella duryi* | Existing exact species candidate; grazing/scavenging and food-driven reproduction notes retained |
| Assassin Snail — *Anentome helena* | Existing provisional trade-identity candidate; predation on ornamental snails made explicit |
| Malaysian Trumpet Snail — *Melanoides tuberculata* | Existing exact species candidate; burrowing, nocturnal activity and livebearing notes applied |
| Spixi Snail — *Asolene spixii* | Existing exact species candidate; plant and snail-egg predation cautions retained |
| Mystery Snail — *Pomacea diffusa* | Existing exact species candidate; retained rather than replacing it with TF&A's conflicting *P. bridgesii* label |
| Pond Snail — *Lymnaea stagnalis* | Existing exact species candidate; cooler-water and soft-plant feeding cautions remain species-specific |
| Japanese Trapdoor Snail — *Cipangopaludina japonica* | Existing exact species candidate; cool-water and livebearing guidance retained |
| Apple Snail — *Pomacea* spp. | Genus-level trade group only; no false species-level entry created and not merged with *P. diffusa* |
| Rabbit Snail — *Tylomelania* spp. | Genus-level trade group; existing provisional Tylomelania records retained without assuming every species has identical care |

No new species record was justified by this comparison. No duplicate species or colour/trade-form records were created.

## Research applied directly to AA

Updated `src/data/catalogue-research.ts` so the catalogue's existing cross-check mapping appends these findings to the relevant invertebrate research profiles:

- Bladder Snail: gelatinous egg clusters and rapid reproduction; population growth can indicate excess food. Reduce feeding and remove leftovers rather than treating the snail as an algae-control product.
- Zebra Nerite: mature algae/biofilm availability matters. Nerites can starve in very clean tanks; provide suitable supplemental algae-based food when natural grazing is insufficient. Eggs do not hatch in freshwater; larval development needs different salinity conditions.
- Military Helmet Nerite: only broad nerite-family grazing and larval-development context is carried over from TF&A. Its species-specific habitat and water evidence remain grounded in the existing South African freshwater research.
- Assassin Snail: explicitly warns that small nerites and mystery snails may also be prey; it is not a selective pest-snail-only solution.
- Malaysian Trumpet Snail: livebearing reproduction is distinguished from the egg-laying bladder, ramshorn and pond snails.

The existing shared invertebrate profile guidance remains active: mature/cycled water, gradual acclimation, species-specific GH/KH and mineral needs, copper avoidance, feeding by ecological guild, predation-aware compatibility and secure lids. Existing species-specific notes for ramshorn, Spixi, mystery, pond, Japanese trapdoor and Tylomelania snails remain in place.

## Evidence handling

- TF&A's comparison provides a useful cross-check, but its table ranges are editorial aquarium guidance, not a multi-source consensus for every species.
- TFA's 15–24°C pond-snail range and 18–25°C Japanese trapdoor range are treated as cool-water prompts for species-specific review, not copied into unrelated snail profiles.
- The broad *Pomacea* Apple Snail row is not enough to identify a species. AA retains the researched *P. diffusa* record and does not create a generic *Pomacea* species entry.
- Tylomelania contains multiple species; orange rabbit-snail trade labels remain provisional unless the exact species is established.
- No TF&A generic tank-volume recommendation is applied as a universal minimum for every species.

## Sources

- Tropical Fish & Aquariums, freshwater snail comparison and husbandry: https://tropicalfishandaquariums.com/snails/
- OATA, freshwater shrimp and snail care guidance: https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-invertebrates/how-to-look-after-freshwater-shrimp-and-snails/
- Aquarium Co-Op, nerite snail feeding and starvation risk: https://www.aquariumcoop.com/blogs/aquarium/nerite-snail-care
- Existing AA species-specific records and references for *Physella acuta*, *Neritina pulligera*, *Vittina natalensis*, *Pomacea diffusa*, *Melanoides tuberculata*, *Asolene spixii*, *Lymnaea stagnalis* and *Cipangopaludina japonica*.

## Remaining TF&A audit

Continue through the remaining fish-family and invertebrate species pages, then the relevant plant, water, feeding, health, breeding and aquarium-setup guides. Each comparison must be checked against AA's current canonical IDs and applied to the app where the evidence is useful. A whole-site audit is not yet complete.
