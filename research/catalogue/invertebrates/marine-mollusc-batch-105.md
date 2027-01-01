# Marine mollusc research batch 105 — grazing, sand-bed and specialist snails — 1 January 2027

## Outcome

- Revisited **15 existing marine mollusc records**; no new species identities were created.
- Added **eight populated care profiles**: Stomatella Snail (*Stomatella auricula*), Radiate Top Shell (*Trochus radiatus*), Spiny Star Snail (*Lithopoma phoebium*), Lightning Dove Snail (*Pictocolumbella ocellata*), Spinose Cerith (*Cerithium echinatum*), Bumblebee Snail (*Engina mendicaria*), Tapestry Turban Snail (*Turbo petholatus*) and Rough Turban Snail (*Turbo setosus*).
- Updated seven other records with species-specific natural-history information and clear evidence limits: Margarite Nassarius (*Nassarius margaritifer*), Orange Marble Snail (*Babylonia formosae*), Needle Snail (*Cerithium egenum*), Checkered Nerite (*Nerita tessellata*), Dotted Dove Shell (*Euplica scripta*), Money Cowrie (*Monetaria moneta*) and Ringed Money Cowrie (*Monetaria annulus*).
- **0 new identities, 0 duplicate records and 0 images assigned.**
- All 15 records marked `researchUpdateBatch: 105`.

## Species decisions

### Populated profiles

1. **Stomatella Snail — *Stomatella auricula*.** Reported 1–2.5 cm, Indo-Pacific rocky habitat, mainly nocturnal algae and epiphyte grazing. Mature live rock and biofilm are important. No fixed ration or validated minimum volume was invented. Reefflex notes the small ear-shaped shell and nocturnal grazing.
2. **Radiate Top Shell — *Trochus radiatus*.** LiveAquaria reports up to about 3.8 cm, nocturnal algae/detritus grazing and ability to right itself. Its published pH, salinity, alkalinity and temperature figures remain retailer guidance rather than experimental limits.
3. **Spiny Star Snail — *Lithopoma phoebium*.** Older aquarium literature uses *Astraea phoebia*. Saltcorner reports about 2.5 cm, western Atlantic distribution and grazing on green microalgae, turf/hair algae and diatoms. It may struggle to right itself and is sensitive to salinity changes.
4. **Lightning Dove Snail — *Pictocolumbella ocellata*.** Aquarium observations describe grazing on film algae, diatoms, hair algae, algal detritus and some cyanobacteria. The profile keeps retailer minimum-volume and breeding claims separate from validated husbandry.
5. **Spinose Cerith — *Cerithium echinatum*.** Reef Cleaners reports up to about 48 mm, nocturnal activity and grazing on diatoms, detritus, cyanobacteria and algae across sand, rock and glass. The temperature guidance sometimes repeated in aquarium sources is borrowed from *C. atratum* and is not assigned to this species.
6. **Bumblebee Snail — *Engina mendicaria*.** A small carnivorous whelk/scavenger, not an algae grazer. Aquarium sources warn it may prey on small snails, clams, tube worms, feather dusters and some corals. The profile marks it specialist-only and not generally reef-safe.
7. **Tapestry Turban Snail — *Turbo petholatus*.** Large Indo-Pacific grazer, often 6–9 cm. Reef Cleaners reports hair algae, film algae and some turf algae as foods, and warns it is less hardy than some other Turbo snails and may dislodge loose rock or coral pieces.
8. **Money Cowrie — *Monetaria moneta*.** Aquarium references report algae, biofilm and detritus grazing, while natural-history sources also report sponge feeding. The profile does not assume exclusive herbivory or universal reef safety; monitor around sponges, clams and sessile invertebrates.
9. **Rough Turban Snail — *Turbo setosus*.** SeaLifeBase reports a maximum shell length around 8.5 cm and herbivorous/detritus-feeding ecology. Fauna Marin lists 22–27°C and 50 L, but the latter is not adopted as a universal adult minimum.

### Evidence-limited records

- **Money Cowrie — *Monetaria moneta*.** Aquarium references describe algae, biofilm and detritus grazing, while natural-history sources also report sponge feeding. The existing record remains a research candidate because the diet and reef-safety evidence do not support an unqualified stocking recommendation.

- **Margarite Nassarius — *Nassarius margaritifer*.** Confirmed sand-burrowing scavenger, not an algae eater. Meaty food and substrate access are required; shell records are around 20–35 mm. One-source temperature and minimum-volume figures remain unconfirmed.
- **Orange Marble Snail — *Babylonia formosae*.** Carnivorous/scavenging whelk. Adult-size reports conflict (about 3.5–6 cm in shell references versus around 8 cm in aquarium listings). May prey on smaller snails and bivalves; not treated as a general cleanup snail.
- **Needle Snail — *Cerithium egenum*.** Field sources establish Indo-Pacific distribution and intertidal/shallow sand-and-rock habitat, but do not provide dependable species-specific aquarium diet, adult size or long-term care.
- **Checkered Nerite — *Nerita tessellata*.** Sources conflict: Saltcorner and Reef Cleaners describe algae grazing and aquarium use, while Meerwasser-Lexikon reports no successful long-term aquarium maintenance. Retained as a research candidate, not a routine stocking recommendation.
- **Dotted Dove Shell — *Euplica scripta*.** Field source reports typical size around 12 mm, maximum near 19 mm and Indo-Pacific intertidal/shallow-subtidal habitat. Family-level feeding notes are not treated as a verified captive diet.
- **Ringed Money Cowrie — *Monetaria annulus*.** Saltcorner describes it as not normally collected for home aquaria and reports a diet that includes small invertebrates and algae; some retailers describe it as an algae grazer. Diet and aquarium suitability remain conflicting.

## Implementation

- Updated `src/data/catalogue-research.ts` directly; no separate research-only holding file was used.
- Added eight populated profiles and seven evidence-limited updates; no generic genus-level care values were substituted for species-specific data.
- No image was attached because this pass concentrated on husbandry and identity evidence rather than visual rights verification.
- No prices, suppliers or unrelated topics were added to the app content.

## References

- Reeflex — *Stomatella auricula*: https://www.reeflex.net/tiere/741_Stomatella_auricula.htm
- LiveAquaria — Radiate Top Shell: https://www.liveaquaria.com/products/radiate-top-shell-snail
- Saltcorner — Spiny Star Snail: https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2768
- LiveAquaria — Dove Snail: https://www.liveaquaria.com/products/dove-snail
- Reef Cleaners — Prickly Cerith: https://www.reefcleaners.org/prickly-cerith?Itemid=336
- Saltcorner — Bumblebee Snail: https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2795
- Reef Cleaners — Bumblebee Snail: https://www.reefcleaners.org/bumble-bee-snails?Itemid=286
- Reef Cleaners — Tapestry Turbo: https://www.reefcleaners.org/tank-cleaners/tapestry-turbo
- SeaLifeBase — *Turbo setosus*: https://www.sealifebase.org/FieldGuide/FieldGuideSummary.php?GenusName=Turbo&SpeciesName=setosus&print=&sps=
- Fauna Marin — *Turbo setosus*: https://www.faunamarincorals.de/en/Turbo-setosus/FMC-2900
- Solitary Islands Underwater Research Group — *Euplica scripta*: https://www.surg.org.au/species/euplica-scripta-lamarck-1822/
- Meerwasser-Lexikon — *Nerita tessellata*: https://meerwasser-lexikon.de/tiere/6059_Nerita_tessellata.htm
- Saltcorner — *Nerita tessellata*: https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=3856&filter=0
- Saltcorner — *Monetaria annulus*: https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2781
- Abyss Aquatics — Orange Marble Snail: https://www.abyssaquatics.co.uk/product/orange-marble-snail/

**Batch 105 result:** 15 existing records reviewed · 8 care profiles applied · 7 evidence-limited records updated · 0 new identities · 0 duplicates · 0 images.
