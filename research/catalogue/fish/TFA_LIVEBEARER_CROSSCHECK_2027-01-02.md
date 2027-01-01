# Tropical Fish & Aquariums livebearer cross-check — 2 January 2027

Repository: `spanseg-gif/AA`  
Browse page: https://tropicalfishandaquariums.com/livebearers/

## Species reconciliation

TF&A's eight-species comparison table was matched against the AA freshwater fish inventory. All eight comparison species already existed in AA:

| TF&A species | Scientific name | AA result |
|---|---|---|
| Least Killifish | *Heterandria formosa* | Existing record |
| Endler Livebearer | *Poecilia wingei* | Existing record; Endler Guppy subgroup |
| Guppy | *Poecilia reticulata* | Existing record; Common Guppy subgroup |
| Platy | *Xiphophorus maculatus* | Existing record; Other livebearers subgroup |
| Mosquitofish | *Gambusia affinis* | Existing record; Other livebearers subgroup |
| Black-bellied Limia | *Limia melanogaster* | Existing record; Other livebearers subgroup |
| Molly | *Poecilia sphenops* | Existing record; Other livebearers subgroup |
| Swordtail | *Xiphophorus hellerii* | Existing record; Other livebearers subgroup |

TF&A's livebearer guide also names **Porthole Livebearer (*Poeciliopsis gracilis*)** in its further-reading section. This species was absent from the AA fish inventory and has now been added as a separate Freshwater species record.

## New AA species addition

### Porthole Livebearer — *Poeciliopsis gracilis*

- Added to the canonical fish inventory as `poeciliopsis-gracilis`, under Freshwater → Livebearers → Other livebearers.
- Added a species-specific research profile in `src/data/freshwater-fish-research-batch-40.ts` and connected it to the canonical profile map.
- TF&A's species note describes a small, peaceful specialist livebearer from Mexico and Central America, not a common mass-market Guppy substitute.
- FishBase records a freshwater range, southern Mexico to Honduras, about 24–28°C and pH 6.5–7.8.
- Specialist livebearer-keeping information reports males around 4 cm standard length and females around 5 cm standard length; FishBase's maximum total-length figure is a different measurement and is not directly comparable.
- Diet includes prepared foods and small live/frozen foods such as baby brine shrimp and microworms. It is a livebearer; brood-size reports vary and no fixed brood count or interval is promised.
- Exact minimum tank size, preferred GH/KH, lifespan and current South African availability remain unresolved. The profile is marked research-incomplete and is not a fully verified stocking recommendation.

## Research applied across the livebearer group

The existing group cross-check in `src/data/fish-research-profiles.ts` already applies TF&A's relevant findings to the eight existing livebearer profiles. The new Porthole Livebearer profile also carries the group findings directly:

- Do not apply one generic livebearer water range to every species; retain species-specific temperature, pH and hardness evidence.
- Keep water-category placement exclusive. Salt tolerance in another livebearer does not create a second category or make salt an automatic additive.
- Use a female-biased group only where appropriate to the species, monitor courtship pressure and provide dense plant cover.
- Livebearers are omnivores; combine quality prepared food with plant/spirulina foods and suitably sized live or frozen invertebrates. Measure portions and feed fry more frequently with appropriately small first foods.
- Gestation, brood size and birth intervals vary. Adult fish may eat fry; dense vegetation improves survival but does not guarantee a self-sustaining colony.
- Preserve species and strain identity: Guppies and Endlers can hybridise; Platies and Swordtails can also hybridise. Mosquitofish are more predatory and aggressive than typical community livebearers and should not be treated as a standard peaceful community choice.

## Sources

- TF&A Livebearers: https://tropicalfishandaquariums.com/livebearers/
- FishBase, *Poeciliopsis gracilis*: https://www.fishbase.org/summary/SpeciesSummary.php?id=3229&lang=English
- GBIF, *Poeciliopsis gracilis*: https://www.gbif.org/taxon/4KSTG
- Chicago Livebearer Association, Porthole Livebearer profile: https://www.chicagolivebearer.com/index.php/livebearer-profiles/49-poecilopsis-gracilus
- U.S. Fish and Wildlife Service, Porthole Livebearer ecological profile: https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Porthole-Livebearer.pdf

## Verification still required

- Confirm the new fish appears once in the deployed Freshwater livebearer directory.
- Confirm its profile loads from the canonical research map and is searchable by common and scientific name.
- Confirm the deployment workflow and browser checks pass.
