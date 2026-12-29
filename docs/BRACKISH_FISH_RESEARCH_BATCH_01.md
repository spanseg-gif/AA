# Brackish-water fish research — Batch 01
Date: 29 December 2026
Repository: spanseg-gif/AA
Scope: ten species from the Aquarist Atlas brackish-fish source list, checked against the current fish clearance register before research.
Purpose: evidence-led candidates for the Brackish Water directory. This is a research batch, not an automatic allocation of every species to Brackish.

## Results

| Common name | Scientific name | Existing catalogue check | Water evidence | Decision |
|---|---|---|---|---|
| Grunting Toadfish | *Allenbatrachus grunniens* | Not found in current register | FishBase describes coastal, estuarine and brackish habitats; euryhaline. | Brackish + Marine candidate. Research aquarium suitability and venomous-spine warning before profile publication. |
| Panoid Sole | *Brachirus panoides* | Not found in current register | FishBase records freshwater and brackish; euryhaline, found on bottoms in estuaries and lower river courses. | Freshwater + Brackish candidate. |
| Hairy Sole | *Brachirus villosus* | Not found in current register | Aquarist Atlas species account explicitly describes it as freshwater, in turbid main river channels and swamp backwaters; not a brackish species despite being grouped in the Atlas list. | Do NOT allocate Brackish. Freshwater candidate only; keep as a useful false-positive example. |
| Union Snook | *Centropomus unionensis* | Not found in current register | FishBase records brackish and marine environments. | Brackish + Marine candidate. |
| Speckled Tonguesole | *Cynoglossus puncticeps* | Not found in current register | FishBase records freshwater, brackish and marine; occurs in lower river courses and estuaries. | Freshwater + Brackish + Marine candidate. |
| Four-barred Tigerfish | *Datnioides polota* | Not found in current register | FishBase and Seriously Fish describe brackish river mouths/coastal lagoons and freshwater above tidal influence; naturally associated with brackish habitat. | Freshwater + Brackish candidate; profile should state its brackish preference and adult requirements. |
| Japanese Lates | *Lates japonicus* | Not found in current register | Eschmeyer's Catalog of Fishes and FishBase-derived EU species record list freshwater, brackish and marine habitat. | Freshwater + Brackish + Marine candidate. Confirm aquarium relevance and adult size before adding as a hobby profile. |
| Indo-Pacific Tarpon | *Megalops cyprinoides* | Not found in current register | FishBase records freshwater, brackish and marine; catadromous. Its range includes South Africa and inland southern African river systems. | Freshwater + Brackish + Marine candidate. Large predatory fish; flag very large adult size and specialist requirements. |
| Corsula | *Rhinomugil corsula* | Not found in current register | FishBase records freshwater and brackish, anadromous; found in rivers and estuaries. | Freshwater + Brackish candidate. Not a marine allocation on evidence reviewed. |
| Longfin Surferfish | *Sillaginopsis domina* | Not found in current register | Aquarist Atlas describes estuarine and brackish/marine habitat; juveniles may occur in pure freshwater, adults require brackish or marine water. | Freshwater (juvenile life stage) + Brackish + Marine candidate; adult profile must emphasise salinity transition and large active-swimmer requirements. |

## Key corrections and safeguards

- The Atlas brackish-fish group is a discovery list, not proof that every listed species is brackish. *Brachirus villosus* is a confirmed example that must not be tagged Brackish.
- Do not infer a standard salinity range from the word “brackish”; use species-specific evidence and distinguish juvenile from adult habitat.
- The ten species above were not found in the current clearance register by scientific name. This avoids duplicate canonical fish records at the time of this check.
- These are allocation recommendations only. They do not yet increase the live catalogue count or the Brackish count. Full profile research, common-name/identity checks, profile fields, and integration tests remain required before creating catalogue records or changing the published water totals.

## Sources

1. Aquarist Atlas, Oddballs & Brackish — source discovery list and species group: https://www.aquaristatlas.com/oddballs/?group=Brackish+fish
2. Aquarist Atlas, *Brachirus villosus* — freshwater habitat and river/backwater distribution: https://www.aquaristatlas.com/oddballs/brachirus-villosus/
3. Aquarist Atlas, *Sillaginopsis domina* — adult brackish/marine habitat and juvenile freshwater occurrence: https://www.aquaristatlas.com/oddballs/sillaginopsis-domina/
4. FishBase, *Allenbatrachus grunniens*: https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Allenbatrachus&SpeciesName=grunniens&pda=1&sps=
5. FishBase, *Brachirus panoides*: https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Brachirus&SpeciesName=panoides&pda=1&sps=
6. FishBase, *Centropomus unionensis*: https://fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Centropomus&SpeciesName=unionensis&print=&sps=
7. FishBase, *Cynoglossus puncticeps*: https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=764&genusname=Cynoglossus&speciesname=puncticeps
8. FishBase, *Datnioides polota*: https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=764&genusname=Datnioides&speciesname=polota
9. Seriously Fish, *Datnioides polota*: https://www.seriouslyfish.com/species/datnioides-polota/
10. Eschmeyer's Catalog of Fishes, *Lates japonicus*: https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=15807
11. FishBase, *Megalops cyprinoides*: https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=585&genusname=Megalops&speciesname=cyprinoides
12. FishBase, *Rhinomugil corsula*: https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=356&genusname=Rhinomugil&speciesname=corsula
13. FishBase, *Sillaginopsis domina*: https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=356&genusname=Sillaginopsis&speciesname=domina

## Checkpoint
Status: Research batch 01 research completed; final catalogue integration and deployment status recorded below.


## Final catalogue disposition and app integration — 29 December 2026

The first clearance-register-only duplicate check was incomplete: it did not search the broader research-candidate source and imported profile modules. A second repository-wide identity check found existing research candidate/profile data for four taxa. Those existing records were reused; no duplicate IDs were created.

### Added to the canonical app catalogue

| Common name | Canonical ID | Existing research reused | Water types | Photograph |
|---|---|---|---|---|
| Grunting Toadfish | `allenbatrachus-grunniens` | Brackish research batch 04 profile and catalogue-research candidate | Brackish, Marine | Exact aquarium photo; 5snake5; CC0 1.0; provisional until live render check |
| Indian Tongue Sole | `brachirus-panoides` | Brackish research batch 04 profile and catalogue-research candidate | Freshwater, Brackish | Exact fish photo; Phoebus 28; CC BY-SA 4.0; replaces former Brachirus orientalis lookalike |
| Four-barred Tigerfish | `datnioides-polota` | Brackish research batch 04 profile and catalogue-research candidate | Freshwater, Brackish | Exact aquarium photo; NasserHalaweh; CC BY-SA 4.0; provisional until live render check |

All three profiles use the existing 12-section fish research structure and the nine approved Feeding subcategories. Unknown or unsupported values remain explicitly unresolved. The Grunting Toadfish profile retains its venomous-spine and predator warnings; the Indian Tongue Sole profile retains the slow-feeder, soft-sand and specimen-salinity cautions; the Four-barred Tigerfish profile retains its large adult footprint and predatory-care warnings.

### Not added to the Brackish directory

- **Hairy Sole** (`Brachirus villosus`): freshwater-only according to FishBase; no Brackish assignment. The Atlas grouping is a false positive.
- **Union Snook** (`Centropomus unionensis`): reaches about 46 cm TL and is a predatory coastal/estuarine fish; no evidence of routine home-aquarium suitability.
- **Speckled Tonguesole** (`Cynoglossus puncticeps`): reaches about 35 cm standard length; the existing research profile explicitly cautions against ordinary home community aquariums. Keep outside the stocking catalogue pending a credible specialist-aquarium use case.
- **Japanese Lates** (`Lates japonicus`): reaches about 130 cm TL and is assessed Vulnerable; unsuitable for ordinary home aquariums.
- **Indo-Pacific Tarpon** (`Megalops cyprinoides`): reaches about 150 cm TL and 18 kg; an existing exclusion was retained, not duplicated.
- **Corsula** (`Rhinomugil corsula`): reaches about 45 cm TL and is anadromous/pelagic; no ordinary home-aquarium suitability established.
- **Longfin Surferfish** (`Sillaginopsis domina`): taxonomy is disputed. FishBase lists `S. domina` as a junior synonym of `Sillaginopsis panijus`, while EtyFish's 2025 taxonomic treatment considers `S. domina` distinct and warns it is often incorrectly identified as `S. panijus`. Do not merge the names or create a second catalogue record until this conflict is resolved. The FishBase `S. panijus` account reports up to 44 cm TL and shallow muddy-bay/estuary habitat; ordinary home-aquarium suitability is not established.

### Inventory and image checkpoint

- Three new canonical fish records were added; the existing candidate IDs and research profiles were promoted rather than duplicated.
- Canonical inventory: **831 unique fish records**.
- Water-type assignments: **797 Freshwater, 102 Brackish, 59 Marine** (overlapping memberships; 958 memberships total).
- Water-type pending: **0**.
- Three exact, attributed image candidates are assigned with `needs_review` status so they can appear provisionally. The source/creator/licence details are retained. Final image status depends on successful live URL/render verification.
- Source edits were merged to main in commit `5912c862b0ff6d27a2ccdb5a9fb9e56415c2403a` and deployed in GitHub Actions workflow #2165 (run `52465492688`). Regression tests, TypeScript/Vite build, Pages publication, live homepage/bundle/deployed-commit checks and Chromium app-shell rendering all passed. The three image files were opened and visually inspected at their Commons source URLs. The app's `FishPhotoSlot` supports attributed `needs_review` candidates and will show them provisionally. However, workflow #2165 did not navigate to each new fish detail page to assert its specific image rendered; all three therefore remain `needs_review` until that targeted live-page check is completed.

### Additional image sources

- Grunting Toadfish: https://commons.wikimedia.org/wiki/File:Allenbatrachus_grunniens_-_Grunniens_S%C3%BC%C3%9Fwasser_Kr%C3%B6tenfisch.jpg
- Indian Tongue Sole: https://commons.wikimedia.org/wiki/File:Feshwater_sole.jpg
- Four-barred Tigerfish: https://commons.wikimedia.org/wiki/File:Datnioididae_Datnioides_polota_1.jpg

### Taxonomy and habitat cross-checks

- FishBase, Union Snook: https://www.fishbase.org/summary/Centropomus-unionensis
- FishBase, Velvety Sole: https://www.fishbase.se/summary/Brachirus_villosus.html
- FishBase, Japanese Lates: https://www.fishbase.org/summary/Lates-japonicus.html
- FishBase, Indo-Pacific Tarpon: https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=585&genusname=Megalops&speciesname=cyprinoides
- FishBase, Corsula: https://www.fishbase.se/summary/Rhinomugil-corsula
- FishBase, accepted Flathead Sillago and synonym list: https://www.fishbase.org/summary/Sillaginopsis-panijus.html and https://www.fishbase.org/Nomenclature/SynonymsList.php?GenusName=Sillaginopsis&ID=402&SpeciesName=panijus&SynCode=23248


### Taxonomic disagreement note — Sillaginopsis

FishBase's synonym list treats *Sillaginopsis domina* as a junior synonym of *S. panijus*. EtyFish's 2025 treatment states that *S. domina* is distinct and is often incorrectly identified as *S. panijus*. These sources disagree; the app has neither merged the names nor created a second fish record. Keep this taxon out of the canonical catalogue until the identity and common name are resolved.

Additional source: EtyFish, 2025, *Acanthuriformes (part 3)*: https://etyfish.org/wp-content/uploads/2025/12/ETYFish_Acanthuriformes3.pdf
