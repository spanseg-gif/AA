# Brackish fish research queue

**Status:** active GitHub research queue. Brackish classification is evidence-led and life-stage-specific; a tolerance statement alone is not sufficient to move a freshwater species into Brackish Water.

## Navigation correction — 27 December 2026

The Brackish Water → Fish → Livebearers subcategory is hidden because the research to date has not established a verified livebearer group for this section. Mollies, guppies and Endlers remain in Fresh Water; salt tolerance alone does not justify Brackish placement. The subcategory is removed from the Brackish navigation taxonomy, not deleted from species data. The directory numbers are generated from the filtered visible subcategory list (`index + 1`), so hiding an item automatically closes the numbering gap and renumbers every item below it. Preserve this behaviour for future hidden/removed list entries.

## Completed research checkpoints

### Brackish fish intake batch 01 — 27 December 2026
Ten new canonical fish listings were added and deployed: African scat, Duncker's river garfish, Zebra blenny, Javanese ricefish, Gulf killifish, Feathered river garfish, Jarbua terapon, New Guinea tiger perch, Paradise threadfin and Indian ricefish. Each has an individual research-incomplete profile and ten distinct Feeding fields. They are not completed stocking approvals.

Deployment verification: GitHub Actions workflow #1612 / run `52156696934` passed build, tests, Pages publication, live bundle/inventory/deployed-commit checks and Chromium. Deployed commit: `bfe6c3c7105a9c2b66ae219fb17b9adcf152849b`.

### Brackish fish profile batch 02 — 27 December 2026
Ten existing canonical listings were enriched without creating catalogue rows or changing inventory counts:
- Green chromide — `etroplus-suratensis`
- Orange chromide — `pseudetroplus-maculatus`
- Bumblebee goby — `brachygobius-doriae`
- Knight goby — `stigmatogobius-sadanundio`
- Violet goby (dragon goby) — `gobioides-broussonnetii`
- Empire gudgeon — `hypseleotris-compressa`
- African moony — `monodactylus-sebae`
- Spotted scat — `scatophagus-argus`
- Figure-eight puffer — `dichotomyctere-ocellatus`
- Green spotted puffer — `dichotomyctere-nigroviridis`

Each profile includes identification, adult size/footprint, habitat, available water data, setup, behaviour, diet, breeding, compatibility assessment, South African legal-status hold, References at the bottom and ten distinct Feeding fields. Unsupported values remain unresolved. The records remain research-incomplete and are not stocking approval.

**Important classification cautions retained:**
- Green and Orange chromides are naturally euryhaline, primarily associated with brackish estuaries/coastal lagoons, and also have freshwater records.
- Bumblebee goby occurs in fresh and brackish habitats; trade misidentification among Brachygobius species is common.
- Knight goby occurs in estuarine zones but is more often recorded in freshwater; low-brackish aquarium guidance is not a universal requirement.
- Violet goby is a large estuarine fish; aquarium guidance favours brackish water, despite broad natural salinity records.
- Empire gudgeon juveniles use estuaries, while adults commonly occupy lower rivers; seawater tolerance is not an adult marine requirement.
- African moony and Spotted scat have life-stage-dependent needs; juvenile brackish care must not be presented as the adult long-term target. Adult marine capacity is required.
- Figure-eight puffer sources conflict: Seriously Fish reports frequent brackish occurrence and a possible longevity benefit around 1.005 SG, while AquaInfo argues it should not be treated as a brackish species. The profile preserves the disagreement and does not prescribe 1.005 SG as mandatory.
- Green spotted puffer occurs in both freshwater and coastal brackish habitats; no universal life-stage transition schedule is claimed.

**Deployment status:** Batch 02 is deployed and verified in GitHub Actions run #1627 (`52159462153`), commit `ccf6337988884207438bf96b40fa1d7346aab1b1`. Build, regression tests, Pages publication, live inventory/deployed-commit checks and Chromium all passed.

## Brackish fish profile review batch 03 — 27 December 2026

Six existing canonical listings were enriched; no new catalogue rows were created:
- Silver moony — `monodactylus-argenteus`
- Spotbanded scat — `selenotoca-multifasciata`
- Royal twig catfish — `sturisoma-panamense`
- Banded archerfish — `toxotes-jaculatrix`
- Smallscale archerfish — `toxotes-microlepis`
- Spotted archerfish — `toxotes-chatareus`

Each profile now has ten distinct Feeding fields, practical adult/juvenile/fry guidance with unknown schedules explicitly qualified, and source references only at the bottom. Unsupported lifespan, captive breeding, salinity-transition, health and South African legal details remain unresolved. All six remain research-incomplete and are not stocking approval.

**Classification refinement:**
- Silver moony: juvenile freshwater entry is documented; adults are associated with estuarine/coastal and marine habitats, and breeding occurs at sea. Freshwater tolerance is not adult freshwater suitability.
- Spotbanded scat: adults commonly school in estuaries/river mouths; juveniles commonly enter freshwater. Naturally recorded across fresh, brackish and marine environments; no universal captive salinity target is asserted.
- Royal twig catfish: reclassified to Freshwater only. The accepted taxonomic account identifies freshwater river habitat and FishBase country records list freshwater salinity. A broad FishBase environment tag includes brackish, but no specific natural brackish population or brackish husbandry need was established.
- Banded archerfish: primarily brackish mangrove/estuary; freshwater occurrence is rare and does not establish a freshwater adult target.
- Smallscale archerfish: primarily freshwater river-associated; brackish occurrence is recorded but no routine salinity requirement is established.
- Spotted archerfish: naturally occurs in both freshwater and brackish habitats; wild breeding is reported in both. Do not transfer Banded Archerfish marine-spawning assumptions to this species.

Source module: `src/data/brackish-fish-research-batch-03.ts`. Profile-map integration commit: `e5170485b46afa773b61b74fe5c045b7af72eddf`. Regression coverage added. Deployment verification for the new batch is pending.

## Remaining brackish-assigned fish requiring profile review
The previous priority review list (Silver moony, Spotbanded Scat, Royal Twig Catfish and the three Archerfish profiles) is now covered by batch 03. Further candidates must be selected only after checking the existing GitHub inventory, canonical identity and natural habitat evidence; do not pad a batch with salt-tolerant freshwater species.

## Research requirements for every further candidate
- Verify canonical scientific identity, common-name aliases and trade-label uncertainty before editing.
- Separate natural habitat, life-stage distribution and captive tolerance. Do not infer brackish classification from salt tolerance alone.
- Record salinity as ppt or SG only when the source gives it; state the life stage and context. Do not convert a broad tolerance into a universal aquarium target.
- Research adult size and footprint, temperature, pH, hardness, diet, behaviour, breeding and parental care.
- Include all ten distinct Feeding fields. If no species-specific feeding schedule exists, say a daily schedule is a practical starting point, not a verified species-specific schedule.
- Keep sources only in one deduplicated References section at the bottom of each profile; no inline website names or citations in factual fields.
- Check South African import, possession, collection and invasive-species rules against current official sources. Unknown status remains explicitly unverified.
- Use only exact-identity images with reuse permission/licence verified; do not allocate an image because a similar species photo exists.
- Keep research-incomplete status visible internally. Do not enable compatibility or stocking advice merely because a draft profile exists.

### Water-type cross-list refinement — 27 December 2026
- Bumblebee goby is listed in Freshwater and Brackish because natural populations are recorded in both habitats.
- Violet goby is listed in Freshwater, Brackish and Marine because natural freshwater, estuarine and marine/offshore records are documented. Aquarium husbandry guidance still favours brackish conditions; cross-listing natural occurrence is not a recommendation to keep it in freshwater.
- The fish inventory remains 762 unique rows; current assignments are 704 freshwater, 25 brackish, 12 marine and 54 water-type-pending (overlapping assignments).
- No new rows were added. The regression test now expects the corrected freshwater assignment count.


## Approved brackish research source set — 27 December 2026

The following user-supplied sources are now part of the active research workflow. Use them to discover candidates and cross-check species-level husbandry; they are research references only, not catalogue entries, endorsements, stocking approvals or public shop links.

1. Wazeer's Aquariums — Brackish Water Fish: https://www.wazeersaquariums.co.za/tropical/brackish-water-fish
   - South African trade-discovery source. Current page groups monos/archers, puffers and scats and lists 8 Spotted Puffer, Archerfish, Arrowhead Puffer, Bumblebee Goby, Dwarf Pea Puffer, Figure 8 Puffer, Golden Archerfish, Green Scats, Hairy Puffer, Mono Angel/Finger Fish, Ruby/Red Scats, Silver Scats, Sole Fish and Yellow Tip Mono Angel.
   - The page explicitly labels Arrowhead Puffer and Dwarf Pea Puffer as 100% freshwater; do not classify them as brackish from this page. The Hairy Puffer description appears internally inconsistent (it repeats a Dwarf Pea Puffer note); species identity and salinity must be independently verified before use.
   - Product presence or local availability is not proof of natural habitat, adult salinity requirement, legal permission or long-term aquarium suitability. Ignore price/stock data in AA.
2. LiveAquaria — Brackish Fish collection: https://www.liveaquaria.com/collections/brackish-fish
   - Trade-discovery source only. Collection currently includes monos, scats, Figure-eight Puffer, Bumblebee Goby and other listings; it also includes several mollies and Licorice Gourami. Do not treat collection placement as proof that every listed species is a true brackish fish or needs brackish water. Check accepted identity, natural distribution and life-stage ecology independently.
3. Aqueon — Brackish Fish Care Guide: https://www.aqueon.com/resources/care-guides/brackish
   - General husbandry context for estuaries, salinity, alkalinity, filtration, substrate, cover and compatibility. Its broad SG/pH/alkalinity ranges are not species-specific targets and must not be copied into individual profiles without species evidence. Its own list mixes species with different adult sizes, behaviours and salinity needs.
4. Aquarist Atlas — Oddballs & Brackish: https://www.aquaristatlas.com/oddballs/
   - Species-level discovery and research source. The page distinguishes 30 brackish fish from other oddball groups and warns that some brackish species need more marine salt as they mature. Open each individual species account; do not treat the full 104-species oddball section as a brackish list. Atlas text/compiled content is copyrighted; use underlying facts with source attribution in the profile References section and do not copy its prose or photographs without permission/licence.

### Initial source reconciliation notes
- Wazeer's trade list and LiveAquaria's collection overlap with existing brackish work, including scats, monos, archerfish, Figure-eight Puffer and Bumblebee Goby. Resolve each against canonical catalogue IDs and aliases before editing; do not add duplicate rows.
- LiveAquaria's mollies are not automatically brackish catalogue candidates. Salt tolerance or retailer collection placement alone is insufficient; freshwater-default livebearers remain freshwater unless a naturally brackish population and relevant life-stage evidence justify a cross-list.
- Aqueon's general SG range is contextual only. Each profile must record the source's units, species, life stage and context; no universal salinity schedule is inferred.
- Atlas candidates such as tigerfish, soles, threadfins, morays and other estuarine taxa require individual checks for aquarium practicality, adult size and identity. Do not pad a batch with marine/large public-aquarium species or freshwater taxa that merely tolerate salt.
- All profile source names and links remain consolidated in one deduplicated References section at the bottom. Do not place inline source names in factual profile fields.


## Brackish fish profile batch 04 — in progress (6 of 10)

### Indian Tongue Sole — `brachirus-panoides`
- Added a new canonical catalogue research entry and individual research-incomplete profile. No existing record with this canonical ID was found in the active catalogue research data.
- Primary/common name: Indian Tongue Sole. Search aliases: Freshwater Sole, False Freshwater Sole, False Pan Sole, Pan Sole, Tonguefish, Euryglossa panoides and Synaptura panoides. The latter two are older scientific combinations, not separate species.
- Identity: Brachirus panoides (Bleeker, 1851), Soleidae. Confirmed against Eschmeyer's Catalog of Fishes and FishBase.
- Habitat: euryhaline; recorded in freshwater and brackish conditions, particularly estuaries and lower river reaches from Thailand to Indonesia. Juveniles have been collected in freshwater. Do not assume every traded specimen has the same collection salinity.
- Adult size: about 20 cm total length. Broad bottom footprint and fine soft sand are important. A specialist source recommends a large aquarium (151–341 L class); this is retained as a specialist recommendation, not a validated minimum.
- Feeding: benthic invertebrates; sinking bloodworm, brine shrimp and finely chopped seafood are reported aquarium foods. It is a slow bottom feeder; target feeding in the evening is advised, and faster tankmates can outcompete it.
- Salinity: a slight salt addition is recommended by an aquarium specialist for long-term keeping, but no exact universal SG/ppt target is established. Species-specific temperature, pH and hardness, captive lifespan, growth, health sensitivities and breeding remain unresolved.
- Image: no exact-identity reusable image cleared. Atlas/Aquarium Glaser photos are copyrighted and used on the Atlas with permission; that does not grant AA reuse permission.
- References are consolidated at the bottom of the profile. South African legal/import status remains unverified. The profile remains research-incomplete and is not stocking approval.
- Applied in GitHub files: `src/data/brackish-fish-research-batch-04.ts`, `src/data/fish-research-profiles.ts`, and `src/data/catalogue-research.ts`. Candidate research batch ID 55.

### Source-list corrections and exclusions
- Wazeer's Hairy Puffer product page identifies the fish as Tetraodon baileyi; current Eschmeyer's Catalog of Fishes treats it as valid `Pao baileyi`, native to the freshwater Mekong basin. Exclude it from Brackish Water despite its placement on the brackish shop category.
- Wazeer's Yellow Tip Mono Angel page gives only `Monodactylus sp.` and a broad, unsupported range claim. Do not map it to African Moony, Silver Moony or another species until a diagnostic identity is supplied.
- Wazeer's Sole Fish page identifies Brachirus panoides; this is now verified as the Indian Tongue Sole entry above. Keep “Freshwater Sole” as a trade alias, not the sole primary name.
- Brachirus villosus appears in the Atlas mixed brackish list but its species account describes a freshwater fish of New Guinea. Exclude from Brackish Water unless stronger brackish habitat evidence is found.
- Catathyridium jenynsii is a freshwater South American sole; exclude from Brackish Water. Datnioides undecimradiatus is a Mekong river tiger perch and should not be treated as brackish solely because it appears in the mixed Atlas list.
- The remaining Atlas species are still under review. Do not complete batch 04 or claim a ten-fish batch until ten distinct candidates pass identity, habitat/life-stage, existing-ID and aquarium-practicality checks.


### Additional batch 04 profiles added — 27 December 2026
Five further canonical records and research-incomplete profiles were added; none duplicates the previously enriched batch 02/03 IDs:

- **Grunting Toadfish** — `allenbatrachus-grunniens`: estuarine/marine bottom predator, about 30 cm TL; venomous dorsal and likely opercular spines. Salt-addition guidance exists but is source-specific (5–15 g/L), not a universal salinity prescription. Small fish are prey.
- **Kottelat's Moony** — `monodactylus-kottelati`: small species, maximum about 7.8 cm SL, known from Sri Lanka and eastern India. FishBase records brackish/marine; Atlas also reports freshwater, so freshwater assignment remains withheld pending stronger locality evidence. Do not copy Silver/African Moony care values.
- **Speckled Tonguesole** — `cynoglossus-puncticeps`: maximum about 35 cm SL; freshwater, brackish and marine records, from continental shelf sand/mud, lower rivers and estuaries. Marked not suitable for ordinary home community aquariums; specialist husbandry remains sparse.
- **Four-barred Tigerfish** — `datnioides-polota`: about 30 cm SL; brackish river mouths/coastal lagoons and freshwater above tidal influence. Specialist source gives 180 × 60 cm base and recommends brackish water; predatory and not a small community fish.
- **Paradise Threadfin** — `polynemus-paradiseus`: about 30 cm reported, but FishBase length notation is NG and must not be silently converted to SL/TL. Estuarine fish that enters freshwater during breeding season; natural diet includes crustaceans, small fish and benthic organisms. Large specialist aquarium; not ordinary community stock.

All five have ten distinct Feeding fields with unknown schedules explicitly qualified. Captive lifespan, detailed reproductive biology, exact salinity transitions and South African legal/import checks remain unresolved where noted. Each profile has its own bottom-only References section. No images were assigned because no separate AA reuse licence was cleared for the matching Atlas/Aquarium Glaser photos. Research-incomplete status remains in force; these are not stocking approvals.

### Batch 04 exclusions confirmed
- `Brachirus villosus` — species account identifies a freshwater New Guinea sole, not a brackish candidate.
- `Catathyridium jenynsii` — freshwater Paraná/Uruguay basin sole, not a brackish candidate.
- `Datnioides undecimradiatus` — freshwater Mekong river tiger perch; not assigned to Brackish on the basis of the mixed Atlas grouping.
- `Platycephalus indicus` — very large flathead (about 100 cm TL) with coastal/marine context; not included in the aquarium-focused brackish batch.
- `Tetraodon baileyi` (currently accepted as `Pao baileyi`) — freshwater Mekong puffer; excluded despite the supplier category placement.
- “Yellow Tip Mono Angel” remains unresolved as `Monodactylus sp.`; no species-level catalogue entry until identity is verified.


## Additional approved source — AquariumStoreDepot (27 December 2026)

5. AquariumStoreDepot — 15 Best Brackish Water Fish: https://aquariumstoredepot.com/blogs/news/brackish-water-fish
   - Use as a discovery and cross-check source, not as a species authority or automatic Brackish Water classification.
   - Its article explicitly mixes naturally brackish/estuarine fish with freshwater species that tolerate some salt. Mollies, Guppies, Endlers, Kribensis, Golden Wonder Killifish and Orange Chromides must not be added to the Brackish catalogue solely because this article says they can tolerate brackish conditions. Keep the existing freshwater-default rule for livebearers and freshwater species.
   - The article includes useful discovery leads already present in AA's work: Archerfish, Scats, Monos, Green Spotted Puffer, Figure-eight Puffer, Bumblebee Goby and Dragon Goby. Resolve each against canonical IDs and existing profiles before making changes.
   - Its Banded Banjo Catfish and Colombian Shark Catfish entries need particular caution: confirm taxonomic identity, actual estuarine life history, adult salinity progression, and whether the large adult size makes home-aquarium keeping unsuitable. Do not adopt the article's tank sizes or SG figures without species-specific verification.
   - Article salinity ranges and group-size recommendations are secondary husbandry claims; corroborate independently before placing them in individual profiles. No general SG range should be copied across species.
   - Keep the article URL in the single bottom References section of any profile where its information is actually used. Do not copy its prose, product links or images.


## Brackish fish intake and profile batch 05 — 27 December 2026

Three new canonical fish entries were added to the GitHub register and connected to individual research-incomplete profiles; no duplicate IDs were created:

- **Banded Banjo Catfish** — `platystacus-cotylephorus`: primarily brackish estuarine/coastal habitat, with freshwater records and reported movement into freshwater. Captive salt addition is optional; do not prescribe a universal SG/ppt.
- **Neon Blue-eye** — `pseudomugil-cyanodorsalis`: naturally associated with mangrove creeks and estuaries, recorded from freshwater through marine and hypersaline conditions. Species-specific captive guidance is available, but salinity recommendations differ and must not be treated as mandatory for every locality.
- **Inconspicuous Blue-eye** — `pseudomugil-inconspicuus`: found in mangrove swamps and saline creeks, with freshwater adaptation documented. It is rare and delicate in captivity; its community-suitability verdict is **No** for routine stocking pending better captive husbandry evidence.

All three profiles include the ten distinct Feeding fields and bottom-only References. Unknown captive parameters remain unresolved. No exact-identity reusable images were cleared; no image assignments were made. Current South African legal/import status remains unverified. These entries are research-incomplete and are not stocking approval.

**Inventory change:** 762 → 765 unique canonical fish rows. Water-type assignments are now 707 freshwater, 28 brackish, 14 marine and 54 pending (overlapping assignments). Reserved fish photo slots are now 765; cleared image assignments did not increase.

**Source module:** `src/data/brackish-fish-research-batch-05.ts`. Profiles are integrated into `src/data/fish-research-profiles.ts`; candidate research notes are in `src/data/catalogue-research.ts`. Regression coverage was added. Deployment verification: **Completed & verified** in [GitHub Actions run #1692](https://github.com/spanseg-gif/AA/actions/runs/52170613598), source commit `4a2506b92ce36a8b3e5f327a271775ecb807d205`. Regression tests (43/43), TypeScript/Vite build, Pages publication, live site/bundle/inventory/deployed-commit checks and Chromium launch all passed. The 16-item Brackish round remains in progress; three research items are completed so far.


## Brackish fish intake and profile batch 06 — 27 December 2026

Two new research-incomplete canonical profiles were added:

- **Colombian Shark Catfish** — `ariopsis-seemanni`: naturally coastal brackish/marine and river-associated; juveniles move upstream into freshwater, adults return toward coastal habitat. Reaches approximately 44.4 cm TL; requires exceptional facilities and has venomous fin spines. Not a routine home-aquarium stocking choice.
- **Elegant Paradise Fish** — `polynemus-multifilis`: documented from lower rivers and estuaries in Thailand and Indonesia, over sandy/muddy bottoms. Reaches approximately 28 cm SL and eats crustaceans and small fish. Captive parameters and tank footprint are not established; not a routine home-aquarium stocking choice.

Both profiles have ten Feeding fields, bottom-only References and explicit unresolved research. Neither has an exact-identity reusable image cleared. South African legal/import status remains unverified.

**Inventory change:** 765 → 767 unique canonical fish rows. Water-type assignments are now 709 freshwater, 30 brackish, 15 marine and 54 pending (overlapping assignments). Reserved fish photo slots increase to 767; cleared image assignments remain 27. Batch 06 is implemented in `src/data/brackish-fish-research-batch-06.ts`; build, deployment and live verification pending.


## Completed research — Batch 07 (27 December 2026)

- **Four-eyed Sleeper** — `bostrychus-sinensis`: naturally inshore/estuarine; FishBase lists marine, brackish and freshwater environments and an amphidromous life history. Maximum about 22 cm SL; wild diet includes crustaceans and small fish. Captive care remains poorly documented; No for routine community stocking.
- **Duckbill Sleeper** — `butis-butis`: brackish estuary/lagoon/mangrove fish that also enters tidal freshwater. Maximum about 12 cm SL. Published specialist aquarium guidance: 22–27°C, pH 7.0–8.5, 10–20 dGH, and a 75 × 30 cm base for one specimen. Territorial nocturnal ambush predator, usually solitary; small fish/invertebrates are prey. Conditional only for specialist solitary keeping.
- **Dusky Sleeper** — `eleotris-fusca`: adults inhabit freshwater, lagoons and estuaries; juveniles use more saline mangrove areas and larvae have a marine dispersal phase. Maximum about 26 cm TL. Wild spawning on submerged fine-leaved plants; female tends/fans eggs and loosely guards fry briefly. Captive care remains incomplete; No for routine community stocking.
- All three have ten Feeding fields and bottom-only References in `src/data/brackish-fish-research-batch-07.ts`. No exact-identity reusable images were cleared; South African legal status remains unverified.
- Canonical inventory: 770 unique fish rows; 712 freshwater, 33 brackish, 17 marine and 54 pending assignments (overlapping water types). Build/deployment verification pending.


## Brackish fish profile batch 08 — completed research intake (10 of 10)

Ten distinct canonical fish records are now allocated to Brackish Batch 08. The nine additional records were checked against the GitHub-only canonical register before allocation; no duplicate IDs were found. Each profile is connected to src/data/fish-research-profiles.ts and includes the twelve-section research structure, ten separately labelled Feeding fields, bottom-only References, explicit unresolved items and a research-incomplete status.

### Batch 08 fish

1. **Leaf Goblinfish** — *Neovespicula depressifrons* · neovespicula-depressifrons
   - Coastal brackish/marine waspfish; juveniles have freshwater records, which do not establish long-term freshwater suitability.
   - About 10 cm TL; ambush predator with venomous-spined handling risk. One aquarium report describes 1–2 ppt, while another specialist account recommends brackish or marine water. No universal salinity target is claimed.
   - **Community verdict: No** for routine community stocking.

2. **Tiger Dwarf Goby** — *Mugilogobius tigrinus* · mugilogobius-tigrinus
   - Tiny mangrove-creek goby, about 2.25 cm SL; natural brackish habitat.
   - Captive hatchery breeding and seed production have been achieved. Substrate spawner with parental care; 500–750 eggs per spawning reported. Local captive reports describe hard alkaline freshwater and low-brackish maintenance, but this is not proof of a natural freshwater population or a universal salinity target.
   - **Community verdict: Conditional** for mature, species-focused nano systems; long-term husbandry still needs confirmation.

3. **Chiseltooth Goby** — *Mangarinus waterousi* · mangarinus-waterousi
   - About 4.8 cm SL; mangrove type locality and amphidromous life history, with freshwater, brackish and marine records.
   - Captive hatchery breeding achieved; substrate spawner with parental care and 800–1,000 eggs per spawning reported. Home-aquarium water, feeding and social needs remain poorly documented.
   - **Community verdict: Conditional** pending reliable home-aquarium husbandry evidence.

4. **Mud Sleeper** — *Butis koilomatodon* · butis-koilomatodon
   - About 10.7 cm TL; tidal-estuary species with freshwater, brackish and marine records.
   - Predatory and quarrelsome toward conspecifics; small fish and shrimp may be eaten. A specialist source suggests 5–10 g/L salt for long-term care, but this is not a universal requirement.
   - **Community verdict: Conditional** only for specialist housing with robust tankmates; solitary keeping is the cautious default.

5. **Java Fat-nose Goby** — *Pseudogobius javanicus* · pseudogobius-javanicus
   - Small mangrove and tidal-estuary goby, about 3.4 cm SL in a museum account; another field account reports up to about 6 cm.
   - Wild diet includes small fishes and invertebrates. Captive salinity, group size, feeding and breeding remain unresolved.
   - **Community verdict: Not assessed** due to inadequate captive evidence.

6. **Bald Glassy** — *Ambassis gymnocephalus* · ambassis-gymnocephalus
   - About 16 cm TL; shallow estuaries and tidal creeks, with African range extending south to Algoa Bay.
   - Freshwater, brackish and marine records. Freshwater tolerance is reported only within a narrow 23–26°C temperature band. No verified aquarium footprint or complete captive parameter profile.
   - **Community verdict: No** for routine small community aquariums; predatory diet includes crustaceans, small fish, eggs and larvae.

7. **Scalloped Perchlet** — *Ambassis nalua* · ambassis-nalua
   - About 12.5 cm TL; usually in brackish bays and estuaries, entering freshwater and mangrove-lined tidal creeks.
   - Captive water targets, group behaviour, diet and breeding remain unverified.
   - **Community verdict: Not assessed** due to limited captive evidence.

8. **Estuarine Glass Perchlet** — *Ambassis macracanthus* · ambassis-macracanthus
   - About 10.5 cm SL; brackish estuaries and lower freshwater streams, usually within about 10 km of the sea.
   - Species-specific aquarium parameters, social needs, diet and breeding remain unresolved.
   - **Community verdict: Not assessed** due to limited captive evidence.

9. **Spotted Green Goby** — *Acentrogobius viridipunctatus* · acentrogobius-viridipunctatus
   - About 16.5 cm TL; primarily brackish tidal waters, estuaries, lagoons and sandy-mud bays, with freshwater records.
   - Captive diet, footprint, water targets and social behaviour remain poorly documented.
   - **Community verdict: No** for routine community stocking pending captive-care evidence.

10. **Slender Glassy** — *Ambassis natalensis* · ambassis-natalensis
    - About 10 cm SL; South African east-coast records from KwaZulu-Natal south to Algoa Bay, with freshwater, brackish and marine records.
    - Local occurrence does not authorise collection. Captive husbandry and South African collection/possession rules remain unverified.
    - **Community verdict: Not assessed** due to limited captive evidence.

### Batch 08 classification and quality controls

- Water-type assignments reflect documented natural occurrence, not a recommendation to keep every population at every salinity. Broad euryhaline records are not converted into universal captive SG targets.
- Tiger Dwarf Goby remains Brackish only in the catalogue despite reports of hard-freshwater captive tolerance.
- Java Fat-nose Goby remains Brackish only because the reviewed evidence centres on mangroves and tidal estuaries; no broad cross-list is inferred.
- Mud Sleeper, Chiseltooth Goby and the glassfishes are cross-listed only where natural freshwater/brackish/marine records or amphidromous life history support it.
- No mudskippers were included. Their exposed-land, humid-air and amphibious enclosure requirements are outside the aquarium-only fish scope.
- No exact-identity image with a verified AA reuse licence was cleared for any of the ten records. Do not use lookalike fish photographs.
- South African import, possession, collection, transport and invasive-species status remains unverified for these records. South African native range does not grant collection permission.
- All ten records remain research-incomplete and are not completed care profiles or stocking approvals.

**Inventory change:** 771 → 780 unique canonical fish rows. Water-type assignments: 719 freshwater, 43 brackish, 25 marine and 54 pending (assignments overlap). Reserved fish photo slots: 780. Cleared fish image assignments remain 27.

**GitHub files:** src/data/brackish-fish-research-batch-08.ts, src/data/fish-research-profiles.ts, src/data/catalogue-research.ts, src/data/aquarium-catalog.ts, docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md and verification/fish-catalogue-population.test.cjs.

**Deployment:** Completed & verified in GitHub Actions run #1765 (`52178970989`), commit `aa3de99cf05a7a65e28c9339a2317b4eaa20cc45`. Build/tests, Pages publication, live inventory/deployed-commit checks and Chromium app launch passed. This confirms deployment only; it does not certify research completeness or image/legal clearance.


## Batch 08 research audit — expanded and applied 28 December 2026

A species-by-species evidence audit was completed after the earlier deployment confirmation. The previous deployment established that the ten draft records were present in the live app; it did not establish that the research was complete. New evidence has now been applied to the profile source for Tiger Dwarf Goby, Chiseltooth Goby, Mud Sleeper, Bald Glassy, Scalloped Perchlet, Estuarine Glass Perchlet, Spotted Green Goby and Slender Glassy. The other two records (Leaf Goblinfish and Java Fat-nose Goby) were rechecked and their existing species-specific evidence and unresolved items retained.

Key corrections/additions:
- Tiger Dwarf Goby: added 2026 husbandry observations on salinity, water conditions, social behaviour, cover/jumping, natural and captive diet, egg guarding and larval feed-weaning. These remain source-reported observations, not universal husbandry guarantees.
- Chiseltooth Goby: added egg dimensions, incubation time, spawning interval and sexual dimorphism from the 2024 institutional annual report. A conflict between the public 2025 fecundity estimate (800–1,000) and 2024 annual-report estimate (1,150 ± 120) is explicitly preserved.
- Mud Sleeper: added wild multi-spawning/year-round reproductive evidence and batch fecundity (3,085–32,087 eggs); not represented as a captive breeding protocol.
- Bald Glassy: expanded diet using southern African field ecology, including crustaceans, zooplankton and winter fish-egg predation.
- Scalloped Perchlet: added field diet and batch-spawning data, with locality-specific limits stated.
- Estuarine Glass Perchlet: added 2024 wild feeding study showing generalist omnivory with herbivorous tendency.
- Spotted Green Goby: added reported mollusc/crustacean/fish diet and year-round mangrove-estuary spawning/life-cycle observations.
- Slender Glassy: corrected the earlier gap statement; southern African diet research exists and is now included, alongside the 2025 regional monograph.

Full evidence log: `research/catalogue/fish/brackish-batch-08-research-audit-2026-12-28.md`.

Updated application source: `src/data/brackish-fish-research-batch-08.ts`. All ten records remain `research-incomplete`; captive care, legal status, and licensed image clearance are not complete. This audit is an applied research expansion, not a final profile-completion claim. New deployment and regression verification are pending.

## Brackish fish research intake — Batch 09 (28 December 2026)

**Status: Implemented in GitHub; deployment and live verification pending.** Batch 09 is a new ten-species allocation. The previously proposed ten names were not reused because they were already the Batch 01 allocation. Each Batch 09 identity was checked against the GitHub-only canonical register before allocation; all ten IDs are new and unique.

1. **Estuarine Roundherring** — *Gilchristella aestuaria* (gilchristella-aestuaria)
   - Southern African estuarine-dependent shoaler; some coastal freshwater lake populations are also documented. Wild plankton diet and spawning ecology are well studied; captive group size, food acceptance and footprint remain unresolved.
2. **Cape Silverside** — *Atherina breviceps* (atherina-breviceps)
   - Southern African endemic with estuarine breeding populations and coastal marine/freshwater-lake records. Shoaling, plankton/crustacean diet and plant-attached eggs are documented; captive husbandry remains incomplete.
3. **Commerson’s Glassy** — *Ambassis ambassis* (ambassis-ambassis)
   - Eastern South African to western Indian Ocean resident estuarine glassfish. Field diet includes planktonic crustaceans, insects and fish fry/larvae; marked No for routine community stocking because small fish may be prey.
4. **Rainwater Killifish** — *Lucania parva* (lucania-parva)
   - Western Atlantic coastal killifish, usually associated with brackish vegetated habitats but also freshwater/marine records. A source reports it is difficult to maintain in aquariums; conditional specialist profile only.
5. **Mummichog** — *Fundulus heteroclitus* (fundulus-heteroclitus)
   - Resident salt-marsh/tidal-creek killifish with occasional freshwater use. Intertidal behaviour and population-specific aerial egg incubation make it unsuitable for routine community recommendations.
6. **Hogchoker** — *Trinectes maculatus* (trinectes-maculatus)
   - Western Atlantic coastal/estuarine flatfish that enters freshwater and migrates downstream to spawn. Benthic invertebrate feeder requiring soft substrate; routine community stocking not recommended.
7. **Gulf Pipefish** — *Syngnathus scovelli* (syngnathus-scovelli)
   - Western Atlantic bay/estuary pipefish among vegetation; male broods embryos in a tail pouch. Specialised feeding and incomplete captive husbandry; No for ordinary community aquariums.
8. **Sheepshead Minnow** — *Cyprinodon variegatus* (cyprinodon-variegatus)
   - Euryhaline coastal pupfish of estuaries, salt marshes and lagoons; captive maintenance and breeding reported. Conditional species-focused housing because breeding males can be territorial.
9. **Diamond Killifish** — *Adinia xenica* (adinia-xenica)
   - Small brackish coastal killifish associated with shallow vegetated lagoons and salt marshes; prolonged freshwater exposure may be harmful. Conditional specialist brackish profile.
10. **Estuary Glassfish** — *Ambassis marianus* (ambassis-marianus)
    - Eastern Australian endemic associated with brackish mangrove estuaries, tidal creeks and lower freshwater streams; schools in natural habitat. Captive parameters, diet and breeding remain unresolved.

**Research controls:** all ten have twelve research sections, ten distinct Feeding fields, References consolidated at the bottom, common names as primary labels, and explicit unresolved items. Water-type cross-listing reflects documented natural occurrence, not captive salinity schedules. No exact-identity image reuse licence was cleared for any Batch 09 fish. South African import, possession, collection and transport status remains unverified; no local collection permission is implied. All ten remain research-incomplete and are not stocking approvals.

**Inventory:** 782 → 792 unique canonical fish records; water-type assignments now 730 freshwater, 53 brackish, 32 marine and 54 pending (overlapping assignments). Photo slots 792; cleared fish image assignments remain 27.

**GitHub files:** src/data/brackish-fish-research-batch-09.ts, src/data/fish-research-profiles.ts, docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md, src/data/aquarium-catalog.ts, and verification/fish-catalogue-population.test.cjs.


## Brackish fish research intake — Batch 10 (28 December 2026)

**Status: Implemented in GitHub; build, deployment and live verification pending.** Ten new canonical identities were screened against the GitHub-only 792-row register and added as Batch 10. The selection uses southern African estuary research and life-stage evidence; no mudskippers are included because their exposed-land and humid-air requirements are outside the aquarium-only fish scope.

1. **Kappie Blenny** — *Omobranchus woodi* (`omobranchus-woodi`)
   - Southern African endemic recorded from Mlalazi to the Berg Estuary; especially associated with rocky lower reaches of permanently open estuaries. Shy, burrowing blenny; male guards summer nests. Newly hatched larvae leave on ebb tide and return as postlarvae.
2. **Super Klipfish** — *Clinus superciliosus* (`clinus-superciliosus`)
   - Coastal and estuary-associated clinid found among stones and submerged plants in lower Cape estuaries and tide pools. Viviparous; recorded salinity 8–42. Large adults eat gobies and hermit crabs; not community stock.
3. **River Goby** — *Glossogobius callidus* (`glossogobius-callidus`)
   - Southern African endemic in both freshwater rivers and estuaries. Benthic camouflage, small invertebrate diet and guarded egg nests beneath rocks are documented. Freshwater and brackish listings reflect actual habitat occurrence.
4. **Naked Goby** — *Croilia mossambica* (`croilia-mossambica`)
   - Rare, very small burrowing goby of freshwater coastal lakes and brackish estuaries. Constructs sand burrows and feeds on slow-moving benthic invertebrates. Males guard adhesive eggs; older regional conservation material warns that local collection requires permits and captive breeding potential is poor.
5. **Knysna Sandgoby** — *Psammogobius knysnaensis* (`psammogobius-knysnaensis`)
   - Southern African endemic of sandy estuary-mouth and channel habitats. Spawns in estuaries and marine waters; larvae are exported to sea at nocturnal high tide and later return. Feeds mainly at night on small benthic invertebrates.
6. **Cape Halfbeak** — *Hyporhamphus capensis* (`hyporhamphus-capensis`)
   - Southern African endemic of estuarine and coastal waters, often near submerged aquatic plants. Recorded salinity 1–42 and occasional freshwater entry. Juveniles eat small invertebrates; larger fish also consume macrophytes and plant-associated bivalves.
7. **Prison Goby** — *Caffrogobius gilchristi* (`caffrogobius-gilchristi`)
   - Southern African endemic found in estuaries and marine tidal pools, often among macrophytes. Breeds mainly September–January; eggs attach to submerged objects and larvae leave on ebb tide. Wild diet includes small crustaceans, worms, insect larvae and small fish.
8. **Short-tailed Pipefish** — *Microphis brachyurus* (`microphis-brachyurus`)
   - Indo-Pacific species recorded on the east African coast to KwaZulu-Natal. Juveniles/subadults are usually estuarine; adults occur upstream in freshwater. Male carries eggs in a tail brood pouch; specialised live-prey feeding is a major unresolved captive-care issue.
9. **Longsnout Pipefish** — *Syngnathus temminckii* (`syngnathus-temminckii`)
   - Common in southern African estuaries and submerged eelgrass, also recorded offshore. Male broods embryos; breeding occurs in estuaries and sea. Feeds on copepods and amphipods; a reported mass mortality near 32°C is an important caution, not a captive target.
10. **Speartail Goby** — *Oxyurichthys keiensis* (`oxyurichthys-keiensis`)
    - Small western Indian Ocean goby reaching the upper reaches of southern African estuaries. The local monograph reports it as estuarine-only in southern Africa, with a recorded salinity range of 1–35; diet is dominated by small crustaceans and polychaetes. Life-history information is sparse.

**Research controls:** ten new IDs; common names are primary labels; each profile has twelve research sections, ten distinct Feeding fields, bottom-only References and explicit unknowns. Water tags follow natural habitat/life-stage records, not salt tolerance alone. All ten remain **research-incomplete** and are not completed care profiles or stocking approvals. No exact-identity image reuse licence has been cleared. South African legal/import/collection status remains unverified; the Naked Goby has a historic local permit warning requiring current official confirmation.

**Inventory:** 792 → 802 unique canonical fish records; water-type assignments now 734 freshwater, 63 brackish, 39 marine and 54 pending (overlapping assignments). Photo slots 802; cleared fish image assignments remain 27. Build, deployment and live verification are pending.

**GitHub files:** `src/data/brackish-fish-research-batch-10.ts`, `src/data/fish-research-profiles.ts`, `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md`, `src/data/aquarium-catalog.ts`, `verification/fish-catalogue-population.test.cjs` and `.github/workflows/deploy.yml`.


## Brackish fish research intake — Batch 11 (28 December 2026)

**Status: Implemented in GitHub; build, deployment and live verification pending.** Ten candidate identities were checked against the canonical register and connected to the shared research-profile map. They are Bot River Klipfish (*Clinus spatulatus*), Baldy (*Caffrogobius natalensis*), Barehead Goby (*Caffrogobius nudiceps*), Blackthroat Goby (*Favonigobius melanobranchus*), Tropical Sand Goby (*Favonigobius reichei*), Belly Pipefish (*Hippichthys heptagonus*), Eyebrow Goby (*Oxyurichthys ophthalmonema*), Shadow Goby (*Yongeichthys nebulosus*), Bearded Eelgoby (*Trypauchenopsis intermedia*) and Bellybarred Pipefish (*Hippichthys spicifer*).

The research applied includes verified southern African distribution/habitat records where available, adult size records with TL/SL distinctions retained, natural salinity ranges explicitly separated from captive targets, feeding and reproduction evidence, and explicit unresolved captive-care requirements. Bot River Klipfish is Endangered and excluded from stocking recommendations; Blackthroat Goby has an old Endangered assessment and only one historical local specimen record; Tropical Sand Goby is rare in historical South African records. Shadow Goby has tetrodotoxin in skin and internal organs, recorded as a handling/food-safety warning. The Eyebrow Goby's local occurrence still needs locality-level confirmation. All ten remain research-incomplete, not stocking approvals. No exact-identity licensed images are cleared; South African legal/import/collection status remains unverified.

**Inventory:** 802 → 812 unique canonical fish records. Water-type assignments: 735 freshwater, 73 brackish, 44 marine and 54 pending (overlapping). Photo slots 812; cleared fish image assignments remain 27.

**GitHub files:** `src/data/brackish-fish-research-batch-11.ts`, `src/data/fish-research-profiles.ts`, `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md`, `src/data/aquarium-catalog.ts`, `verification/fish-catalogue-population.test.cjs` and `.github/workflows/deploy.yml`.


## Brackish fish research intake — Batch 12 (28 December 2026)

**Status: Implemented in GitHub; deployment verification pending.** Ten new canonical identities: River Pipefish (*Syngnathus watermeyeri*), Cape Moony (*Monodactylus falciformis*), White Sea Catfish (*Galeichthys feliceps*), Southern Mullet (*Chelon richardsonii*), Striped Mullet (*Liza tricuspidens*), Evenfin Pursemouth (*Gerres methueni*), Spotted Grunter (*Pomadasys commersonnii*), Cape Stumpnose (*Rhabdosargus holubi*), River Bream (*Acanthopagrus berda*) and Longspine Glassy (*Ambassis productus*).

Research notes distinguish estuary nursery use from full-life-cycle brackish residency, and field salinity from captive targets. River Pipefish is Endangered and limited to a few South African estuaries; no collection or stocking recommendation. Large adult fishes are not routine community-aquarium choices. All profiles remain research-incomplete, with ten Feeding fields, twelve research sections, bottom-only References, unresolved captive-care details and no cleared licensed images.

**Inventory:** 811 → 821 unique canonical records; 735 freshwater, 83 brackish, 52 marine and 54 pending water-type assignments (overlapping); photo slots 821; cleared fish image assignments 27.

## Brackish fish research intake — Batch 13 (28 December 2026)

Ten new canonical identities were checked against the current GitHub-only inventory and applied as research-incomplete profiles:

- **Greenback Mullet** — *Planiliza subviridis* (planiliza-subviridis): shallow coastal, lagoon and estuary schooling mullet; also enters freshwater to feed; spawning at sea.
- **Mangrove Red Snapper** — *Lutjanus argentimaculatus* (lutjanus-argentimaculatus): juvenile estuary/mangrove and lower-stream use; adults are marine reef predators; maximum-size reports differ.
- **Long-whiskered Catfish** — *Mystus gulio* (mystus-gulio): primarily brackish, also freshwater; schools; aquaculture seed production is not a home breeding protocol.
- **Largescale Four-eyes** — *Anableps anableps* (anableps-anableps): mainly freshwater with brackish mangrove/lagoon records; surface-oriented livebearer; specialist shallow-tank needs.
- **Blackchin Tilapia** — *Sarotherodon melanotheron* (sarotherodon-melanotheron): West African brackish lagoon and mangrove fish with freshwater and saline records; breeding roles vary by subspecies.
- **White Steenbras** — *Lithognathus lithognathus* (lithognathus-lithognathus): South African endemic with obligatory estuarine juvenile nursery phase and marine adult migration; Endangered.
- **Blacktail** — *Diplodus capensis* (diplodus-capensis): southern African endemic; estuary-mouth juveniles and marine adults; hermaphroditism and regional spawning seasons documented.
- **Knysna Seahorse** — *Hippocampus capensis* (hippocampus-capensis): Endangered South African estuary endemic; male brood pouch; CITES Appendix II.
- **Striped Eel Catfish** — *Plotosus lineatus* (plotosus-lineatus): coastal brackish/marine fish with highly venomous fin spines.
- **Grey Eel-catfish** — *Plotosus canius* (plotosus-canius): large estuary/lower-river catfish with venomous fin spines.

All ten profiles have twelve research sections, ten separate Feeding fields, bottom-only References and explicit unresolved items. Water-type assignments follow natural habitat/life-stage evidence; no universal salinity targets are inferred. No exact-identity reusable image licences were cleared. Conservation-sensitive and venomous species are excluded from routine stocking advice. All ten remain research-incomplete pending further husbandry and legal review.

**Inventory after allocation:** 830 unique canonical fish records; 743 freshwater, 93 brackish, 58 marine and 54 pending water-type assignments (overlapping). Batch 13 deployment and live verification completed in [workflow #1919](https://github.com/spanseg-gif/AA/actions/runs/52261545654), deployed commit `81681a5ada3f3da2bdb3652e4cdc9b45024950ff`. All ten profiles remain research-incomplete; image and legal checks remain separate.


## Brackish profile completion and duplicate reconciliation — Batch 15 (29 December 2026)

**Status: Completed & verified.** Regression tests, production build, Pages publication, live bundle/commit checks and Chromium app-shell verification passed in workflow [#52482495579](https://github.com/spanseg-gif/AA/actions/runs/52482495579), deployed commit `47d2d4d3e7a98631ea1deb14f4517b8353e17f12`. Individual new profile detail pages and image clearances remain separate follow-up checks. This batch reviewed 15 existing catalogue entries. Fourteen research-incomplete profiles were added to existing canonical IDs: *Dawkinsia filamentosa*, *Brachygobius* sp. (unidentified genus-level placeholder), *Giuris margaritaceus*, *Epiplatys annulatus*, *Cyprinus carpio*, *Syngnathus watermeyeri*, *Monodactylus falciformis*, *Galeichthys feliceps*, *Chelon richardsonii*, *Liza tricuspidens*, *Gerres methueni*, *Pomadasys commersonnii*, *Rhabdosargus holubi* and *Acanthopagrus berda*.

*Ambassis productus* was confirmed as a junior synonym of *Ambassis ambassis*. The duplicate `ambassis-productus` catalogue row was removed and both “Longspine Glassy” and “Ambassis productus” retained as searchable aliases of the single Commerson’s Glassy record. *Giuris margaritacea* was corrected to *Giuris margaritaceus* under its existing stable ID.

Freshwater-primary placement was removed from Cape moony, Southern mullet and River bream because adult ecology is coastal/marine and estuarine use is life-stage-specific; freshwater tolerance is not sufficient evidence for a freshwater aquarium listing. The genus-level Bumblebee goby record remains Not assessed for compatibility until its exact species is identified. No image assets were uploaded or assigned; exact identity and reuse rights were not cleared for this batch.

**Inventory after reconciliation:** 836 unique canonical fish; 796 freshwater, 105 brackish and 62 marine assignments (963 overlapping memberships); zero pending water classifications. No new fish rows were added. Build, deployment and live verification remain outstanding.
\n\n## Brackish fish research intake — Batch 17 (29 December 2026)\n\n**Status: Implemented in GitHub; regression, build, deployment and live verification pending.** Fifteen distinct species were screened against the GitHub-only canonical inventory and added with research-incomplete profiles.\n\n1. **Wilson's Mangrovegoby** — *Mugilogobius wilsoni*: tiny tidal-stream/mangrove goby; captive nest spawning, egg guarding and hatch timing are reported by Australian specialist sources.\n2. **Drain Mangrovegoby** — *Mugilogobius rivulus*: shallow, relatively still brackish-to-freshwater creek species; captive care and reproduction remain unresolved.\n3. **Beachrock Mangrovegoby** — *Mugilogobius littoralis*: shallow intertidal rocky pools, seepages, brackish pools and mangrove lagoons; specialist habitat needs.\n4. **Blackspot Mangrovegoby** — *Mugilogobius stigmaticus*: small eastern Australian estuarine goby; captive care remains poorly documented.\n5. **Bluespot Goby** — *Pseudogobius olorum*: freshwater and brackish estuary species; nest spawning and male egg guarding are reported.\n6. **Northern Snubnose Goby** — *Pseudogobius aquilonius*: recently described, very small northern Australian estuarine goby.\n7. **Chinstripe Goby** — *Stenogobius genivittatus*: amphidromous species with marine planktonic larvae and freshwater/brackish river entry; adult size is substantially larger than the nano gobies.\n8. **Speckled Goby** — *Redigobius bikolanus*: broad estuarine and freshwater records; the species group is under taxonomic revision, so locality identity is flagged.\n9. **Rhinohorn Goby** — *Redigobius balteatus*: small goby recorded in mangrove estuaries, coastal lakes and lower freshwater streams.\n10. **Spotfin Goby** — *Redigobius chrysosoma*: brackish mangrove estuaries and lower freshwater streams.\n11. **Buru Glass Perchlet** — *Ambassis buruensis*: adults in brackish mangrove estuaries and lower freshwater streams; maximum 8.2 cm TL reported.\n12. **Banded-tail Glassy Perchlet** — *Ambassis urotaenia*: schooling species of brackish river mouths; mainly marine but enters rivers; maximum 14 cm TL reported.\n13. **Flag-tailed Glass Perchlet** — *Ambassis miops*: freshwater/estuarine/coastal habitats with probable marine larval stage; maximum 10.3 cm TL reported.\n14. **Puntang Goby** — *Exyrias puntang*: benthic fish of muddy shallow marine-to-brackish inlets, estuaries and mangroves; maximum 16.2 cm TL reported.\n15. **Long-spined Glass Perchlet** — *Ambassis interrupta*: schooling, mainly diurnal fish in brackish mangrove and estuarine waters; predominantly marine/estuarine spawner.\n\nAll fifteen have separate community-suitability assessments; several are explicitly Not assessed or No for routine community aquariums because captive husbandry evidence is inadequate or adult size/predation risk is substantial. South African legal/import status and local availability remain unverified. No image was assigned or replaced.\n\n**Inventory:** 836 → 851 unique fish; freshwater 796 → 807, brackish 105 → 120, marine 62 → 71 (water assignments overlap).\n

## Brackish fish research intake — Batch 18 (30 December 2026)

**Status: Completed & verified.** GitHub Actions workflow [#52700993134](https://github.com/spanseg-gif/AA/actions/runs/52700993134) passed regression tests, type-check, production build, Pages publication and Chromium verification of all 15 new fish detail pages. Fifteen new canonical identities were screened against the active 851-row inventory before allocation. No duplicate IDs or common-name rows were found. Each has a connected research-incomplete profile in `src/data/brackish-fish-research-batch-18.ts`, with twelve research sections, ten distinct Feeding fields, bottom-only References and explicit unresolved care/legal questions.

1. Sleepy Goby — *Psammogobius biocellatus*; amphidromous estuary/mangrove goby with freshwater river use; Freshwater primary.
2. Banded Lampeye — *Aplocheilichthys spilauchen*; brackish coastal swamp/estuary species, difficult aquarium maintenance; Brackish primary.
3. Beady Pipefish — *Hippichthys penicillus*; lower streams, estuarine seagrass and mangrove creeks; Freshwater primary with brackish and marine habitat tags.
4. Smallmouth Hardyhead — *Atherinosoma microstoma*; wide freshwater-to-hypersaline tolerance, estuarine schooling fish; Freshwater primary. Its annual lifespan and lack of recognised aquarium use are explicit cautions.
5. Black Bream — *Acanthopagrus butcheri*; southern Australian estuary resident completing its life cycle in estuaries/coastal lakes; Brackish primary.
6. Pacific Blue-eye — *Pseudomugil signifer*; coastal streams, mangroves and estuaries, euryhaline; Freshwater primary.
7. Ocellated River Goby — *Awaous ocellaris*; amphidromous river/estuary goby; Freshwater primary.
8. Freshwater Mangrove Goby — *Mugilogobius notospilus*; small amphidromous goby of estuaries and lower freshwater streams; Freshwater primary.
9. Spangled Perch — *Leiopotherapon unicolor*; normally freshwater with broad salinity tolerance; Freshwater primary.
10. Congolli — *Pseudaphritis urvillii*; freshwater adult with estuarine spawning migration; Freshwater primary.
11. Australian Bass — *Percalates novemaculeatus*; freshwater adult and catadromous estuary spawning; Freshwater primary.
12. Bullrout — *Notesthes robusta*; normally freshwater, with estuary movements; venomous spines flagged; Freshwater primary.
13. Flathead Gudgeon — *Philypnodon grandiceps*; common freshwater species with occasional brackish records; Freshwater primary.
14. Wrestling Halfbeak — *Dermogenys pusilla*; freshwater surface fish with occasional semi-brackish occurrence; Freshwater primary.
15. Flagfish — *Jordanella floridae*; freshwater pupfish that may enter brackish water; Freshwater primary.

**Classification outcome:** 13 of the 15 are Freshwater-primary and retain Brackish as a secondary habitat tag; only Banded Lampeye and Black Bream are Brackish-primary. This follows the Freshwater-first rule rather than treating every euryhaline fish as a Brackish listing. New inventory: **866 unique fish**, **820 Freshwater**, **135 Brackish habitat tags**, **78 Marine assignments** (overlapping), and **46 Brackish-primary directory fish**. The new freshwater taxonomy labels include Gudgeons, Halfbeaks, Pipefish and seahorses, and Hardyheads and silversides. No images were added or cleared. Large, venomous, short-lived or specialist species are not routine stocking recommendations.


## Batch 18 final verification note — 30 December 2026

All fifteen profiles rendered in Chromium on the published Pages site with matching scientific identities and Feeding sections. The thirteen Freshwater-primary fish showed the Brackish-water compatible note; Banded Lampeye and Black Bream opened in Brackish Water without that note. The shared Feeding checklist still has ten fields; reconcile this with the later nine-field user requirement before changing the shared template.
