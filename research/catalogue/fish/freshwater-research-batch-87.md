# Freshwater fish research batch 87 — 31 December 2026

**Status:** Seven new canonical freshwater fish research candidates added to the GitHub catalogue read model. These are research candidates only, not completed care profiles, legal approvals or stocking recommendations.

## Added records

| Common name | Accepted scientific name | Canonical ID |
|---|---|---|
| Cardinal tetra | *Paracheirodon axelrodi* | `paracheirodon-axelrodi` |
| Harlequin rasbora | *Trigonostigma heteromorpha* | `trigonostigma-heteromorpha` |
| Honey gourami | *Trichogaster chuna* | `trichogaster-chuna` |
| Pearl gourami | *Trichopodus leerii* | `trichopodus-leerii` |
| Ember tetra | *Hyphessobrycon amandae* | `hyphessobrycon-amandae` |
| Chili rasbora | *Boraras brigittae* | `boraras-brigittae` |
| Pearl danio | *Danio albolineatus* | `danio-albolineatus` |

## Identity and duplication checks

- Confirmed these five canonical IDs were not already present in `src/data/catalogue-research.ts` before insertion.
- Common names are the primary display labels; scientific names are the canonical identifiers.
- Former combinations are searchable aliases where supported: *Cheirodon axelrodi*, *Hyphessobrycon cardinalis*, *Rasbora heteromorpha*, *Colisa chuna*, *Colisa sota* and *Trichogaster leerii*.
- No morphs or colour strains were created as separate species.
- All five are freshwater fish; none was duplicated into brackish or marine sections.

## Pre-add legal screening

**National invasive-fish screen:** NEMBA 2020 List 7, the National List of Invasive Fresh-water Fish Species, was checked for each accepted name, recorded former combination and common name. No exact or higher-taxon listing was found for these seven candidates. The list includes other taxa and broad groups such as *Cichla*, *Colossoma*, *Pygocentrus* and *Serrasalmus*; none applies to these five fish.

**National TOPS screen:** the operative TOPS list remains the 2007 list. The 2023 replacement freshwater TOPS notices were withdrawn before coming into force. The 2007 fish list was checked for the seven accepted names and common names; no match was found. This does not establish legal clearance under other laws.

**NEMBA alien-fish exemption:** Notice 2 of the 2020 Alien and Invasive Species Lists exempts alien freshwater fish from section 65(1), except release into rivers, wetlands, natural lakes and estuaries. That exemption does not override provincial law, veterinary import rules, CITES where applicable, or other permit requirements.

**Gauteng:** sections 80 and 81 of Nature Conservation Ordinance 12 of 1983 require permits to sell live freshwater fish and import live fish into the Province. Those provisions do not expressly decide ordinary home keeping. The catalogue therefore does not label home possession as legally cleared.

**Other provinces and imports:** provincial possession, movement, import and sale rules, veterinary import authorisation and source-country export requirements remain species-specific outstanding checks. The candidate records must not be treated as permission to import, buy, sell, transport or release fish.

## Research evidence

- Cardinal tetra — Seriously Fish and FishBase. Sources differ slightly on maximum standard length; the profile preserves the measurement difference.
- Harlequin rasbora — Seriously Fish and Fluval species spotlight. Fluval provides group and aquarium care guidance; use it as a source range, not a universal guarantee.
- Honey gourami — FishBase taxonomic and freshwater occurrence records. Detailed species-specific aquarium husbandry still needs additional corroboration.
- Pearl gourami — Zoo Frankfurt species account. Habitat and morphology are recorded; detailed numeric care ranges remain outstanding.
- Ember tetra — Seriously Fish and FishBase. Habitat detail is limited; no unsupported detailed range was added.
- Chili rasbora — Seriously Fish. Trade confusion with *Boraras merah* and *B. urophthalmoides* is flagged; a mature, stable aquarium and appropriately small foods are important.
- Pearl danio — Seriously Fish. A cooler temperature range, long swimming footprint, secure cover and possible locality-complex/hybrid uncertainty are recorded.

## Source URLs

- https://www.seriouslyfish.com/species/paracheirodon-axelrodi
- https://www.fishbase.org/summary/Paracheirodon-axelrodi.html
- https://www.seriouslyfish.com/species/trigonostigma-heteromorpha
- https://fluvalaquatics.com/us/wp-content/uploads/2024/01/Species-Spotlight_Harlequin-Rasbora_EN.pdf
- https://www.fishbase.org/summary/Trichogaster_chuna.html
- https://www.fishbase.se/Country/CountrySpeciesSummary.php?c_code=356&id=11201
- https://www.zoo-frankfurt.de/en/tiere-von-a-z-detailansicht/animal/tiere-von-a-z-detailansicht/fadenfisch-mosaik
- https://www.seriouslyfish.com/species/hyphessobrycon-amandae
- https://fishbase.org/Summary/hyphessobrycon-amandae
- https://www.seriouslyfish.com/species/boraras-brigittae
- https://www.seriouslyfish.com/species/danio-albolineatus
- https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf
- https://www.gov.za/news/media-statements/forestry-fisheries-and-environment-withdrawal-government-notices-published
- https://laws.ewt.org.za/wp-content/uploads/2021/09/NEMBA2020-AIS-Lists.pdf
- https://www.dffe.gov.za/sites/default/files/legislation/2023-10/nemba_tops.listrepublication_freshwater_g49470gon3963.pdf
- https://www.laws.africa/akn/za-gp/act/ordinance/1983/12/eng@1983-01-01

## Application status

- Added seven records to `src/data/catalogue-research.ts` with `batch: 87`.
- The shared catalogue research mapper applies the existing provincial legal-note logic to fish candidates.
- No image was attached or promoted in this batch; image rights and exact visual matching remain separate work.
- Deployment and live verification are required before claiming the five records are visible on the published site.
