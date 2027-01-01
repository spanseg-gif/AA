# Marine mollusc research batch 106 — South African intertidal and Indo-Pacific snails
**Date:** 1 January 2027

## Outcome

- **15 existing candidate entries screened and reconciled.**
- **13 independent species records updated** with species-specific natural-history evidence, taxonomy, diet cautions and references.
- **1 full care profile added:** Crowned Turban Snail (*Lunella coronata*, formerly *Turbo coronatus*).
- **12 records remain research candidates** because long-term home-aquarium evidence, species-specific diet or thermal requirements are insufficient.
- **1 subspecies entry merged into the existing Mud Snail (*Nassarius arcularia*) record:** *Nassarius arcularia plicatus* is retained as a searchable alias and its distinct morphology/habitat note is preserved. The separate duplicate entry was removed.
- **0 new species identities, 0 duplicate catalogue entries after the merge, 0 images assigned.**

## Species decisions

### 1. Variable stromb — *Strombus mutabilis*
CIESM reports an Indo-Pacific shell size up to about 35 mm, sheltered back-reef habitat and herbivorous algae feeding, with planktotrophic larvae. A South African hobbyist reports strong hair-algae grazing on seagrass and macroalgae without damaging the plants, but that local identification and observation remain anecdotal. Taxonomic sources differ between *Strombus mutabilis*, *Canarium mutabile* and *Maculastrombus mutabilis*; the existing record is retained pending a single-authority reconciliation. No reliable captive temperature, tank size, feeding schedule or long-term survival data found.

### 2. Rosy-base top shell — *Oxystele sinensis*
Corrected the scientific name from *Diloma sinensis* to *Oxystele sinensis*, retaining former names as aliases. South African intertidal rocky-shore species, often associated with exposed rock and splash-zone habitat. Shell references report about 15–26 mm; field sources describe grazing on microalgae and biofilm. No species-specific captive temperature or long-term aquarium evidence found.

### 3. Southern top shell — *Monodonta australis*
Transkei field study reports upper-littoral distribution, 13–30 mm specimens and separate sexes in approximately equal numbers. Spawning was observed February–June in the 1982–83 study, with gonadal development increasing as sea temperature rose. These are wild-population observations, not a home-aquarium breeding calendar. Captive care remains unverified.

### 4. Crowned turban snail — *Lunella coronata*
Taxonomy corrected: BiSMaL recognises *Lunella coronata* and lists *Turbo coronatus* as a synonym; the existing ID was retained. NEMESIS reports a Red Sea-to-South Africa and Indo-Pacific range, rocky/gravelly intertidal habitat, herbivory and shell diameter up to about 55 mm. Reef Cleaners reports about 40 mm and grazing on hair algae, film algae, diatoms and some turf/complex algae; it warns that the snail can move loose objects and may need supplemental seaweed or edible macroalgae. Interaquaristik lists 34–35 PSU, pH 8.1–8.4, 23–27°C and 60 cm tank length; these remain retailer guidance, not controlled tolerance limits. A full profile was added with secure-rockwork and food-availability cautions.

### 5. Rosy Stomatella — *Stomatella rosacea*
Harvard MCZbase confirms the marine taxon. Shell references report about 6–12 mm and localities in the Marquesas and Wallis and Futuna. No species-specific diet, habitat microzone, captive survival or breeding information found. Do not transfer algae-grazing claims from *Stomatella auricula*.

### 6. Black-spotted top shell — *Trochus nigropunctatus*
Hardy's Internet Guide records East London, South Africa north to Mozambique and a shell-size range around 20–80 mm. Taxon is linked to WoRMS Aphia 0216348, but retrieved sources differ on authorship year. Species-specific diet, temperature, reproduction and captive care remain unknown.

### 7. Ridged top shell — *Trochus cariniferus*
Recorded from Durban through East Africa and the Indian Ocean; shell references report about 10–30 mm. *Infundibulum baccatus* is listed as a synonym. No species-specific diet, microhabitat, reproductive biology or aquarium survival evidence found; generic Trochus care was not copied across.

### 8. Tabular top shell — *Oxystele tabularis*
Scientific name updated from *Diloma tabularis*, with former combinations retained as aliases. Lasiak (1987) records it as abundant across the Transkei intertidal zone and a trochid grazer. Specimens in the study measured about 7–16 mm across; spawning was asynchronous and intermittent, with increased activity April–September in the 1982–83 study. No captive suitability or reef-safety conclusion follows from this field study.

### 9. Citrus cerith — *Cerithium citrinum*
Smithsonian monograph records specimens from Durban and other western Indian Ocean localities. It occurs subtidally in lagoons and back reefs among sand, rubble and marine seagrass beds. The monograph warns of confusion with *C. columna* and *C. rostratum*; local hobbyists also warn of confusion with predatory Muricidae. No species-specific aquarium diet, adult size, temperature or long-term survival was established.

### 10. Sand Nassarius — *Nassarius gaudiosus*
Underwater Kwaj reports shells to about 15 mm and living animals on shallow intertidal reef sand beneath rocks; many observed shells were occupied by hermit crabs. Species-specific diet and aquarium survival are unknown. It is not automatically labelled an aquarium scavenger based only on family-level Nassariidae behaviour.

### 11. Mud Snail — *Nassarius arcularia* (including the Indian Ocean form *N. arcularia plicatus*)
The existing Mud Snail record already has aquarium care evidence for sand-burrowing and scavenging detritus/uneaten meaty food. CIESM describes the *plicatus* form as an Indian Ocean sand-dwelling subspecies around 20 mm, from the intertidal zone to 24 m, but marks its species-level ecology unknown. The form was merged as a searchable alias and its distinct morphology/habitat caveat added; no separate catalogue entry remains.

### 12. Durban clanculus — *Clanculus atricatena*
National Museum Wales type catalogue confirms the taxon and Durban type locality; shell references report about 15–20 mm and a southern Transkei-to-East-Africa range. A local hobbyist reports sponge feeding, but this is anecdotal. It is not labelled reef-safe or an algae-control snail.

### 13. Burnup's top shell — *Dactylastele burnupi*
Conchological records report a KwaZulu-Natal locality and shell size around 8–15 mm. A South African hobbyist reports damage to zoanthids, but this is unconfirmed and is retained as a caution rather than a species-wide diet claim. No species-specific captive diet, temperature, tank size or breeding protocol found.

### 14. Textile nerite — *Nerita textilis*
South African and East African rocky-shore sources place it in splash-zone and upper mid-tidal rock crevices. Conchology records South African specimens around 28–46 mm. A local hobbyist reports poor survival in warm aquaria, but this is not a measured thermal limit. No reliable captive temperature range or long-term aquarium protocol found; not recommended for tropical marine stocking on current evidence.

## Implementation

- Updated 13 species records in `src/data/catalogue-research.ts`; updated the canonical Mud Snail record with the *plicatus* subspecies note.
- Corrected accepted names for *Oxystele sinensis*, *Oxystele tabularis* and *Lunella coronata*, preserving previous combinations as searchable aliases.
- Added a populated care profile for *Lunella coronata* using species-specific natural-history and aquarium observations. Retailer targets are explicitly labelled as guidance.
- Kept 12 species at research-candidate status where aquarium evidence is inadequate or conflicting.
- Removed the duplicate *Nassarius arcularia plicatus* entry after merging it into the Mud Snail record.
- No image was assigned; no unsupported exact match was introduced.

## References

- CIESM — *Strombus mutabilis*: https://www.ciesm.org/atlas/Strombusmutabilis.html
- Jeffreys Bay Shell Museum — *Oxystele sinensis*: https://jeffreysbayshellmuseum.wordpress.com/2025/06/13/diloma-sinensis-oxystele-sinensis-an-overview/
- Lasiak (1987), *The reproductive cycles of three trochid gastropods from the Transkei coast*: https://mpaforum.org.za/wp-content/uploads/2016/08/Pondoland-MPA-Lesiak-1987.pdf
- NEMESIS — *Turbo coronatus*: https://invasions.si.edu/nemesis/species_summary/-188
- Reef Cleaners — Crowned Turbo Snail: https://www.reefcleaners.org/crown-turban-snail?Itemid=286
- BiSMaL — *Lunella coronata*: https://www.godac.jamstec.go.jp/bismal/e/view/9023605
- Interaquaristik — *Lunella coronata*: https://www.interaquaristik.de/tiere/meerwasser/niedere-tiere/meerwasser-schnecken/kronenturbanschnecke-lunella-coronata/a-87454
- Harvard MCZbase — *Stomatella rosacea*: https://mczbase.mcz.harvard.edu/name/Stomatella%2Brosacea
- Hardy's Internet Guide — *Stomatella rosacea*: https://conchology.be/?family=TROCHIDAE+STOMATELLINAE&fullspecies=rosacea&shellID=55744&t=263
- Hardy's Internet Guide — *Trochus nigropunctatus*: https://www.conchology.be/?family=TROCHIDAE+TROCHINAE&fullspecies=Trochus+nigropunctatus&shellID=11143&t=263
- Hardy's Internet Guide — *Trochus cariniferus*: https://www.conchology.be/?family=TROCHIDAE+TROCHINAE&fullspecies=Trochus+cariniferus&shellID=14271&t=263
- Smithsonian — Houbrick monograph, *Cerithium citrinum*: https://repository.si.edu/server/api/core/bitstreams/d0cec2fc-e168-4d2b-8515-b0594662f592/content#page=51
- Underwater Kwaj — *Nassarius gaudiosus*: https://www.underwaterkwaj.com/shell/nassarius/Nassarius-gaudiosus.htm
- CIESM — *Nassarius arcularia plicatus*: https://www.ciesm.org/atlas_preview/Nassariusarculariapli.html
- National Museum Wales — *Clanculus atricatena* type record: https://gbmolluscatypes.ac.uk/specimens/1074/Clanculus-atricatena
- Conchology — *Nerita textilis*: https://www.conchology.be/index.php?CODsp=5088000020&Genus=Nerita&species=textilis&t=2204&variety=
- Mollusc World — South African *Nerita* field observations: https://conchsoc.org/sites/default/files/MolluscWorld/MolluscWorld_5.pdf#page=10
- South African marine-snail discussion (discovery lead and anecdotal observations): https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/

**Batch 106 result:** 15 candidate entries screened · 13 species records updated · 1 full care profile · 12 evidence-limited records · 1 subspecies alias merged · 0 new identities · 0 duplicate catalogue entries after merge · 0 images.
