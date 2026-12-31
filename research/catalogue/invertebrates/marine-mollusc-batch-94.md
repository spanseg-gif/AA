# Marine mollusc research batch 94 — 15-candidate screen — 31 December 2026

## Scope and result

Fifteen marine gastropod candidates were screened for identity, duplicate status, aquarium relevance and South African legal-list matches before catalogue insertion.

**Result: two new research-only candidates added to the catalogue source; four existing identities reused rather than duplicated; nine candidates held outside the active catalogue.** Neither new record is a complete care profile, stocking approval or legal clearance.

## Added to the catalogue

1. **Radiate Top Shell Snail — *Trochus radiatus*** — added as a research-only marine grazer. LiveAquaria identifies the aquarium-trade species and reports a maximum size around 3.8 cm, algae/detritus grazing and nocturnal feeding. Supplemental herbivore food may be needed where natural growth is inadequate. Do not promise algae control or infer a universal tank minimum.
2. **Common Dove Snail — *Columbella mercatoria*** — added as a research-only marine grazer. Reef Cleaners reports a maximum size around 2 cm and feeding on film algae, diatoms, fine hair algae and algal detritus. Captive reproduction is reported, but not guaranteed.

Both new records are in `src/data/catalogue-research.ts`, carry Marine water type, and remain marked **Research candidate — not verified for stocking advice**. Both retain the South African marine-invertebrate home-possession status **NOT CHECKED YET** pending written DFFE clarification of MLRA Regulation 55(1).

## Reused — no duplicate record

3. **Pillar Creeper — *Cerithium columna*** — an existing AA scientific-name entry was found. No new ID or record created. Taxonomic literature also flags homonymy/combination complexity, so the name should not be expanded into multiple trade-name records.
4. **Pyramid Top Shell — *Tectus pyramis*** — existing AA entry reused.
5. **Brown Turbo Snail — *Turbo bruneus*** — existing AA entry reused.
6. **Windowed Turban Snail — *Tectus fenestratus*** — existing AA entry reused.

## Held — no new catalogue record

7. **Pearl Nassarius — *Nassarius margaritifer*** — held pending taxonomic reconciliation. WoRMS presents *Nassarius margaritifer* as accepted, while BISMAL maps *N. margaritifer* to *N. margaritiferus*. Do not create a new record until the accepted-name conflict and any existing alias are reconciled.
8. **Spotted Stromb — *Maculastrombus maculatus*** — held. Reeflex reports a shallow intertidal habitat and explicitly says successful long-term aquarium keeping has not been reported.
9. **Giant Green Turban — *Turbo marmoratus*** — held. Reported shell length is approximately 10–24 cm; available retail results were shell-only rather than evidence of suitable aquarium husbandry.
10. **Chameleon Nerite — *Nerita chamaeleon*** — held. Taxonomic identity is supported, but evidence reviewed describes a rocky-shore/intertidal species and does not establish dependable long-term aquarium suitability.
11. **Four-tooth Nerite — *Nerita versicolor*** — held. Accepted marine name identified, but no dependable species-specific aquarium-care evidence established in this pass.
12. **Tiger Cowrie — *Cypraea tigris*** — held. Aquarium sources report adult predation on sponges, anemones and soft corals, and larger adult size; not suitable as a general clean-up snail or an unqualified reef-safe choice.
13. **Flamingo Tongue — *Cyphoma gibbosum*** — held outside the active aquarium candidate set. It feeds on gorgonian/sea-whip tissue and polyps; Saltcorner says it is not collected for the home aquarium trade.
14. **Common Keyhole Limpet — *Diodora graeca*** — held. The reviewed natural-history evidence describes a temperate eastern Atlantic/Mediterranean species that feeds on sponges; no tropical aquarium suitability established.
15. **Radiate Top Shell lookalike trade labels** — not added as separate species. Unidentified “Trochus”, “Turbo”, “Zebra” and “Cat's Eye” retail labels cannot be promoted to species records without diagnostic identity evidence.

## Mandatory South African legal screen completed before insertion

The accepted names and available aliases of the 15 screened candidates were compared with:

- AA legal-exclusion register.
- NEMBA 2020 List 10 — National List of Invasive Marine Invertebrate Species.
- MLRA Regulations Annexure 9 — prohibited aquarium taxa/groups.
- Marine TOPS Notice 476/2017.
- Current CITES appendices.

No exact NEMBA List 10, Annexure 9 or Marine TOPS match, and no applicable higher-taxon match, was identified for the two new candidates or the other retained-for-review names. The CITES mollusc listings checked include Tridacnidae spp. (giant clams) and *Strombus gigas* (Queen Conch); neither new candidate belongs to those listed taxa. This is a narrow schedule screen, not blanket legal clearance. Abalone (*Haliotis midae*), giant clams (*Tridacnidae* spp.) and Queen Conch remain excluded/controlled and were not added.

**Home keeping/possession remains NOT CHECKED YET.** MLRA Regulation 55(1) controls collecting, keeping, controlling, selling and possessing invertebrate fish. Written DFFE clarification is still required for imported, retail-sourced and captive-bred aquarium specimens. DFFE marine ornamental import authorisation and source-country export documents are separate requirements. Collection, buying, selling, provincial movement, municipal rules and lawful source remain separate checks. Do not collect marine livestock or release aquarium animals or water into natural waters.

## Implementation

- Added two unique candidate records to `src/data/catalogue-research.ts` as Batch 94.
- Existing four AA records were reused; no duplicate IDs were created for them.
- Nine held candidates were not inserted.
- No images were substituted or invented. Any later image must retain source/creator/licence metadata and be marked exact only when the pictured species is verified.
- Existing user-approved images were not changed.

## Sources

- WoRMS — *Nassarius margaritifer*: https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+margaritifer
- BISMAL — *Nassarius margaritiferus*: https://www.godac.jamstec.go.jp/bismal/e/view/9051622
- LiveAquaria — Radiate Top Shell Snail (*Trochus radiatus*): https://www.liveaquaria.com/products/radiate-top-shell-snail
- Reef Cleaners — Common Dove Snail (*Columbella mercatoria*): https://www.reefcleaners.org/dove-snail-detail
- Coralaxy — *Columbella mercatoria*: https://coralaxy.de/en/products/columbella-mercatoria-1
- Reeflex — Spotted Stromb (*Maculastrombus maculatus*): https://reeflex.net/tiere/13082_Maculastrombus_maculatus.htm
- Smithsonian / Invasions SI — *Turbo marmoratus*: https://invasions.si.edu/nemesis/species_summary/-189
- Wild Singapore — Chameleon Nerite: https://www.wildsingapore.com/wildfacts/mollusca/gastropoda/neritidae/chamaeleon.htm
- MCZbase / WoRMS — *Nerita versicolor*: https://mczbase.mcz.harvard.edu/name/Nerita%2Bversicolor
- LiveAquaria — Tiger Cowrie: https://www.liveaquaria.com/products/cowrie-tiger
- Saltcorner — *Cyphoma gibbosum* and cowrie feeding cautions: https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2787
- MarLIN — Common Keyhole Limpet: https://www.marlin.ac.uk/species/detail/31
- South African NEMBA 2020 List 10: https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf
- MLRA Regulations: https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf
- Marine TOPS Notice 476/2017: https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf
- CITES current appendices: https://cites.org/eng/app/appendices.php
- DFFE marine ornamental import guidance: https://www.dffe.gov.za/fim_rightspermit_importsexports


## Research update — Spotted Stromb / “Nano Conch” identity and husbandry

Additional aquarium-trade information was supplied and checked on 31 December 2026. This update refines the earlier hold reason; it does **not** establish that the species is unsuitable for aquariums.

- A trade listing markets “Hawaiian Strombus / Nano Conch” as a mixed group of *Strombus maculatus* and Columbellid *Euplica* spp., describing small algae-film/diatom grazers and captive reproduction. This is evidence that the trade label can cover more than one taxon, not proof that every animal sold under that label is *Maculastrombus maculatus*.
- A specialist identification article also uses “Hawaiian Strombus” for a Columbellid snail under the name *Strombus maculatus*, illustrating that hobby naming is inconsistent with current species-level taxonomy.
- The current taxonomic name is *Maculastrombus maculatus*; *Strombus maculatus* is its original combination, and *Canarium maculatum* is listed as an unaccepted synonym in the aquarium reference consulted.
- Reeflex/Meerwasser-Lexikon reports the species from very shallow/intertidal habitats, about 1.8–4 cm, with opportunistic feeding on epiphytes, algae, detritus and carrion. The same source explicitly says it has no documented successful long-term aquarium keeping experience. Another aquarium-trade seller's mixed-species listing conflicts with that assessment, so the captive-care evidence is not settled.
- The suggested 3–5 cm sand bed, sand-sifting role, and copper/salinity cautions are not sufficiently species-specific in the supplied references to publish as confirmed *Maculastrombus maculatus* requirements. The Bulk Reef Supply link is general Trochus guidance, not a species care sheet for this strombid. Do not copy its advice into this profile as fact.
- Avoid presenting it as a proven sand-sifter or a dependable algae-control species until the exact animal identity and its captive behaviour are verified. The evidence currently supports natural-history opportunistic grazing, not a validated stocking recommendation or feeding schedule.

**Decision:** keep *Maculastrombus maculatus* in the research queue, not as an excluded species and not yet as an approved stocking candidate. Reopen when a species-verified source or clear specimen identification supports its captive diet, substrate use, tank conditions, adult size and compatibility. Keep *Euplica* sp. as a separate provisional identity if encountered; do not merge it with *Maculastrombus* or create an exact-species record from a “Nano Conch” trade label alone.

Sources checked:
- Reeflex / Meerwasser-Lexikon — *Maculastrombus maculatus*: https://reeflex.net/tiere/13082_Maculastrombus_maculatus.htm
- WoRMS — *Maculastrombus* taxon list: https://www.marinespecies.org/aphia.php?p=taxlist&tName=Maculastrombus
- Reef Machine — “Hawaiian Strombus / Nano Conch” mixed listing: https://www.reefmachine.com/coral/inverts/hawaiian-strombus-snail-aka-nano-conch/
- Coral Ever After — Columbellid / “Hawaiian Strombus” identification discussion: https://coraleverafter.org/?p=130
- AlgaeBarn — sand-sifting conchs overview (general Strombidae context, not species-specific): https://www.algaebarn.com/blog/clean-up-crew/an-overview-of-the-sand-sifting-conchs/


## Research update — Tiger Cowrie (*Cypraea tigris*) — 31 December 2026

The supplied care notes were checked against the accepted taxon and available aquarium and natural-history sources. The candidate remains **held outside the active catalogue**; this update does not approve it for stocking.

- **Identity:** WoRMS accepts *Cypraea tigris* Linnaeus, 1758 (AphiaID 216843). The supplied Marine Species link is the correct taxon record. No alternate species record should be created from this trade name.
- **Adult size:** Do not cap the species at 4 inches / 10 cm. Aquarium listings commonly quote 4–5 inches, while SeaLifeBase gives a maximum shell length of 16 cm and a 2023 peer-reviewed captive spawning paper describes adults reaching about 15 cm. Use **up to about 15–16 cm** as the cautious planning figure.
- **Diet and reef risk:** The evidence supports an age-related dietary shift: juveniles graze algae and may scavenge; adults consume sponges and can consume corals and anemones. Aquarium sources also report damage to soft corals and predation on other reef invertebrates. Do not call it reef-safe without qualification, and do not assume target-feeding prevents predation. It is not a general-purpose clean-up snail.
- **Activity:** Often sheltered beneath rockwork or in crevices during daylight and forages at night, but the peer-reviewed paper notes that large robust individuals may also graze openly during the day. Describe it as often, not invariably, nocturnal.
- **Tank size:** The supplied 115–190 L (30–50 US gal) range is not a secure species-wide minimum. Retail and hobby sources conflict: some quote 30 gallons, while other aquarium references recommend 50 gallons or 350–400 L for adult specimens. No controlled evidence establishes a universal minimum. Avoid publishing 115 L as a reliable minimum; any future husbandry guidance should emphasise adult footprint, mature live rock, natural food availability, stable water quality and securely fixed rock/coral structures.
- **Water and copper:** Aquarium sources broadly converge around 22–26 °C, pH 8.1–8.4 and specific gravity approximately 1.023–1.026. Keep nitrate low and avoid copper-based medication. The supplied phrase “even trace copper is lethal” is too absolute for the evidence reviewed; state that the animal is copper-sensitive and copper medication must not be used.
- **Feeding:** Larger individuals may need supplementary marine meaty foods such as fish or mussel. This does not establish that extra feeding will reliably prevent the animal from eating sponges, anemones or corals. Do not promise that feeding neutralises the compatibility risk.
- **Tankmates and acclimation:** Mollusc-eating predators (including puffers and triggerfish) are a reasonable exclusion; large predatory wrasses should be assessed individually rather than treating every wrasse or hogfish as equivalent. A slow drip-acclimation protocol was not established by the strongest species-specific sources reviewed, so do not publish it as a proven species requirement without a suitable source.
- **“Bulldozer” risk:** Large individuals are substantial and may dislodge unsecured frags or structures; secure rockwork and coral placements. This is a practical husbandry caution, not evidence that every individual will topple rockwork.

**Decision:** retain *Cypraea tigris* as a held marine research candidate. It may suit a large, mature, carefully arranged fish-only-with-live-rock or specialist system, but the evidence does not support describing it as a broadly suitable reef clean-up animal. Keep it out of general beginner and routine reef stocking recommendations until adult-size housing, food supply and invertebrate compatibility can be assessed for the actual system. South African marine-invertebrate possession status remains **NOT CHECKED YET** under the existing Batch 94 legal note; this husbandry update does not change that status.

Sources checked:
- WoRMS — *Cypraea tigris*, AphiaID 216843: https://www.marinespecies.org/aphia.php?p=taxdetails&id=216843
- LiveAquaria — Tiger Cowrie: https://www.liveaquaria.com/products/cowrie-tiger
- Reef.com — “The Night Shift: Cowries for Your Aquarium”: https://reefs.com/cowries-for-your-aquarium/
- AquariumDomain — Tiger Cowrie species profile: https://www.aquariumdomain.com/SpeciesProfiles/MarineInverts/TigerCowrySnail.shtml
- Fishkeeping.co.uk — Tiger Cowrie care sheet: https://www.fishkeeping.co.uk/modules/caresheets/caresheet.php?caresheetID=182
- SeaLifeBase — *Cypraea tigris*: https://sealifebase.nrm.se/summary/Cypraea-tigris.html
- Peer-reviewed study — spawning and larval development of *Cypraea tigris* and *Mauritia arabica*: https://pmc.ncbi.nlm.nih.gov/articles/PMC10090884/


## Research update — Tiger Conch and Money Cowrie — 31 December 2026

The supplied cleanup-crew notes were reconciled against existing AA records before any insertion. **Both taxa already have research-only records; no duplicate species records were created.**

### Tiger Conch — trade label, not a single reliable species identity

- AA already has **Strawberry Conch — *Conomurex luhuanus*** in Batch 72, record ID `za-marine-conomurex-luhuanus`. The accepted name and former combinations *Strombus luhuanus* and *Strombus (Conomurex) luhuanus* are retained under that record.
- “Tiger Conch” is used inconsistently in aquarium retail. Reef Cleaners explicitly says its Tiger Conch listing includes both *Conomurex luhuanus* and *Conomurex decorus*. These are not treated as synonyms. A generic “Tiger Conch / *Strombus* spp.” label cannot be mapped to *C. luhuanus* without specimen-level identity confirmation.
- The generic alias “Tiger Conch” has therefore been removed from the *C. luhuanus* searchable alias list to prevent ambiguous trade labels from silently resolving to one species. The existing Strawberry Conch record remains research-only; *C. decorus* is not added or merged on the strength of a mixed retail listing.
- For verified *C. luhuanus*, sources support active sand-bed grazing on benthic algae, film algae, diatoms and organic detritus. Eye stalks are a characteristic strombid feature. A mature, food-bearing sand bed is important; the animal may shift loose objects on the substrate. Do not promise algae control or a universal reef-safe outcome.
- Source tank-size recommendations conflict, and the existing AA record correctly avoids a fixed minimum. Keep it a research candidate, not a general beginner clean-up recommendation.

### Money Cowrie — *Monetaria moneta*

- AA already has **Money Cowrie — *Monetaria moneta*** in Batch 93, record ID `za-marine-monetaria-moneta`, with former combination *Cypraea moneta* as an alias. No new record was created.
- The accepted species name is confirmed by WoRMS (AphiaID 216874). *Cypraea moneta* is a former combination, not a second species.
- Aquarium sources report grazing on film algae, diatoms, hair algae and some cyanobacteria, with supplemental dried seaweed or vegetable-based food advised if natural algae becomes scarce. A natural-history study also reports feeding on algae and sponges. Therefore, “microalgae grazer” is a useful aquarium summary but not a complete natural-diet description; do not state that it eats only microalgae or guarantee universal reef safety.
- It needs an established, food-bearing marine aquarium and may starve if grazing material is depleted. Copper-based medication must be avoided. Do not treat retailer tank-volume or reef-safe claims as universal requirements or guarantees.
- The existing South African legal status remains **NOT CHECKED YET** for home keeping/possession pending written DFFE clarification of MLRA Regulation 55(1). The pre-add schedule screen in Batch 93 is a narrow negative match check, not blanket legal clearance.

**Implementation:** updated the existing catalogue research source only: clarified the *M. moneta* diet note using natural-history evidence, and removed the ambiguous generic “Tiger Conch” alias from the *C. luhuanus* entry while documenting the trade-name collision. No new candidate IDs, images or stocking approvals were created. The existing Batch 72 and Batch 93 legal holds remain unchanged.

Sources checked:
- WoRMS — *Monetaria moneta*, AphiaID 216874: https://www.marinespecies.org/aphia.php?p=taxlist&tName=Monetaria+moneta
- LiveAquaria — Money Cowrie Snail: https://www.liveaquaria.com/products/money-cowrie-snail
- Natural-history study describing algae and sponge feeding by *Monetaria moneta*: https://www.uog.edu/_resources/files/ml/theses/MLThesis_AndradaS.A.pdf
- Reef.com — Cowries for Your Aquarium: https://reefs.com/cowries-for-your-aquarium/
- Reef Cleaners — Tiger Conch trade listing (includes *Conomurex luhuanus* / *C. decorus*): https://www.reefcleaners.org/tank-cleaners/tiger-conch
- Practical Fishkeeping — Keeping Turbo and friends: https://www.practicalfishkeeping.co.uk/features/keeping-turbo-and-friends/
- Batch 72 — Strawberry Conch identity and legal screen: `research/catalogue/invertebrates/marine-mollusc-batch-72.md`
- Batch 93 — Money Cowrie identity and legal screen: `research/catalogue/invertebrates/marine-mollusc-batch-93.md`


## Research update — Common Keyhole Limpet and freshwater clean-up alternatives — 31 December 2026

The supplied freshwater-snail suggestion was checked against the Batch 94 held candidate **Common Keyhole Limpet — *Diodora graeca***. These are different animals from different aquatic environments; the freshwater alternatives must not be substituted into, or merged with, the marine limpet record.

### Common Keyhole Limpet — *Diodora graeca*

- *Diodora graeca* is a marine keyhole limpet, not a freshwater algae-eating snail. MarLIN records it on rocky shores and beneath stones from the low-water zone to deeper subtidal habitat, with a reported shell length up to about 4 cm.
- The species-specific feeding evidence describes it scraping sponges, including *Hymeniacidon* and *Halichondria*. This does **not** support presenting it as a nuisance-algae grazer or general reef clean-up animal.
- Keep the existing candidate held. No freshwater habitat, ramshorn or nerite care data should be copied into its record. Its marine aquarium suitability and South African home-possession status remain unverified.

### Freshwater alternatives — general comparison only, not new species records

- **Nerite snails:** suitable only when the specimen is a verified freshwater-capable species. Aquarium sources describe grazing on algae, biofilm and leftover food; green spot algae is one of the algae types some nerites consume. They need adequate natural food and minerals, and can starve in a spotless or immature aquarium. Egg capsules may be laid in freshwater, but nerite larvae generally do not complete development in ordinary freshwater; exact salinity needs vary by species.
- **Ramshorn snails (Planorbidae):** freshwater grazers/scavengers that consume soft algae, biofilm, leftover food and decaying plant material. They reproduce readily in freshwater, and populations can increase quickly when excess food is available. Do not describe all ramshorns as a single species or guarantee that every species will leave healthy plants untouched.
- These are alternatives for a **freshwater** aquarium only. They are not replacements for *Diodora graeca* in a marine catalogue, and their care cannot be applied to a marine tank.
- No new species records were created from the broad labels “Nerite snails” or “Ramshorn snails”. Any future addition needs an identified species, duplicate check, prohibited-list/legal screen before insertion, and species-appropriate care evidence.

**Implementation:** research clarification only. The Common Keyhole Limpet remains held; freshwater nerites and ramshorns remain broad category guidance, not newly approved catalogue candidates. No category, species record, image or stocking approval was changed.

Sources checked:
- MarLIN — Common Keyhole Limpet (*Diodora graeca*): https://www.marlin.ac.uk/species/detail/31
- Aquarium Co-Op — Nerite Snail Care Guide: https://www.aquariumcoop.com/blogs/aquarium/nerite-snail-care
- Fluval — Nerite Snail Species Spotlight: https://fluvalaquatics.com/us/wp-content/uploads/2022/02/Species-Spotlight_Nerite-Snail_EN.pdf
- Bulk Reef Supply Fresh — Freshwater Cleanup Crew Guide: https://fresh.bulkreefsupply.com/content/post/freshwater-cleanup-crew-guide
- Carolina Biological Supply — Aquatic Freshwater Snails Care Guide: https://www.carolina.com/teacher-resources/Document/aquatic-snails-care-handling-instructions/tr10477.tr


## Catalogue decision update — remove unsuitable cleanup-crew candidates — 31 December 2026

The user's preference is to list aquarium animals people can realistically choose and keep, rather than retain unusual or poor-fit organisms simply because they appear in broad natural-history lists.

- **Strawberry Conch — *Conomurex luhuanus* (Batch 72): REMOVED from the active catalogue research candidates.** The record was research-only, had uncertain aquarium suitability and no verified local shop availability in the current supplier check. The ambiguous Tiger Conch trade label is not retained as an alternative identity. The species remains documented in its historical batch research for traceability, but it is no longer an active AA candidate.
- **Tiger Cowrie — *Cypraea tigris*: EXCLUDED from future AA aquarium-catalogue recommendations.** It was only a held research candidate, not an approved catalogue entry. Its adult size and sponge/coral predation risk make it a poor general aquarium or cleanup-crew recommendation.
- **Common Keyhole Limpet — *Diodora graeca*: EXCLUDED from future AA aquarium-catalogue recommendations.** It was only a held research candidate, not an approved catalogue entry. Its sponge-feeding ecology does not make it a practical nuisance-algae cleanup animal.
- **Money Cowrie — *Monetaria moneta*: retained for now as a conditional marine candidate**, not a general recommendation. Its existing research indicates algae/biofilm grazing, but food availability and invertebrate compatibility need to be assessed. No claim of broad reef safety is made.

Removal means the unsuitable entries should not appear as active selectable candidates or recommendations. Historical research notes are retained only so the decision and evidence trail are auditable; they are not a hidden backlog for later automatic addition.

The catalogue sourcing policy is also updated: use current aquarium-shop listings and supplier availability as a primary discovery signal for what hobbyists can realistically obtain, especially South African shops. Confirm that stock listing is current and distinguish in-stock, sold-out and generic mixed-trade labels. Use taxonomic databases and scientific/natural-history references to verify identity and biology; use specialist husbandry sources and multiple shop listings to check captive suitability and practical care. Wikipedia may be one secondary reference, not the sole or controlling source. A shop listing is evidence of trade availability, not proof of correct taxonomy, ethical sourcing, legal permission or suitable care.
