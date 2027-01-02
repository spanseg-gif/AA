# Aquarium Adventures — fish catalogue allocation register

## Freshwater photo batch 01 — 28 December 2026

Five additional provisional image candidates were added to the GitHub image registry from Wikimedia Commons file pages, matched by canonical fish ID:

- **Assimilis barb** — *Dawkinsia assimilis* · `dawkinsia-assimilis` · Haplochromis (derivative crop; original figure author not identified) · CC BY-SA 3.0. The Commons crop identifies the specimen as *D. assimilis* (label B); visual suitability remains under review.
- **Jack Dempsey** — *Rocio octofasciata* · `rocio-octofasciata-trade-archocentrus` · Tomolyka · CC BY-SA 3.0 (GFDL 1.2-or-later also offered). The verified original is 275 × 224 px.
- **Malawi eyebiter** — *Dimidiochromis compressiceps* · `dimidiochromis-compressiceps` · Hectonichus · CC BY-SA 3.0 (GFDL also offered).
- **Red shoulder peacock** — *Aulonocara hansbaenschi* · `aulonocara-hansbaenschi` · Georgebonbon · CC BY-SA 4.0. Original file is 320 × 215 px; retain as a lower-resolution provisional candidate, not a cleared final.
- **Sphenozona acara** — *Guianacara sphenozona* · `guianacara-sphenozona` · Jonathan (Jon) Armbruster · CC BY 2.0. The photograph shows a specimen held in a hand/container; composition suitability remains under review.

All five records are `needs_review` with explicit exact-taxon target metadata. They are candidates only: no user confirmation, final visual clearance, live app rendering, or promotion to `cleared` is claimed. Source pages and full notes are recorded in `src/data/research-image-candidates.json`.

## Brackish photo batch 01 — 28 December 2026

A GitHub-only audit of the active canonical fish inventory found **93 Brackish-assigned fish**. Before this pass, 11 had attributed photo-candidate records. Twenty-three additional candidates were found in the first 50 missing-image search queue and added directly to `src/data/research-image-candidates.json`:

- **Bumblebee goby** — `brachygobius-doriae`
- **Violet goby (dragon goby)** — `gobioides-broussonnetii`
- **African moony** — `monodactylus-sebae`
- **Spotted scat** — `scatophagus-argus`
- **Green spotted puffer** — `dichotomyctere-nigroviridis`
- **Silver moony** — `monodactylus-argenteus`
- **African scat** — `scatophagus-tetracanthus`
- **Duncker's river garfish** — `zenarchopterus-dunckeri`
- **Rainwater killifish** — `lucania-parva`
- **Mummichog** — `fundulus-heteroclitus`
- **Sheepshead minnow** — `cyprinodon-variegatus`
- **Gulf killifish** — `fundulus-grandis`
- **Jarbua terapon** — `terapon-jarbua`

All 14 are marked **needs_review**. The Wikimedia Commons file caption/photographer label is retained as a lead, not treated as proof of species identity. Each record includes the image URL, source page, creator attribution, reuse licence and a note requiring visual review. No image was marked as an exact verified match.


A second search pass added nine more provisional candidates from the same first-50 queue:

- **Empire gudgeon** — `hypseleotris-compressa`
- **Knight goby** — `stigmatogobius-sadanundio`
- **Javanese ricefish** — `oryzias-javanicus`
- **Elegant Paradise Fish** — `polynemus-multifilis`
- **Paradise threadfin** — `polynemus-paradiseus`
- **Mud Sleeper** — `butis-koilomatodon`
- **Orange chromide** — `pseudetroplus-maculatus` (the file uses the older genus name *Etroplus*)
- **Leaf Goblinfish** — `neovespicula-depressifrons` (the file uses the synonym *Vespicula*)
- **Colombian Shark Catfish** — `ariopsis-seemanni` (the file uses the synonym *Sciades*)


A third pass found three more candidates from the first-50 queue:

- **Figure-eight puffer** — `dichotomyctere-ocellatus` (file caption uses the older name *Tetraodon biocellatus*)
- **New Guinea tiger perch** — `datnioides-campbelli` (small 300 × 440 px source photograph)
- **Indian ricefish** — `oryzias-dancena` (source photograph has a visible watermark; flagged for replacement if a clean licensed version is found)


A fourth pass added four more licensed photographs from the same queue:

- **Estuary Glassfish** — `ambassis-marianus` (iNaturalist/Commons photo, CC BY 4.0; retouched version noted)
- **Super Klipfish** — `clinus-superciliosus` (South African reef photograph, CC BY-SA 4.0)
- **Hogchoker** — `trinectes-maculatus` (Flickr-origin photograph, CC BY 2.0)


A fifth pass added the **Banded Banjo** — `platystacus-cotylephorus`. The Commons file is a high-resolution photograph released under CC0 1.0, with the source caption retained as provisional rather than confirmed.


A sixth pass added the **Chiseltooth Goby** — `mangarinus-waterousi`. The Commons photo is credited to AravindManoj and is listed as CC BY-SA 4.0; its original source label remains provisional pending visual review.

**Brackish photo-candidate count:** 11 existing + 53 added = **64 of 93**. **29 Brackish fish still have no attributed image candidate**. Within the first 50 missing-image search queue, 32 candidates were added and 18 remain without candidates. The next pass should continue through those 36 before moving to the remaining 32.

**Status:** Implemented not yet verified. Registry and regression-test updates are committed; deployment and live rendered-image checks are still required. Counts refer to attributed candidates in GitHub, not confirmed live-rendered images.


## Freshwater research batch 01 — applied to existing catalogue records (28 December 2026)

Six existing freshwater fish entries now have species-level research connected directly to their live detail profiles; no new catalogue rows were created and no existing records were duplicated:

- **Guppy** — *Poecilia reticulata* · `poecilia-reticulata`
- **Neon tetra** — *Paracheirodon innesi* · `paracheirodon-innesi`
- **Platy** — *Xiphophorus maculatus* · `xiphophorus-maculatus`
- **Zebra danio** — *Danio rerio* · `danio-rerio`
- **Common molly** — *Poecilia sphenops* · `poecilia-sphenops`
- **Swordtail** — *Xiphophorus hellerii* · `xiphophorus-hellerii`

Each profile now contains researched identification, adult size/footprint, origin/habitat, water parameters, aquarium layout, behaviour, compatibility, breeding, sourcing/health cautions, unresolved evidence, and a distinct ten-field Feeding section. References are consolidated at the bottom of each profile. Unverified lifespan, KH/TDS, fry timing and South African legal details remain explicitly unresolved rather than inferred.

**Inventory effect:** catalogue remains 811 canonical fish rows; this is a profile-only update. The six records above were checked against the existing register and the research-profile map before application. Build, deployment and live Chromium verification completed successfully in workflow 1804.

Date: 2026-12-26


## Freshwater research batch 02 — applied to existing catalogue records (28 December 2026)

Ten existing freshwater cichlid entries now have species-level research connected directly to their live detail profiles. No new catalogue rows were created:

- **Banded tilapia** — *Tilapia sparrmanii* · `tilapia-sparrmanii`
- **Blue acara** — *Andinoacara pulcher* · `andinoacara-pulcher`
- **Blue neon cichlid** — *Paracyprichromis nigripinnis* · `paracyprichromis-nigripinnis`
- **Caaguazú eartheater** — *Gymnogeophagus caaguazuensis* · `gymnogeophagus-caaguazuensis`
- **Cape kurper** — *Sandelia capensis* · `sandelia-capensis`
- **Chisel-tooth cichlid** — *Cincelichthys bocourti* · `cincelichthys-bocourti`
- **Dacrya acara** — *Guianacara dacrya* · `guianacara-dacrya`
- **Dewindti cichlid** — *Aulonocranus dewindti* · `aulonocranus-dewindti`
- **Roman-nose angelfish** — *Pterophyllum leopoldi* · `pterophyllum-leopoldi`

All ten existing IDs were confirmed in the register before profile application. Each profile contains identity, adult size, distribution/habitat, researched water information, aquarium layout, behaviour, compatibility assessment, breeding, health/sourcing cautions, unresolved questions and the ten distinct Feeding fields. References are consolidated at the bottom of each profile. Where evidence is limited, numeric values and compatibility remain explicitly unresolved rather than inferred.

**Conservation and suitability flags:** *Gymnogeophagus caaguazuensis* is assessed as Endangered in the wild; the profile requires captive-bred provenance and legal import checks. *Sandelia bainsii* is a range-restricted Endangered South African endemic. It remains in the active catalogue for identification and care with an Eastern Cape permit-to-catch/possess warning. The 2013 national TOPS notice was a draft for comment, the 2023 replacement was withdrawn, and the operative 2007 national list does not name this species. *Sandelia capensis* is a separate species and must not be merged with *S. bainsii*.

**Duplicate audit (28 December 2026):** the active register contains 811 rows, 811 unique IDs and 811 unique common-name titles. No exact duplicate fully specified scientific binomials were found. Repeated genus-only identities such as *Ancistrus* sp. and other L-number forms remain separate where locality/code identity is unresolved; do not merge by genus alone. Confirmed alias groups already merged remain one catalogue record (including L071/L181/L249 and L413/L416). *Panaque nigrolineatus* (Royal Pleco/L190) and the formally described subspecies *P. nigrolineatus laurafabianae* (Watermelon Pleco/L330) remain separate searchable locality-form entries, not duplicates; the 2020 taxonomic paper recognises the latter as a subspecies.

**Inventory effect:** profile-only update; the active fish register remains 811 canonical rows. Deployment and live profile rendering are **Completed & verified**. GitHub Actions workflow [#52184188229](https://github.com/spanseg-gif/AA/actions/runs/52184188229) passed regression/catalogue tests, TypeScript build, Pages artifact publication, GitHub Pages deployment, live site/bundle/fish-inventory/deployed-commit checks, and Chromium launch verification. Deployed application commit: `d5853c5b902391e99e2e16742b181287195db515`.

## Freshwater research batch 03 — applied to existing catalogue records (28 December 2026)

Ten existing freshwater cichlid listings now have species-level research connected to their live detail profiles. No new catalogue rows were created:

- **Freshwater angelfish** — *Pterophyllum scalare* · `pterophyllum-scalare`
- **Gibberosa cichlid** — *Cyphotilapia gibberosa* · `cyphotilapia-gibberosa`
- **Grant’s peacock** — *Aulonocara stuartgranti* · `aulonocara-stuartgranti`
- **Green chromide (Pearlspot)** — *Etroplus suratensis* · `etroplus-suratensis`
- **Humphead cichlid (Frontosa)** — *Cyphotilapia frontosa* · `cyphotilapia-frontosa`
- **Jack Dempsey** — *Rocio octofasciata* · `rocio-octofasciata-trade-archocentrus`
- **Kadango cichlid** — *Copadichromis borleyi* · `copadichromis-borleyi`
- **Kitumba sardine cichlid (locality form)** — *Cyprichromis leptosoma* · `cyprichromis-leptosoma-kitumba`
- **Lyons’ cichlid** — *Amphilophus lyonsi* · `amphilophus-lyonsi`
- **Malawi eyebiter** — *Dimidiochromis compressiceps* · `dimidiochromis-compressiceps`

The ten profiles include identification, size/footprint, habitat, water evidence, aquarium layout, behaviour, compatibility, breeding, conservation/sourcing cautions, unresolved evidence, and all ten distinct Feeding fields. References are consolidated at the bottom of each profile. Common names remain the primary catalogue headings; scientific names are retained inside profiles and for identity checks.

**Identity and conservation safeguards:** *Cyphotilapia frontosa* and *C. gibberosa* remain separate species; “Frontosa” is not used as a catch-all identity. Kitumba is retained as a *Cyprichromis leptosoma* locality form, not a new species, and is kept separate from “Jumbo” trade fish and other locality forms. Older Jack Dempsey genus combinations are aliases, not duplicate listings. *Amphilophus lyonsi* is flagged Endangered and is not recommended for routine home aquarium stocking; species-specific captive-care evidence is incomplete. Green chromide is naturally euryhaline, but the profile does not prescribe a generic salt dose.

**Inventory effect:** profile-only update; no catalogue rows added or removed. Deployment and live verification are pending CI. All ten profiles remain research drafts; this does not constitute image clearance or completed care approval.

## Freshwater research batch 04 — applied to ten existing catalogue records (28 December 2026)

Ten existing freshwater fish listings now have species-level research connected directly to their live detail profiles. No catalogue rows were added or removed:

- **Black ghost knifefish** — *Apteronotus albifrons* · `apteronotus-albifrons`
- **Oscar** — *Astronotus ocellatus* · `astronotus-ocellatus`
- **Reticulate loach** — *Botia lohachata* · `botia-lohachata`
- **Red-tail black shark** — *Epalzeorhynchos bicolor* · `epalzeorhynchos-bicolor`
- **Mdoka white lips cichlid** — *Placidochromis phenochilus* · `placidochromis-phenochilus`
- **Api-api betta** — *Betta mulyadii* · `betta-mulyadii`
- **Phoenix rasbora** — *Boraras merah* · `boraras-merah`
- **Green tiger loach** — *Syncrossus hymenophysa* · `syncrossus-hymenophysa`
- **Leopard bushfish** — *Ctenopoma acutirostre* · `ctenopoma-acutirostre`
- **Emerald dwarf danio** — *Danio erythromicron* · `danio-erythromicron`

All ten IDs were confirmed as existing canonical register rows before profile application. Each profile includes the 12-section research structure, all ten separate Feeding fields, common-name-first identification, and a single References section at the bottom. Profiles with insufficient species-specific evidence remain explicitly research-incomplete rather than receiving guessed care values.

**Identity and evidence safeguards:**
- Reticulate loach is retained as *Botia lohachata*, but trade identity overlaps with *B. almorhae*, Kosi/Teesta forms and hybrids. The existing candidate photograph identifies *B. almorhae* and is not approved as an exact-species image for this record. Compatibility remains Not assessed pending identity and group-size evidence.
- Api-api betta (*Betta mulyadii*) was formally described in 2025 from a small, disturbed swamp habitat in Riau. Its exact type locality is deliberately withheld by the describing authors. Species-specific water, diet, compatibility and captive breeding requirements remain unresolved; no generic Betta care values were substituted.
- Red-tail black shark is reported as Critically Endangered in the wild. The profile advises captive-bred provenance and does not treat it as an algae-cleaning service.
- Black ghost knifefish and Oscar adult size are highlighted because juveniles are frequently much smaller than their eventual adult requirements.
- Mdoka is retained as a geographic form of *Placidochromis phenochilus*, not a separate species. Phoenix rasbora remains distinct from Chili rasbora; Emerald dwarf danio remains distinct from celestial pearl danio.

**Inventory effect:** profile-only update; the GitHub register remains 811 canonical fish rows. No new records, duplicate IDs or alias merges were introduced. Existing image metadata and clearance states were not changed by this research pass. All ten profiles remain research drafts; this is not image clearance or completed care approval. Deployment and live verification are pending.

## Pleco research batch — ten canonical profiles applied (28 December 2026)

Ten existing canonical Pleco identities now have species- or trade-form research connected directly to their live detail profiles. No new fish identities were created. Research is applied in `src/data/fish-research-profiles.ts`; every profile uses common names as its primary identity, keeps scientific names in profile details, has ten separate Feeding fields, and consolidates sources in the bottom References section.

- **Big-spot Peckoltia** — *Ancistomus cf. feldbergae* · `pleco-l163`
- **Black Cactus Pleco** — *Pseudacanthicus* sp. L320 · `pleco-l320`
- **Brilliant Bristlenose** — *Ancistrus* sp. L107/L184/LDA003 · `pleco-l107`
- **Black-eyed Yellow Bristlenose** — captive-bred *Ancistrus* form; modern L144 trade label · `pleco-l144`
- **Black-spotted Hypostomus** — *Hypostomus nigromaculatus* · `pleco-lda12`
- **Bolivian Frog-headed Bristlenose** — *Ancistrus* sp. L514 · `pleco-l514`
- **Bloodfin Bulldog Pleco** — *Chaetostoma lineopunctatum* · `pleco-l276`
- **Blue Panaque** — *Iriancistrus beggini* (2026 new combination) · `pleco-l239`
- **Blue Phantom Pleco** — L128, undescribed loricariid; generic placement unresolved · `pleco-l128`
- **Blue-eyed Red-fin Pleco** — *Hypostomus soniae* · `pleco-l137`

**Identity corrections applied alongside the research:**
- LDA003 is consolidated as a searchable alias of Brilliant Bristlenose L107/L184; it is not a separate fish.
- L187a is removed as a duplicate canonical row and retained as a searchable alias of Joropo Rubbernose Pleco L445, following the earlier AA identity decision.
- L320 remains *Pseudacanthicus* sp.; the proposed *P. fordi* association is not accepted as proven.
- L163 remains a provisional *Ancistomus cf. feldbergae* identity; sources disagree on whether it is distinct from the L012/L013 form.
- The common L144 label is treated as a captive yellow bristlenose form, not automatically as the original wild L144 identity.
- L239 follows the 2026 transfer to *Iriancistrus beggini*. L128 is not automatically renamed because its possible relationship to *Iriancistrus subviridis* remains unconfirmed.
- L514 is displayed under the specialist common name Bolivian Frog-headed Bristlenose; the former “Blanco Bristlenose” label remains an alias.

**Canonical inventory after duplicate consolidation:** 828 fish listings overall; 525 Pleco listings; 246 Pleco profiles connected; 279 Pleco listings still without a connected profile. Profile presence does not mean every field is complete or that an image is cleared. No image clearance or water-type change was made by this batch. **Status: Completed & verified** in GitHub Actions workflow #1991 (run ID `52271157931`): regression tests, type-check, production build, Pages publication, live inventory/deployed-commit checks and Chromium rendering all passed. Verified deployed commit: `b2db4daa7099f85bc2ea2f49a60ef31caeeac98b`.

## Pleco research batch — second ten profiles applied (28 December 2026)

A second set of ten existing Pleco identities now has research connected directly to the live profile data. No new canonical fish rows were created.

- **Aripuaña White-spot Bristlenose** — *Ancistrus* sp. L292 · `pleco-l292`
- **Aripuanã Bristlenose** — *Ancistrus* sp. L293 · `pleco-l293`
- **Aripuanã Hypostomus** — *Hypostomus* sp. L308 · `pleco-l308`
- **Bahia Hypostomus** — *Hypostomus* sp. L311; locality and species identity disputed · `pleco-l311`
- **Bodoquero Tiger Panaqolus** — *Panaqolus* sp. L515 · `pleco-l515`
- **Bola Pleco** — *Peckoltichthys cf. bachi* L146/LDA30; L232 association unresolved · `pleco-l146`
- **El Fuerte Mountain Pleco** — undescribed Ancistrini sp. L461 · `pleco-l461`
- **Las Cascadas Mountain Pleco** — undescribed Ancistrini sp. L462 · `pleco-l462`
- **Bolivian Sailfin Pleco** — *Pterygoplichthys cf. gibbiceps* L472 · `pleco-l472`
- **Mato Grosso Bulldog Pleco** — undescribed *Chaetostoma* sp. LDA41; common name is a descriptive AA label · `pleco-lda41`

Identity and evidence safeguards:
- L292 and L293 remain separate despite sharing the Rio Aripuanã collection region.
- L308 remains distinct from Ancistrus L289; historic L-number photographs and labels were misapplied.
- L311 is not assigned to *Hypostomus roseopunctatus* because locality reports conflict and Aquarium Glaser explicitly questions the match.
- L146 retains the provisional *Peckoltichthys cf. bachi* identification. L146/LDA30 are grouped in the existing AA alias allocation; the L232 relationship remains disputed in specialist sources.
- L461 and L462 remain separate locality identities within an undescribed cold-stream Ancistrini lineage.
- L472 is not merged with the established Sailfin Pleco L165.
- LDA41's common name is descriptive; species-specific water, diet, breeding and social data remain unknown.

**Pleco research totals after this batch:** 525 canonical listings; 256 connected research profiles; 269 listings still without a connected profile. These counts measure connected-profile presence, not full research completeness or image clearance. No images were assigned or cleared. **Status: Completed & verified** in GitHub Actions workflow #2001 (run ID `52272126141`): regression tests, type-check, production build, Pages publication, live inventory/deployed-commit and alias checks, and Chromium rendering all passed. Verified deployed commit: `ceb80ba5cc856a2b7a65b0c843ff147b4c3e3b84`.

## Pleco research batch — third ten profiles applied (28 December 2026)

A third set of ten existing Pleco identities now has research connected directly to their detail profiles. No new canonical fish rows were created.

- **Spotted Peckoltia** — *Peckoltia brevis* LDA78 · `pleco-lda78`
- **Polka-dot Pleco (L020/L354)** — *Spectracanthicus zuanoni* · Brick Pleco is a searchable alias of the single canonical L020 record · `pleco-l020`
- **Brook Pleco** — *Delturus* sp. L238/LDA040 · `pleco-l238`
- **Caenosa Peckoltia** — *Peckoltia caenosa* LDA20/LDA21 · `pleco-lda20`
- **Catalán Grande Pleco** — undescribed *Hemiancistrus* sp. L523 · `pleco-l523`
- **Caura Spotted Bristlenose** — undescribed *Ancistrus* sp. L486 · `pleco-l486`
- **Chaquimayo Mountain Bristlenose** — undescribed *Ancistrus* sp. L504 · `pleco-l504`
- **Chipiriri Bristlenose** — undescribed *Ancistrus* sp. L463 · `pleco-l463`
- **Chocolate Zebra Pleco** — undescribed *Hypancistrus* sp. L270/L307/LDA76 · `pleco-l270`
- **Cinaruco Debilittera Pleco** — *Hypancistrus cf. debilittera* L474 · `pleco-l474`

Identity and evidence safeguards:
- LDA78 is retained as *Peckoltia brevis* and is not merged with L205; L-Welse distinguishes the two by head spotting and colour pattern.
- L354 is the described *Spectracanthicus zuanoni*; some specialist databases use *Oligancistrus zuanoni*. L20 is retained as a searchable synonym/locality allocation.
- L238 and LDA040 are one Delturus allocation.
- LDA20 and LDA21 are retained as one *Peckoltia caenosa* allocation.
- L523 remains undescribed; its Uruguay locality and adult size are recorded, while inaccessible DATZ water and breeding details remain unresolved.
- L486 and L504 have conflicting adult-size and temperature recommendations across specialist sources; those ranges are preserved rather than averaged into false precision.
- L463 is kept separate from similar Bolivian Ancistrus forms; seasonal temperature variation is noted.
- L270, L307 and LDA76 are the same Curuá Una Hypancistrus allocation; L474 remains a separate Cinaruco population within the *H. debilittera* complex.

**Pleco research totals after this batch:** 525 canonical listings; 266 connected research profiles; 259 listings still without a connected profile. These counts measure connected-profile presence, not full research completeness or image clearance. No images were assigned or cleared. **Status: Completed & verified** in GitHub Actions workflow #2011 (run ID `52273415918`): regression tests, type-check, production build, Pages publication, live inventory/deployed-commit and alias checks, and Chromium rendering all passed. Verified deployed commit: `b8040be2f92941649ea543ce004ce9b263fb6df5`.

## Allocation target

**851 unique fish listings** are recorded below. This complete inventory is the authoritative name-and-placement list for the research phase; it deliberately separates identity/allocation from the completeness of care profiles. The application reads this inventory directly, validates all 851 IDs and common names as unique during the build, and creates one live catalogue entry per register row.

## Application allocation rules

- Every fish has one stable catalogue ID, one common-name listing, and its scientific name retained.
- Corydoras entries are grouped under **Catfish → Corydoras & Aspidoras**; duplicate source records are merged by ID and alternate names are retained as aliases.
- Fish with a recorded water type appear in the matching water-type directory. Fish without an assigned water type remain visible in the Fresh Water review directory with **Water type to confirm**; they are not treated as confirmed freshwater fish.
- Every fish listing and its blank entry view have a reserved photograph area. Existing cleared, fully attributed photographs may display; otherwise the visible wording is **Photo coming soon**.
- Fish detail pages now display structured research where a profile has been added. Unverified fields and open research tasks are shown explicitly; draft profiles do not automatically authorise compatibility or stocking advice.
- The active application fish collection is built from GitHub-native sources only. No Base44 import is included in the active catalogue.

**Current post-audit register count: 851 rows, 851 unique IDs and 851 unique common-name titles.** The older aggregate water-type and allocation snapshots further below are historical and remain subject to the separate full reconciliation.

## Brackish fish intake and profile batch 09 — 28 December 2026

Ten new canonical fish identities were checked against the GitHub-only register and allocated. The earlier proposed list was not reused because it duplicated Batch 01. The ten Batch 09 records are:

- **Estuarine Roundherring** — *Gilchristella aestuaria* · Other brackish fish · Freshwater, Brackish · `gilchristella-aestuaria`
- **Cape Silverside** — *Atherina breviceps* · Other brackish fish · Freshwater, Brackish, Marine · `atherina-breviceps`
- **Commerson’s Glassy** — *Ambassis ambassis* · Other brackish fish · Freshwater, Brackish · `ambassis-ambassis`
- **Rainwater Killifish** — *Lucania parva* · Other brackish fish · Freshwater, Brackish, Marine · `lucania-parva`
- **Mummichog** — *Fundulus heteroclitus* · Other brackish fish · Freshwater, Brackish, Marine · `fundulus-heteroclitus`
- **Hogchoker** — *Trinectes maculatus* · Other brackish fish · Freshwater, Brackish, Marine · `trinectes-maculatus`
- **Sheepshead Minnow** — *Cyprinodon variegatus* · Other brackish fish · Freshwater, Brackish, Marine · `cyprinodon-variegatus`
- **Diamond Killifish** — *Adinia xenica* · Other brackish fish · Brackish · `adinia-xenica`
- **Estuary Glassfish** — *Ambassis marianus* · Other brackish fish · Freshwater, Brackish · `ambassis-marianus`

The ten profile records are connected through `src/data/fish-research-profiles.ts` and `src/data/brackish-fish-research-batch-09.ts`. Each has the twelve-section research structure, ten distinct Feeding fields, bottom-only References, and explicit unresolved research. Natural habitat records, rather than salt tolerance alone, support brackish assignment. Cross-listing into freshwater or marine reflects documented wild occurrence and is not a captive salinity schedule.

Care and suitability cautions:
- Estuarine Roundherring and Cape Silverside are schooling, plankton-feeding estuarine fish; aquarium group size, long-term food acceptance and footprint remain unresolved.
- Commerson’s Glassy is a larger estuarine glassfish with documented predation on fish fry; it is marked **No** for routine community stocking.
- Rainwater Killifish and Diamond Killifish need specialist brackish/vegetated conditions; the Rainwater Killifish is reported difficult to maintain.
- Mummichog has intertidal behaviour and population-specific aerial egg incubation; it is not routine community stock.
- Hogchoker is a benthic flatfish with specialised soft-substrate feeding and unresolved captive care.
- Gulf Pipefish has specialised live-prey feeding and male brood-pouch reproduction; it is not ordinary community stock.
- Sheepshead Minnow is euryhaline and captive breeding is reported, but breeding-season aggression requires species-focused housing.
- Estuary Glassfish is naturally associated with Australian mangrove estuaries; captive water targets and breeding remain unverified.

No exact-identity image with a verified AA reuse licence was cleared for any Batch 09 record. South African import, possession, collection and transport requirements remain unverified; native occurrence is not collection permission. All ten profiles remain **research-incomplete** and are not completed care profiles or stocking approvals.

**Inventory change:** 782 → 792 unique canonical fish rows. Based on the register water tags, assignments now total 729 freshwater, 53 brackish, 33 marine and 54 water-type-pending (assignments overlap). Reserved photo slots increase to 792; cleared fish image assignments: 25 exact-taxon, fully attributed and identity-confirmed assignments are connected for automatic display; two additional registry records marked cleared are withheld because exact identity confirmation is absent. Deployment and live verification are pending.

## Reconciliation

### Brackish / estuarine intake — 2026-12-27

Ten new canonical fish listings were added after checking the GitHub inventory and excluding freshwater-only species that merely tolerate salt. Several are naturally euryhaline; their freshwater or marine occurrence is retained rather than mislabelled as brackish-exclusive. All ten are research-incomplete drafts, not stocking approval. Source links are consolidated in each profile's References section. Deployment is **Completed & verified**: workflow [#52156696934](https://github.com/spanseg-gif/AA/actions/runs/52156696934) passed build, tests, type-check, Pages publication, live bundle/inventory/deployed-commit checks and Chromium. Deployed application commit: `bfe6c3c7105a9c2b66ae219fb17b9adcf152849b`.

- **African scat** — *Scatophagus tetracanthus* · Scats and monos · Freshwater, Brackish, Marine · `scatophagus-tetracanthus`
- **Duncker's river garfish** — *Zenarchopterus dunckeri* · Other brackish fish · Freshwater, Brackish · `zenarchopterus-dunckeri`
- **Zebra blenny** — *Omobranchus zebra* · Other brackish fish · Brackish, Marine · `omobranchus-zebra`
- **Javanese ricefish** — *Oryzias javanicus* · Other brackish fish · Freshwater, Brackish · `oryzias-javanicus`
- **Gulf killifish** — *Fundulus grandis* · Other brackish fish · Freshwater, Brackish · `fundulus-grandis`
- **Feathered river garfish** — *Zenarchopterus dispar* · Other brackish fish · Freshwater, Brackish · `zenarchopterus-dispar`
- **Jarbua terapon** — *Terapon jarbua* · Other brackish fish · Freshwater, Brackish, Marine · `terapon-jarbua`
- **New Guinea tiger perch** — *Datnioides campbelli* · Other brackish fish · Freshwater, Brackish · `datnioides-campbelli`
- **Paradise threadfin** — *Polynemus paradiseus* · Other brackish fish · Freshwater, Brackish, Marine · `polynemus-paradiseus`
- **Indian ricefish** — *Oryzias dancena* · Other brackish fish · Freshwater, Brackish · `oryzias-dancena`


| Register inventory check | Records | Result |
|---|---:|---|
| Complete fish inventory rows | 767 | Parsed directly from this register by the app |
| Unique catalogue IDs | 767 | No repeated IDs |
| Unique common-name titles | 767 | No repeated titles |
| Category groups | 31 | Listed through the water-type/category navigation |
| **Live fish catalogue target** | **767** | **One listing per register row** |

- Fish requiring water-type assignment: **54**; these remain visible in the Fresh Water review directory with **Water type to confirm**.
- Freshwater-assigned records: **709**; records may also carry brackish or marine occurrence.
- Brackish-assigned records: **30**; Marine-assigned records: **15**.
- Corydoras & Aspidoras group: **51** listings (23 existing + 28 identity-checked additions).
- All 767 fish have a photo slot in the listing and individual entry.

## Water-type menu rule — 2026-12-26

The public browsing menu must remain organised through the three separate water-type entry points: **Fresh Water, Marine Water and Brackish Water**. Do not add a cross-water **All Fish Listings** option to the freshwater group menu; the user has explicitly asked for that duplicate/confusing menu option to be removed. Keep the canonical 767-record inventory in the GitHub source register, and show records only through the appropriate water-type/category directory rules. Water-type-pending fish may remain in the freshwater review directory with their status clearly labelled; this does not make them confirmed freshwater fish.

Acceptance conditions:
- The three water-type entry points remain distinct.
- No All Fish Listings menu option is shown.
- Each visible fish record opens its own individual listing and searches common names, scientific names and aliases.
- Duplicate canonical IDs and duplicate common-name titles remain at zero.
- Build, automated regression tests, deployment and live browser navigation are verified before marking the menu complete.

Batch 001 remains historical work already entered. The 28 approved Corydoradinae records below are identity-stage catalogue candidates only; full species profiles and stocking guidance remain paused until these listing conditions pass. A GitHub commit or passing source-level test alone is not proof that the live app displays all 765 listings.

## Fish research rollout — Batch 001

Research is being added in batches of 20 canonical fish. The first 20 records below now have profile data connected directly to their catalogue entries and detail pages.

| Research status | Records |
|---|---:|
| Researched draft — evidence-backed profile fields entered; review remains open | 12 |
| Research incomplete — verified facts entered, with substantial open questions displayed | 8 |
| **Batch 001 total** | **20** |

Batch 001 IDs:
- `nimbochromis-venustus`, `toxotes-jaculatrix`, `toxotes-microlepis`, `toxotes-chatareus`
- `enteromius-fasciolatus`, `dawkinsia-assimilis`, `amatolacypris-trevelyani`, `puntius-titteya`
- `desmopuntius-endecanalis`, `eirmotus-octozona`, `dawkinsia-filamentosa`, `desmopuntius-pentazona`
- `haludaria-fasciata`, `enteromius-unitaeniatus`, `puntigrus-tetrazona`, `betta-splendens`
- `herotilapia-multispinosa`, `anomalochromis-thomasi`, `apistogramma-agassizii`, `pterophyllum-altum`

Each profile addresses adult size and footprint, habitat, water chemistry and stability, flow/oxygen/substrate, social behaviour, diet and health, lifespan/growth/sourcing, breeding, community suitability, South African legal checks and unresolved evidence. Unknowns remain visible rather than being filled with generic assumptions. Conflicting measurements are recorded as conflicts, not silently harmonised.

The first batch is **not complete clearance**: South African legal checks, health/medication sensitivities, lifespan, adult mass, chemistry swing tolerance and reproductive details remain open for many entries. The 12 researched-draft records are still drafts, not final stocking approvals.

## Photograph allocation checkpoint — 2026-12-26

| Photo state | Fish | Display behaviour |
|---|---:|---|
| Cleared, attributed photographs assigned | 27 | The photograph is displayed in the listing and entry. |
| No cleared photograph assigned | 734 | The slot displays **Photo coming soon**. |
| **Total fish photo slots** | **765** | One reserved slot per canonical fish listing. |

- The 27 currently cleared assignments comprise 26 fish-specific records in `research-image-candidates.json` and the cleared Bronze Cory photograph in the original fish preview source.
- The 26 candidate assignments each have an image URL, source URL, credit and licence recorded, and their IDs match canonical fish IDs in this register.
- Other legacy preview image URLs are not displayed as cleared photographs unless the required cleared status and attribution are present. They continue to show **Photo coming soon**.
- This is an allocation/metadata check, not a claim that all 27 remote image URLs have been visually re-opened and re-verified in the live browser during this checkpoint.
- Duplicate ID audit: **0 remaining**.
- Duplicate common-name audit: **0 remaining**.

## Confirmed duplicate-allocation consolidation — updated 2026-12-27

Sixteen duplicate allocation groups are now confirmed to represent the same fish allocation and consolidated into one canonical listing each. The surviving stable IDs are retained; both L-numbers and former listing names remain searchable as aliases.

| Canonical listing | Combined allocations | Retained ID | Evidence |
|---|---|---|---|
| Big White-spot Pleco | L142 / LDA033 | `pleco-l142` | ScotCat identifies L142/LDA033 as one fish. L172 is not assigned to this Baryancistrus record because its identity is disputed. |
| Tapajós Ancistrus | L213 / L370 | `pleco-l213` | ScotCat explicitly records L370 as the same species as L213. |
| Curuá-Una Ancistrus | L289 / L485 | `pleco-l289` | ScotCat's Loricariidae list explicitly marks L485 as the same as L289. |
| Mega Cupu Pleco | L290 / L291 | `pleco-l290` | The L-number list explicitly identifies L291 as L290. |
| Honeycomb Pleco | L037 / L161 | `pleco-l037` | Welsfans records L161 as a synonym of L037; Plazi's species treatment explains the historical L161 misnumbering. |
| Blonde Rubbernose Bulldog Pleco | L187b / L444 | `pleco-l187b` | ScotCat lists both codes under Chaetostoma formosae; Welsfans records L187b as a synonym on its L444 record. |
| Sacramento Rubbernose Pleco | L455 / L456 / L457 | `pleco-l455` | Welsfans lists all three as synonyms of Chaetostoma sacramento; Aquarium Glaser's 2026 review treats them as one species with variable markings. |
| Lujan's Peckoltia | L127 / L207 | `pleco-l127` | ScotCat's 2016 species account identifies both L-numbers as the same described species, Peckoltia lujani. |
| Orinoco Vampire Pleco | L240 / L241 | `pleco-l240` | Fauna Tropica treats both codes as one variable Orinoco Leporacanthicus form; reported pattern differences and source disagreement are retained as uncertainty. |
| Gainsboro Pleco | L012 / L013 | `pleco-l012` | L012 and L013 are adult/juvenile forms of *Ancistomus feldbergae*. |
| Peppermint Bristlenose | L071 / L181 / L249 | `pleco-l071` | ScotCat identifies all three as the same *Ancistrus* species; collection localities differ. |
| White Tiger Peckoltia | L140 / LDA61 / LDA62 | `pleco-l140` | ScotCat groups the L and LDA codes as one *Peckoltia* allocation; retain locality provenance. |
| Rondônia Tiger Peckoltia | L211 / L295 | `pleco-l211` | Welsfans and L-Welse identify these as the same Peckoltia allocation. |
| Trombetas Rapids Peckoltia | L218 / L247 | `pleco-l218` | Both L-numbers are now identified as *Peckoltia kahxi* (described 2026). |
| Paru Flathead Pleco | L221 / L223 | `pleco-l221` | Welsfans lists the two numbers as the same *Guyanancistrus* allocation. |
| Green Flyer Pleco | L385 / L492 | `pleco-l385` | L492 is treated as *Pseudolithoxus cf. kinja*; retain its Branquinho locality and provisional identification. |

- Earlier audit checkpoint: **742** rows; **9** redundant rows removed; **733** canonical rows at that checkpoint. Later additions and identity corrections changed the inventory.
- Current canonical inventory: **765 unique fish listings**, with **16 confirmed duplicate-allocation groups** consolidated. The former L224/L233 combined allocation is withdrawn: L233 is *Hypostomus fuscomaculatus*, while L224 remains a separate provisional Hypostomus form.
- More than 160 L-number labels remain searchable across canonical records. Shared genus labels and locality codes remain separate unless direct identity evidence supports a merge.
- **L113 / L234 remain separate:** sources conflict. Current Seriously Fish treatment regards L234 as an unidentified São Francisco species rather than *Megalancistrus parananus*; an older Aquarium Glaser article had grouped the numbers. The disagreement is not resolved by merging them.
- **L197 / L269 remain separate:** a specialist account says they may be varieties of one species, but also records substantial differences and does not establish identity.
- **L413 / L416 are one species listing:** both identifiers are assigned to *Chaetostoma orientale*. Keep one Oriental Rubbernose Pleco profile and retain known river/locality provenance within that profile.
- **L309 remains separate from L213 / L370:** despite sharing the Tapajós region and genus, a specialist account describes L309 as a distinct, unusual Ancistrus form.
- **Angelicus locality forms — L004/L005, L028 and L073:** L004/L005 remain one Tocantins listing. L028 (Rio Guamá near Ourém) and L073 (Rio do Pará near Portel) are separate locality records, not aliases of L004/L005. Current specialist evidence treats them as populations of one undescribed *Hypancistrus* species; AA preserves separate searchable catalogue entries because locality identity matters. Do not imply three formally described species.
- **L052 / L168 remain separate** pending resolution of conflicting published interpretations. Other distinct locality forms and unresolved identities are not merged.
- Every canonical listing retains one photo slot. No new photographs or care details were fabricated.

Sources: [ScotCat — L142/LDA033](https://www.scotcat.com/loricariidae/baryancistrus_lda33.htm); [ScotCat — L213/L370](https://www.scotcat.com/loricariidae/ancistrus_sp_l213.htm); [ScotCat — L485 same as L289](https://www.scotcat.com/loricarfamily.htm); [AquaInfo — LDA09 = L224/L233](https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/); [Welse.net — L291 = L290](https://www.welse.net/seiten/l_nummern_liste201bis300.htm); [Welsfans — L161 synonym of L037](https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=832); [Plazi — original Hypostomus faveolus species treatment, explaining L161 misnumbering](https://treatment.plazi.org/GgServer/html/039187CC5C0FBF2F577DA001AC71FD49); [ScotCat — L187b and L444 under Chaetostoma formosae](https://www.scotcat.com/loricariidae/chaetostoma_formosae.htm); [Welsfans — L187b synonym on L444 record](https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=1295); [Welsfans — L455/L456/L457 under Chaetostoma sacramento](https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=3386); [Aquarium Glaser — Chaetostoma sacramento = L455/L456/L457 (2026)](https://www.aquariumglaser.de/en/fisharchive/chaetostoma-sacramento-l455-l456-l457-2/); [Seriously Fish — L052/L168 discussion](https://www.seriouslyfish.com/species/dekeyseria-picta/); [Catfish Codex — L052 vs L168 locality-form discussion](https://catfishcodex.com/page-one/dekeyseria/dekeyseria-picta/).

## Previous live application publication — 2026-12-26 (742-row pre-consolidation baseline)

- **Register-driven catalogue:** the application parses the complete inventory below at build time. It does not rely on the old partial candidate array to decide which fish are listed.
- **Build-time guard:** the build fails unless exactly 742 register rows and 742 unique IDs are parsed.
- **Application collection:** 742 registered fish entries are supplied to the fish directory, one per register ID.
- **Placement:** the register's group and water-type fields drive directory placement. The 54 unassigned records are shown in the Fresh Water review directory and are not represented as confirmed freshwater species.
- **Photographs:** every list row and individual entry has a reserved photo area. Only cleared, attributed images display; otherwise the placeholder reads **Photo coming soon**.
- **Research:** detail/profile content remains blank for the species-by-species research phase.
- **GitHub commit:** `77e68e6ce297ab1dc98361a72d320ad4bce14f0b`.
- **Build, type-check, Pages publish and live-site verification:** completed successfully in workflow 1186: https://github.com/spanseg-gif/AA/actions/runs/51949154949.
- **Live application:** https://spanseg-gif.github.io/AA/.

## Previous canonical catalogue implementation — 733 listings (before the 28 Corydoradinae additions)

- **Source of truth:** the 733-row register below is parsed directly by `src/data/aquarium-catalog.ts`.
- **Build-time guard:** the source now requires exactly 733 rows and 733 unique IDs.
- **Duplicate aliases:** the eight confirmed duplicate groups retain all L-numbers and former names as searchable aliases on the surviving canonical entries.
- **Photo slots:** the existing fish list and individual-entry components provide one photo slot per canonical fish; entries without cleared, attributed images show **Photo coming soon**.
- **Water-type handling:** 54 entries remain marked **Water type to confirm** and are visible in the freshwater review directory without being assigned confirmed freshwater suitability.
- **Details:** species care/profile details remain blank; this population pass changes identity and listing coverage only.
- **Catalogue source commit:** `02fd1a0db650c72f5656d0113f3a3d878d4af113`.
- **Population regression tests:** added in `b5032d7ab32e0a0a93cf90a64cd09f22beb33d37`; the project test command now includes inventory, alias, water-type, placeholder and rendering-path checks.
- **Published-bundle audit:** the Pages workflow now checks that every canonical fish name and ID, all 54 pending water-type records, the photo placeholder and retained L-number aliases are present in the deployed JavaScript bundle.
- **Source-level visibility review:** all 31 register groups are represented by the Freshwater navigation taxonomy or dynamically discovered from the register (including Gudgeons and Halfbeaks); the directory uses the register-derived fish collection, searches common names, scientific names and aliases, and renders a photo slot in both listing and detail views. This is a code-path review, not a screenshot-based browser audit.
- **Build, regression tests, type-check, Pages publication, published-bundle audit and Chromium browser smoke-test:** completed successfully in workflow **1216** (run ID `51954134846`). The bundle audit verified all 733 fish names and IDs, 54 pending water-type records, the photo placeholder and retained L-number aliases. Chromium opened the published app, confirmed the Aquarium Adventures app shell rendered and reported no JavaScript page errors.
- **Verified deployed commit:** `21360cfec4b264605b4e073c68cdcde3703b3915`.
- **Live application:** https://spanseg-gif.github.io/AA/.
- **Verification limitation:** this confirms app-shell rendering and absence of startup page errors in Chromium. It does not yet verify every catalogue category visually or test the user's mobile browser.
- **Workflow update:** `90c6c5bc489e5d095195fc04454edd3b697096b8`.
- **Build/deploy workflow safeguard:** the legacy export-validation script is no longer invoked or syntax-checked by the build/deploy workflows.


## Brackish photo batch 02 — initial search pass

The next 32 fish without candidates were searched. Six reusable photographs were found and added provisionally:

- **Barehead Goby** — `caffrogobius-nudiceps`
- **White Sea Catfish** — `galeichthys-feliceps`
- **Cape Moony** — `monodactylus-falciformis`

Each candidate retains its file/source caption, credit and licence wording. The Fishes of Australia pipefish image states CC BY Attribution without a version number; that wording is preserved exactly rather than assuming a version. All six remain provisional.


A second search pass in Batch 02 added three more provisional photographs:

- **Cape Stumpnose** — `rhabdosargus-holubi` (Two Oceans Aquarium photograph, CC BY-SA 4.0)
- **Spotted Grunter** — `pomadasys-commersonnii` (CC BY-SA 4.0)
- **River Bream** — `acanthopagrus-berda` (CC BY-SA 4.0)


A third search pass in Batch 02 added five more provisional photographs:

- **Blackchin Tilapia** — `sarotherodon-melanotheron` (iNaturalist image, CC BY 4.0)
- **Mangrove Red Snapper** — `lutjanus-argentimaculatus` (iNaturalist image, CC BY 4.0)
- **Striped Eel Catfish** — `plotosus-lineatus` (CC0 1.0)
- **Largescale Four-eyes** — `anableps-anableps` (CC BY-SA 2.0)
- **Long-whiskered Catfish** — `mystus-gulio` (CC BY-SA 4.0)


A fourth search pass added three more photographs from the BOLD Systems collection:

- **Cape Silverside** — `atherina-breviceps`
- **Blacktail** — `diplodus-capensis`

These Commons files carry a **“No rights reserved”** permission statement, and Commons records reviewer confirmation that each was available under that permission on its stated review date. The app's licence gate now recognises this explicit rights statement. The photographs remain provisional for species identity.


A fifth search pass added three more provisional photographs:

- **Greenback Mullet** — `planiliza-subviridis` (Fishes of Australia source, CC BY 3.0)
- **Grey Eel-catfish** — `plotosus-canius` (underwater photograph, CC BY 3.0)


A sixth search pass in Batch 02 added **Southern Mullet** — `chelon-richardsonii`. The Commons file is captioned with the older name *Liza richardsonii* and Southern Mullet; it is a 3,456 × 5,184 px Two Oceans Aquarium photograph by Mike Peel under CC BY-SA 4.0. The original label is retained as provisional.

## Complete fish inventory

- **Giraffe cichlid** — *Nimbochromis venustus* · African cichlids · Freshwater · `nimbochromis-venustus`
- **Banded archerfish** — *Toxotes jaculatrix* · Archerfish · Brackish · `toxotes-jaculatrix`
- **Smallscale archerfish** — *Toxotes microlepis* · Archerfish · Freshwater · `toxotes-microlepis`
- **Spotted archerfish (seven-spot archerfish)** — *Toxotes chatareus* · Archerfish · Freshwater · `toxotes-chatareus`
- **African banded barb** — *Enteromius fasciolatus* · Barbs · Freshwater · `enteromius-fasciolatus`
- **Assimilis barb** — *Dawkinsia assimilis* · Barbs · Freshwater · `dawkinsia-assimilis`
- **Border barb** — *Amatolacypris trevelyani* · Barbs · Freshwater · `amatolacypris-trevelyani`
- **Cherry barb** — *Puntius titteya* · Barbs · Freshwater · `puntius-titteya`
- **Eight-band barb (trade identification to verify)** — *Desmopuntius endecanalis* · Barbs · Freshwater · `desmopuntius-endecanalis`
- **Eight-banded false barb** — *Eirmotus octozona* · Barbs · Freshwater · `eirmotus-octozona`
- **Filament barb** — *Dawkinsia filamentosa* · Barbs · Freshwater · `dawkinsia-filamentosa`
- **Five-banded barb** — *Desmopuntius pentazona* · Barbs · Freshwater · `desmopuntius-pentazona`
- **Arulius Barb** — *Dawkinsia arulius* · Barbs · Freshwater · `dawkinsia-arulius`
- **Gold Barb** — *Barbodes semifasciolatus* · Barbs · Freshwater · `barbodes-semifasciolatus`
- **Silver Barb** — *Barbonymus gonionotus* · Barbs · Freshwater · `barbonymus-gonionotus`
- **Snakeskin Barb** — *Desmopuntius rhomboocellatus* · Barbs · Freshwater · `desmopuntius-rhomboocellatus`
- **Spanner Barb** — *Striuntius lateristriga* · Barbs · Freshwater · `striuntius-lateristriga`
- **Tambraparnie Barb** — *Dawkinsia tambraparniei* · Barbs · Freshwater · `dawkinsia-tambraparniei`
- **Tinfoil Barb** — *Barbonymus schwanenfeldii* · Barbs · Freshwater · `barbonymus-schwanenfeldii`
- **Melon barb** — *Haludaria fasciata (supplier historical labels include Puntius fasciatus)* · Barbs · Freshwater · `haludaria-fasciata`
- **Slender barb** — *Enteromius unitaeniatus* · Barbs · Freshwater · `enteromius-unitaeniatus`
- **Tiger barb** — *Puntigrus tetrazona* · Barbs · Freshwater · `puntigrus-tetrazona`
- **Siamese fighting fish (Betta)** — *Betta splendens* · Bettas · Freshwater · `betta-splendens`
- **Crescent Betta** — *Betta imbellis* · Bettas · Freshwater · `betta-imbellis`
- **Emerald Betta** — *Betta smaragdina* · Bettas · Freshwater · `betta-smaragdina`
- **Mahachai Betta** — *Betta mahachaiensis* · Bettas · Freshwater · `betta-mahachaiensis`
- **White-seam Betta** — *Betta albimarginata* · Bettas · Freshwater · `betta-albimarginata`
- **Snakehead Betta** — *Betta channoides* · Bettas · Freshwater · `betta-channoides`
- **Brunei Beauty** — *Betta macrostoma* · Bettas · Freshwater · `betta-macrostoma`
- **Unimaculata Betta** — *Betta unimaculata* · Bettas · Freshwater · `betta-unimaculata`
- **Penang Betta** — *Betta pugnax* · Bettas · Freshwater · `betta-pugnax`
- **Hendra Betta** — *Betta hendra* · Bettas · Freshwater · `betta-hendra`
- **Siamorientalis Betta** — *Betta siamorientalis* · Bettas · Freshwater · `betta-siamorientalis`
- **Stiktos Betta** — *Betta stiktos* · Bettas · Freshwater · `betta-stiktos`
- **Rainbow cichlid** — *Herotilapia multispinosa* · Central American cichlids · Freshwater · `herotilapia-multispinosa`
- **African butterfly cichlid** — *Anomalochromis thomasi* · Cichlids · Freshwater · `anomalochromis-thomasi`
- **Agassiz's dwarf cichlid** — *Apistogramma agassizii* · Cichlids · Freshwater · `apistogramma-agassizii`
- **Altum angelfish** — *Pterophyllum altum* · Cichlids · Freshwater · `pterophyllum-altum`
- **Banded tilapia** — *Tilapia sparrmanii* · Cichlids · Freshwater · `tilapia-sparrmanii`
- **Blue acara** — *Andinoacara pulcher* · Cichlids · Freshwater · `andinoacara-pulcher`
- **Blue neon cichlid** — *Paracyprichromis nigripinnis* · Cichlids · Freshwater · `paracyprichromis-nigripinnis`
- **Caaguazú eartheater** — *Gymnogeophagus caaguazuensis* · Cichlids · Freshwater · `gymnogeophagus-caaguazuensis`
- **Chisel-tooth cichlid** — *Cincelichthys bocourti (supplier label: Cichlasoma bocourti)* · Cichlids · Freshwater · `cincelichthys-bocourti`
- **Dacrya acara** — *Guianacara dacrya* · Cichlids · Freshwater · `guianacara-dacrya`
- **Dewindti cichlid** — *Aulonocranus dewindti* · Cichlids · Freshwater · `aulonocranus-dewindti`
- **Dwarf angelfish (Leopold's angelfish)** — *Pterophyllum leopoldi* · Cichlids · Freshwater · `pterophyllum-leopoldi`
- **Freshwater angelfish** — *Pterophyllum scalare* · Cichlids · Freshwater · `pterophyllum-scalare`
- **Gibberosa cichlid** — *Cyphotilapia gibberosa* · Cichlids · Freshwater · `cyphotilapia-gibberosa`
- **Grant's peacock** — *Aulonocara stuartgranti* · Cichlids · Freshwater · `aulonocara-stuartgranti`
- **Green chromide (Pearlspot)** — *Etroplus suratensis* · Cichlids · Freshwater · `etroplus-suratensis`
- **Humphead cichlid (frontosa)** — *Cyphotilapia frontosa* · Cichlids · Freshwater · `cyphotilapia-frontosa`
- **Jack Dempsey** — *Rocio octofasciata (supplier label: Archocentrus octofasciatus)* · Cichlids · Freshwater · `rocio-octofasciata-trade-archocentrus`
- **Kadango cichlid** — *Copadichromis borleyi* · Cichlids · Freshwater · `copadichromis-borleyi`
- **Kitumba sardine cichlid (locality form)** — *Cyprichromis leptosoma (Kitumba locality form)* · Cichlids · Freshwater · `cyprichromis-leptosoma-kitumba`
- **Lyons' cichlid** — *Amphilophus lyonsi* · Cichlids · Freshwater · `amphilophus-lyonsi`
- **Malawi eyebiter** — *Dimidiochromis compressiceps* · Cichlids · Freshwater · `dimidiochromis-compressiceps`
- **Malawi hawk cichlid** — *Aristochromis christyi* · Cichlids · Freshwater · `aristochromis-christyi`
- **Mdoka white lips cichlid** — *Placidochromis phenochilus* · Cichlids · Freshwater · `placidochromis-phenochilus`
- **Nicaraguan cichlid** — *Hypsophrys nicaraguensis (supplier label: Cichlasoma nicaraguense)* · Cichlids · Freshwater · `hypsophrys-nicaraguensis`
- **Orange chromide** — *Pseudetroplus maculatus* · Cichlids · Freshwater · `pseudetroplus-maculatus`
- **Oscar** — *Astronotus ocellatus* · Cichlids · Freshwater · `astronotus-ocellatus`
- **Owroewefi acara** — *Guianacara owroewefi* · Cichlids · Freshwater · `guianacara-owroewefi`
- **Panduro dwarf cichlid** — *Apistogramma panduro (supplier trade label: A. pandurini)* · Cichlids · Freshwater · `apistogramma-panduro-trade-pandurini`
- **Red shoulder peacock** — *Aulonocara hansbaenschi* · Cichlids · Freshwater · `aulonocara-hansbaenschi`
- **Red terror cichlid** — *Mesoheros festae (supplier label: Cichlasoma festae)* · Cichlids · Freshwater · `mesoheros-festae`
- **Southern mouthbrooder** — *Pseudocrenilabrus philander* · Cichlids · Freshwater · `pseudocrenilabrus-philander`
- **Sphenozona acara** — *Guianacara sphenozona* · Cichlids · Freshwater · `guianacara-sphenozona`
- **Sveni eartheater** — *Geophagus sveni* · Cichlids · Freshwater · `geophagus-sveni`
- **Threadfin acara** — *Acarichthys heckelii* · Cichlids · Freshwater · `geophagus-heckelii`
- **Viejita dwarf cichlid** — *Apistogramma viejita* · Cichlids · Freshwater · `apistogramma-viejita`
- **Borelli's Apisto** — *Apistogramma borellii* · Cichlids · Freshwater · `apistogramma-borellii`
- **Macmaster's Dwarf Cichlid** — *Apistogramma macmasteri* · Cichlids · Freshwater · `apistogramma-macmasteri`
- **Hongslo's Dwarf Cichlid** — *Apistogramma hongsloi* · Cichlids · Freshwater · `apistogramma-hongsloi`
- **Inca Dwarf Cichlid** — *Apistogramma baenschi* · Cichlids · Freshwater · `apistogramma-baenschi`
- **Panda Apisto** — *Apistogramma nijsseni* · Cichlids · Freshwater · `apistogramma-nijsseni`
- **Three-striped Apisto** — *Apistogramma trifasciata* · Cichlids · Freshwater · `apistogramma-trifasciata`
- **Convict Cichlid** — *Amatitlania nigrofasciata* · Cichlids · Freshwater · `amatitlania-nigrofasciata`
- **Firemouth Cichlid** — *Thorichthys meeki* · Cichlids · Freshwater · `thorichthys-meeki`
- **Salvini Cichlid** — *Trichromis salvini* · Cichlids · Freshwater · `trichromis-salvini`
- **Texas Cichlid** — *Herichthys cyanoguttatus* · Cichlids · Freshwater · `herichthys-cyanoguttatus`
- **Redhead Cichlid** — *Vieja melanurus* · Cichlids · Freshwater · `vieja-melanurus`
- **Midas Cichlid** — *Amphilophus citrinellus* · Cichlids · Freshwater · `amphilophus-citrinellus`
- **Jaguar Cichlid** — *Parachromis managuensis* · Cichlids · Freshwater · `parachromis-managuensis`
- **Sajica / T-bar Cichlid** — *Amatitlania sajica* · Cichlids · Freshwater · `amatitlania-sajica`
- **Dovii / Wolf Cichlid** — *Parachromis dovii* · Cichlids · Freshwater · `parachromis-dovii`
- **Green Guapote** — *Mayaheros beani* · Cichlids · Freshwater · `mayaheros-beani`
- **Umbee Cichlid** — *Kronoheros umbrifer* · Cichlids · Freshwater · `kronoheros-umbrifer`
- **Cuban Cichlid** — *Nandopsis tetracanthus* · Cichlids · Freshwater · `nandopsis-tetracanthus`
- **Cupid Cichlid** — *Biotodoma cupido* · Cichlids · Freshwater · `biotodoma-cupido`
- **Festivum / Flag Cichlid** — *Mesonauta festivus* · Cichlids · Freshwater · `mesonauta-festivus`
- **Banded Severum** — *Heros severus* · Cichlids · Freshwater · `heros-severus`
- **Efasciatus Severum** — *Heros efasciatus* · Cichlids · Freshwater · `heros-efasciatus`
- **Uaru / Triangle Cichlid** — *Uaru amphiacanthoides* · Cichlids · Freshwater · `uaru-amphiacanthoides`
- **Chocolate Cichlid** — *Hypselecara temporalis* · Cichlids · Freshwater · `hypselecara-temporalis`
- **Green Terror Cichlid** — *Andinoacara rivulatus* · Cichlids · Freshwater · `andinoacara-rivulatus`
- **Lyretail Checkerboard Cichlid** — *Dicrossus filamentosus* · Cichlids · Freshwater · `dicrossus-filamentosus`
- **Winemiller's eartheater** — *Geophagus winemilleri* · Cichlids · Freshwater · `geophagus-winemilleri`
- **Guppy** — *Poecilia reticulata* · Common Guppy · Freshwater · `poecilia-reticulata`
- **Adolfo's cory** — *Hoplisoma adolfoi* · Corydoras & Aspidoras · Freshwater · `corydoras-adolfoi`
- **Axelrod's cory** — *Hoplisoma axelrodi (supplier label: Corydoras axelrodi)* · Corydoras & Aspidoras · Freshwater · `hoplisoma-axelrodi`
- **Bandit Cory** — *Hoplisoma metae* · Corydoras & Aspidoras · Freshwater · `hoplisoma-metae`
- **Bearded cory** — *Scleromystax barbatus (supplier label: Corydoras barbatus)* · Corydoras & Aspidoras · Freshwater · `scleromystax-barbatus`
- **Bronze Cory** — *Osteogaster aenea* · Corydoras & Aspidoras · Freshwater · `osteogaster-aenea`
- **Ceará bulldog cory** — *Aspidoras raimundi* · Corydoras & Aspidoras · Freshwater · `aspidoras-raimundi`
- **Emerald Cory** — *Brochis splendens* · Corydoras & Aspidoras · Freshwater · `brochis-splendens`
- **Gold Laser Cory (CW010)** — *Osteogaster sp. CW010* · Corydoras & Aspidoras · Freshwater · `osteogaster-sp-cw010`
- **Julii Cory** — *Hoplisoma julii* · Corydoras & Aspidoras · Freshwater · `hoplisoma-julii`
- **Northern cory** — *Corydoras septentrionalis* · Corydoras & Aspidoras · Freshwater · `corydoras-septentrionalis`
- **Oiapoque cory** — *Hoplisoma oiapoquense (supplier label: Corydoras oiapoquensis)* · Corydoras & Aspidoras · Freshwater · `hoplisoma-oiapoquense`
- **Orange Stripe Cory (CW023)** — *Osteogaster sp. CW023* · Corydoras & Aspidoras · Freshwater · `osteogaster-cw023`
- **Panda Cory** — *Hoplisoma panda* · Corydoras & Aspidoras · Freshwater · `hoplisoma-panda`
- **Peppered Cory** — *Hoplisoma paleatum* · Corydoras & Aspidoras · Freshwater · `hoplisoma-paleatum`
- **Pygmy cory** — *Gastrodermus pygmaeus* · Corydoras & Aspidoras · Freshwater · `gastrodermus-pygmaeus`
- **Rabaut's cory** — *Osteogaster rabauti (supplier label: Corydoras rabauti)* · Corydoras & Aspidoras · Freshwater · `osteogaster-rabauti`
- **Similis Cory** — *Hoplisoma simile* · Corydoras & Aspidoras · Freshwater · `hoplisoma-simile`
- **Skunk Cory** — *Brochis arcuata* · Corydoras & Aspidoras · Freshwater · `brochis-arcuata`
- **Sterbai's cory** — *Hoplisoma sterbai* · Corydoras & Aspidoras · Freshwater · `hoplisoma-sterbai`
- **Tail-spot Pygmy Cory** — *Gastrodermus hastatus* · Corydoras & Aspidoras · Freshwater · `gastrodermus-hastatus`
- **Three-lined cory** — *Hoplisoma trilineatum* · Corydoras & Aspidoras · Freshwater · `hoplisoma-trilineatum`
- **Two-point cory (supplier identity unresolved)** — *Corydoras ellisae (supplier label 'C. elisae'; synonym of Corydoras aurofrenatus)* · Corydoras & Aspidoras · Freshwater · `corydoras-elisae`
- **Longnose Corydoras** — *Corydoras acutus* · Corydoras & Aspidoras · Freshwater · `corydoras-acutus`
- **Agassiz's Corydoras** — *Brochis agassizii* · Corydoras & Aspidoras · Freshwater · `brochis-agassizii`
- **Armatus Corydoras** — *Hoplisoma armatum* · Corydoras & Aspidoras · Freshwater · `hoplisoma-armatum`
- **Cruziensis Corydoras** — *Hoplisoma cruziense* · Corydoras & Aspidoras · Freshwater · `hoplisoma-cruziense`
- **Delphax Corydoras** — *Brochis delphax* · Corydoras & Aspidoras · Freshwater · `brochis-delphax`
- **False Adolfo's Corydoras** — *Hoplisoma duplicareum* · Corydoras & Aspidoras · Freshwater · `hoplisoma-duplicareum`
- **Elegant Corydoras** — *Gastrodermus elegans* · Corydoras & Aspidoras · Freshwater · `gastrodermus-elegans`
- **Grey Corydoras** — *Hoplisoma griseum* · Corydoras & Aspidoras · Freshwater · `hoplisoma-griseum`
- **Guianan Corydoras** — *Hoplisoma guianense* · Corydoras & Aspidoras · Freshwater · `hoplisoma-guianense`
- **Salt-and-pepper catfish** — *Hoplisoma habrosum* · Corydoras & Aspidoras · Freshwater · `hoplisoma-habrosum`
- **Ornatus Cory** — *Corydoras ornatus* · Corydoras & Aspidoras · Freshwater · `corydoras-ornatus`
- **Flagtail Cory** — *Brochis robineae* · Corydoras & Aspidoras · Freshwater · `brochis-robineae`
- **Green Laser Cory (CW009)** — *Osteogaster sp. CW009* · Corydoras & Aspidoras · Freshwater · `osteogaster-sp-cw009`
- **Mosaic Corydoras** — *Brochis haraldschultzi* · Corydoras & Aspidoras · Freshwater · `brochis-haraldschultzi`
- **Imitator Cory** — *Brochis imitator* · Corydoras & Aspidoras · Freshwater · `brochis-imitator`
- **Kane's Cory** — *Hoplisoma kanei* · Corydoras & Aspidoras · Freshwater · `hoplisoma-kanei`
- **Leopard catfish** — *Brochis leopardus* · Corydoras & Aspidoras · Freshwater · `brochis-leopardus`
- **False spotted catfish** — *Hoplisoma leucomelas* · Corydoras & Aspidoras · Freshwater · `hoplisoma-leucomelas`
- **Loxozonus Corydoras** — *Hoplisoma loxozonum* · Corydoras & Aspidoras · Freshwater · `hoplisoma-loxozonum`
- **Green-gold catfish** — *Osteogaster melanotaenia* · Corydoras & Aspidoras · Freshwater · `osteogaster-melanotaenia`
- **Melini Corydoras** — *Hoplisoma melini* · Corydoras & Aspidoras · Freshwater · `hoplisoma-melini`
- **Napo Corydoras** — *Gastrodermus napoensis* · Corydoras & Aspidoras · Freshwater · `gastrodermus-napoensis`
- **Blue Corydoras** — *Hoplisoma nattereri* · Corydoras & Aspidoras · Freshwater · `hoplisoma-nattereri`
- **Pantanal Corydoras** — *Brochis pantanalensis* · Corydoras & Aspidoras · Freshwater · `brochis-pantanalensis`
- **Spotfin Corydoras** — *Hoplisoma punctatum* · Corydoras & Aspidoras · Freshwater · `hoplisoma-punctatum`
- **Network catfish** — *Brochis reticulata* · Corydoras & Aspidoras · Freshwater · `brochis-reticulata`
- **Schwartz's Corydoras** — *Hoplisoma schwartzi* · Corydoras & Aspidoras · Freshwater · `hoplisoma-schwartzi`
- **Seuss's Corydoras** — *Brochis seussi* · Corydoras & Aspidoras · Freshwater · `brochis-seussi`
- **Masquerade Corydora** — *Corydoras simulatus* · Corydoras & Aspidoras · Freshwater · `corydoras-simulatus`
- **Undulated Corydoras** — *Gastrodermus undulatus* · Corydoras & Aspidoras · Freshwater · `gastrodermus-undulatus`
- **Zygata Corydoras** — *Osteogaster zygata* · Corydoras & Aspidoras · Freshwater · `osteogaster-zygata`
- **Zebra danio** — *Danio rerio* · Danios · Freshwater · `danio-rerio`
- **Bumblebee goby** — *Brachygobius doriae* · Gobies · Brackish · `brachygobius-doriae`
- **Bumblebee goby (unidentified species)** — *Brachygobius sp.* · Gobies · Freshwater · `brachygobius-sp`
- **Knight goby** — *Stigmatogobius sadanundio* · Gobies · Freshwater · `stigmatogobius-sadanundio`
- **Snakehead gudgeon** — *Giuris margaritaceus* · Gobies · Freshwater · `giuris-margaritacea`
- **Violet goby (dragon goby)** — *Gobioides broussonnetii* · Gobies · Brackish · `gobioides-broussonnetii`
- **Goldfish** — *Carassius auratus* · Goldfish · Freshwater · `carassius-auratus`
- **Blue licorice gourami** — *Parosphromenus gunawani* · Gouramis · Freshwater · `parosphromenus-gunawani`
- **Dwarf gourami** — *Trichogaster lalius (supplier label: Colisa lalia)* · Gouramis · Freshwater · `trichogaster-lalius`
- **Kissing gourami** — *Helostoma temminckii* · Gouramis · Freshwater · `helostoma-temminckii`
- **Linkei licorice gourami** — *Parosphromenus linkei* · Gouramis · Freshwater · `parosphromenus-linkei`
- **Ornate-tail licorice gourami** — *Parosphromenus ornaticauda* · Gouramis · Freshwater · `parosphromenus-ornaticauda`
- **Parvulus licorice gourami** — *Parosphromenus parvulus* · Gouramis · Freshwater · `parosphromenus-parvulus`
- **Spiketail licorice gourami** — *Parosphromenus filamentosus* · Gouramis · Freshwater · `parosphromenus-filamentosus`
- **Thick-lipped gourami** — *Trichogaster labiosa (supplier label: Colisa labiosa)* · Gouramis · Freshwater · `trichogaster-labiosa`
- **Paradise Fish** — *Macropodus opercularis* · Gouramis · Freshwater · `macropodus-opercularis`
- **Snakeskin Gourami** — *Trichopodus pectoralis* · Gouramis · Freshwater · `trichopodus-pectoralis`
- **Empire gudgeon** — *Hypseleotris compressa* · Gudgeons · Freshwater · `hypseleotris-compressa`
- **Tengah halfbeak** — *Hemirhamphodon tengah* · Halfbeaks · Freshwater · `hemirhamphodon-tengah`
- **African butterflyfish** — *Pantodon buchholzi* · Hatchetfish · Freshwater · `pantodon-buchholzi`
- **Common hatchetfish** — *Gasteropelecus sternicla* · Hatchetfish · Freshwater · `gasteropelecus-sternicla`
- **Homaloptera river loach** — *Homaloptera orthogoniata* · Hillstream and river loaches · Freshwater · `homaloptera-orthogoniata`
- **Hoplo catfish** — *Megalechis thoracata* · Hoplo & other armoured catfish · Freshwater · `megalechis-thoracata`
- **Glass Catfish** — *Kryptopterus vitreolus* · Other freshwater catfish · Freshwater · `kryptopterus-vitreolus`
- **African Glass Catfish** — *Pareutropius debauwi* · Other freshwater catfish · Freshwater · `pareutropius-debauwi`
- **Three-striped African Glass Catfish** — *Pareutropius buffei* · Other freshwater catfish · Freshwater · `pareutropius-buffei`
- **Upside-down Catfish** — *Synodontis nigriventris* · Other freshwater catfish · Freshwater · `synodontis-nigriventris`
- **Banjo Catfish** — *Bunocephalus coracoideus* · Banjo catfish · Freshwater · `bunocephalus-coracoideus`
- **Pictus Catfish** — *Pimelodus pictus* · Other freshwater catfish · Freshwater · `pimelodus-pictus`
- **Cuckoo Catfish** — *Synodontis multipunctatus* · Other freshwater catfish · Freshwater · `synodontis-multipunctatus`
- **Striped Raphael Catfish** — *Platydoras armatulus* · Raphael & talking catfish · Freshwater · `platydoras-armatulus`
- **Iridescent Shark** — *Pangasianodon hypophthalmus* · Other freshwater catfish · Freshwater · `pangasianodon-hypophthalmus`
- **Redtail Catfish** — *Phractocephalus hemioliopterus* · Other freshwater catfish · Freshwater · `phractocephalus-hemioliopterus`
- **Channel Catfish** — *Ictalurus punctatus* · Other freshwater catfish · Freshwater · `ictalurus-punctatus`
- **Tiger Shovelnose Catfish** — *Pseudoplatystoma fasciatum* · Other freshwater catfish · Freshwater · `pseudoplatystoma-fasciatum`
- **South American Bumblebee Catfish** — *Microglanis iheringi* · Other freshwater catfish · Freshwater · `microglanis-iheringi`
- **Sun Catfish** — *Horabagrus brachysoma* · Other freshwater catfish · Freshwater · `horabagrus-brachysoma`
- **Clown killifish** — *Epiplatys annulatus* · Killifish · Freshwater · `epiplatys-annulatus`
- **Johnston's topminnow** — *Micropanchax johnstoni* · Killifish · Freshwater · `micropanchax-johnstoni`
- **Natal topminnow** — *Lacustricola myaposae* · Killifish · Freshwater · `lacustricola-myaposae`
- **Glass knifefish** — *Eigenmannia virescens* · Knifefish · Freshwater · `eigenmannia-virescens`
- **Common molly** — *Poecilia sphenops* · Other livebearers · Freshwater · `poecilia-sphenops`
- **Platy** — *Xiphophorus maculatus* · Other livebearers · Freshwater · `xiphophorus-maculatus`
- **Porthole Livebearer** — *Poeciliopsis gracilis* · Other livebearers · Freshwater · `poeciliopsis-gracilis`
- **Swordtail** — *Xiphophorus hellerii* · Other livebearers · Freshwater · `xiphophorus-hellerii`
- **Least Killifish** — *Heterandria formosa* · Other livebearers · Freshwater · `heterandria-formosa`
- **Endler's Livebearer** — *Poecilia wingei* · Endler Guppy · Freshwater · `poecilia-wingei`
- **Western Mosquitofish** — *Gambusia affinis* · Other livebearers · Freshwater · `gambusia-affinis`
- **Black-bellied Limia** — *Limia melanogaster* · Other livebearers · Freshwater · `limia-melanogaster`
- **Giant kuhli loach / Myer's loach** — *Pangio myersi* · Loaches · Freshwater · `pangio-myersi`
- **Green tiger loach** — *Syncrossus hymenophysa* · Loaches · Freshwater · `syncrossus-hymenophysa`
- **Tiger Botia** — *Syncrossus helodes* · Loaches · Freshwater · `syncrossus-helodes`
- **Horseface loach (supplier identity unresolved)** — *Acantopsis dialuzona (provisional; supplier label “Acanthopsis choirorhynchus”)* · Loaches · Freshwater · `acantopsis-dialuzona-trade-choirorhynchos`
- **Ocellated hillstream loach** — *Gastromyzon ocellatus* · Loaches · Freshwater · `gastromyzon-ocellatus`
- **Ornate-tail hillstream loach** — *Gastromyzon ornaticauda* · Loaches · Freshwater · `gastromyzon-ornaticauda`
- **Reticulate loach (Pakistani loach)** — *Botia lohachata* · Loaches · Freshwater · `botia-lohachata`
- **Spotted Borneo sucker** — *Gastromyzon punctulatus* · Loaches · Freshwater · `gastromyzon-punctulatus`
- **Freshwater moray** — *Gymnothorax polyuranodon* · Moray eels · Freshwater · `gymnothorax-polyuranodon`
- **African moony** — *Monodactylus sebae* · Scats and monos · Marine · `monodactylus-sebae`
- **Api-api betta** — *Betta mulyadii* · Bettas · Freshwater · `betta-mulyadii`
- **Banded tetra (identity review)** — *Astyanax fasciatus / Psalidodon fasciatus complex (supplier label)* · Tetras · Freshwater · `astyanax-fasciatus`
- **Beckford's pencilfish** — *Nannostomus beckfordi* · Pencilfish · Freshwater · `nannostomus-beckfordi`
- **Black ghost knifefish** — *Apteronotus albifrons* · Knifefish · Freshwater · `apteronotus-albifrons`
- **Boeseman's rainbowfish** — *Melanotaenia boesemani* · Rainbowfish · Freshwater · `melanotaenia-boesemani`
- **Forktail Blue-eye** — *Pseudomugil furcatus* · Rainbowfish · Freshwater · `pseudomugil-furcatus`
- **Kamaka Rainbowfish** — *Melanotaenia kamaka* · Rainbowfish · Freshwater · `melanotaenia-kamaka`
- **Australian Rainbowfish** — *Melanotaenia fluviatilis* · Rainbowfish · Freshwater · `melanotaenia-fluviatilis`
- **Emerald Rainbowfish** — *Melanotaenia splendida* · Rainbowfish · Freshwater · `melanotaenia-splendida`
- **Banded Rainbowfish** — *Melanotaenia trifasciata* · Rainbowfish · Freshwater · `melanotaenia-trifasciata`
- **Parkinsoni Rainbowfish** — *Melanotaenia parkinsoni* · Rainbowfish · Freshwater · `melanotaenia-parkinsoni`
- **Brown's betta** — *Betta brownorum* · Bettas · Freshwater · `betta-brownorum`
- **Cape galaxias** — *Galaxias zebratus* · Other freshwater fish · Freshwater · `galaxias-zebratus`
- **Eastern Cape rocky** — *Sandelia bainsii* · Other freshwater fish · Freshwater · `sandelia-bainsii`
- **Cape kurper** — *Sandelia capensis* · Other freshwater fish · Freshwater · `sandelia-capensis`
- **Chinese algae eater (sucking loach)** — *Gyrinocheilus aymonieri* · Other freshwater fish · Freshwater · `gyrinocheilus-aymonieri`
- **Clown barb** — *Barbodes everetti* · Barbs · Freshwater · `barbodes-everetti`
- **Dawn tetra** — *Aphyocharax nattereri* · Tetras · Freshwater · `aphyocharax-nattereri-trade-paraguayensis`
- **Dimidiata betta** — *Betta dimidiata* · Bettas · Freshwater · `betta-dimidiata`
- **Edith's betta** — *Betta edithae* · Bettas · Freshwater · `betta-edithae`
- **Emerald dwarf danio** — *Danio erythromicron* · Danios · Freshwater · `danio-erythromicron`
- **Eurasian carp (common carp trade forms)** — *Cyprinus carpio* · Other freshwater fish · Freshwater · `cyprinus-carpio`
- **Flame red betta** — *Betta rutilans* · Bettas · Freshwater · `betta-rutilans`
- **Flying fox** — *Epalzeorhynchos kalopterum (supplier label: Epalzeorhynchos kalopterus)* · Other freshwater fish · Freshwater · `epalzeorhynchos-kalopterum`
- **Foersch's betta** — *Betta foerschi* · Bettas · Freshwater · `betta-foerschi`
- **Indonesian tiger datnoid** — *Datnioides microlepis* · Tigerfish & datnoids · Freshwater · `datnioides-microlepis`
- **Leopard bushfish** — *Ctenopoma acutirostre* · Other freshwater fish · Freshwater · `ctenopoma-acutirostre`
- **Panda garra** — *Garra flavatra* · Other freshwater fish · Freshwater · `garra-flavatra`
- **Peacock eel** — *Macrognathus siamensis* · Other freshwater fish · Freshwater · `macrognathus-siamensis`
- **Persephone betta** — *Betta persephone* · Bettas · Freshwater · `betta-persephone`
- **Red garra (Doctor fish)** — *Garra rufa* · Other freshwater fish · Freshwater · `garra-rufa`
- **Red Sumatran betta** — *Betta rubra* · Bettas · Freshwater · `betta-rubra`
- **Red-finned sharkminnow (rainbow shark)** — *Epalzeorhynchos frenatum (supplier label: Epalzeorhynchus frenatus)* · Other freshwater fish · Freshwater · `epalzeorhynchos-frenatum`
- **Red-tail black shark** — *Epalzeorhynchos bicolor* · Other freshwater fish · Freshwater · `epalzeorhynchos-bicolor`
- **Redflank bloodfin** — *Aphyocharax rathbuni* · Tetras · Freshwater · `aphyocharax-rathbuni`
- **Scarlet betta** — *Betta coccina* · Bettas · Freshwater · `betta-coccina`
- **Siamese algae eater (trade identity requires care)** — *Crossocheilus oblongus (supplier label: Epalzeorhynchus siamensis)* · Other freshwater fish · Freshwater · `crossocheilus-oblongus`
- **Simorum betta** — *Betta simorum* · Bettas · Freshwater · `betta-simorum`
- **Splash tetra** — *Copella arnoldi* · Tetras · Freshwater · `copella-arnoldi`
- **Spotted blue-eye** — *Pseudomugil gertrudae* · Rainbowfish · Freshwater · `pseudomugil-gertrudae`
- **Spotted headstander** — *Chilodus punctatus* · Other freshwater fish · Freshwater · `chilodus-punctatus`
- **Spotted scat** — *Scatophagus argus* · Scats and monos · Marine · `scatophagus-argus`
- **Threadfin rainbowfish** — *Iriatherina werneri* · Rainbowfish · Freshwater · `iriatherina-werneri`
- **Uberis betta** — *Betta uberis* · Bettas · Freshwater · `betta-uberis`
- **Yellowfin chalceus** — *Chalceus erythrurus* · Other freshwater fish · Freshwater · `chalceus-erythrurus`
- **Yellowtail tetra** — *Alestopetersius caudalis* · Tetras · Freshwater · `alestopetersius-caudalis`
- **Abacaxis Bristlenose (L481)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l481`
- **Amapari Rubbernose Pleco (LDA91)** — *Chaetostoma sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda91`
- **Amaya Bristlenose (L524)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l524`
- **Anapu Cactus Pleco (L375)** — *Pseudacanthicus cf. spinosus* · Plecos & suckermouth catfish · Freshwater · `pleco-l375`
- **Anapu Oligancistrus (L373)** — *Oligancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l373`
- **Anapu Panaqolus (L403)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l403`
- **Anapu Tiger Pleco (L374)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l374`
- **Lujan's Peckoltia (L127 / L207)** — *Peckoltia lujani* · Plecos & suckermouth catfish · Freshwater · `pleco-l127`
- **Orange-fin False Shield Pleco (L208)** — *Ancistomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l208`
- **Rondônia False Shield Pleco (L210)** — *Ancistomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l210`
- **Ancistrus Aguaboensis (L032)** — *Ancistrus aguaboensis* · Plecos & suckermouth catfish · Freshwater · `pleco-l032`
- **Mana Bristlenose (L043)** — *Ancistrus cf. leucostictus* (provisional; species identity unconfirmed) · Plecos & suckermouth catfish · Freshwater · `pleco-l043`
- **Cacao Bristlenose (L045)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l045`
- **Amapá Grande Whiptail** — *Loricaria sp.* · Whiptails & twig catfish · Freshwater · `pleco-l062`
- **Peppermint Bristlenose (L071 / L181 / L249)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l071`
- **Black Rio Negro Ancistrus (L088)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l088`
- **Honeycomb-patterned Ancistrus (L089)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l089`
- **Powder-spot Bristlenose (L100)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l100`
- **Mosaic Bristlenose (L111)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l111`
- **Silver-spot Bristlenose (L125)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l125`
- **Manacapuru Bristlenose (L148)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l148`
- **Rusty-edged Bristlenose (L149)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l149`
- **Cametá Bristlenose (L156)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l156`
- **Altamira Ancistrus (L159)** — *Ancistrus luzia* · Plecos & suckermouth catfish · Freshwater · `pleco-l159`
- **Flat white-spot Bristlenose (L180)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l180`
- **Tapajós Ancistrus (L213 / L370)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l213`
- **Aripuaña White-spot Bristlenose (L292)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l292`
- **Aripuanã Bristlenose (L293)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l293`
- **Jari Spotted Bristlenose (L325)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l325`
- **Brilliant Dwarf Bristlenose (L327)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l327`
- **Marajó Bristlenose (L357)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l357`
- **Angelicus Pleco (L004 / L005)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l004`
- **Demini Angelicus Pleco (L136 group)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l136`
- **Apure Tiger Pleco (L278)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l278`
- **Aranio Lasiancistrus (LDA49)** — *Lasiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda49`
- **Araza Bristlenose (L510)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l510`
- **Araza Large-mouth Bristlenose (L509)** — *Ancistrus cf. megalostomus* · Plecos & suckermouth catfish · Freshwater · `pleco-l509`
- **Argentine Hemiancistrus (L522)** — *Hemiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l522`
- **Aripuanã Hypostomus (L308)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l308`
- **Aripuanã Royal Panaque (L488)** — *Panaque cf. armbrusteri* · Plecos & suckermouth catfish · Freshwater · `pleco-l488`
- **Atabapo Debilittera Hypancistrus (L454)** — *Hypancistrus cf. debilittera* · Plecos & suckermouth catfish · Freshwater · `pleco-l454`
- **Atabapo Vampire Pleco (L473)** — *Leporacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l473`
- **Bahia Hypostomus (L311)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l311`
- **Banded Pancake Pleco (L189)** — *Pseudolithoxus kelsorum* · Plecos & suckermouth catfish · Freshwater · `pleco-l189`
- **Baryancistrus Hadrostomus (L219)** — *Baryancistrus hadrostomus* · Plecos & suckermouth catfish · Freshwater · `pleco-l219`
- **Baryancistrus Niveatus Pleco (L026)** — *Baryancistrus niveatus* · Plecos & suckermouth catfish · Freshwater · `pleco-l026`
- **Xingu Baryancistrus (L019)** — *Baryancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l019`
- **Araguari Baryancistrus (L057)** — *Baryancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l057`
- **Nova Marabá Baryancistrus (L084)** — *Baryancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l084`
- **Belém Cactus Pleco (LDA85)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda85`
- **Belém Hypostomus (LDA83)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda83`
- **Big White-spot Bulldog Pleco (L225)** — *Dolichancistrus setosus* · Plecos & suckermouth catfish · Freshwater · `pleco-l225`
- **Big White-spot Pleco (L142)** — *Baryancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l142`
- **Big-spot Peckoltia (L163)** — *Ancistomus cf. feldbergae* · Plecos & suckermouth catfish · Freshwater · `pleco-l163`
- **Black Cactus Pleco (L320)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l320`
- **Black Wing Pleco (L039)** — *Guyanancistrus niger* · Plecos & suckermouth catfish · Freshwater · `pleco-l039`
- **Black-eyed Yellow Bristlenose (L144)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l144`
- **Black-spotted Hypostomus (LDA12)** — *Hypostomus nigromaculatus* · Plecos & suckermouth catfish · Freshwater · `pleco-lda12`
- **Bolivian Frog-headed Bristlenose (L514)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l514`
- **Blizzard Cactus Pleco (L065)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l065`
- **Blonde Rubbernose Bulldog Pleco (L187b / L444)** — *Chaetostoma formosae* · Plecos & suckermouth catfish · Freshwater · `pleco-l187b`
- **Bloodfin Bulldog Pleco (L276)** — *Chaetostoma lineopunctatum* · Plecos & suckermouth catfish · Freshwater · `pleco-l276`
- **Blue Panaque (L239)** — *Iriancistrus beggini* · Plecos & suckermouth catfish · Freshwater · `pleco-l239`
- **Blue Phantom Pleco (L128)** — *Hemiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l128`
- **Blue-eyed Red-fin Pleco (L137)** — *Hypostomus soniae* · Plecos & suckermouth catfish · Freshwater · `pleco-l137`
- **Blue-spotted Pleco (L016)** — *Spectracanthicus punctatissimus* · Plecos & suckermouth catfish · Freshwater · `pleco-l016`
- **Bodoquero Tiger Panaqolus (L515)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l515`
- **Bola Pleco (L146)** — *Peckoltichthys cf. bachi* · Plecos & suckermouth catfish · Freshwater · `pleco-l146`
- **El Fuerte Mountain Pleco (L461)** — *Ancistrini sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l461`
- **Las Cascadas Mountain Pleco (L462)** — *Ancistrini sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l462`
- **Bolivian Sailfin Pleco (L472)** — *Pterygoplichthys cf. gibbiceps* · Plecos & suckermouth catfish · Freshwater · `pleco-l472`
- **Mato Grosso Bulldog Pleco (LDA41)** — *Chaetostoma sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda41`
- **Spotted Peckoltia (LDA78)** — *Peckoltia brevis* · Plecos & suckermouth catfish · Freshwater · `pleco-lda78`
- **Brilliant Bristlenose (L107)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l107`
- **Giant Tocantins Cactus Pleco (L064)** — *Pseudacanthicus cf. major* · Plecos & suckermouth catfish · Freshwater · `pleco-l064`
- **Brook Pleco (L238)** — *Delturus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l238`
- **Brown Dot Peckoltia (L006)** — *Peckoltia oligospila* · Plecos & suckermouth catfish · Freshwater · `pleco-l006`
- **Tocantins Cactus Pleco (L063)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l063`
- **Bruno Pleco (L077)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l077`
- **Atabapo Butterfly Pleco (L052)** — *Dekeyseria picta* · Plecos & suckermouth catfish · Freshwater · `pleco-l052`
- **Rio Negro Butterfly Pleco (L168)** — *Dekeyseria picta* · Plecos & suckermouth catfish · Freshwater · `pleco-l168`
- **Caenosa Peckoltia (LDA20)** — *Peckoltia caenosa* · Plecos & suckermouth catfish · Freshwater · `pleco-lda20`
- **Candy Stripe Peckoltia (L015)** — *Peckoltia vittata* · Plecos & suckermouth catfish · Freshwater · `pleco-l015`
- **Catalán Grande Pleco (L523)** — *Hemiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l523`
- **Cauca Rubbernose Pleco (L409)** — *Chaetostoma sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l409`
- **Caura Spotted Bristlenose (L486)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l486`
- **Chaquimayo Mountain Bristlenose (L504)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l504`
- **Chipiriri Bristlenose (L463)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l463`
- **Chocolate Zebra Pleco (L270)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l270`
- **Cinaruco Debilittera Pleco (L474)** — *Hypancistrus cf. debilittera* · Plecos & suckermouth catfish · Freshwater · `pleco-l474`
- **Claro Bristlenose (LDA08)** — *Ancistrus claro* · Plecos & suckermouth catfish · Freshwater · `pleco-lda08`
- **Clown Pleco (L104 / L162 / LDA22)** — *Panaqolus maccus* · Plecos & suckermouth catfish · Freshwater · `pleco-l104`
- **Coal Pleco (L350)** — *Peckoltia pankimpuju* · Plecos & suckermouth catfish · Freshwater · `pleco-l350`
- **Coffee-and-cream Pleco (L096)** — *Pseudacanthicus spinosus* · Plecos & suckermouth catfish · Freshwater · `pleco-l096`
- **Colombian Ancistrus (LDA72 / LDA94)** — *Ancistrus triradiatus* sensu lato · Plecos & suckermouth catfish · Freshwater · `pleco-lda72`
- **Colombian Dolichancistrus (LDA88)** — *Dolichancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda88`
- **Colombian LDA95 Pleco** — *Hypostomus sp. / Cochliodon sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda95`
- **Colombian Lasiancistrus (LDA59)** — *Lasiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda59`
- **Colombian Rubbernose Pleco (LDA92)** — *Chaetostoma sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda92`
- **Colombian Snowball Pleco (L201)** — *Hypancistrus sp. L201* · Plecos & suckermouth catfish · Freshwater · `pleco-l201`
- **Colombian Zebra Pleco (L129)** — *Hypancistrus debilittera* · Plecos & suckermouth catfish · Freshwater · `pleco-l129`
- **Columbia Brown Lasiancistrus (L312)** — *Lasiancistrus caucanus* · Plecos & suckermouth catfish · Freshwater · `pleco-l312`
- **Common Pleco (L021)** — *Pterygoplichthys pardalis* · Plecos & suckermouth catfish · Freshwater · `pleco-l021`
- **Copper Pleco (L198)** — *Ancistrini sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l198`
- **Cotton-spotted Pleco (L068)** — *Ancistrini sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l068`
- **Cuiabá Cochliodon Pleco (L310)** — *Hypostomus cochliodon* · Plecos & suckermouth catfish · Freshwater · `pleco-l310`
- **Cuiabá Hypostomus (L224 / L388)** — *Hypostomus latirostris* · Plecos & suckermouth catfish · Freshwater · `pleco-l224`
- **Cuiabá Hypostomus (L389)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l389`
- **Cumina Pseudancistrus (L251)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l251`
- **Curuá Cactus Pleco (L520)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l520`
- **Curuá Hypancistrus (L428)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l428`
- **Curuá Lithoxus (L432)** — *Lithoxus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l432`
- **Curuá Peckoltia (L496)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l496`
- **Curuá Pseudancistrus (L437)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l437`
- **Curuá Rubbernose Pleco (L414)** — *Chaetostoma sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l414`
- **Curuá Starry-sky Pleco (L391)** — *Spectracanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l391`
- **Curuá-Una Ancistrus (L289 / L485)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l289`
- **Curuá-Una Panaqolus (L483)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l483`
- **Curuá-Una Panaqolus (L484)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l484`
- **Curuá-Una Peckoltia (L288)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l288`
- **Curuá-Una Vampire Pleco (L314)** — *Leporacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l314`
- **Cute Pleco (L094)** — *Aphanotorulus ammophilus* · Plecos & suckermouth catfish · Freshwater · `pleco-l094`
- **Dotted Snake Pleco (L256)** — *Lithoxus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l256`
- **Dragon Hi-fin Pleco (L234)** — *Megalancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l234`
- **Dull-eyed Royal Pleco (L191)** — *Panaque sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l191`
- **Dwarf Spiny Pleco (L280)** — *Micracanthicus vandragti* · Plecos & suckermouth catfish · Freshwater · `pleco-l280`
- **Ecuador Pleco (L109)** — *Aphanotorulus cf. unicolor* · Plecos & suckermouth catfish · Freshwater · `pleco-l109`
- **Fatamorgana Pleco (L196)** — *Pterygoplichthys lituratus* · Plecos & suckermouth catfish · Freshwater · `pleco-l196`
- **Red-fin Cactus Pleco (L024)** — *Pseudacanthicus pitanga* · Plecos & suckermouth catfish · Freshwater · `pleco-l024`
- **Flash pleco (L204)** — *Panaqolus albivermis* · Plecos & suckermouth catfish · Freshwater · `panaqolus-albivermis`
- **Flathead Pleco (L151 / L216)** — *Dekeyseria scaphirhyncha* · Plecos & suckermouth catfish · Freshwater · `pleco-l151`
- **Flyer Cat (L235)** — *Pseudolithoxus anthrax* · Plecos & suckermouth catfish · Freshwater · `pleco-l235`
- **Fuessli's Stream Pleco (L442)** — *Dolichancistrus fuesslii* · Plecos & suckermouth catfish · Freshwater · `pleco-l442`
- **Gainsboro Pleco (L012 / L013)** — *Ancistomus feldbergae* · Plecos & suckermouth catfish · Freshwater · `pleco-l012`
- **Galaxy Pleco (L007 / L029)** — *Leporacanthicus cf. galaxias* / *L. galaxias* · Plecos & suckermouth catfish · Freshwater · `pleco-l007`
- **Galaxy Vampire Pleco (L294)** — *Leporacanthicus cf. galaxias* · Plecos & suckermouth catfish · Freshwater · `pleco-l294`
- **Ghost Pleco (L141 / L215)** — *Ancistomus snethlageae* · Plecos & suckermouth catfish · Freshwater · `pleco-l141`
- **Giant Hystrix Cactus Pleco (L407)** — *Acanthicus sp. aff. hystrix* · Plecos & suckermouth catfish · Freshwater · `pleco-l407`
- **Gold Nugget Pleco (L018)** — *Baryancistrus xanthellus* · Plecos & suckermouth catfish · Freshwater · `pleco-l018`
- **Gold Spot Pleco (L001)** — *Pterygoplichthys joselimaianus* · Plecos & suckermouth catfish · Freshwater · `pleco-l001`
- **Gold Star Bristlenose (L392)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l392`
- **Gold-stripe Panaque (L169)** — *Panaque sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l169`
- **Golden Cloud Pleco (L133)** — *Scobinancistrus pariolispos* · Plecos & suckermouth catfish · Freshwater · `pleco-l133`
- **Xingu Golden Cloud Pleco (L048)** — *Scobinancistrus cf. pariolispos* · Plecos & suckermouth catfish · Freshwater · `pleco-l048`
- **Goldie Pleco (L014)** — *Scobinancistrus aureatus* · Plecos & suckermouth catfish · Freshwater · `pleco-l014`
- **Green Broad-lip Pleco (L044)** — *Paralithoxus planquettei* · Plecos & suckermouth catfish · Freshwater · `pleco-l044`
- **Paru Flathead Pleco (L221 / L223)** — *Guyanancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l221`
- **Green Flyer Pleco (L385 / L492)** — *Pseudolithoxus kinja* · Plecos & suckermouth catfish · Freshwater · `pleco-l385`
- **Low-fin Green Phantom Pleco (L200b)** — *Iriancistrus subviridis* · Plecos & suckermouth catfish · Freshwater · `pleco-l200-b`
- **Green-spotted Plane Pleco (L328)** — *Pseudolithoxus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l328`
- **Grey-spotted Hook Pleco (L171)** — *Hopliancistrus xikrin* · Plecos & suckermouth catfish · Freshwater · `pleco-l171`
- **Guamá Angelicus Pleco (L028)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l028`
- **Guamá Lasiancistrus (L322)** — *Lasiancistrus saetiger* · Plecos & suckermouth catfish · Freshwater · `pleco-l322`
- **Gurupi Ancistrus (L378)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l378`
- **Gurupi Cactus Pleco (L380)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l380`
- **Gurupi Hypostomus (L379)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l379`
- **Gurupi Cochliodon (L381)** — *Cochliodon sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l381`
- **Gurupi Peckoltia (L382)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l382`
- **Harttia Surinamensis (L040)** — *Harttia surinamensis* · Whiptails & twig catfish · Freshwater · `pleco-l040`
- **Hi-fin Green Phantom Pleco (L200a)** — *Iriancistrus demantoides* · Plecos & suckermouth catfish · Freshwater · `pleco-l200-a`
- **Honeycomb Bristlenose Pleco (L519)** — *Ancistrus sp. (L519; Rio Iténez form)* · Plecos & suckermouth catfish · Freshwater · `ancistrus-sp-l519`
- **Honeycomb Pleco (L037 / L161)** — *Hypostomus faveolus* · Plecos & suckermouth catfish · Freshwater · `pleco-l037`
- **Hooked Pleco (L212)** — *Hopliancistrus tricornis* · Plecos & suckermouth catfish · Freshwater · `pleco-l212`
- **Huacamayo Dwarf Ancistrus (L279)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l279`
- **Huallaga Ancistrus (L349)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l349`
- **Huallaga Chaetostoma (L348)** — *Chaetostoma sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l348`
- **Huallaga Panaqolus (L351)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l351`
- **Huallaga Titan Panaque (L418)** — *Panaque cf. titan* · Plecos & suckermouth catfish · Freshwater · `pleco-l418`
- **Hypancistrus Furunculus Pleco (L199)** — *Hypancistrus furunculus* · Plecos & suckermouth catfish · Freshwater · `pleco-l199`
- **Demini Angelicus Pleco (L158)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l158`
- **Aripuanã Hypancistrus (L297)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l297`
- **Yellow Zebra Pleco (L401)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l401`
- **Araguari Hypostomus (L054)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l054`
- **Filament Pleco (L060)** — *Hypostomus cf. nematopterus* · Plecos & suckermouth catfish · Freshwater · `pleco-l060`
- **Parnaíba Hypostomus (L078)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l078`
- **Iron-faced Pleco (L087)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l087`
- **Goiás Pleco (L101)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l101`
- **Trombetas Pleco (L112)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l112`
- **Guyana Hypostomus (L117)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l117`
- **Guyana Hypostomus (L118)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l118`
- **Guyana Hypostomus (L119)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l119`
- **Itaituba Pleco (L130)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l130`

- **Cupari Pleco (L132)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l132`
- **Red-eyed Cochliodon (L138)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l138`
- **Itaituba Cochliodon (L139)** — *Cochliodon sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l139`
- **Pará Cochliodon (L145)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l145`
- **Rio Negro Pleco (L166)** — *Hypostomus carinatus* · Plecos & suckermouth catfish · Freshwater · `pleco-l166`
- **Guárico Hypostomus (L192)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l192`
- **Aripuanã Hypostomus (L298)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l298`
- **Magdalena Hypostomus (L331)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l331`
- **Marajó Hypostomus (L356)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l356`
- **Lyretail Cactus Pleco (L406)** — *Pseudacanthicus cf. hystrix* · Plecos & suckermouth catfish · Freshwater · `pleco-l406`
- **Inambari Bristlenose (L505)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l505`
- **Inambari Bristlenose (L506)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l506`
- **Inambari Dwarf Bristlenose (L508)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l508`
- **Inexspectatum Dwarf Suckermouth (LDA13)** — *Hypoptopoma inexspectatum* · Plecos & suckermouth catfish · Freshwater · `pleco-lda13`
- **Inhuçu Bristlenose (L421)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l421`
- **Ipixuna Tiger Panaqolus (L482)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l482`
- **Iquitos Hypostomus (L342)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l342`
- **Iquitos Spectracanthicus (LDA47)** — *Spectracanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda47`
- **Iquitos Tiger Pleco (L226)** — *Panaqolus changae* · Plecos & suckermouth catfish · Freshwater · `pleco-l226`
- **Iriri Ancistrus (L352)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l352`
- **Iriri Hypancistrus (L250)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l250`
- **Iriri Hypostomus (LDA80)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda80`
- **Iriri Parancistrus (L258)** — *Parancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l258`
- **Itaituba Ancistrus (L369)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l369`
- **Itaya Tiger Panaqolus (L458)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l458`
- **Itaya Tiger Panaqolus (L459)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l459`
- **Jaguaribe Hypostomus (LDA96)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda96`
- **Jamanxim Ancistrus (L359)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l359`
- **Jamanxim Baryancistrus (L364)** — *Baryancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l364`
- **Jamanxim Cactus Pleco (LDA105)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda105`
- **Jamanxim Lasiancistrus (L365)** — *Lasiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l365`
- **Jamanxim Oligancistrus (L363)** — *Oligancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l363`
- **Jari Ancistrus (L344)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l344`
- **Jari Arabesque Pleco (L318)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l318`
- **Small-spotted Snowball Pleco (L319)** — *Baryancistrus micropunctatus* · Plecos & suckermouth catfish · Freshwater · `pleco-l319`
- **Jari Cactus Pleco (L343)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l343`
- **Jari Hypancistrus (L410)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l410`
- **Monte Dourado Pleco (L411)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l411`
- **Jari Leporacanthicus (L326)** — *Leporacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l326`
- **Jari Peckoltia (L493)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l493`
- **Jari Zebra Pleco (L316)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l316`
- **Jatapu Guyanancistrus (L490)** — *Guyanancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l490`
- **Jatapu Hypancistrus (L429)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l429`
- **Jatapu Hypancistrus (L489)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l489`
- **Jatapu Leopard Cactus Pleco (L427)** — *Pseudacanthicus cf. leopardus* · Plecos & suckermouth catfish · Freshwater · `pleco-l427`
- **Jatapu Lithoxus (L431)** — *Lithoxus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l431`
- **Jatapu Peckoltia (L430)** — *Ancistomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l430`
- **Jatapu Pseudancistrus (L440)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l440`
- **Leaf Stream Pleco (L439)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l439`
- **Jauperi Stream Pleco (L491)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l491`
- **Jauari Lithoxus (L434)** — *Lithoxus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l434`
- **Jauari Rubbernose Pleco (L412)** — *Chaetostoma sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l412`
- **Joropo Rubbernose Pleco (L445)** — *Chaetostoma joropo* · Plecos & suckermouth catfish · Freshwater · `pleco-l445`
- **Juma Bristlenose (L480)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l480`
- **Juma Lasiancistrus (L479)** — *Lasiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l479`
- **Jumbo Pitbull Pleco (LDA25)** — *Parotocinclus jumbo* · Plecos & suckermouth catfish · Freshwater · `pleco-lda25`
- **Kieser Pleco (L003)** — *Baryancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l003`
- **King Galaxy Cactus Pleco (L282)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l282`
- **King Tiger Pleco (L333)** — *Hypancistrus seideli* · Plecos & suckermouth catfish · Freshwater · `hypancistrus-seideli-l333`
- **Large-snouted Pleco (L126)** — *Lithoxancistrus orinoco* · Plecos & suckermouth catfish · Freshwater · `pleco-l126`

- **Large-spotted Hypostomus (L233 / LDA09)** — *Hypostomus fuscomaculatus* · Plecos & suckermouth catfish · Freshwater · `pleco-l233`
- **White-spotted Delta-tail Catfish (L033)** — *Lasiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l033`
- **Altamira Pseudancistrus (L143)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l143`
- **Lajeado Lasiancistrus (L337)** — *Lasiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l337`
- **Lemon-spotted Pleco (L220)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l220`
- **Leopard Cactus Pleco (L114)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l114`
- **Leopard frog pleco (L134)** — *Peckoltia compta* · Plecos & suckermouth catfish · Freshwater · `peckoltia-compta`
- **Leopard Peckoltia (L008)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l008`
- **Light Rubbernose Pleco (L188)** — *Chaetostoma nudirostre* · Plecos & suckermouth catfish · Freshwater · `pleco-l188`
- **Long-spined Stream Pleco (L261)** — *Colossimystax pectegenitor* · Plecos & suckermouth catfish · Freshwater · `pleco-l261`
- **Luetkeni Hypostomus (LDA35)** — *Hypostomus cf. luetkeni* · Plecos & suckermouth catfish · Freshwater · `pleco-lda35`
- **Lunaorum Hypancistrus (L339)** — *Hypancistrus lunaorum* · Plecos & suckermouth catfish · Freshwater · `pleco-l339`
- **Lyretail Pleco (L155)** — *Acanthicus hystrix* · Plecos & suckermouth catfish · Freshwater · `pleco-l155`
- **Macrophthalmus Bristlenose (LDA74)** — *Ancistrus macrophthalmus* · Plecos & suckermouth catfish · Freshwater · `pleco-lda74`
- **Macushi Pleco (L303)** — *Hypostomus macushi* · Plecos & suckermouth catfish · Freshwater · `pleco-l303`
- **Madeira Hypostomus (L441)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l441`
- **Madeira Panaqolus (L395)** — *Panaqolus nix* · Plecos & suckermouth catfish · Freshwater · `pleco-l395`
- **Madeira Peckoltia (L405)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l405`
- **Madeira Peckoltia (L498)** — *Peckoltia cf. brevis* · Plecos & suckermouth catfish · Freshwater · `pleco-l498`

- **Madre de Dios Ancistrus (L393)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l393`
- **Madre de Dios Hypostominae (L394)** — *Hypostominae sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l394`
- **Magdalena Lasiancistrus (L386)** — *Lasiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l386`
- **Magnum Pleco (L047)** — *Baryancistrus chrysolomus* · Plecos & suckermouth catfish · Freshwater · `pleco-l047`
- **Maicuru Lithoxus (L433)** — *Lithoxus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l433`
- **Maicuru Peckoltia (L495)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l495`
- **Maicuru Pseudancistrus (L436)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l436`
- **Snowflake Bristlenose (L530)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l530`
- **Purus Bristlenose (LDA93)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda93`
- **Manaus Peckoltia (LDA81)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda81`
- **Maquía Tiger Panaqolus (L425)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l425`
- **Marabá Cactus Pleco (L420)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l420`
- **Marabá Hypostomus (L419)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l419`
- **Marañón Spotted Panaqolus (L426)** — *Panaqolus cf. albomaculatus* · Plecos & suckermouth catfish · Freshwater · `pleco-l426`
- **Margarita Pleco (L404)** — *Hypancistrus margaritatus* · Plecos & suckermouth catfish · Freshwater · `pleco-l404`
- **Mazaruni Stream Pleco (L376)** — *Hypostominae sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l376`
- **Unplaced Hypostominae (LDA50)** — *Hypostominae sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda50`
- **Mazaruni-Rio Branco Paralithoxus (L435)** — *Paralithoxus cf. raso* · Plecos & suckermouth catfish · Freshwater · `pleco-l435`
- **Maze Pleco (L164)** — *Pterygoplichthys sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l164`
- **Medusa Pleco (L034)** — *Ancistrus ranunculus* · Plecos & suckermouth catfish · Freshwater · `pleco-l034`
- **Mega Clown Pleco (L340)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l340`
- **Mega Cupu Pleco (L290 / L291)** — *Aphanotorulus horridus* · Plecos & suckermouth catfish · Freshwater · `pleco-l290`
- **Mega Snowball Pleco (L115)** — *Baryancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l115`
- **Megalancistrus parananus (L113)** — *Megalancistrus parananus* · Plecos & suckermouth catfish · Freshwater · `pleco-l113`
- **Meta Clown Panaqolus (L448)** — *Panaqolus sp. aff. maccus* · Plecos & suckermouth catfish · Freshwater · `pleco-l448`
- **Meta Dorsale Rubbernose (L443)** — *Chaetostoma sp. aff. dorsale* · Plecos & suckermouth catfish · Freshwater · `pleco-l443`
- **Meta Hypostomus (L449)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l449`

- **Villavicencio III Rubbernose Pleco (L446)** — *Chaetostoma sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l446`
- **Rio Meta Rubbernose Pleco (L447)** — *Chaetostoma sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l447`
- **Microps Neoplecostomus (LDA34)** — *Neoplecostomus microps* · Plecos & suckermouth catfish · Freshwater · `pleco-lda34`
- **Mindrineti Ancistrus (L503)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l503`
- **Moa Changa Panaqolus (L469)** — *Panaqolus cf. changae* · Plecos & suckermouth catfish · Freshwater · `pleco-l469`
- **Moa Panaqolus (L468)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l468`
- **Moa Tiger Panaqolus (L453)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l453`
- **Moon Pleco (L368)** — *Scobinancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l368`
- **Napo Tiger Panaqolus (L466)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l466`
- **Napo Tiger Panaqolus (L467)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l467`
- **Neoplecostomus (LDA101)** — *Neoplecostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda101`
- **Neoplecostomus (LDA102)** — *Neoplecostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda102`
- **Nhamundá Hypancistrus (L475)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l475`
- **Nhamundá Peckoltia (L477)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l477`
- **Nhamundá Peckoltia (L478)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l478`
- **Night Sky Pleco (L353)** — *Spectracanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l353`
- **Pineapple Pleco (L197)** — *Ancistrini sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l197`
- **Pineapple Pleco (L269)** — *Spectracanthicus immaculatus* · Plecos & suckermouth catfish · Freshwater · `pleco-l269`
- **Northeastern Parancistrus (LDA46)** — *Parancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda46`
- **Nudiceps Bristlenose (L304)** — *Ancistrus nudiceps* · Plecos & suckermouth catfish · Freshwater · `pleco-l304`
- **Oligancistrus Pleco (L086)** — *Oligancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l086`
- **Opal-spot Pleco (L082)** — *Ancistrini sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l082`
- **Orange-black Pleco (L069)** — *Ancistrini sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l069`
- **Orange-cheek Pinecone Pleco (L095)** — *Pseudorinelepis genibarbis* · Plecos & suckermouth catfish · Freshwater · `pleco-l095`
- **Orange-fin Bristlenose (L371)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l371`
- **Orange-seam Pleco (L076)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l076`
- **Orange-spotted Bristlenose (L059)** — *Ancistrus hoplogenys* · Plecos & suckermouth catfish · Freshwater · `pleco-l059`
- **Oriental Rubbernose Pleco (L413)** — *Chaetostoma orientale* · Plecos & suckermouth catfish · Freshwater · `pleco-l413`
- **Orinoco Vampire Pleco (L240 / L241)** — *Leporacanthicus cf. galaxias* · Plecos & suckermouth catfish · Freshwater · `pleco-l240`
- **Pachitea Hypostomus (L266)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l266`
- **Padauari Hypancistrus (L499)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l499`
- **Palometilla Bristlenose (L464)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l464`
- **Headspotted Stream Pleco (L299)** — *Pseudancistrus cf. nigrescens* · Plecos & suckermouth catfish · Freshwater · `pleco-l299`
- **Orinoco Clown Pleco (L105)** — *Panaqolus cf. maccus* · Plecos & suckermouth catfish · Freshwater · `pleco-l105`
- **Ucayali Tiger Panaque (L206 / LDA26)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l206`
- **Aripuanã Panaqolus (L296)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l296`
- **Tarapoto Panaqolus (L341)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l341`
- **Papa Panaque (L090)** — *Panaque bathyphilus* · Plecos & suckermouth catfish · Freshwater · `pleco-l090`
- **Para Pleco (L075)** — *Peckoltia sabaji* · Plecos & suckermouth catfish · Freshwater · `pleco-l075`
- **Pará Sailfin Pleco (L347)** — *Pterygoplichthys sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l347`
- **Paraguay Bristlenose (L528)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l528`
- **Paraguay Hypostomus (LDA54)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda54`
- **Paraguay Pleco (L051)** — *Hypostomus latifrons* · Plecos & suckermouth catfish · Freshwater · `pleco-l051`
- **White-rimmed Broadhead Pleco (L332)** — *Parancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l332`
- **Paru Peckoltia (L494)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l494`
- **Paru Rubbernose Pleco (L415)** — *Chaetostoma sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l415`
- **Patía Rubbernose Pleco (L408)** — *Chaetostoma sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l408`
- **Pears' Rubbernose Pleco (L187b)** — *Chaetostoma pearsei* · Plecos & suckermouth catfish · Freshwater · `pleco-l187-b`
- **Peckoltia Multispinis (L049)** — *Peckoltia multispinis* · Plecos & suckermouth catfish · Freshwater · `pleco-l049`
- **Prince Tiger Pleco (L038)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l038`
- **Araguari Peckoltia (L055)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l055`
- **Pantanari Peckoltia (L061)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l061`
- **Yellow Prince Tiger Pleco (L072)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l072`
- **Tiger Dwarf Pleco (L080)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l080`
- **Anapu Peckoltia (L099)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l099`
- **Giraffe Peckoltia (L103)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l103`
- **White Tiger Peckoltia (L140 / LDA61 / LDA62)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l140`
- **Ancistomus L147** — *Ancistomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l147`
- **Abacaxis Peckoltia (L170)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l170`
- **Ucayali Peckoltia (L205)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l205`
- **Red Tiger Peckoltia (L209)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l209`
- **Rondônia Tiger Peckoltia (L211 / L295)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l211`
- **Arapiuns Peckoltia (L214)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l214`
- **Trombetas Rapids Peckoltia (L218 / L247)** — *Peckoltia kahxi* · Plecos & suckermouth catfish · Freshwater · `pleco-l218`
- **Jamanxim Peckoltia (L358)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l358`
- **Peckoltoides Hypostomus (L390)** — *Hypostomus peckoltoides* · Plecos & suckermouth catfish · Freshwater · `pleco-l390`
- **Penedo Bristlenose (L521)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l521`
- **Peppermint Pleco (L031)** — *Parancistrus nudiventris* · Plecos & suckermouth catfish · Freshwater · `pleco-l031`
- **Peru Orange Longtail Pleco (L329)** — *Panaque sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l329`
- **Peruvian Panaque (LDA29)** — *Panaque sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda29`
- **Orinoco Pinecone Pleco (L152)** — *Pseudorinelepis sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l152`
- **Pirareta Bristlenose (LDA53)** — *Ancistrus pirareta* · Plecos & suckermouth catfish · Freshwater · `pleco-lda53`
- **Plecostomoides Hypostomus (LDA38)** — *Hypostomus plecostomoides* · Plecos & suckermouth catfish · Freshwater · `pleco-lda38`
- **Polka-dot Cactus Pleco (L097)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l097`
- **Portel Angelicus Pleco (L073)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l073`
- **Portel Baryancistrus (LDA82)** — *Baryancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda82`
- **Portel Bristlenose (L423)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l423`
- **Starry Night Dwarf Bristlenose (L531)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l531`
- **Portel Peckoltia (L424)** — *Ancistomus cf. feldbergae* · Plecos & suckermouth catfish · Freshwater · `pleco-l424`
- **Prince Tiger Pleco (L377)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l377`
- **Tocantins Cactus Pleco (L079)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l079`
- **Tocantins Cactus Pleco (L179)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l179`
- **Black Scarlet Cactus Pleco (L186)** — *Pseudacanthicus major* · Plecos & suckermouth catfish · Freshwater · `pleco-l186`
- **Orinoco Sailfin Pleco (L154)** — *Pterygoplichthys multiradiatus* · Plecos & suckermouth catfish · Freshwater · `pleco-l154`
- **Putumayo Ancistrus (L237)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l237`
- **Putumayo Peckoltia (L230)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l230`
- **Quebrada Amazonas Bristlenose (L507)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l507`
- **Queen Arabesque Pleco (L260)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l260`
- **Mato Grosso LDA11 Pleco (LDA11)** — *Hypostomus* sp. provisionally; older reference says *Chaetostoma* sp. · exact locality/genus unresolved · Freshwater · `pleco-lda11`
- **Recife Hypostomus (LDA24)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda24`
- **Red-fin Lasiancistrus (L178)** — *Lasiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l178`
- **Red-spotted Bristlenose (L110 / L157)** — *Ancistrus maximus* · Plecos & suckermouth catfish · Freshwater · `pleco-l110`
- **Rio Branco Pseudancistrus (L438)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l438`
- **Rio de Janeiro Aphanotorulus (LDA100)** — *Aphanotorulus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda100`
- **Rio de Janeiro Hypostomus (LDA98)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda98`
- **Rio de Janeiro Hypostomus (LDA99)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda99`
- **Rio do Pará Hypostomus (L346)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l346`
- **Rio do Pará Zebra Pleco (L345)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l345`
- **Rio Paru Hypostomus (L222)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l222`
- **Roundhead Rubbernose Pleco (L277)** — *Chaetostoma sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l277`
- **Royal Pleco (L190)** — *Panaque nigrolineatus* · Plecos & suckermouth catfish · Freshwater · `pleco-l190`
- **Royal Pleco – locality forms (L027)** — *Panaque cf. armbrusteri* · Plecos & suckermouth catfish · Freshwater · `pleco-l027`
- **Rubber Pleco (L056)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l056`
- **Rubber Lip Pleco** — *Chaetostoma milesi* · Plecos & suckermouth catfish · Freshwater · `chaetostoma-milesi`
- **Rurópolis Hypostomus (L367)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l367`
- **Sacramento Rubbernose Pleco (L455 / L456 / L457)** — *Chaetostoma sacramento* · Plecos & suckermouth catfish · Freshwater · `pleco-l455`
- **Sailfin Pleco (L165)** — *Pterygoplichthys gibbiceps* · Plecos & suckermouth catfish · Freshwater · `pleco-l165`
- **San Alejandro Spotted Panaqolus (LDA31)** — *Panaqolus cf. albomaculatus* · Plecos & suckermouth catfish · Freshwater · `pleco-lda31`
- **San Juan Hypostomus (L525)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l525`
- **San Pedro Lasiancistrus (L516)** — *Lasiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l516`
- **Santarém Hypancistrus (L450)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l450`
- **Santarém Hypostomus (LDA104)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda104`
- **Santarém Peckoltia (L451)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l451`
- **São Félix Spectracanthicus (L254)** — *Spectracanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l254`
- **São Francisco Hypostomus (L245)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l245`
- **São Francisco Hypostomus (L246)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l246`
- **São Francisco Hypostomus (L284)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l284`
- **São Francisco Hypostomus (L285)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l285`
- **São Francisco Hypostomus (L286)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l286`
- **São Francisco Megalancistrus (LDA97)** — *Megalancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda97`
- **Blue-eyed Mountain Bristlenose (L511)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l511`
- **Saucipata Bristlenose (L512)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l512`
- **Scarlet Cactus Pleco (L025)** — *Pseudacanthicus pirarara* · Plecos & suckermouth catfish · Freshwater · `pleco-l025`
- **Schomburgk's Lasiancistrus (L302)** — *Lasiancistrus schomburgkii* · Plecos & suckermouth catfish · Freshwater · `pleco-l302`
- **Short-lined Peckoltia (L202)** — *Peckoltia lineola* · Plecos & suckermouth catfish · Freshwater · `pleco-l202`
- **Shortspined Wing Pleco (L041)** — *Guyanancistrus brevispinis* · Plecos & suckermouth catfish · Freshwater · `pleco-l041`
- **Sipaliwini Peckoltia (L502)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l502`
- **Sipapo Pseudancistrus (L526)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l526`
- **Slate Bristlenose (L372)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l372`
- **Smoky Peckoltia (L009)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l009`
- **Snowball Pleco (L102)** — *Hypancistrus cf. inspector* · Plecos & suckermouth catfish · Freshwater · `pleco-l102`
- **Polka-dot Pleco (L020)** — *Spectracanthicus zuanoni* · Plecos & suckermouth catfish · Freshwater · `pleco-l020`
- **Xingu Oligancistrus (L175)** — *Oligancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l175`
- **Spilomma Pleco (L036)** — *Ancistomus spilomma* · Plecos & suckermouth catfish · Freshwater · `pleco-l036`
- **Spotted Baleen Pleco (L217)** — *Paralithoxus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l217`
- **Spotted Cochliodon Pleco (L050)** — *Hypostomus cf. cochliodon* · Plecos & suckermouth catfish · Freshwater · `pleco-l050`
- **Spotted Hook Pleco (L361)** — *Hopliancistrus munduruku* · Plecos & suckermouth catfish · Freshwater · `pleco-l361`
- **Spotted Jari Pleco (L317)** — *Guyanancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l317`
- **Spotted Mato Grosso Hypostomus (LDA10)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda10`
- **Spotted Medusa Pleco (L255)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l255`
- **Spotted Orange-seam Pleco (L106)** — *Iriancistrus guahiborum* · Plecos & suckermouth catfish · Freshwater · `pleco-l106`
- **Spotted Orange-seam Pleco (L122)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l122`
- **Spotted Sawdust Pleco (L362)** — *Scobinancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l362`
- **Spotted Zebra Pleco (L174)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l174`
- **Gold-spot Giant Bristlenose (L120 / L182)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l120`
- **Starlight Bristlenose Catfish (L183)** — *Ancistrus dolichopterus* · Plecos & suckermouth catfish · Freshwater · `pleco-l183`
- **Sucunduri Peckoltia (L487)** — *Ancistomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l487`
- **Sultan Pleco (L264)** — *Leporacanthicus joselimai* · Plecos & suckermouth catfish · Freshwater · `pleco-l264`
- **Takutu Tiger Panaque (L306)** — *Panaqolus claustellifer* · Plecos & suckermouth catfish · Freshwater · `pleco-l306`
- **Tambopata Ancistrus (L396)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l396`
- **Tangerine Tiger Panaqolus (L397)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l397`
- **Tangerine Tiger Pleco (L387)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l387`
- **Tanke Tiger Pleco (L398)** — *Panaqolus tankei* · Plecos & suckermouth catfish · Freshwater · `pleco-l398`
- **Tapajós Ancistrini Pleco (L268)** — *Ancistrini sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l268`
- **Tapajós Ancistrus (L309)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l309`
- **Tapajós Cactus Pleco (L283)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l283`
- **Tapajós Hypancistrus (L262)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l262`
- **Tapajós Hypancistrus (L518)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l518`
- **Tapajós Hypostomus (L366)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l366`
- **Tapajós Leporacanthicus (L263)** — *Leporacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l263`
- **Tapajós Panaqolus (L271)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l271`
- **Orange-fringed Tapajós Peckoltia (L265 / LDA84)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l265`
- **Tapajós Peckoltia (LDA87)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda87`
- **Tapajós Peppermint Hypostomus (LDA36)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda36`
- **Tapajós Pseudacanthicus (L275)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l275`
- **Tapajós Stream Pleco (L321)** — *Pseudancistrus zawadzkii* · Plecos & suckermouth catfish · Freshwater · `pleco-l321`
- **Tapajós Stream Pleco (LDA89)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda89`
- **Tapiche Cactus Pleco (L452)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l452`
- **Teles Pires Hypostomus (L517)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l517`
- **Temminck's bristlenose** — *Ancistrus temminckii* · Plecos & suckermouth catfish · Freshwater · `ancistrus-temminckii`
- **Ternetzi Hypostomus (LDA55)** — *Hypostomus ternetzi* · Plecos & suckermouth catfish · Freshwater · `pleco-lda55`
- **Thin-striped Zebra Pleco (L173B)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l173b`
- **Thousand-spots Pleco (L253)** — *Scobinancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l253`
- **Three Beacon Pleco (L091)** — *Leporacanthicus triactis* · Plecos & suckermouth catfish · Freshwater · `pleco-l091`
- **Red-fin Thresher Pleco (L011 / L035 / L108 / L116 / L131)** — *Aphanotorulus cf. emarginatus* · Plecos & suckermouth catfish · Freshwater · `pleco-l011`
- **Tiger Pleco (L002 / L074)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l002`
- **Tiger Pseudolithoxus (L257)** — *Pseudolithoxus tigris* · Plecos & suckermouth catfish · Freshwater · `pleco-l257`
- **Tigre Panaqolus (L460)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l460`
- **Titanic Pleco (L203)** — *Panaque schaeferi* · Plecos & suckermouth catfish · Freshwater · `pleco-l203`
- **Titanicus Cactus Pleco (L273)** — *Pseudacanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l273`
- **Tocantins Ancistrus (L355)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l355`
- **Tocantins Baryancistrus (L274)** — *Baryancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l274`
- **Tocantins Bristlenose (L529)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l529`
- **Tocantins Panaqolus (L272)** — *Panaqolus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l272`
- **Tomo Clown Panaqolus (L465)** — *Panaqolus cf. maccus* · Plecos & suckermouth catfish · Freshwater · `pleco-l465`
- **Trombetas Baryancistrus (L384)** — *Baryancistrus quilombola* · Plecos & suckermouth catfish · Freshwater · `pleco-l384`
- **Trombetas Stream Pleco (L383)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l383`
- **Uatumã Hypancistrus (L500)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l500`
- **Uatumã Peckoltia (L497)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l497`
- **Ucayali Hypostomus (L231)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l231`
- **Pucallpa Cochliodon (L227)** — *Cochliodon sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l227`
- **Requena Cochliodon (L229)** — *Cochliodon sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l229`
- **Unidentified brushmouth bristlenose** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `ancistrus-sp`
- **Unspecified Ancistrus Trade Form (L532)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l532`
- **Vaupés Debilittera Hypancistrus (L527)** — *Hypancistrus cf. debilittera* · Plecos & suckermouth catfish · Freshwater · `pleco-l527`
- **Vaupés Green Phantom Pleco (L476)** — *Hemiancistrus cf. subviridis* · Plecos & suckermouth catfish · Freshwater · `pleco-l476`
- **Vaupés Inspector Hypancistrus (L501)** — *Hypancistrus cf. inspector* · Plecos & suckermouth catfish · Freshwater · `pleco-l501`
- **Velour Pleco (L193)** — *Acanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l193`
- **Venezuelan Ancistrini (LDA70)** — *Ancistrini sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda70`
- **Venezuelan Hypancistrus (LDA69)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda69`
- **Venezuelan Hypostomus (LDA42)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda42`
- **Mini Snowball Pleco (L471)** — *Hypancistrus sp. L471* · Plecos & suckermouth catfish · Freshwater · `pleco-l471`
- **Ventuari Hypostomus (L242)** — *Hypostomus rhantos* · Plecos & suckermouth catfish · Freshwater · `pleco-l242`
- **Violet Ancistrus (L338)** — *Ancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l338`
- **Vittatus Dwarf Suckermouth (LDA23)** — *Otocinclus vittatus* · Plecos & suckermouth catfish · Freshwater · `pleco-lda23`
- **Watermelon Pleco (L330)** — *Panaque nigrolineatus laurafabianae* · Plecos & suckermouth catfish · Freshwater · `pleco-l330`
- **Wavy Zebra Pleco (L173)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l173`
- **Weber's Pleco (L167)** — *Hypostomus weberi* · Plecos & suckermouth catfish · Freshwater · `pleco-l167`
- **Werneke's Pleco (L243)** — *Peckoltia wernekei* · Plecos & suckermouth catfish · Freshwater · `pleco-l243`
- **White-spot Rubbernose Pleco (L187c)** — *Chaetostoma sp. 'rio zuata' (Orinoco)* · Plecos & suckermouth catfish · Freshwater · `pleco-l187-c`
- **Wolverine Pleco (L017)** — *Hopliancistrus wolverine* · Plecos & suckermouth catfish · Freshwater · `pleco-l017`
- **Woodeating Lasiancistrus (L092)** — *Lasiancistrus tentaculatus* · Plecos & suckermouth catfish · Freshwater · `pleco-l092`
- **Worm-line Dwarf Pleco (L121)** — *Peckoltia sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l121`
- **Xavante Stream Pleco (L422)** — *Hopliancistrus xavante* · Plecos & suckermouth catfish · Freshwater · `pleco-l422`
- **Xingu Ancistrini (LDA39)** — *Ancistrini sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda39`
- **Xingu Ancistrini Pleco (L252)** — *Ancistrini sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l252`
- **Xingu Hypostomus (LDA37)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-lda37`
- **Xingu Lipbrooder (L010)** — *Loricaria birindellii* · Whiptails & twig catfish · Freshwater · `pleco-l010`
- **Xingu Sailfin Pleco (L083)** — *Pterygoplichthys xinguensis* · Plecos & suckermouth catfish · Freshwater · `pleco-l083`
- **Xingu Sailfin Pleco (L313)** — *Pterygoplichthys cf. joselimaianus* · Plecos & suckermouth catfish · Freshwater · `pleco-l313`
- **Xingu Spectracanthicus (L417)** — *Spectracanthicus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l417`
- **Yanesha Bristlenose (L267)** — *Ancistrus yanesha* · Plecos & suckermouth catfish · Freshwater · `pleco-l267`
- **Yavarí Lasiancistrus (L228)** — *Lasiancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l228`
- **Yellow-fin Hypostomus (L360)** — *Hypostomus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l360`
- **Yellow-seam Flounder Pleco (L244)** — *Pseudolithoxus dumus* · Plecos & suckermouth catfish · Freshwater · `pleco-l244`
- **Yellow-seam Stream Pleco (L259)** — *Pseudancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l259`
- **Yellow-spotted Stream Pleco (L067)** — *Pseudancistrus asurini* · Plecos & suckermouth catfish · Freshwater · `pleco-l067`
- **Zebra pleco (L046)** — *Hypancistrus zebra* · Plecos & suckermouth catfish · Freshwater · `hypancistrus-zebra`
- **Zombie Pleco (L070)** — *Hypancistrus sp.* · Plecos & suckermouth catfish · Freshwater · `pleco-l070`
- **Zuata Bulldog Pleco (L402)** — *Chaetostoma cf. joropo* · Plecos & suckermouth catfish · Freshwater · `pleco-l402`
- **Dwarf pea puffer** — *Carinotetraodon travancoricus* · Puffers · Freshwater · `carinotetraodon-travancoricus`
- **Figure-eight puffer** — *Dichotomyctere ocellatus* · Puffers · Freshwater · `dichotomyctere-ocellatus`
- **Green spotted puffer** — *Dichotomyctere nigroviridis* · Puffers · Freshwater · `dichotomyctere-nigroviridis`
- **Red rainbowfish (salmon-red rainbowfish)** — *Glossolepis incisa* · Rainbowfish · Freshwater · `glossolepis-incisus`
- **Spotted Raphael catfish** — *Agamyxis pectinifrons* · Raphael & talking catfish · Freshwater · `agamyxis-pectinifrons`
- **Cheeya rasbora** — *Brevibora cheeya* · Rasboras · Freshwater · `brevibora-cheeya`
- **Dwarf rasbora** — *Boraras maculatus* · Rasboras · Freshwater · `boraras-maculatus`
- **Lambchop rasbora** — *Trigonostigma espei* · Rasboras · Freshwater · `trigonostigma-espei`
- **Phoenix rasbora** — *Boraras merah* · Rasboras · Freshwater · `boraras-merah`
- **Silver moony** — *Monodactylus argenteus* · Scats and monos · Marine · `monodactylus-argenteus`
- **Spotbanded scat** — *Selenotoca multifasciata* · Scats and monos · Marine · `selenotoca-multifasciata`
- **Black skirt tetra** — *Gymnocorymbus ternetzi* · Tetras · Freshwater · `gymnocorymbus-ternetzi`
- **Blue tetra** — *Boehlkea fredcochui* · Tetras · Freshwater · `boehlkea-fredcochui`
- **Buenos Aires tetra** — *Psalidodon anisitsi* · Tetras · Freshwater · `psalidodon-anisitsi`
- **Colombian tetra** — *Hyphessobrycon columbianus* · Tetras · Freshwater · `hyphessobrycon-columbianus`
- **Congo tetra** — *Phenacogrammus interruptus* · Tetras · Freshwater · `phenacogrammus-interruptus`
- **Elachys tetra** — *Hyphessobrycon elachys* · Tetras · Freshwater · `hyphessobrycon-elachys`
- **Glowlight tetra** — *Hemigrammus erythrozonus* · Tetras · Freshwater · `hemigrammus-erythrozonus`
- **Gold tetra** — *Hemigrammus rodwayi* · Tetras · Freshwater · `hemigrammus-rodwayi`
- **Head-and-tail-light tetra** — *Hemigrammus ocellifer* · Tetras · Freshwater · `hemigrammus-ocellifer`
- **Lemon tetra** — *Hyphessobrycon pulchripinnis* · Tetras · Freshwater · `hyphessobrycon-pulchripinnis`
- **Neon tetra** — *Paracheirodon innesi* · Tetras · Freshwater · `paracheirodon-innesi`
- **Rosy tetra** — *Megalamphodus rosaceus* · Tetras · Freshwater · `megalamphodus-rosaceus`
- **Royal tetra** — *Inpaichthys kerri* · Tetras · Freshwater · `inpaichthys-kerri`
- **Silvertip tetra** — *Hasemania nana* · Tetras · Freshwater · `hasemania-nana`
- **Blue-fin Thresher Pleco** — *Isorineloricaria villarsi* · Whiptails & twig catfish · Freshwater · `pleco-l093`
- **Chameleon whiptail catfish** — *Pseudohemiodon apithanos* · Whiptails & twig catfish · Freshwater · `pseudohemiodon-apithanos`
- **Common whiptail catfish** — *Rineloricaria eigenmanni* · Whiptails & twig catfish · Freshwater · `rineloricaria-eigenmanni`
- **Dwarf whiptail catfish** — *Rineloricaria parva* · Whiptails & twig catfish · Freshwater · `rineloricaria-parva`
- **Filamented whiptail catfish** — *Lamontichthys filamentosus* · Whiptails & twig catfish · Freshwater · `lamontichthys-filamentosus`
- **Golden royal whiptail** — *Sturisomatichthys aureus* · Whiptails & twig catfish · Freshwater · `sturisoma-aureum`
- **Harttia Whiptail (L053)** — *Harttia sp.* · Whiptails & twig catfish · Freshwater · `pleco-l053`
- **Lanceolate whiptail catfish** — *Rineloricaria lanceolata* · Whiptails & twig catfish · Freshwater · `rineloricaria-lanceolata`
- **Morrow's whiptail catfish** — *Rineloricaria morrowi* · Whiptails & twig catfish · Freshwater · `rineloricaria-morrowi`
- **Paraguay Whiptail Catfish** — *Rineloricaria cf. parva* · Whiptails & twig catfish · Freshwater · `pleco-lda52`
- **Pearlscale Whiptail** — *Rineloricaria cf. platyura* · Whiptails & twig catfish · Freshwater · `pleco-l042`
- **Red lizard whiptail (L010a)** — *Rineloricaria sp. L010A* · Whiptails & twig catfish · Freshwater · `rineloricaria-sp-l010a`
- **Royal twig catfish** — *Sturisomatichthys panamensis* · Whiptails & twig catfish · Freshwater · `sturisoma-panamense`
- **Royal whiptail catfish** — *Sturisoma barbatum* · Whiptails & twig catfish · Freshwater · `sturisoma-barbatum`
- **Seco River Whiptail** — *Loricaria sp.* · Whiptails & twig catfish · Freshwater · `pleco-lda103`
- **Twig catfish (Farlowella group)** — *Farlowella spp.* · Whiptails & twig catfish · Freshwater · `farlowella-spp`
- **Whiptail catfish** — *Rineloricaria fallax* · Whiptails & twig catfish · Freshwater · `rineloricaria-fallax`


### Brackish and estuarine canonical additions — 28 December 2026

- **African scat** — *Scatophagus tetracanthus* · Scats and monos · Freshwater · `scatophagus-tetracanthus`
- **Duncker's river garfish** — *Zenarchopterus dunckeri* · Halfbeaks · Freshwater · `zenarchopterus-dunckeri`
- **Zebra blenny** — *Omobranchus zebra* · Blennies and klipfish · Brackish · `omobranchus-zebra`
- **Javanese ricefish** — *Oryzias javanicus* · Ricefish · Freshwater · `oryzias-javanicus`
- **Gulf killifish** — *Fundulus grandis* · Killifish · Freshwater · `fundulus-grandis`
- **Feathered river garfish** — *Zenarchopterus dispar* · Halfbeaks · Freshwater · `zenarchopterus-dispar`
- **Jarbua terapon** — *Terapon jarbua* · Grunters · Marine · `terapon-jarbua`
- **New Guinea tiger perch** — *Datnioides campbelli* · Tigerfish & datnoids · Freshwater · `datnioides-campbelli`
- **Paradise threadfin** — *Polynemus paradiseus* · Other freshwater fish · Freshwater · `polynemus-paradiseus`
- **Indian ricefish** — *Oryzias dancena* · Ricefish · Freshwater · `oryzias-dancena`
- **Banded Banjo Catfish** — *Platystacus cotylephorus* · Banjo catfish · Freshwater · `platystacus-cotylephorus`
- **Neon Blue-eye** — *Pseudomugil cyanodorsalis* · Rainbowfish · Brackish · `pseudomugil-cyanodorsalis`
- **Inconspicuous Blue-eye** — *Pseudomugil inconspicuus* · Rainbowfish · Freshwater · `pseudomugil-inconspicuus`
- **Colombian Shark Catfish** — *Ariopsis seemanni* · Other freshwater catfish · Freshwater · `ariopsis-seemanni`
- **Elegant Paradise Fish** — *Polynemus multifilis* · Other freshwater fish · Freshwater · `polynemus-multifilis`
- **Four-eyed Sleeper** — *Bostrychus sinensis* · Gobies · Freshwater · `bostrychus-sinensis`
- **Duckbill Sleeper** — *Butis butis* · Gobies · Brackish · `butis-butis`
- **Dusky Sleeper** — *Eleotris fusca* · Gobies · Freshwater · `eleotris-fusca`
- **Leaf Goblinfish** — *Neovespicula depressifrons* · Waspfish · Brackish · `neovespicula-depressifrons`
- **Tiger Dwarf Goby** — *Mugilogobius tigrinus* · Gobies · Brackish · `mugilogobius-tigrinus`
- **Chiseltooth Goby** — *Mangarinus waterousi* · Gobies · Freshwater · `mangarinus-waterousi`
- **Mud Sleeper** — *Butis koilomatodon* · Gobies · Freshwater · `butis-koilomatodon`
- **Java Fat-nose Goby** — *Pseudogobius javanicus* · Gobies · Brackish · `pseudogobius-javanicus`
- **Bald Glassy** — *Ambassis gymnocephalus* · Glassfish and perchlets · Freshwater · `ambassis-gymnocephalus`
- **Scalloped Perchlet** — *Ambassis nalua* · Glassfish and perchlets · Freshwater · `ambassis-nalua`
- **Estuarine Glass Perchlet** — *Ambassis macracanthus* · Glassfish and perchlets · Freshwater · `ambassis-macracanthus`
- **Spotted Green Goby** — *Acentrogobius viridipunctatus* · Gobies · Freshwater · `acentrogobius-viridipunctatus`
- **Slender Glassy** — *Ambassis natalensis* · Glassfish and perchlets · Freshwater · `ambassis-natalensis`
- **Estuarine Roundherring** — *Gilchristella aestuaria* · Other brackish fish · Freshwater · `gilchristella-aestuaria`
- **Cape Silverside** — *Atherina breviceps* · Hardyheads and silversides · Freshwater · `atherina-breviceps`
- **Commerson’s Glassy** — *Ambassis ambassis* · Glassfish and perchlets · Freshwater · `ambassis-ambassis`
- **Rainwater Killifish** — *Lucania parva* · Killifish · Freshwater · `lucania-parva`
- **Mummichog** — *Fundulus heteroclitus* · Killifish · Freshwater · `fundulus-heteroclitus`
- **Hogchoker** — *Trinectes maculatus* · Flatheads and flounders · Freshwater · `trinectes-maculatus`
- **Sheepshead Minnow** — *Cyprinodon variegatus* · Killifish · Freshwater · `cyprinodon-variegatus`
- **Diamond Killifish** — *Adinia xenica* · Killifish · Brackish · `adinia-xenica`
- **Estuary Glassfish** — *Ambassis marianus* · Glassfish and perchlets · Freshwater · `ambassis-marianus`
- **Kappie Blenny** — *Omobranchus woodi* · Blennies and klipfish · Brackish · `omobranchus-woodi`
- **Super Klipfish** — *Clinus superciliosus* · Blennies and klipfish · Brackish · `clinus-superciliosus`
- **River Goby** — *Glossogobius callidus* · Gobies · Freshwater · `glossogobius-callidus`
- **Naked Goby** — *Croilia mossambica* · Gobies · Freshwater · `croilia-mossambica`
- **Knysna Sandgoby** — *Psammogobius knysnaensis* · Gobies · Brackish · `psammogobius-knysnaensis`
- **Cape Halfbeak** — *Hyporhamphus capensis* · Halfbeaks · Brackish · `hyporhamphus-capensis`
- **Prison Goby** — *Caffrogobius gilchristi* · Gobies · Brackish · `caffrogobius-gilchristi`
- **Speartail Goby** — *Oxyurichthys keiensis* · Gobies · Brackish · `oxyurichthys-keiensis`
- **Bot River Klipfish** — *Clinus spatulatus* · Blennies and klipfish · Brackish · `clinus-spatulatus`
- **Baldy** — *Caffrogobius natalensis* · Gobies · Brackish · `caffrogobius-natalensis`
- **Barehead Goby** — *Caffrogobius nudiceps* · Gobies · Brackish · `caffrogobius-nudiceps`
- **Blackthroat Goby** — *Favonigobius melanobranchus* · Gobies · Brackish · `favonigobius-melanobranchus`
- **Tropical Sand Goby** — *Favonigobius reichei* · Gobies · Brackish · `favonigobius-reichei`
- **Eyebrow Goby** — *Oxyurichthys ophthalmonema* · Gobies · Brackish · `oxyurichthys-ophthalmonema`
- **Shadow Goby** — *Yongeichthys nebulosus* · Gobies · Brackish · `yongeichthys-nebulosus`
- **Bearded Eelgoby** — *Trypauchenopsis intermedia* · Gobies · Brackish · `trypauchenopsis-intermedia`
- **Cape Moony** — *Monodactylus falciformis* · Scats and monos · Brackish · `monodactylus-falciformis`
- **White Sea Catfish** — *Galeichthys feliceps* · Catfish · Brackish · `galeichthys-feliceps`
- **Southern Mullet** — *Chelon richardsonii* · Mullets · Brackish · `chelon-richardsonii`
- **Striped Mullet** — *Liza tricuspidens* · Mullets · Brackish · `liza-tricuspidens`
- **Evenfin Pursemouth** — *Gerres methueni* · Seabreams · Brackish · `gerres-methueni`
- **Spotted Grunter** — *Pomadasys commersonnii* · Grunters · Brackish · `pomadasys-commersonnii`
- **Cape Stumpnose** — *Rhabdosargus holubi* · Seabreams · Brackish · `rhabdosargus-holubi`
- **River Bream** — *Acanthopagrus berda* · Seabreams · Brackish · `acanthopagrus-berda`

- **Greenback Mullet** — *Planiliza subviridis* · Mullets · Freshwater · `planiliza-subviridis`
- **Mangrove Red Snapper** — *Lutjanus argentimaculatus* · Other marine fish · Marine · `lutjanus-argentimaculatus`
- **Long-whiskered Catfish** — *Mystus gulio* · Bagrid & Mystus catfish · Freshwater · `mystus-gulio`
- **Largescale Four-eyes** — *Anableps anableps* · Other brackish fish · Freshwater · `anableps-anableps`
- **Blackchin Tilapia** — *Sarotherodon melanotheron* · African cichlids · Freshwater · `sarotherodon-melanotheron`
- **Blacktail** — *Diplodus capensis* · Seabreams · Brackish · `diplodus-capensis`
- **White Steenbras** — *Lithognathus lithognathus* · Seabreams · Brackish · `lithognathus-lithognathus`
- **Striped Eel Catfish** — *Plotosus lineatus* · Catfish · Brackish · `plotosus-lineatus`
- **Grey Eel-catfish** — *Plotosus canius* · Other freshwater catfish · Freshwater · `plotosus-canius`
- **Grunting Toadfish** — *Allenbatrachus grunniens* · Toadfish · Brackish · `allenbatrachus-grunniens`
- **Indian Tongue Sole** — *Brachirus panoides* · Flatheads and flounders · Freshwater · `brachirus-panoides`
- **Four-barred Tigerfish** — *Datnioides polota* · Tigerfish & datnoids · Freshwater · `datnioides-polota`

- **Paraná Freshwater Sole** — *Catathyridium jenynsii* · Flatheads and flounders · Freshwater · `catathyridium-jenynsii`
- **Colombian Toothed Flounder (trade form)** — *Cyclopsetta sp. "Colombia"* · Flatheads and flounders · Brackish · `cyclopsetta-sp-colombia`
- **Mekong Tiger Perch** — *Datnioides undecimradiatus* · Tigerfish & datnoids · Freshwater · `datnioides-undecimradiatus`
- **Atlantic Tarpon** — *Megalops atlanticus* · Other marine fish · Marine · `megalops-atlanticus`
- **Bartail Flathead** — *Platycephalus indicus* · Flatheads and flounders · Brackish · `platycephalus-indicus`

- **Wilson's Mangrovegoby** — *Mugilogobius wilsoni* · Gobies · Freshwater · `mugilogobius-wilsoni`
- **Drain Mangrovegoby** — *Mugilogobius rivulus* · Gobies · Freshwater · `mugilogobius-rivulus`
- **Beachrock Mangrovegoby** — *Mugilogobius littoralis* · Gobies · Brackish · `mugilogobius-littoralis`
- **Blackspot Mangrovegoby** — *Mugilogobius stigmaticus* · Gobies · Brackish · `mugilogobius-stigmaticus`
- **Bluespot Goby** — *Pseudogobius olorum* · Gobies · Freshwater · `pseudogobius-olorum`
- **Northern Snubnose Goby** — *Pseudogobius aquilonius* · Gobies · Brackish · `pseudogobius-aquilonius`
- **Chinstripe Goby** — *Stenogobius genivittatus* · Gobies · Freshwater · `stenogobius-genivittatus`
- **Speckled Goby** — *Redigobius bikolanus* · Gobies · Freshwater · `redigobius-bikolanus`
- **Rhinohorn Goby** — *Redigobius balteatus* · Gobies · Freshwater · `redigobius-balteatus`
- **Spotfin Goby** — *Redigobius chrysosoma* · Gobies · Freshwater · `redigobius-chrysosoma`
- **Buru Glass Perchlet** — *Ambassis buruensis* · Glassfish and perchlets · Freshwater · `ambassis-buruensis`
- **Banded-tail Glassy Perchlet** — *Ambassis urotaenia* · Glassfish and perchlets · Freshwater · `ambassis-urotaenia`
- **Flag-tailed Glass Perchlet** — *Ambassis miops* · Glassfish and perchlets · Freshwater · `ambassis-miops`
- **Puntang Goby** — *Exyrias puntang* · Gobies · Brackish · `exyrias-puntang`
- **Long-spined Glass Perchlet** — *Ambassis interrupta* · Glassfish and perchlets · Freshwater · `ambassis-interrupta`


- **Sleepy Goby** — *Psammogobius biocellatus* · Gobies · Freshwater · `psammogobius-biocellatus`
- **Banded Lampeye** — *Aplocheilichthys spilauchen* · Killifish · Brackish · `aplocheilichthys-spilauchen`
- **Smallmouth Hardyhead** — *Atherinosoma microstoma* · Hardyheads and silversides · Freshwater · `atherinosoma-microstoma`
- **Black Bream** — *Acanthopagrus butcheri* · Seabreams · Brackish · `acanthopagrus-butcheri`
- **Pacific Blue-eye** — *Pseudomugil signifer* · Rainbowfish · Freshwater · `pseudomugil-signifer`
- **Ocellated River Goby** — *Awaous ocellaris* · Gobies · Freshwater · `awaous-ocellaris`
- **Freshwater Mangrove Goby** — *Mugilogobius notospilus* · Gobies · Freshwater · `mugilogobius-notospilus`
- **Spangled Perch** — *Leiopotherapon unicolor* · Grunters · Freshwater · `leiopotherapon-unicolor`
- **Congolli** — *Pseudaphritis urvillii* · Flatheads and flounders · Freshwater · `pseudaphritis-urvillii`
- **Australian Bass** — *Percalates novemaculeatus* · Other freshwater fish · Freshwater · `percalates-novemaculeatus`
- **Bullrout** — *Notesthes robusta* · Other freshwater fish · Freshwater · `notesthes-robusta`
- **Flathead Gudgeon** — *Philypnodon grandiceps* · Gudgeons · Freshwater · `philypnodon-grandiceps`
- **Wrestling Halfbeak** — *Dermogenys pusilla* · Halfbeaks · Freshwater · `dermogenys-pusilla`
- **Flagfish** — *Jordanella floridae* · Killifish · Freshwater · `jordanella-floridae`
- **Lyretail Killifish** — *Aphyosemion australe* · Killifish · Freshwater · `aphyosemion-australe`
- **Variable Lampeye (Lamp-eye Killifish)** — *Procatopus similis* · Killifish · Freshwater · `procatopus-similis`
- **Turquoise Killifish** — *Nothobranchius furzeri* · Killifish · Freshwater · `nothobranchius-furzeri`
- **Bluefin Notho** — *Nothobranchius rachovii* · Killifish · Freshwater · `nothobranchius-rachovii`
- **Medaka (Japanese Ricefish)** — *Oryzias latipes* · Ricefish · Freshwater · `oryzias-latipes`
- **Blue-green chromis** — *Chromis viridis* · Damselfish · Marine · `blue-green-chromis`
- **Banggai cardinalfish** — *Pterapogon kauderni* · Other marine fish · Marine · `pterapogon-kauderni`
- **Pajama cardinalfish** — *Sphaeramia nematoptera* · Other marine fish · Marine · `sphaeramia-nematoptera`
- **Royal gramma** — *Gramma loreto* · Reef fish · Marine · `gramma-loreto`
- **Firefish** — *Nemateleotris magnifica* · Reef fish · Marine · `nemateleotris-magnifica`
- **Yellow watchman goby** — *Cryptocentrus cinctus* · Gobies · Marine · `cryptocentrus-cinctus`
- **Yellow tang** — *Zebrasoma flavescens* · Tangs and surgeonfish · Marine · `zebrasoma-flavescens`
- **Blue tang** — *Paracanthurus hepatus* · Tangs and surgeonfish · Marine · `paracanthurus-hepatus`
- **Lawnmower blenny** — *Salarias fasciatus* · Other marine fish · Marine · `salarias-fasciatus`
- **Bicolor blenny** — *Ecsenius bicolor* · Other marine fish · Marine · `ecsenius-bicolor`
- **Sixline wrasse** — *Pseudocheilinus hexataenia* · Wrasses · Marine · `pseudocheilinus-hexataenia`
- **Foxface rabbitfish** — *Siganus vulpinus* · Other marine fish · Marine · `siganus-vulpinus`
- **Coral beauty angelfish** — *Centropyge bispinosa* · Reef fish · Marine · `centropyge-bispinosa`
- **Zebra dartfish** — *Ptereleotris zebra* · Reef fish · Marine · `ptereleotris-zebra`
- **Mandarinfish** — *Synchiropus splendidus* · Other marine fish · Marine · `synchiropus-splendidus`
- **Ocellaris clownfish** — *Amphiprion ocellaris* · Clownfish · Marine · `amphiprion-ocellaris`
- **Percula clownfish** — *Amphiprion percula* · Clownfish · Marine · `amphiprion-percula`
- **Tomato clownfish** — *Amphiprion frenatus* · Clownfish · Marine · `amphiprion-frenatus`
- **Sapphire devil damselfish** — *Chrysiptera cyanea* · Damselfish · Marine · `chrysiptera-cyanea`
- **Humbug dascyllus** — *Dascyllus aruanus* · Damselfish · Marine · `dascyllus-aruanus`
- **Yellowtail damselfish** — *Chrysiptera parasema* · Damselfish · Marine · `chrysiptera-parasema`
- **Flame angelfish** — *Centropyge loriculus* · Reef fish · Marine · `centropyge-loriculus`
- **Emperor angelfish** — *Pomacanthus imperator* · Reef fish · Marine · `pomacanthus-imperator`
- **Copperband butterflyfish** — *Chelmon rostratus* · Reef fish · Marine · `chelmon-rostratus`
- **Raccoon butterflyfish** — *Chaetodon lunula* · Reef fish · Marine · `chaetodon-lunula`
- **Sea goldie** — *Pseudanthias squamipinnis* · Other marine fish · Marine · `pseudanthias-squamipinnis`
- **Flame hawkfish** — *Neocirrhites armatus* · Reef fish · Marine · `neocirrhites-armatus`
- **Canary wrasse** — *Halichoeres chrysus* · Wrasses · Marine · `halichoeres-chrysus`
- **Valentini sharpnose puffer** — *Canthigaster valentini* · Puffers · Marine · `canthigaster-valentini`
- **Yellowtail tang** — *Zebrasoma xanthurum* · Tangs and surgeonfish · Marine · `zebrasoma-xanthurum`
- **Cardinal Tetra** — *Paracheirodon axelrodi* · Tetras · Freshwater · `paracheirodon-axelrodi`
- **Harlequin Rasbora** — *Trigonostigma heteromorpha* · Rasboras · Freshwater · `trigonostigma-heteromorpha`
- **Ember Tetra** — *Hyphessobrycon amandae* · Tetras · Freshwater · `hyphessobrycon-amandae`
- **Honey Gourami** — *Trichogaster chuna* · Gouramis · Freshwater · `trichogaster-chuna`
- **Pearl Gourami** — *Trichopodus leerii* · Gouramis · Freshwater · `trichopodus-leerii`
- **Chili Rasbora** — *Boraras brigittae* · Rasboras · Freshwater · `boraras-brigittae`
- **Pearl Danio** — *Danio albolineatus* · Danios · Freshwater · `danio-albolineatus`
- **Celestial Pearl Danio** — *Danio margaritatus* · Danios · Freshwater · `danio-margaritatus`
- **White Cloud Mountain Minnow** — *Tanichthys albonubes* · Danios · Freshwater · `tanichthys-albonubes`
- **Sparkling Gourami** — *Trichopsis pumila* · Gouramis · Freshwater · `trichopsis-pumila`
- **Keyhole Cichlid** — *Cleithracara maronii* · Cichlids · Freshwater · `cleithracara-maronii`

- **Gold Ring Danio** — *Danio tinwini* · Danios · Freshwater · `danio-tinwini`

- **Glowlight Danio** — *Danio choprae* · Danios · Freshwater · `danio-choprae`
- **Giant Danio** — *Devario malabaricus* · Danios · Freshwater · `devario-malabaricus`
- **Striped Devario** — *Devario aequipinnatus* · Danios · Freshwater · `devario-aequipinnatus`
- **Kyathit Danio** — *Danio kyathit* · Danios · Freshwater · `danio-kyathit`
- **Fireline Danio** — *Devario sondhii* · Danios · Freshwater · `devario-sondhii`
- **Hengeli Rasbora** — *Trigonostigma hengeli* · Rasboras · Freshwater · `trigonostigma-hengeli`
- **Strawberry Rasbora** — *Boraras naevus* · Rasboras · Freshwater · `boraras-naevus`
- **Exclamation Point Rasbora** — *Boraras urophthalmoides* · Rasboras · Freshwater · `boraras-urophthalmoides`
- **Kubotai Rasbora** — *Microdevario kubotai* · Rasboras · Freshwater · `microdevario-kubotai`
- **Red-line Rasbora** — *Trigonopoma pauciperforatum* · Rasboras · Freshwater · `trigonopoma-pauciperforatum`
- **Red-tail Rasbora** — *Rasbora borapetensis* · Rasboras · Freshwater · `rasbora-borapetensis`
- **Brilliant Rasbora** — *Rasbora einthovenii* · Rasboras · Freshwater · `rasbora-einthovenii`
- **Scissortail Rasbora** — *Rasbora trilineata* · Rasboras · Freshwater · `rasbora-trilineata`
- **Clown Rasbora** — *Rasbora kalochroma* · Rasboras · Freshwater · `rasbora-kalochroma`
- **Rosy Red Minnow** — *Pimephales promelas* · Minnows · Freshwater · `pimephales-promelas`
- **Three-spot Gourami** — *Trichopodus trichopterus* · Gouramis · Freshwater · `trichopodus-trichopterus`
- **Bolivian Ram** — *Mikrogeophagus altispinosus* · Cichlids · Freshwater · `mikrogeophagus-altispinosus`
- **German Blue Ram** — *Mikrogeophagus ramirezi* · Cichlids · Freshwater · `mikrogeophagus-ramirezi`
- **Curviceps (Flag Acara)** — *Laetacara curviceps* · Cichlids · Freshwater · `laetacara-curviceps`
- **Cockatoo Cichlid** — *Apistogramma cacatuoides* · Cichlids · Freshwater · `apistogramma-cacatuoides`
- **Discus** — *Symphysodon aequifasciatus* · Cichlids · Freshwater · `symphysodon-aequifasciatus`
- **Yellow Lab Cichlid** — *Labidochromis caeruleus* · Cichlids · Freshwater · `labidochromis-caeruleus`
- **Electric Blue Hap** — *Sciaenochromis fryeri* · Cichlids · Freshwater · `sciaenochromis-fryeri`
- **Kenyi Cichlid** — *Maylandia lombardoi* · Cichlids · Freshwater · `maylandia-lombardoi`
- **Livingstoni Cichlid** — *Nimbochromis livingstonii* · Cichlids · Freshwater · `nimbochromis-livingstonii`
- **Three-spot Jewel Cichlid** — *Rubricatochromis bimaculatus* · Cichlids · Freshwater · `rubricatochromis-bimaculatus`
- **Auratus Cichlid** — *Melanochromis auratus* · Cichlids · Freshwater · `melanochromis-auratus`
- **Cobalt Blue Zebra Cichlid** — *Maylandia callainos* · Cichlids · Freshwater · `maylandia-callainos`
- **Pindani Cichlid** — *Chindongo socolofi* · Cichlids · Freshwater · `chindongo-socolofi`
- **Red Empress Cichlid** — *Protomelas taeniolatus* · Cichlids · Freshwater · `protomelas-taeniolatus`
- **Afra Cichlid** — *Cynotilapia afra* · Cichlids · Freshwater · `cynotilapia-afra`
- **Johanni Cichlid** — *Pseudotropheus johannii* · Cichlids · Freshwater · `pseudotropheus-johannii`
- **Blue Zebra Cichlid** — *Maylandia zebra* · Cichlids · Freshwater · `maylandia-zebra`
- **Demasoni Cichlid** — *Chindongo demasoni* · Cichlids · Freshwater · `chindongo-demasoni`
- **Red Zebra Cichlid** — *Maylandia estherae* · Cichlids · Freshwater · `maylandia-estherae`
- **Masked Julie** — *Julidochromis transcriptus* · Cichlids · Freshwater · `julidochromis-transcriptus`
- **Multis Shell Dweller Cichlid** — *Neolamprologus multifasciatus* · Cichlids · Freshwater · `neolamprologus-multifasciatus`
- **Golden Wonder Killifish** — *Aplocheilus lineatus* · Killifish · Freshwater · `aplocheilus-lineatus`
- **Odessa Barb** — *Pethia padamya* · Barbs · Freshwater · `pethia-padamya`
- **Checkered Barb** — *Oliotius oligolepis* · Barbs · Freshwater · `oliotius-oligolepis`
- **Red Wolf Fish** — *Erythrinus erythrinus* · Other freshwater fish · Freshwater · `erythrinus-erythrinus`

- **Green Neon Tetra** — *Paracheirodon simulans* · Tetras · Freshwater · `paracheirodon-simulans`

- **Black Neon Tetra** — *Hyphessobrycon herbertaxelrodi* · Tetras · Freshwater · `hyphessobrycon-herbertaxelrodi`
- **Firehead Tetra** — *Petitella bleheri* · Tetras · Freshwater · `petitella-bleheri`
- **Serpae Tetra** — *Hyphessobrycon eques* · Tetras · Freshwater · `hyphessobrycon-eques`
- **Rosy Barb** — *Pethia conchonius* · Barbs · Freshwater · `pethia-conchonius`
- **Clown Loach** — *Chromobotia macracanthus* · Loaches · Freshwater · `chromobotia-macracanthus`
- **Kuhli Loach** — *Pangio semicincta* · Loaches · Freshwater · `pangio-semicincta`
- **Rosy Loach** — *Petruichthys* sp. 'rosy' · Loaches · Freshwater · `petruichthys-rosy`
- **Dwarf Chain Loach** — *Ambastaia sidthimunki* · Loaches · Freshwater · `ambastaia-sidthimunki`
- **True Kuhli Loach** — *Pangio kuhlii* · Loaches · Freshwater · `pangio-kuhlii`
- **Serpent Loach** — *Lepidocephalichthys guntea* · Loaches · Freshwater · `lepidocephalichthys-guntea`
- **Skunk Loach** — *Yasuhikotakia morleti* · Loaches · Freshwater · `yasuhikotakia-morleti`
- **Almorha Loach** — *Botia almorhae* · Loaches · Freshwater · `botia-almorhae`
- **Burmese Border Loach** — *Botia kubotai* · Loaches · Freshwater · `botia-kubotai`
- **Dojo Loach** — *Misgurnus anguillicaudatus* · Loaches · Freshwater · `misgurnus-anguillicaudatus`
- **Spined Loach** — *Cobitis taenia* · Loaches · Freshwater · `cobitis-taenia`
- **Hillstream Loach** — *Sewellia lineolata* · Hillstream and river loaches · Freshwater · `sewellia-lineolata`
- **Panda Loach** — *Yaoshania pachychilus* · Hillstream and river loaches · Freshwater · `yaoshania-pachychilus`
- **Sumo Loach** — *Schistura balteata* · Hillstream and river loaches · Freshwater · `schistura-balteata`
- **Zodiac Loach** — *Mesonoemacheilus triangularis* · Hillstream and river loaches · Freshwater · `mesonoemacheilus-triangularis`
- **Crimson Loach** — *Schistura* sp. 'Crimson' · Hillstream and river loaches · Freshwater · `schistura-crimson`
- **Stone Loach** — *Barbatula barbatula* · Hillstream and river loaches · Freshwater · `barbatula-barbatula`
- **Kribensis** — *Pelvicachromis pulcher* · Cichlids · Freshwater · `pelvicachromis-pulcher`
- **Neon Dwarf Rainbowfish** — *Melanotaenia praecox* · Rainbowfish · Freshwater · `melanotaenia-praecox`
- **Zebra Loach** — *Botia striata* · Loaches · Freshwater · `botia-striata`
- **Emperor Tetra** — *Nematobrycon palmeri* · Tetras · Freshwater · `nematobrycon-palmeri`
- **X-ray Tetra** — *Pristella maxillaris* · Tetras · Freshwater · `pristella-maxillaris`
- **Spotfin Hatchetfish** — *Thoracocharax stellatus* · Hatchetfish · Freshwater · `thoracocharax-stellatus`
- **Steel-blue Killifish** — *Fundulopanchax gardneri* · Killifish · Freshwater · `fundulopanchax-gardneri`

- **Bloodfin Tetra** — *Aphyocharax anisitsi* · Tetras · Freshwater · `aphyocharax-anisitsi`
- **Red-eye Tetra** — *Bario sanctaefilomenae* · Tetras · Freshwater · `bario-sanctaefilomenae`
- **Flame Tetra** — *Hyphessobrycon flammeus* · Tetras · Freshwater · `hyphessobrycon-flammeus`
- **Rummy-nose Tetra** — *Petitella rhodostoma* · Tetras · Freshwater · `petitella-rhodostoma`
- **Red Phantom Tetra** — *Megalamphodus sweglesi* · Tetras · Freshwater · `megalamphodus-sweglesi`
- **Black Phantom Tetra** — *Megalamphodus megalopterus* · Tetras · Freshwater · `megalamphodus-megalopterus`
- **Diamond Tetra** — *Makunaima pittieri* · Tetras · Freshwater · `makunaima-pittieri`
- **Bleeding Heart Tetra** — *Megalamphodus erythrostigma* · Tetras · Freshwater · `megalamphodus-erythrostigma`
- **Mexican Tetra (Blind Cave Form)** — *Astyanax mexicanus* · Tetras · Freshwater · `astyanax-mexicanus`
- **Silver Dollar** — *Metynnis argenteus* · Silver dollars & pacus · Freshwater · `metynnis-argenteus`


## Pleco common-name correction — 1 January 2027

The active fish inventory and image backlog now use source-supported names instead of repeating the generic labels “Ancistrus Pleco” and “Ancistrini Pleco” for every L-number. This is a naming correction only; it does not merge or remove any records.

- L088 remains a distinct, undescribed *Ancistrus* entry; no sufficiently supported distinctive common name was established in this pass, so the identifier-led label “Black Rio Negro Ancistrus (L088)” is retained.
- L089 is the Honeycomb-patterned Ancistrus. Ancistrus.at treats LDA93 as a separate Purus Bristlenose and warns that it has sometimes been misidentified as L089. L089 is exported via Manaus; the exact collection locality is uncertain, so do not assign it to the Purus solely from older trade reports.
- L100 is Powder-spot Bristlenose; LDA075 is the same allocation and is now searchable as an alias of L100, not a separate catalogue entry.
- L111 is Mosaic Bristlenose.
- L125 is Silver-spot Bristlenose. A secondary list links L150 to L125, but that allocation is not applied without stronger corroboration.
- L148 is Manacapuru Bristlenose. The L148 number was mistakenly allocated once to a *Chaetostoma* representative and that earlier allocation was later invalidated; the current Ancistrus use is retained.
- L149 is Rusty-edged Bristlenose.
- L156 is Cametá Bristlenose.
- L159 is *Ancistrus luzia*, commonly called Altamira Ancistrus; retain the accepted species identity in the scientific-name field/profile.
- L180 is Flat white-spot Bristlenose; it remains separate from L100.
- L110 and L157 are the same *Ancistrus maximus* identity; keep one Red-spotted Bristlenose record and make L157 a searchable alias of L110.
- L121 is a distinct Guyana *Peckoltia* form, not *P. braueri*. L-Welse gives the translated trade synonym “Worm-line Dwarf Pleco”; keep it separate from L135 (a likely related locality form) and L305 (*P. braueri*).
- L208 is Orange-fin False Shield Pleco, a translation of the specialist German name for *Ancistomus* sp. L208.
- L210 is Rondônia False Shield Pleco, a translation of the specialist German name for *Ancistomus* sp. L210; keep it distinct from L208.

Sources checked: Ancistrus.at species pages for L089, L100/LDA075, L111, L125, L148, L149, L156 and L180; Catfish Codex and the 2022 species description for L159; L-Welse and Welsfans for L110/L157, L121/L135/L305 and L208/L210; ScotCat and the L-number lists for cross-checks. This correction changes the L110/L157 alias allocation and corrects the L121 identification; no catalogue rows are removed.


**Inventory checkpoint:** the current bounded `Complete fish inventory` section contains **515** pleco/suckermouth catalogue rows. This is the active register count; it is not a count of formally described species. Earlier 524 and image-backlog 510 figures are older snapshots or a different image-queue count and must not be used as the current active listing total.


## Pleco common-name audit — generic-label round 1 — 1 January 2027

Fifteen additional genus-plus-“Pleco” labels were replaced in the active register. Where the specialist sources did not establish a distinctive English common name, the catalogue now uses the L-number plus genus rather than inventing a common name.

- L087: Iron-faced Pleco — Welsfans lists “Iron-faced Pleco” as the English name for *Hypostomus* sp. L087.
- L101: Goiás Pleco — Welsfans gives the locality name Goiás-Schilderwels; retained as a plain-English locality label. Do not merge with LDA100, which is listed as *Squaliforma* sp.
- L112: Trombetas Pleco — Welsfans gives Trombetas-Schilderwels for *Hypostomus* sp. L112.
- L158: Demini Angelicus Pleco — sources disagree on whether L158 is a form/identifier within the L136 complex. It remains a separate searchable record pending a stronger taxonomic decision; no alias merge was made.
- L057, L084, L054, L060, L078, L297, L117, L118, L119 and L130: no sufficiently supported distinctive English common name was established in this pass. The code-led genus label is retained instead of a generic “Genus Pleco” placeholder. L131 was subsequently consolidated under the Red-fin Thresher locality-form record.

Source cross-checks: Welsfans L-number database; ScotCat L136/L158 and L297 pages; Catfish Codex L136/L158 account; specialist L-number references. No records were merged or deleted in this round.


## Pleco common-name and identity audit — generic-label round 2 — 1 January 2027

Fifteen more generic labels were replaced in the active register. The following evidence-backed corrections were applied:

- L038 — Prince Tiger Pleco (*Peckoltia* sp.).
- L072 — Yellow Prince Tiger Pleco (*Peckoltia* sp.).
- L138 — Red-eyed Cochliodon (*Hypostomus* sp. trade form; specialist sources disagree over the historical Cochliodon/Hypostomus placement).
- L145 — Pará Cochliodon (*Hypostomus/Cochliodon* group; retained as the source-supported locality/trade label).
- L166 — Rio Negro Pleco, accepted identity *Hypostomus carinatus*. The L166 code is obsolete because the fish was already known as that described species; retain one species record, not a second species.
- L299 — Headspotted Stream Pleco, *Pseudancistrus cf. nigrescens*. The prior *Panaqolus* genus assignment was incorrect and has been corrected. The “cf.” is retained because specialist L-number sources still use a qualified identification.

L139, L192, L298, L331, L356, L055, L061, L080 and L099 had no sufficiently supported distinctive English common name in this pass; their labels now use the L-number and genus rather than a generic “Genus Pleco” phrase.

Sources: ScotCat L038/L072; Catfish Codex L138; Welsfans L145/L299; L-Welse L166 and the 2020 *Hypostomus carinatus* redescription. No records were merged or deleted in this round.


## Pleco common-name and taxonomic audit — generic-label round 3 — 1 January 2027

The remaining 11 generic genus-plus-“Pleco” titles were replaced. Evidence-backed English trade names are used where available; otherwise the L-number and genus are retained without inventing a common name.

- L103 — Giraffe Peckoltia.
- L147 — Ancistomus L147; scientific placement corrected from *Peckoltia* sp. to *Ancistomus* sp. (Seriously Fish and Welsfans).
- L209 — Red Tiger Peckoltia (Aquarium Glaser identifies the trade fish as L209).
- L214 — Arapiuns Peckoltia (Welsfans lists the synonym “Peckoltia sp. Arapiuns”).
- L186 — Black Scarlet Cactus Pleco; accepted identity corrected to *Pseudacanthicus major* (Welsfans and ScotCat).
- L132, L170, L205, L358, L079 and L179 retain identifier-led genus labels because no distinctive English common name was sufficiently supported in this pass.

All 41 generic genus-plus-“Pleco” placeholders identified in the first scan have now been addressed. This is a display-name and identity correction pass, not a reduction of the 516 active listing count; no records were merged or deleted here.


## Pleco locality-form consolidation — L131 into Red-fin Thresher — 1 January 2027

- **Canonical record:** Red-fin Thresher Pleco — *Aphanotorulus cf. emarginatus* — `pleco-l011`.
- **Identifiers/locality forms:** L011 (Rio Xingu), L035 (Rio Araguaia), L108 (Rio Napo), L116 (Rio Trombetas) and L131 (Rio Tapajós).
- **Evidence:** ScotCat lists all five codes under *Aphanotorulus emarginatus* and notes that some numbered forms may be distinct species or geographic colour forms. Welsfans independently places L131 in its *Aphanotorulus cf. emarginatus* group; L-Welse records L131 as *Squaliforma cf. emarginata*. Seriously Fish confirms the four earlier forms.
- **Decision:** remove the standalone L131 *Hypostomus* row and make L131 a searchable locality-form alias of the existing Red-fin Thresher record. Keep the Rio Tapajós provenance and the qualified *cf.* identity; do not imply that all forms are one interchangeable breeding population. L153 is not added here because its current placement is disputed with the Blue-fin Thresher group.
- **Inventory effect:** pleco/suckermouth listings decrease from 516 to **515**. No other fish identity is removed.

Sources: ScotCat — https://www.scotcat.com/loricariidae/aphanotorulus_emarginatus.htm ; Welsfans — https://www.suedamerikafans.de/en/wels-datenbank/arten-gruppe/?artgruppe_name=Aphanotorulus+emarginatus ; L-Welse — https://www.l-welse.com/index.php?page=l2 ; Seriously Fish — https://www.seriouslyfish.com/species/aphanotorulus-emarginatus/ .

- **Striped Lamprologus** — *Neolamprologus buescheri* · Cichlids · Freshwater · `neolamprologus-buescheri`
- **Goby Cichlid** — *Eretmodus cyanostictus* · Cichlids · Freshwater · `eretmodus-cyanostictus`
- **Brichardi Cichlid** — *Neolamprologus brichardi* · Cichlids · Freshwater · `neolamprologus-brichardi`
- **Daffodil Cichlid** — *Neolamprologus pulcher* · Cichlids · Freshwater · `neolamprologus-pulcher`
- **Lemon Cichlid** — *Neolamprologus leleupi* · Cichlids · Freshwater · `neolamprologus-leleupi`
- **Five-bar Cichlid** — *Neolamprologus tretocephalus* · Cichlids · Freshwater · `neolamprologus-tretocephalus`
- **Compressiceps Cichlid** — *Altolamprologus compressiceps* · Cichlids · Freshwater · `altolamprologus-compressiceps`
- **Calvus Cichlid** — *Altolamprologus calvus* · Cichlids · Freshwater · `altolamprologus-calvus`
- **Big-eyed Mouthbrooder** — *Callochromis macrops* · Cichlids · Freshwater · `callochromis-macrops`
- **Pfeffer's Cichlid** — *Gnathochromis pfefferi* · Cichlids · Freshwater · `gnathochromis-pfefferi`
- **Featherfin Cichlid** — *Cyathopharynx furcifer* · Cichlids · Freshwater · `cyathopharynx-furcifer`
- **Similis Shell Dweller** — *Neolamprologus similis* · Cichlids · Freshwater · `neolamprologus-similis`
- **Ocellatus Shell Dweller** — *Lamprologus ocellatus* · Cichlids · Freshwater · `lamprologus-ocellatus`
- **Brevis Shell Dweller** — *Lamprologus brevis* · Cichlids · Freshwater · `lamprologus-brevis`

- **Chocolate Gourami** — *Sphaerichthys osphromenoides* · Gouramis · Freshwater · `sphaerichthys-osphromenoides`
- **Croaking Gourami** — *Trichopsis vittata* · Gouramis · Freshwater · `trichopsis-vittata`
- **Banded Gourami** — *Trichogaster fasciata* · Gouramis · Freshwater · `trichogaster-fasciata`
- **Climbing Perch** — *Anabas testudineus* · Climbing perches · Freshwater · `anabas-testudineus`
- **Moonlight Gourami** — *Trichopodus microlepis* · Gouramis · Freshwater · `trichopodus-microlepis`
- **Giant Gourami** — *Osphronemus goramy* · Gouramis · Freshwater · `osphronemus-goramy`

- **Asian Arowana** — *Scleropages formosus* · Arowanas · Freshwater · `scleropages-formosus`
- **Black Arowana** — *Osteoglossum ferreirai* · Arowanas · Freshwater · `osteoglossum-ferreirai`
- **Jardini Arowana** — *Scleropages jardinii* · Arowanas · Freshwater · `scleropages-jardinii`
- **Silver Arowana** — *Osteoglossum bicirrhosum* · Arowanas · Freshwater · `osteoglossum-bicirrhosum`
- **Red-bellied Piranha** — *Pygocentrus nattereri* · Piranhas · Freshwater · `pygocentrus-nattereri`
- **Caribe Piranha** — *Pygocentrus cariba* · Piranhas · Freshwater · `pygocentrus-cariba`
- **Black Piranha** — *Serrasalmus rhombeus* · Piranhas · Freshwater · `serrasalmus-rhombeus`
- **Golden Piranha** — *Serrasalmus gibbus* · Piranhas · Freshwater · `serrasalmus-gibbus`
- **Pike Piranha** — *Serrasalmus elongatus* · Piranhas · Freshwater · `serrasalmus-elongatus`
- **Red Pacu** — *Piaractus brachypomus* · Silver dollars & pacus · Freshwater · `piaractus-brachypomus`

- **Amazon Puffer** — *Colomesus asellus* · Puffers · Freshwater · `colomesus-asellus`
- **Leopard Puffer** — *Tetraodon schoutedeni* · Puffers · Freshwater · `tetraodon-schoutedeni`
- **Congo Puffer** — *Tetraodon miurus* · Puffers · Freshwater · `tetraodon-miurus`
- **Fahaka Puffer** — *Tetraodon lineatus* · Puffers · Freshwater · `tetraodon-lineatus`
- **Mbu Puffer** — *Tetraodon mbu* · Puffers · Freshwater · `tetraodon-mbu`

- **Bala Shark** — *Balantiocheilos melanopterus* · Freshwater sharks · Freshwater · `balantiocheilos-melanopterus`
- **Chinese High-fin Banded Shark** — *Myxocyprinus asiaticus* · Freshwater sharks · Freshwater · `myxocyprinus-asiaticus`

- **Scarlet Badis** — *Dario dario* · Badis · Freshwater · `dario-dario`
- **Indian Glassfish** — *Parambassis ranga* · Glassfish and perchlets · Freshwater · `parambassis-ranga`
- **Peacock Gudgeon** — *Tateurndina ocellicauda* · Gudgeons · Freshwater · `tateurndina-ocellicauda`
- **Senegal Bichir** — *Polypterus senegalus* · Bichirs · Freshwater · `polypterus-senegalus`
- **Siamese Tiger Fish** — *Datnioides pulcher* · Tigerfish & datnoids · Freshwater · `datnioides-pulcher`
- **Fire Eel** — *Mastacembelus erythrotaenia* · Spiny eels · Freshwater · `mastacembelus-erythrotaenia`
- **Tire Track Eel** — *Mastacembelus armatus* · Spiny eels · Freshwater · `mastacembelus-armatus`
- **Clown Knifefish** — *Chitala ornata* · Knifefish · Freshwater · `chitala-ornata`
- **Pumpkinseed Sunfish** — *Lepomis gibbosus* · Sunfish · Freshwater · `lepomis-gibbosus`

- **Bluestreak Cleaner Wrasse** — *Labroides dimidiatus* · Wrasses · Marine · `labroides-dimidiatus`
- **Marine Betta** — *Calloplesiops altivelis* · Reef fish · Marine · `calloplesiops-altivelis`
- **Powder Blue Tang** — *Acanthurus leucosternon* · Tangs and surgeonfish · Marine · `acanthurus-leucosternon`
- **Naso Tang** — *Naso lituratus* · Tangs and surgeonfish · Marine · `naso-lituratus`
- **Picasso Triggerfish** — *Rhinecanthus aculeatus* · Reef fish · Marine · `rhinecanthus-aculeatus`
- **Clown Triggerfish** — *Balistoides conspicillum* · Reef fish · Marine · `balistoides-conspicillum`
- **Red Lionfish** — *Pterois volitans* · Reef fish · Marine · `pterois-volitans`
- **Red Coris Wrasse** — *Coris gaimard* · Wrasses · Marine · `coris-gaimard`
- **Rock Beauty Angelfish** — *Holacanthus tricolor* · Reef fish · Marine · `holacanthus-tricolor`
- **Regal Angelfish** — *Pygoplites diacanthus* · Reef fish · Marine · `pygoplites-diacanthus`
- **Queen Angelfish** — *Holacanthus ciliaris* · Reef fish · Marine · `holacanthus-ciliaris`
- **French Angelfish** — *Pomacanthus paru* · Reef fish · Marine · `pomacanthus-paru`

- **Blue Dolphin Cichlid** — *Cyrtocara moorii* · Cichlids · Freshwater · `cyrtocara-moorii`
- **Bumblebee Cichlid** — *Pseudotropheus crabro* · Cichlids · Freshwater · `pseudotropheus-crabro`
- **Eureka Red Peacock** — *Aulonocara jacobfreibergi* · Cichlids · Freshwater · `aulonocara-jacobfreibergi`
- **Rostratus Cichlid** — *Fossorochromis rostratus* · Cichlids · Freshwater · `fossorochromis-rostratus`
- **Buffalo Head Cichlid** — *Steatocranus casuarius* · Cichlids · Freshwater · `steatocranus-casuarius`
- **Juba Cichlid** — *Ptychochromis oligacanthus* · Cichlids · Freshwater · `ptychochromis-oligacanthus`
- **Maingano Cichlid** — *Pseudotropheus cyaneorhabdos* · Cichlids · Freshwater · `pseudotropheus-cyaneorhabdos`
- **Menarambo Cichlid** — *Paretroplus menarambo* · Cichlids · Freshwater · `paretroplus-menarambo`
- **Midnight Peacock Cichlid** — *Aulonocara hueseri* · Cichlids · Freshwater · `aulonocara-hueseri`
- **Rusty Cichlid** — *Iodotropheus sprengerae* · Cichlids · Freshwater · `iodotropheus-sprengerae`
- **Saulosi Cichlid** — *Chindongo saulosi* · Cichlids · Freshwater · `chindongo-saulosi`
- **Spothead Hap** — *Nimbochromis fuscotaeniatus* · Cichlids · Freshwater · `nimbochromis-fuscotaeniatus`
- **Sulphur Head Peacock** — *Aulonocara maylandi* · Cichlids · Freshwater · `aulonocara-maylandi`
- **Yellow Peacock Cichlid** — *Aulonocara baenschi* · Cichlids · Freshwater · `aulonocara-baenschi`
- **Black Ruby Barb** — *Pethia nigrofasciata* · Barbs · Freshwater · `pethia-nigrofasciata`

- **Hongi Cichlid** — *Labidochromis sp. 'Hongi'* · Cichlids · Freshwater · `labidochromis-sp-hongi`
- **Dragon Blood Peacock** — *hybrid trade form; no accepted binomial* · Cichlids · Freshwater · `aulonocara-dragon-blood-hybrid`
- **OB Peacock Cichlid** — *hybrid trade form; no accepted binomial* · Cichlids · Freshwater · `aulonocara-ob-peacock-hybrid`
- **Polar Blue Peacock** — *Aulonocara aquarium strain; parentage unpublished* · Cichlids · Freshwater · `aulonocara-polar-blue-strain`
- **Ruby Red Peacock** — *Aulonocara line-bred aquarium strain* · Cichlids · Freshwater · `aulonocara-ruby-red-strain`
- **Strawberry Peacock** — *Aulonocara hybrid; selectively bred trade line* · Cichlids · Freshwater · `aulonocara-strawberry-hybrid`
- **Taiwan Reef Cichlid** — *Protomelas sp. 'Steveni Taiwan'* · Cichlids · Freshwater · `protomelas-steveni-taiwan`
- **Yellow Tail Acei** — *Pseudotropheus sp. 'Acei'* · Cichlids · Freshwater · `pseudotropheus-sp-acei`


## Verification status

- Source inventory and identity deduplication: Completed in GitHub source.
- Fish category and subcategory allocation: Implemented; live visual verification pending.
- Water-type-pending entries: Visible in Fresh Water review directory and marked for later assignment.
- Photo placeholder: Implemented for list rows and selected fish entry views.
- Build, type-check and package: Completed & verified.
- GitHub Pages deployment: Completed & verified.
- Published live site, application bundle and exact deployed commit: Completed & verified.
- Fish catalogue implementation commit: `496d923b703408e7f17f717f424f37d75d1f4896`.
- Successful deployment workflow 1184: https://github.com/spanseg-gif/AA/actions/runs/51943201527.
- Live application: https://spanseg-gif.github.io/AA/.

## Feeding template correction — 2026-12-26

- The nine approved Feeding subcategories are the shared template for every fish research profile, not a Corydoras-only structure.
- The fish detail renderer now reads the Feeding checklist labels for each profile and renders all nine headings, including headings with no research entered yet. Empty headings are retained as research placeholders; no unsupported feeding facts are invented.
- Existing feeding notes retain their original classification when prose is split into display sentences. This prevents later sentences from being reclassified into an unrelated Feeding field.
- The correction applies through the canonical fish catalogue's shared profile fallback: entries with an individual profile, Corydoradinae group profile or pending profile all receive the common 12-category checklist, including the nine Feeding fields.
- Source commit: `ffaf7bb4ca29b8497cf3bd0f3d5dacd9bec9431d` (`src/App.tsx`).
- **Status: Implemented, not yet build/deploy/live verified.** The commit has no associated push workflow run or reported status checks at this checkpoint. Do not mark deployment complete until the build, deployment and rendered live fish profiles have been checked.


## Pleco species identity correction — 27 December 2026

- **L140 / LDA61 / LDA62:** one White Tiger Peckoltia listing; locality provenance remains noted.
- **L211 / L295:** one Rondônia Tiger Peckoltia listing.
- **L218 / L247:** one Trombetas Rapids Peckoltia listing, described in 2026 as *Peckoltia kahxi*.
- **L221 / L223:** one Paru Flathead Pleco under *Guyanancistrus* sp.
- **L385 / L492:** one Green Flyer Pleco; L492's provisional *cf. kinja* identification and Branquinho locality are retained.
- **L224 / L233 correction:** these are distinct. L233 is *Hypostomus fuscomaculatus* (L233 / LDA09); L224 remains separate.
- **Other alias corrections:** LDA26 belongs with L206, not L226; LDA59 is separate from Gold Nugget; LDA33 belongs with L142, not L172.
- **Additional aliases:** L120/L182, L141/L215, L151/L216 and L104/L162/LDA22 now search to their canonical listings.
- **Inventory:** 757 → 752 canonical listings; six duplicate rows consolidated and the distinct L233 species added.
- **Verification:** <b>Completed & verified.</b> Regression and catalogue-population tests passed; type-check/build passed; GitHub Pages publication passed; live 752-row inventory, aliases and deployed commit passed; Chromium rendering passed. Workflow run 52109908132 (commit `fd5e3845d95c2cf48b5f755f68553a574aff84bc`).


### Pleco research batch — common-name and identity audit L009–L025 — 27 December 2026

- Ten existing entries enriched with researched profiles: Smoky Peckoltia (L009), Red-fin Thresher Pleco (L011/L035/L108/L116), Goldie Pleco (L014), Candy Stripe Peckoltia (L015), Blue-spotted Pleco (L016/L030/L315), Wolverine Pleco (L017), Xingu Baryancistrus (L019), Polka-dot Pleco (L020/L354), Red-fin Cactus Pleco (L024/LDA118) and Scarlet Cactus Pleco (L025).
- L009 remains undescribed; L015 retains the qualified Peckoltia cf. vittata identification; L017's historical code reassignment is documented and is not merged with L067 or LDA15; L019 remains separate from other Baryancistrus sp. entries.
- Confirmed aliases: L011/L035/L108/L116; L016/L030/L315; L020/L354; L024/LDA118. L131 was not added to L011 and LDA15 was not added to L017.
- L024 (Pseudacanthicus pitanga) and L025 (Pseudacanthicus pirarara) remain separate species. L016 Blue-spotted Pleco remains distinct from L031 Peppermint Pleco.
- All ten profiles use common names for public catalogue titles, retain scientific names inside profiles and contain ten distinct feeding fields. Unknown lifespan, chemistry limits, exact portions, juvenile/fry schedules, breeding details and South African legal status remain explicitly unresolved where evidence is insufficient.
- Inventory remains 752 unique canonical listings; no fish rows or images were added or removed.
- Historical checkpoint status superseded: **Completed & verified**. Workflow #52121046564 successfully deployed commit `f249f87d58c68f25fe91aaf147d0c025c21dfea6`; all build, regression, Pages, live-bundle/commit and Chromium checks passed.


### Pleco research batch — common-name and identity audit L026–L050 — 27 December 2026

- Seven existing listings enriched with researched draft profiles: Snowflake Pleco (L026), Água Boa Bristlenose (L032), Black-winged Guyana Pleco (L039), Shortspined Wing Pleco (L041), Mana Bristlenose (L043), Cacao Bristlenose (L045) and Spotted Cochliodon Pleco (L050).
- L026 is treated as *Baryancistrus niveatus*, not an unresolved generic Baryancistrus; adult size and temperature guidance remain qualified where sources differ.
- L032 is *Ancistrus aguaboensis*. Scientific maximum standard length (6.7 cm SL) conflicts with larger hobby-reported sizes; the profile preserves the discrepancy rather than silently choosing one.
- L039 is *Guyanancistrus niger*; L041 is *Guyanancistrus brevispinis*. They remain separate identities, with L041's variable brevispinis-complex population structure retained as a locality caveat.
- L043 and L045 remain undescribed *Ancistrus* trade forms under their L-codes; no unsupported species names were assigned.
- L050 remains *Hypostomus cf. cochliodon*. Published temperature guidance conflicts (21–24°C versus 25–29°C); this is explicitly flagged rather than presented as a settled target.
- Each draft uses the common name as the public title, keeps scientific identification inside the profile, and includes ten separate feeding fields. Unknown lifespan, precise portions, age-specific schedules, detailed fry protocols, chemistry limits and South African legal status remain unresolved where evidence is insufficient.
- Inventory remains 752 unique canonical fish listings; these are enrichments of existing records, not additional fish rows or images.
- Commit: `7a90f30552af7a16df51e48fe812cc4ef385c797`.
- Historical checkpoint status superseded: **Completed & verified**. Workflow #52121535377 successfully deployed commit `fc1816315f58690ea91f589c55fa598a159a095b`; regression, type-check, production build, Pages, live-bundle/commit and Chromium checks passed.

- Verification completed: workflow 52121535377 succeeded. Regression/catalogue tests, TypeScript type-check, production build, Pages publication, live bundle/inventory/deployed-commit verification and Chromium rendering all passed for commit `fc1816315f58690ea91f589c55fa598a159a095b`.
- Status: Completed & verified. Live app: https://spanseg-gif.github.io/AA/ .


### Pleco locality-form research batch — Butterfly Plecos L052 and L168 — 27 December 2026

- Two existing catalogue records enriched with researched draft profiles: Atabapo Butterfly Pleco (L052) and Rio Negro Butterfly Pleco (L168). Inventory remains 752 unique canonical fish listings; no new fish rows or images were added.
- L052 is retained as the Orinoco/Atabapo locality form; L168 is retained as the Rio Negro locality form. Both profiles use common names as public titles and keep scientific identification inside the profile.
- Taxonomic conflict explicitly retained: Seriously Fish's 2026 revision includes L052 within *Dekeyseria picta* (L168), while Catfish Codex continues to distinguish the Orinoco L052 and Rio Negro L168 forms by locality and pattern. No automatic merge or alias was made.
- L168 profile includes published 25–28°C, pH 5.6–7.0, hardness 2–12 dGH and reported cave-spawning observations; KH/TDS, exact fry first-food schedule, lifespan and South African legal status remain unresolved. L052 has less reliable species-specific parameter and breeding evidence; these gaps are stated rather than copied from L168.
- Both drafts include ten distinct feeding fields. Their profiles preserve locality, source disagreement and uncertainty.
- Sources consolidated at the bottom of each profile: Seriously Fish (2026 revision), Catfish Codex L052/L168 pages, and AquaInfo's L-number explanation.
- Commit: `bd84b4fcc4f2d1d2be24f50f2b18d456a2747c74`.
- Historical checkpoint status superseded: **Completed & verified**. The L052/L168 profile commit `bd84b4fcc4f2d1d2be24f50f2b18d456a2747c74` is an ancestor of deployed commit `3b3615124aac40537b25a9b17ba5d837cda35e9a`; workflow #52126717024 passed build/tests, Pages, live-bundle/commit and Chromium checks.


### Rio Araguari pleco research batch — L053–L057 — 27 December 2026

- Five existing listings enriched with researched draft profiles: Araguari Whiptail (L053), Rio Araguari Hypostomus (L054), Araguari Peckoltia (L055), Araguari Guyanancistrus (L056) and Araguari Baryancistrus (L057). No new fish rows or images added; inventory remains 752 pending a fresh full count audit.
- L053 genus assignment remains unsettled (*Harttia* vs *Cteniloricaria*); L040 equivalence is not established, so no merge was made.
- L054 remains *Hypostomus* sp.; L055 remains *Peckoltia* sp.; L057 remains *Baryancistrus* sp. Rio Araguari provenance retained.
- **L056 correction applied to the catalogue candidate:** *Guyanancistrus* sp. from Rio Araguari. The misleading primary name “Rubber Pleco” was replaced with “Araguari Guyanancistrus”; the false *Parancistrus aurantiacus* trade association is explicitly documented in the profile, not retained as an alias.
- Published husbandry figures are qualified: L053 30–35 cm, 150 cm tank, 25–28°C and strong flow/high oxygen; L054 >30 cm, 150 cm tank, 25–29°C; L055 about 15 cm, 100 cm tank, 25–29°C, pH 5.5–7.5; L056 about 15 cm, 100 cm tank, 25–29°C, pH 6.0–7.5; L057 >20 cm and 120 cm tank, 26–30°C, with another source reporting >30 cm. Unsupported chemistry, diet and breeding details remain unresolved.
- All five drafts include the ten separate feeding fields and consolidate sources at the bottom of each profile.
- Profile commit: `3b3615124aac40537b25a9b17ba5d837cda35e9a`; L056 catalogue identity/name correction commit: `1ecd06503882b4f6dfb17317dfd0ab427fa2b1ce`.
- Status: Completed & verified. Deployment workflow #52126717024 passed build/tests, Pages publication, live bundle/inventory/deployed-commit checks and Chromium launch.


## Pleco research checkpoint — L059–L061 — 27 December 2026

- Added researched drafts for the three existing catalogue entries L059, L060 and L061; no new fish rows or image assignments were added. The previous 752-item inventory figure remains a prior audit count, not a new recount.
- L059 retained as **Orange-spotted Bristlenose** / *Ancistrus hoplogenys*. The profile flags that the L059 trade code may cover a species complex and does not assume all trade fish are authenticated Rio Capim *A. hoplogenys*.
- L060 public common name corrected to **Thread-finned Pleco**; scientific name normalised to *Hypostomus nematopterus*. The profile records the IUCN Endangered assessment (2021), Oyapock-only range and conflicting size reports (standard length versus an unclear hobby listing).
- L061 public name changed to **Pantanari Peckoltia**, explicitly a descriptive locality-based catalogue name rather than an established common name; scientific identification remains *Peckoltia* sp.
- All three drafts include the ten distinct feeding fields, preserve sources only in the References/source list at the bottom, and leave unsupported chemistry, social, breeding and legal details unresolved.
- Aquarist Atlas is now an approved **image-discovery lead** for AA, not blanket image permission. Each candidate image must be checked individually: use only a licence that permits AA's intended use or obtain explicit photographer/rights-holder permission; record photographer, original image URL, exact licence/version, licence URL and any modifications. Do not copy Atlas article prose, page design or compiled material. The L059 and L060 pages currently expose “See photos”/Google Images links rather than an identified, cleared photo in the page content; no image is marked usable from those pages without individual verification.
- Profile commit: `056c8c2a7516f8cc82a0ce69e7db81aea570d398`; catalogue common-name commit: `989fb7eced734a39c00940118abf52d42eb08034`. Status: Completed & verified. Deployment workflow #52128074920 passed build/tests, Pages publication, live inventory/deployed-commit checks and Chromium launch.


## Catfish research checkpoint — L062–L064 — 27 December 2026

- Corrected existing catalogue identities/names; no new fish rows or image assignments were added. The previous 752-item figure remains a prior audit count, not a new recount.
- L062 corrected from the incorrect *Ancistrus* sp. label to **Amapá Grande Whiptail** / *Loricaria* sp., Rio Amapá Grande. A modern atlas maps L062 to *Loricaria cataphracta*, but the specialist L-number record says that identification is only a possibility and remains unconfirmed; the AA profile retains the conservative genus-level identity. The catalogue subcategory is now Whiptails & twig catfish.
- L063 corrected from unsupported *Pseudacanthicus cf. serratus* to **Tocantins Cactus Pleco** / *Pseudacanthicus* sp.; use approximately 40 cm and a conservative 200 cm aquarium baseline because published recommendations vary.
- L064 corrected to **Giant Tocantins Cactus Pleco** / *Pseudacanthicus cf. major*. It remains distinct from L186 *P. major*; published size reports conflict (>60 cm versus >100 cm total length), and the conservative aquarium recommendation is around 300 cm. Community suitability is marked No for ordinary home/community tanks.
- L062–L064 drafts each include the ten distinct feeding fields, sources only at the bottom, and explicit unresolved fields for unknown chemistry, breeding, growth and South African legal status.
- Catalogue correction commit: `4f2ec3dcf0126e735e15c698c6075d8ccfb64b88`; profile commit: `2060b0fec172b1352c9de89e18c8bd5aa5831ba1`. Status: **Completed & verified.** Build, regression/catalogue tests, TypeScript check, production build, GitHub Pages publication, live-site/bundle/fish-inventory/deployed-commit checks and Chromium launch all passed in workflow [#52129066883](https://github.com/spanseg-gif/AA/actions/runs/52129066883), deployed commit `4c49e35bb2a6754eb476a150f455be03a8789cd7`.
- Image licensing rule refined: Aquarist Atlas is an image-discovery lead only. Its species pages may mix CC-licensed photographs with photographs shown by permission from a rights-holder; each photograph must be checked individually. Record the photographer, source page, exact licence/version and licence URL, attribution text, and any changes. Permission for use on Atlas does not transfer to AA. No Atlas image is cleared by default.

- L062 locality/identity conflict clarified in the profile: L-Welse records the code from Rio Amapá Grande, while Aquarist Atlas maps it to *Loricaria cataphracta* and notes a PlanetCatfish association with specimens exported from Suriname. The descriptive “Amapá Grande Whiptail” name is therefore tied to the L-Welse locality record, not assumed for every fish traded as L062.

## Pleco research checkpoint — L065 and L067 — 27 December 2026

- Enriched two existing catalogue records only: Blizzard Cactus Pleco (L065) and Yellow-spotted Stream Pleco (L067). No new fish rows, aliases or image assignments were added.
- L065 remains an undescribed Pseudacanthicus-like form from Rio Manacapuru. Adult-size reports vary from approximately 20–30 cm total length; 150 cm is used as a conservative aquarium baseline. Juvenile spotting may fade with age. L065 remains separate from L097, L282 and L380 because the proposed relationship is unresolved. Captive cave spawning and male brood guarding are documented, but exact incubation and routine fry schedules remain unknown.
- L067 is formally described as Pseudancistrus asurini. Its documented range includes Rio Xingu near Altamira and Rio Iriri. Adult size is approximately 25 cm total length, with a specialist 120 cm aquarium recommendation. It is primarily an aufwuchs grazer; adult males can be territorial toward other large loricariids.
- L067 is not L017: L017 is Hopliancistrus wolverine. No L017/LDA15 alias was added to L067.
- L066 is already an alias on the King Tiger Pleco record and was not created as a separate listing or profile in this batch.
- Both new drafts include all ten distinct Feeding fields, keep source names only in the bottom References list, and leave unsupported lifespan, water chemistry, fry and South African legal details unresolved.
- No image licensing or image assignment was changed. Existing image-verification inventory remains unchanged.
- Historical checkpoint status superseded: **Completed & verified**. Workflow #52130453234 passed regression/catalogue tests, type-check, production build, Pages, live-site/bundle/commit checks and Chromium launch; deployed commit `39a79374bc6b3a54760fac4674872deef6098f38`.

- L065 Blizzard Cactus Pleco and L067 Yellow-spotted Stream Pleco: **Completed & verified**. Workflow #52130453234 passed regression/catalogue tests, TypeScript check, production build, GitHub Pages publication, live-site/bundle/fish-inventory/deployed-commit checks and Chromium launch. Deployed commit: `39a79374bc6b3a54760fac4674872deef6098f38`.

## Pleco research batch — L068–L087 — 27 December 2026

- **Batch size:** ten existing research candidates; no catalogue rows or photo assignments were added.
- Profiles applied in the fish research source: Cotton-spotted Pleco (L068), Orange-black Pleco (L069), Zombie Pleco (L070), Peppermint Bristlenose (L071/L181/L249), Yellow Prince Tiger Pleco (L072), Para Pleco (L075), Orange-seam Pleco (L076), Bruno Pleco (L077), Velhomonge Pleco (L078), and Iron-faced Pleco (L087).
- Common names are the catalogue display names; scientific identities remain in the profile/details. L068 is updated to *Baryancistrus* sp.; L069 is provisionally *Peckoltia* sp. with the *Ancistomus* placement disagreement retained; L078 is updated to *Hypostomus velhomonge*.
- L071/L181/L249 remain one canonical Peppermint Bristlenose profile with locality provenance preserved.
- L076/L099 relationship is recorded as a likely colour-form relationship, but the existing separate L099 candidate is not removed or merged in this batch. L265 remains separate.
- L077 remains separate from L137 because the Parnaíba-versus-Tapajós identity conflict is unresolved.
- All ten profiles include the ten distinct Feeding fields. Sources are confined to each profile's bottom References list. Unsupported lifespan, chemistry, fry, breeding and South African legal details remain unresolved.
- No photographs were assigned or changed. Image-verification inventory remains unchanged.
- Historical checkpoint status superseded: **Completed & verified**. Final deployment workflow #52132282782 passed regression/catalogue tests, type-check, production build, Pages publication, live bundle/inventory/deployed-commit checks and Chromium launch; deployed commit `c29500951063090dcd084ec57136942a507baafe`. The later register-only deployment #52132825530 also passed and is the current register baseline.

- Verification completed: **Completed & verified**. GitHub Actions workflow #52132038077 passed regression/catalogue population tests, TypeScript check, production build, Pages publication, live-site/bundle/fish-inventory/deployed-commit checks and Chromium launch. Deployed commit: `a23d65ff1a13532e3735c61b3ede6dc0e9a71b7a`.


### Final deployment verification — L068–L087 — 27 December 2026

- Final status: **Completed & verified**. Workflow [#52132282782](https://github.com/spanseg-gif/AA/actions/runs/52132282782) completed successfully for commit `c29500951063090dcd084ec57136942a507baafe`.
- Regression/catalogue population tests, TypeScript check, production build, Pages artifact upload/publication, live-site/bundle/fish-inventory/deployed-commit checks and Chromium launch all passed.
- This final successful run supersedes earlier pending/failed attempts and confirms the ten-profile batch is deployed. No catalogue rows or image assignments were added in this batch.

## Pleco research batch — L088–L111 — 27 December 2026

- **Batch size:** ten existing pleco candidates enriched in `src/data/fish-research-profiles.ts`: Black Rio Negro Ancistrus (L088), Purus Bristlenose (L089), L099 Peckoltia, Powder-spot Bristlenose (L100), Large-spotted Hypostomus (L101), Giraffe Peckoltia (L103), Clown Pleco (L104), Panaqolus Pleco (L105), Spotted Orange-seam Pleco (L106), and Mosaic Bristlenose (L111).
- Common names remain the public-facing names; scientific names and unresolved genus/species assignments remain within profile details.
- Identity safeguards: L088, L089 and L111 remain separate Ancistrus forms; L099 remains a separate research candidate while L076/L099 evidence is reconciled; L100 remains distinct from similar L180; L104 and L105 remain separate provisional Panaqolus forms; L106 retains the *Guyanancistrus guahiborum* / former *Hemiancistrus* placement history.
- Each profile includes the ten distinct feeding fields. No catalogue rows, alias merges or image assignments were added.
- **Status:** **Completed & verified.** GitHub Actions workflow [#52134459995](https://github.com/spanseg-gif/AA/actions/runs/52134459995) completed successfully for current `main` commit `a2736fb7d52be4d62ed191dde92df0dc4e138bff`. Regression/catalogue tests, type-check, production build, Pages artifact upload/publication, live-site/bundle/fish-inventory/deployed-commit checks and Chromium launch all passed. No catalogue rows, alias merges or image assignments were added.




## Pleco research batch — L180–L196 — 27 December 2026

- **Batch size:** ten existing catalogue records enriched in `src/data/fish-research-profiles.ts`: Flat white-spot Bristlenose (L180), Starlight Bristlenose Catfish (L183), Blonde Rubbernose Bulldog Pleco (L187b/L444), Light Rubbernose Pleco (L188), Banded Pancake Pleco (L189), Royal Pleco (L190), Dull-eyed Royal Pleco (L191), L192 Hypostomus, Velour Pleco (L193), and Fatamorgana Pleco (L196).
- No new catalogue rows, aliases, image assignments or inventory-count changes were made. All ten entries received the ten distinct feeding fields; where no species-specific schedule or ration was verified, the profile labels the daily schedule as a practical starting point and leaves fry schedules unresolved.
- L180 remains undescribed `Ancistrus` sp.; locality and lookalike-form uncertainty are retained.
- L183 is treated as `Ancistrus dolichopterus`; conflicting standard-length/total-length measurements and historical misidentification are retained.
- L187b/L444 remains one `Chaetostoma formosae` profile. Published temperature recommendations conflict; the profile preserves the conflict and notes its Vulnerable assessment.
- L188 is identified as `Chaetostoma nudirostre`; detailed water chemistry and captive breeding data remain incomplete.
- L189 is deliberately unresolved: references conflict between unidentified Ancistrini and a `Pseudolithoxus kelsorum` trade assignment. No binomial is treated as confirmed and community suitability remains Not assessed.
- L190 remains `Panaque nigrolineatus` with locality/taxonomic caveats; L191 remains a separate undescribed `Panaque` trade form. They are not merged.
- L192 remains undescribed `Hypostomus` sp.; L193 remains provisional `Acanthicus` sp. aff. `hystrix` with a reported extreme adult size and community suitability No.
- L196 is treated as `Pterygoplichthys lituratus`; adult size, footprint and legal status remain qualified/unverified.
- L186 was excluded because the current identity reference links it to the already-profiled L064 record; no duplicate profile was created.
- South African legal status remains unverified for these entries. No image rights or image assignments were changed.
- **Status: Completed & verified.** Workflow #52150909136 completed successfully on commit `0ab6a44c920e3417f9fb15418bc40c0a7faa82b0`. Regression/catalogue tests, type-check, production build, Pages artifact upload/publication, live site/bundle/fish inventory/deployed-commit checks and Chromium launch all passed.
## Pleco research batch — L147–L179 — 27 December 2026

- Enriched ten existing Pleco research records in `src/data/fish-research-profiles.ts`: L147, L148, L149, L154, L156, L159, L166, L170, L175 and L179. No catalogue rows, aliases, image assignments or inventory counts were changed.
- Common names/descriptive locality names remain the primary profile titles; scientific names and taxonomic history remain inside profile details. All ten profiles contain the ten distinct Feeding fields, and source names/links appear only in each profile's bottom References list.
- Identity safeguards:
  - L147 is retained as undescribed `Ancistomus` sp.; older `Peckoltia` placement is preserved as history.
  - L148 remains `Ancistrus` sp.; locality sources conflict between the middle Orinoco/Puerto Ayacucho and the Manacapuru label. The earlier invalidated Chaetostoma allocation is not reused.
  - L149 remains a separate undescribed Ancistrus form.
  - L156 remains Cametá Ancistrus sp.; L159 is the formally described `Ancistrus luzia`.
  - L154 is the large Orinoco Sailfin Catfish, `Pterygoplichthys multiradiatus`; invasive introductions elsewhere are flagged, but South African legal status remains unverified.
  - L166 is documented as the obsolete historical code for `Hypostomus carinatus`; it must not become a duplicate species listing.
  - L170 remains undescribed `Peckoltia` sp.; no LDA61 merge is assumed.
  - L175 remains code-only and not assessed because references conflict between `Oligancistrus` and `Spectracanthicus`.
  - L179 remains undescribed `Pseudacanthicus` sp., reported above 40 cm; ordinary community suitability is No.
- L158 was deliberately held out of this batch because sources disagree whether it is a separate form or part of the L136/LDA5/LDA6 complex. No alias or merge was made. L131 also remains unresolved and excluded pending identity reconciliation.
- Profile source commit: `bcd5ab4ce9192385e1684ada076a8e3d1ff4deb0`. Status: **Implemented not yet verified** pending regression/catalogue tests, type-check/build, GitHub Pages publication, live inventory/deployed-commit checks and Chromium verification.

## Pleco research batch — L197–L210 — 27 December 2026

- **Batch size:** ten existing catalogue entries enriched in `src/data/fish-research-profiles.ts`: Non-spot Pleco (L197), Copper Pleco (L198), Hypancistrus Furunculus Pleco (L199), Short-lined Peckoltia (L202), Titanic Pleco (L203), L205 Peckoltia, Ucayali Tiger Panaque (L206), Orange-fin Pleco (L208), Red Tiger Peckoltia (L209) and L210 Ancistomus.
- L201 was excluded because it already has a research profile. No new catalogue rows, alias merges, image assignments or inventory-count changes were made.
- Identity safeguards: L197 remains provisional and is not merged with L269; L198 retains the unresolved adult-size discrepancy; L199 is treated as *Hypancistrus furunculus*; L202 keeps LDA57/LDA79 as aliases of *Peckoltia lineola*; L203 is *Panaque schaeferi* with L90c assignment caveats; L205 remains separate from *P. brevis*; L206 retains LDA26 and *Panaqolus* placement; L208 and L210 retain provisional genus-level identities; L209 remains *Peckoltia* sp.
- All ten profiles include the ten distinct Feeding fields, keep source references at the bottom, and flag unresolved husbandry, breeding, lifespan and South African legal details.
- **Profile deployment: Completed & verified.** Workflow [#52152178870](https://github.com/spanseg-gif/AA/actions/runs/52152178870) passed build/package, regression and catalogue population tests, type-check and production build, GitHub Pages publication, live site/bundle/fish inventory/deployed-commit checks and Chromium launch. Profile commit: `6d68fbd6a7b0456680e9f20c1d95a7fc9c20f579`.



## Brackish fish profile review batch 03 — 27 December 2026

- Enriched six existing canonical fish profiles; no new catalogue rows or duplicate IDs were created: Silver moony, Spotbanded scat, Royal twig catfish, Banded archerfish, Smallscale archerfish and Spotted archerfish.
- Added ten distinct Feeding fields to each profile, retained unsupported husbandry/breeding/legal details as unresolved, and consolidated source names/URLs into the References section at the bottom.
- Corrected the Royal twig catfish classification to Freshwater only. The Catalog of Fishes identifies its habitat as freshwater; FishBase country-level records identify freshwater salinity. A broad FishBase environment tag includes brackish, but the available river-basin habitat evidence does not establish a natural brackish population or a brackish aquarium requirement.
- Archerfish review preserves species differences: Banded Archerfish is primarily estuarine/brackish; Smallscale Archerfish is primarily freshwater with brackish occurrence; Spotted Archerfish occurs in both freshwater and brackish habitats and has wild breeding records in both.
- Inventory remains 762 unique fish rows. Brackish assignments decrease from 26 to 25 due to the Royal twig catfish reclassification; freshwater assignments remain 704 and marine assignments remain 12. Assignments may overlap.
- Profiles remain research-incomplete and are not stocking approval. Current South African legal/import status remains unverified.
- Source module: `src/data/brackish-fish-research-batch-03.ts`; integration commit: `e5170485b46afa773b61b74fe5c045b7af72eddf`. Final deployment verification pending.

## Current fish inventory reconciliation — 27 December 2026

The historical 760-row checkpoint from 25 December is superseded by the current GitHub register. An exact parse of the complete fish inventory section on `main` returns **762 rows, 762 unique canonical IDs and 762 unique common-name titles**. No duplicate IDs or titles remain. The current water-type counts are 704 freshwater-assigned, 25 brackish-assigned, 12 marine-assigned and 54 water-type-pending; water-type assignments can overlap.

The arithmetic is fully accounted for: **760 historical rows − 9 duplicate allocation rows consolidated + 1 separately restored L233 listing + 10 Brackish Batch 01 additions = 762 rows before Batch 05**. The nine removed rows are retained as searchable aliases on these canonical listings:

| Removed allocation ID | Retained canonical ID | Alias retained |
|---|---|---|
| `pleco-l492` | `pleco-l385` | L492 |
| `pleco-l029` | `pleco-l007` | L029 |
| `pleco-l416` | `pleco-l413` | L416 |
| `pleco-l241` | `pleco-l240` | L241 |
| `pleco-l247` | `pleco-l218` | L247 |
| `pleco-l295` | `pleco-l211` | L295 |
| `pleco-l223` | `pleco-l221` | L223 |
| `pleco-lda61` | `pleco-l140` | LDA61 |
| `pleco-lda62` | `pleco-l140` | LDA62 |

The former L224/L233 combined allocation was withdrawn because L233 is *Hypostomus fuscomaculatus* and L224 remains a separate provisional Hypostomus form. The distinct L233 listing (`pleco-l233`) was therefore restored; it is not a duplicate of L224.

The application parser, build-time guard, regression test and deployment bundle check now use the 762-row register as their expected inventory. The 752-row figure is retained as the immediately preceding verified checkpoint; 760 remains an older historical checkpoint.


## Brackish fish profile batch 05 — 27 December 2026

Three new canonical fish listings and research-incomplete profiles were added after checking existing IDs and species-level habitat evidence. These are catalogue entries, not stocking approvals:

- **Banded Banjo Catfish** — *Platystacus cotylephorus* · Other brackish fish · Freshwater, Brackish · `platystacus-cotylephorus`
- **Neon Blue-eye** — *Pseudomugil cyanodorsalis* · Other brackish fish · Freshwater, Brackish, Marine · `pseudomugil-cyanodorsalis`
- **Inconspicuous Blue-eye** — *Pseudomugil inconspicuus* · Other brackish fish · Freshwater, Brackish, Marine · `pseudomugil-inconspicuus`

The Banded Banjo is primarily associated with brackish estuarine habitat but also has freshwater records; salt is not essential in captivity. Both blue-eyes are naturally associated with mangrove and saline creek habitats, but are euryhaline and have freshwater records. Neon Blue-eye has published aquarium-care guidance; Inconspicuous Blue-eye is rare and delicate in captivity and is marked **not suitable for routine community stocking** pending better captive evidence. No exact-identity reusable photographs were cleared; all three retain no-image status. South African legal/import status remains unverified.

The previous verified inventory was 762 unique rows. This batch adds three new unique IDs and common names, bringing the canonical register to **765 rows**. Water-type assignments now count 707 freshwater, 28 brackish and 14 marine, with 54 pending; assignments overlap. Reserved photo slots increase to 765, but the number of cleared image assignments does not increase. Cleared image assignments remain 27 before and after this batch. Deployment verification is **Completed & verified** in [GitHub Actions run #1692](https://github.com/spanseg-gif/AA/actions/runs/52170613598), source commit `4a2506b92ce36a8b3e5f327a271775ecb807d205`; regression tests (43/43), TypeScript/Vite build, Pages publication, live inventory/deployed-commit checks and Chromium launch all passed.


## Brackish fish intake and profile batch 06 — 27 December 2026

Two additional unique species were added after checking canonical identities and natural habitat evidence:

- **Colombian Shark Catfish** — *Ariopsis seemanni* · Other brackish fish · Freshwater, Brackish, Marine · `ariopsis-seemanni`
- **Elegant Paradise Fish** — *Polynemus multifilis* · Other brackish fish · Freshwater, Brackish · `polynemus-multifilis`

The Colombian Shark Catfish is a large eastern Pacific sea catfish associated with coastal brackish/marine waters and river systems; juveniles move upstream into freshwater while adults return toward coastal habitat. It reaches approximately 44.4 cm TL, requires exceptional facilities and has venomous fin spines. Its suitability verdict is **No** for routine home aquariums.

The Elegant Paradise Fish is recorded from lower rivers and estuaries in Thailand and Indonesia, over sandy or muddy bottoms. Maximum published size is approximately 28 cm SL and its wild diet includes crustaceans and small fishes. Reliable species-specific captive water parameters, tank footprint and breeding guidance remain unavailable; its suitability verdict is **No** for routine home aquariums pending practical lifelong-care evidence.

Both entries include the ten Feeding fields, bottom-only References and unresolved research tasks. Neither has an exact-identity reusable image cleared. South African legal/import status remains unverified. These are educational research records, not stocking approvals.

**Inventory change:** 765 → 767 unique canonical fish rows after Batch 06. Water-type assignments at that checkpoint were 709 freshwater, 30 brackish, 15 marine and 54 pending (assignments overlap). Reserved fish photo slots were 767; cleared image assignments remained 27. Batch 06 deployment is verified in GitHub Actions run #52171906813.

## Brackish fish intake and profile batch 07 — 27 December 2026

Three additional unique fish were added after checking the GitHub-only canonical register and confirming natural brackish/estuarine occurrence:

- **Four-eyed Sleeper** — *Bostrychus sinensis* · Other brackish fish · Freshwater, Brackish, Marine · `bostrychus-sinensis`
- **Duckbill Sleeper** — *Butis butis* · Other brackish fish · Freshwater, Brackish · `butis-butis`
- **Dusky Sleeper** — *Eleotris fusca* · Other brackish fish · Freshwater, Brackish, Marine · `eleotris-fusca`

The Four-eyed Sleeper is a demersal inshore predator reaching about 22 cm SL; captive water targets and long-term care remain poorly documented. The Duckbill Sleeper is a territorial nocturnal ambush predator reaching about 12 cm SL; brackish water is preferred, with published specialist guidance of 22–27°C, pH 7.0–8.5 and 10–20 dGH. The Dusky Sleeper reaches about 26 cm TL; adults occur in freshwater, lagoons and estuaries, juveniles use more saline mangrove habitat, and larvae have a marine dispersal phase. Wild egg care includes female tending/fanning and brief fry guarding, but a captive breeding protocol is not established.

All three profiles include the ten Feeding fields, bottom-only References and explicit unresolved items. Four-eyed and Dusky Sleepers are marked No for routine community stocking; Duckbill Sleeper is Conditional only for a specialist single-specimen setup with carefully selected robust tankmates. No exact-identity reusable images were cleared. South African legal/import status remains unverified.

**Inventory change:** 767 → 770 unique canonical fish rows. Water-type assignments are now 712 freshwater, 33 brackish, 17 marine and 54 pending (assignments overlap). Reserved fish photo slots increase to 770; cleared image assignments remain 27. Batch 07 is implemented in `src/data/brackish-fish-research-batch-07.ts` and connected to `src/data/fish-research-profiles.ts`. Build, deployment and live verification are pending.

## Brackish fish intake and profile batch 08 — 27 December 2026

One additional canonical fish was added after checking the GitHub-only register and confirming brackish/marine habitat evidence:

- **Leaf Goblinfish** — *Neovespicula depressifrons* · Other brackish fish · Brackish, Marine · `neovespicula-depressifrons`

Maximum published size is about 10 cm TL. Juveniles have been recorded in freshwater, but specialist aquarium guidance indicates that long-term keeping requires brackish water or seawater. One older aquarium account reports approximately 1–2 ppt for its specimens; this is not treated as a universal target. FishBase lists 22–28°C, while pH, hardness, exact long-term salinity and minimum footprint remain unresolved. It is a demersal ambush predator that may eat small fish and has venom glands at the bases of some spines. It is marked **No** for routine community stocking.

The profile includes all ten Feeding fields, bottom-only References and explicit unresolved research. No exact-identity reusable image has been cleared. South African legal/import status remains unverified. This is an educational research record, not stocking approval.

**Inventory change:** 770 → 771 unique canonical fish rows. Water-type assignments are now 712 freshwater, 34 brackish, 18 marine and 54 pending (assignments overlap). Reserved fish photo slots increase to 771; cleared image assignments remain 27. Batch 08 is implemented in `src/data/brackish-fish-research-batch-08.ts` and connected to `src/data/fish-research-profiles.ts`. Build, deployment and live verification are pending.


## Brackish fish intake and profile batch 08 — 27 December 2026


- **Tiger Dwarf Goby** — *Mugilogobius tigrinus* · Other brackish fish · Brackish · `mugilogobius-tigrinus`
- **Chiseltooth Goby** — *Mangarinus waterousi* · Gobies · Freshwater, Brackish, Marine · `mangarinus-waterousi`
- **Mud Sleeper** — *Butis koilomatodon* · Other brackish fish · Freshwater, Brackish, Marine · `butis-koilomatodon`
- **Java Fat-nose Goby** — *Pseudogobius javanicus* · Other brackish fish · Brackish · `pseudogobius-javanicus`
- **Bald Glassy** — *Ambassis gymnocephalus* · Other brackish fish · Freshwater, Brackish, Marine · `ambassis-gymnocephalus`
- **Scalloped Perchlet** — *Ambassis nalua* · Other brackish fish · Freshwater, Brackish, Marine · `ambassis-nalua`
- **Estuarine Glass Perchlet** — *Ambassis macracanthus* · Other brackish fish · Freshwater, Brackish, Marine · `ambassis-macracanthus`
- **Spotted Green Goby** — *Acentrogobius viridipunctatus* · Gobies · Freshwater, Brackish, Marine · `acentrogobius-viridipunctatus`
- **Slender Glassy** — *Ambassis natalensis* · Other brackish fish · Freshwater, Brackish, Marine · `ambassis-natalensis`


### Batch 08 final inventory

Batch 08 now contains ten unique canonical fish: Leaf Goblinfish, Tiger Dwarf Goby, Chiseltooth Goby, Mud Sleeper, Java Fat-nose Goby, Bald Glassy, Scalloped Perchlet, Estuarine Glass Perchlet, Spotted Green Goby and Slender Glassy. The nine additional records were checked against the existing GitHub register before allocation. No mudskippers were included because their exposed-land and humid-air requirements fall outside the aquarium-only fish scope.

**Inventory change:** 771 → 780 unique canonical fish rows. Water-type assignments are now 719 freshwater, 43 brackish, 25 marine and 54 pending (assignments overlap). The ten profiles are connected to the shared research-profile map. No exact-identity reusable images were cleared; reserved photo slots increase to 780, while cleared fish image assignments: 25 exact-taxon, fully attributed and identity-confirmed assignments are connected for automatic display; two additional registry records marked cleared are withheld because exact identity confirmation is absent. All ten remain research-incomplete and are not stocking approvals. Build, deployment and live verification are pending.


## Brackish fish intake — Batch 10 (28 December 2026)

Ten new canonical records were checked against the GitHub-only register and allocated. The selection prioritises species with documented natural estuarine use and recorded life-stage movements. Mudskippers were not included because their exposed-land and humid-air requirements fall outside the aquarium-only fish scope.

- **Kappie Blenny** — *Omobranchus woodi* · Other brackish fish · Brackish, Marine · `omobranchus-woodi`
- **Super Klipfish** — *Clinus superciliosus* · Other brackish fish · Brackish, Marine · `clinus-superciliosus`
- **River Goby** — *Glossogobius callidus* · Gobies · Freshwater, Brackish · `glossogobius-callidus`
- **Naked Goby** — *Croilia mossambica* · Gobies · Freshwater, Brackish · `croilia-mossambica`
- **Knysna Sandgoby** — *Psammogobius knysnaensis* · Other brackish fish · Brackish · `psammogobius-knysnaensis`
- **Cape Halfbeak** — *Hyporhamphus capensis* · Other brackish fish · Brackish, Marine · `hyporhamphus-capensis`
- **Prison Goby** — *Caffrogobius gilchristi* · Other brackish fish · Brackish, Marine · `caffrogobius-gilchristi`
- **Speartail Goby** — *Oxyurichthys keiensis* · Other brackish fish · Brackish, Marine · `oxyurichthys-keiensis`

**Batch 10 controls:** all ten identities are new and unique in the 802-row register. Common names are primary catalogue labels; scientific names are retained for identity and duplicate checks. All ten profiles are connected to the shared research-profile map, contain twelve research sections and the ten distinct Feeding fields, and keep source references in the bottom References section. All remain research-incomplete. No exact-identity image with a verified AA reuse licence has been cleared for any Batch 10 fish. South African import, possession, collection and transport requirements remain unverified; the Naked Goby has an additional historic local collection-permit warning that must be rechecked against current law.

**Inventory change:** 792 → 802 unique canonical fish rows. Water-type assignments now total 734 freshwater, 63 brackish, 39 marine and 54 water-type-pending (assignments overlap). Reserved photo slots increase to 802; cleared fish image assignments remain 27. Build, deployment and live verification are pending.


## Brackish fish research batch 11 — 28 December 2026

- **Bot River Klipfish** — *Clinus spatulatus* · Other brackish fish · Brackish · `clinus-spatulatus`
- **Baldy** — *Caffrogobius natalensis* · Other brackish fish · Brackish, Marine · `caffrogobius-natalensis`
- **Barehead Goby** — *Caffrogobius nudiceps* · Other brackish fish · Brackish, Marine · `caffrogobius-nudiceps`
- **Blackthroat Goby** — *Favonigobius melanobranchus* · Other brackish fish · Brackish, Marine · `favonigobius-melanobranchus`
- **Tropical Sand Goby** — *Favonigobius reichei* · Other brackish fish · Brackish, Marine · `favonigobius-reichei`
- **Eyebrow Goby** — *Oxyurichthys ophthalmonema* · Other brackish fish · Brackish, Marine · `oxyurichthys-ophthalmonema`
- **Shadow Goby** — *Yongeichthys nebulosus* · Other brackish fish · Brackish, Marine · `yongeichthys-nebulosus`
- **Bearded Eelgoby** — *Trypauchenopsis intermedia* · Other brackish fish · Brackish · `trypauchenopsis-intermedia`

**Batch 11 controls:** ten new IDs screened against the GitHub-only register. Common names remain primary labels; scientific names are retained for identity checks. Profiles are connected to the shared research map and retain the ten distinct Feeding fields, twelve research sections and bottom-only References. All nine remaining Batch 13 profiles remain research-incomplete. Bot River Klipfish is Endangered and must not be collected or recommended for stocking; Blackthroat Goby has an old South African Endangered assessment and only a single historical local specimen record; Tropical Sand Goby is rare in historical South African records. Shadow Goby carries tetrodotoxin in skin and internal organs, a handling/food-safety caution. No exact-identity image with verified AA reuse permission has been cleared. Current South African import, possession, collection and transport requirements remain unverified.

**Inventory change:** 802 → 811 unique canonical fish rows. Water-type assignments are 735 freshwater, 73 brackish, 44 marine and 54 pending (assignments overlap); reserved photo slots increase to 811, while cleared fish image assignments remain 27. Build, deployment and live verification are pending.


## Brackish fish research batch 12 — 28 December 2026

- **Cape Moony** — *Monodactylus falciformis* · Other brackish fish · Freshwater, Brackish, Marine · `monodactylus-falciformis`
- **White Sea Catfish** — *Galeichthys feliceps* · Other brackish fish · Brackish, Marine · `galeichthys-feliceps`
- **Southern Mullet** — *Chelon richardsonii* · Other brackish fish · Freshwater, Brackish, Marine · `chelon-richardsonii`
- **Striped Mullet** — *Liza tricuspidens* · Other brackish fish · Brackish, Marine · `liza-tricuspidens`
- **Evenfin Pursemouth** — *Gerres methueni* · Other brackish fish · Brackish, Marine · `gerres-methueni`
- **Spotted Grunter** — *Pomadasys commersonnii* · Other brackish fish · Brackish, Marine · `pomadasys-commersonnii`
- **Cape Stumpnose** — *Rhabdosargus holubi* · Other brackish fish · Brackish, Marine · `rhabdosargus-holubi`
- **River Bream** — *Acanthopagrus berda* · Other brackish fish · Freshwater, Brackish, Marine · `acanthopagrus-berda`
- **Longspine Glassy** — *Ambassis productus* · Other brackish fish · Freshwater, Brackish · `ambassis-productus`

**Batch 12 controls:** ten new identities screened against the GitHub-only canonical register. Common names are the primary labels; scientific names remain in the individual profiles for identity checking. All ten are connected to the research-profile map and carry twelve research sections plus the ten distinct Feeding fields. All remain research-incomplete; no entry is a completed care profile or stocking approval. River Pipefish is assessed as Endangered and restricted to a few South African estuaries; it is explicitly excluded from collection and routine stocking recommendations. Large adult species (White Sea Catfish, Southern Mullet, Spotted Grunter, Cape Stumpnose and River Bream) are not routine community-aquarium recommendations. Natural habitat and field salinity records are not presented as captive targets. No exact-identity licensed images have been cleared; current South African legal/import/collection status remains unverified.

**Inventory change:** 811 → 821 unique canonical fish rows. Water-type assignments: 735 freshwater, 83 brackish, 52 marine and 54 pending (assignments overlap); photo slots 821; cleared fish image assignments remain 27. Build, deployment and live verification are pending.


## Pleco research batch L395–L406 — 28 December 2026

Ten existing canonical pleco records have received researched profile drafts in `src/data/fish-research-profiles.ts`. The batch follows the next available L-number records; L399 and L400 are not separate entries in the current canonical application register and were not invented.

- **Madeira Panaqolus** — *Panaqolus nix* · `pleco-l395`
- **Tambopata Ancistrus** — *Ancistrus* sp. · `pleco-l396`
- **Tangerine Tiger Panaqolus** — *Panaqolus* sp. · `pleco-l397`
- **Tanke Tiger Pleco** — *Panaqolus tankei* · `pleco-l398`
- **Yellow Zebra Pleco** — *Hypancistrus* sp. · `pleco-l401`
- **Zuata Bulldog Pleco** — *Chaetostoma* sp. L402; the register's *cf. joropo* assignment remains unconfirmed · `pleco-l402`
- **Anapu Panaqolus** — *Panaqolus* sp. · `pleco-l403`
- **Margarita Pleco** — *Hypancistrus margaritatus* · `pleco-l404`
- **Madeira Peckoltia (L405)** — *Peckoltia* sp. · `pleco-l405`
- **Lyretail Cactus Pleco** — *Pseudacanthicus cf. hystrix* · `pleco-l406`

**Identity safeguards:** L397 is not merged with the separate Tangerine Tiger Pleco L387 or Anapu Tiger Pleco L374. L398 is the formally described *Panaqolus tankei*. L401 uses the common catalogue name Yellow Zebra Pleco and remains distinct from L333. L402 retains a conservative genus-level identification because the *cf. joropo* assignment is not established by the L402-specific source. L403 remains separate from L374. L404 is not merged with L136 based on appearance. L405 remains separate from L498. L406 is displayed as Lyretail Cactus Pleco and remains separate from L407, displayed as Lyretail Pleco, which is an *Acanthicus* allocation. L395 retains the *Panaqolus nix* identification with locality-linked trade provenance noted.

**Profile quality:** Each profile has common-name-first identification, the ten distinct Feeding fields, twelve research sections, bottom-only References, a community verdict and reason, unresolved research items, and an explicit statement that current South African legal/import status is unverified. Conflicting size and temperature reports are retained rather than averaged or guessed. L406 is marked **No** for routine community stocking because size references range from over 40 cm to approximately 80–100 cm total length, with specialist-scale housing requirements. No images were marked cleared; no new catalogue rows, water-type assignments, image clearances or inventory counts were changed. The existing L401 record was given the common name Yellow Zebra Pleco, with its former label retained as a searchable alias.

**Status:** **Completed & verified.** GitHub Actions workflow [#1856](https://github.com/spanseg-gif/AA/actions/runs/52234291764) passed regression/catalogue tests, TypeScript check, production build, GitHub Pages publication, live canonical inventory and deployed-commit verification, and Chromium rendering. The live check confirmed 821 canonical fish, 738 freshwater, 83 brackish, 51 marine and 54 water-type-pending records. Deployed main commit: `44625566dd6212598b1e23dcaebfca96c984d976`. No image clearances were granted.

**Research references:** FishBase, ScotCat, Welsfans, L-Welse, Catfish Codex, Seriously Fish, Panaqolus.at, Ancistrus.at, the formal *Panaqolus tankei* and *Hypancistrus margaritatus* descriptions, and the L-number allocation records. Exact source URLs are consolidated at the bottom of each profile.


## Pleco research batch L418–L427 — 28 December 2026

Ten existing canonical pleco listings have species-level research applied directly to their live detail profiles. No catalogue rows, aliases, water-type assignments or image clearances were changed.

- **Huallaga Titan Panaque** — L418 — *Panaque cf. titan*
- **Marabá Hypostomus** — L419 — *Hypostomus* sp.
- **Marabá Cactus Pleco** — L420 — *Pseudacanthicus* sp.
- **Inhuçu Bristlenose** — L421 — *Ancistrus* sp.
- **Xavante Stream Pleco** — L422 — *Hopliancistrus xavante*
- **Portel Bristlenose** — L423 — *Ancistrus* sp.
- **Portel Peckoltia** — L424 — *Ancistomus cf. feldbergae*
- **Maquía Tiger Panaqolus** — L425 — *Panaqolus* sp.
- **Marañón Spotted Panaqolus** — L426 — *Panaqolus* sp.
- **Jatapu Leopard Cactus Pleco** — L427 — *Pseudacanthicus cf. leopardus*

**Identity safeguards:** L418 remains *Panaque cf. titan* because the L-number / described-species match is not fully established. L420 remains provisional because the original juvenile allocation may represent a different adult *Pseudacanthicus*. L422 is connected to the formally described *Hopliancistrus xavante* while retaining its L422 trade identity and locality caveat. L423 remains separate from L421. L424 retains *Ancistomus cf. feldbergae* rather than silently reverting to older generic combinations. L425 and L426 remain distinct; L426 is not merged into *Panaqolus albomaculatus*. L427 remains *Pseudacanthicus cf. leopardus* and is not merged with *P. leopardus* or L114.

All ten profiles use common-name-first identification, the 12-section research structure, ten separate Feeding fields, and one References section at the bottom. Unknown or conflicting care, breeding, legal and captive-sourcing information remains explicitly unresolved. Adult size and community suitability are conservative research assessments, not stocking approvals. No photographs were cleared by this batch.

**Profile application:** implemented in `src/data/fish-research-profiles.ts`. Build, deployment and live profile verification are pending GitHub Actions.


## Pleco research batch L428–L437 — 28 December 2026

Ten existing catalogue identities now have common-name-first research drafts connected in \`src/data/fish-research-profiles.ts\`: Curuá Hypancistrus (L428), Jatapu Hypancistrus (L429), Jatapu Peckoltia (L430), Jatapu Lithoxus (L431), Curuá Lithoxus (L432), Maicuru Lithoxus (L433), Jauaru Lithoxus (L434), Mazaruni-Rio Branco Paralithoxus (L435/LDA66), Maicuru Pseudancistrus (L436), and Curuá Pseudancistrus (L437).

- No new catalogue rows were created; all ten profiles enrich existing IDs.
- Each profile contains the twelve-section research structure and ten separate feeding fields.
- Common names remain the catalogue labels; scientific names and provisional generic placements stay inside individual profiles.
- L430's scientific placement is corrected to *Ancistomus* sp.; the older *Peckoltia* label remains a searchable alias and the familiar common name is retained.
- L432–L434 remain provisionally listed as *Lithoxus* sp. because Welsfans and L-Welse records disagree with *Paralithoxus* placement. The conflict is stated in each profile; no speculative genus merge was made.
- L435 keeps LDA66 as an alias of the same L435 identity; no second record is created.
- L187 remains intentionally ambiguous across three distinct *Chaetostoma* taxa. Repeated copies of the same alias within each record were removed, but the shared L187 code was not used to merge them.
- L200 remains intentionally shared by *Baryancistrus demantoides* and *Hemiancistrus subviridis*. The high-fin record now also carries the explicit L200a alias; the two species remain separate.
- L413 retains L416 as a confirmed alias of *Chaetostoma orientale*; no L416 duplicate record is added.
- No image was assigned or cleared by this research batch. South African legal status remains unverified.

**Inventory checkpoint before this batch:** 529 distinct pleco IDs; 171 matching researched profiles; 358 outstanding.

**After applying these ten drafts:** 529 distinct pleco IDs; 181 matching researched profiles; 348 outstanding. The separate Whiptails profile \`pleco-l053\` is excluded from pleco totals.

**Status:** **Completed & verified.** GitHub Actions workflow [#1868](https://github.com/spanseg-gif/AA/actions/runs/52238650229) passed all 60 regression tests, TypeScript check, production build, GitHub Pages publication, live inventory/deployed-commit verification and Chromium rendering. Deployed main commit: `7a19bf426e0d13d0e525b57693be9fba4e750bc2`.

**Research references:** Welsfans L-number records for L428–L437; Catfish Codex L429; L-Welse records for L430 and L432–L434; DATZ 11/2008 and 12/2009 press reviews; and the LDA66 allocation record. Exact URLs are consolidated in each profile's References section.

## Pleco research batch L438–L443 and L445–L448 — 28 December 2026

Ten existing canonical pleco records have received common-name-first research drafts in `src/data/fish-research-profiles.ts`. LDA68 is consolidated under L448, and L187a plus Villavicencio I are searchable aliases for L445. No water-type assignments or image clearances changed.

- **Rio Branco Pseudancistrus** — L438 — *Pseudancistrus* sp.
- **Jauaperi Pseudancistrus** — L439 — *Pseudancistrus* sp.
- **Jatapu Pseudancistrus** — L440 — *Pseudancistrus* sp.
- **Madeira Hypostomus** — L441 — *Hypostomus* sp.
- **Fuessli's Stream Pleco** — L442 — *Dolichancistrus fuesslii*
- **Meta Dorsale Rubbernose** — L443 — *Chaetostoma* sp. aff. *dorsale*
- **Joropo Rubbernose Pleco** — L445 — *Chaetostoma joropo*
- **Meta Rubbernose Pleco (L446)** — L446 — *Chaetostoma* sp.
- **Meta Rubbernose Pleco (L447)** — L447 — *Chaetostoma* sp.
- **Meta Clown Panaqolus** — L448 — *Panaqolus* sp. aff. *maccus*

**Identity and evidence safeguards:**
- L444 was deliberately excluded because it is already an alias of the existing Blonde Rubbernose Bulldog Pleco (L187b/L444); no duplicate profile was created.
- L439 remains separate from L491 because possible identity is suggested but synonymy is not established.
- L443 retains the *C. dorsale* versus aff. *dorsale* disagreement; the upper Rio Meta locality and specialist records do not support silently asserting a confirmed species.
- L445 is the formally described *Chaetostoma joropo*. L187a and Villavicencio I are searchable aliases of this same species; they are not separate fish.
- L446 and L447 remain separate undescribed locality forms, not merged with L443 or L445.
- L448, LDA67 and LDA68 are one *Panaqolus* locality identity. LDA68 is now a searchable alias of L448; no separate LDA68 candidate remains. Keep L104/L105 separate pending confirmation. The common trade misidentification as *Peckoltia vittata* is not accepted as the scientific identity.
- L438–L440 preserve reported size differences and conservative aquarium footprints. L442's conservation listing and stream habitat are recorded without inventing captive care or breeding facts.

All ten drafts contain the 12-section profile structure and ten distinct Feeding fields. Sources are consolidated in the bottom References section only. Unsupported lifespan, detailed chemistry, fry schedules, South African legal status and other missing data remain unresolved. No photographs were assigned or cleared.

**Inventory effect:** the research-clearance queue had 529 rows before this alias cleanup; the separate `pleco-lda68` candidate row is now consolidated under `pleco-l448`, leaving 528 queue rows. The canonical GitHub-only inventory is now **520 pleco listings**, with **203 researched drafts** and **317 outstanding** after the LDA68/L448 consolidation and subsequent verified batch. Queue-row totals are not the canonical denominator.

**Status:** **Completed & verified.** Profile deployment passed in [workflow #1870](https://github.com/spanseg-gif/AA/actions/runs/52239567898); the register checkpoint passed in [workflow #1871](https://github.com/spanseg-gif/AA/actions/runs/52239585476); and the LDA68/L448 alias merge plus corrected 820-row inventory passed regression tests, TypeScript check, production build, Pages publication, live inventory/alias/deployed-commit verification and Chromium rendering in [workflow #1878](https://github.com/spanseg-gif/AA/actions/runs/52241625187). Deployed main commit: `5585b2a3ed6222a057e9f44f9189d2adb741fbe0`.


## Pleco research batch — next ten existing canonical identities (28 December 2026)

- **Scope:** Added research-draft profiles to ten existing canonical pleco records: Abacaxis Bristlenose (L481), Amapari Rubbernose Pleco (LDA91), Amaya Bristlenose (L524), Lujan's Peckoltia (L127/L207), Demini Angelicus Pleco (L136 group), Apure Tiger Pleco (L278), Aranio Lasiancistrus (LDA49), Araza Bristlenose (L510), Araza Large-mouth Bristlenose (L509), and Argentine Hemiancistrus (L522). No new catalogue rows were created.
- **Naming and alias handling:** Common names remain the catalogue labels. L127/L207 stays one canonical *Peckoltia lujani* listing. L136a/b/c and LDA05/LDA06 are retained as L136-group identity labels; L158 is not automatically merged.
- **Conflicting identity evidence retained:** L509 is listed as *Ancistrus cf. megalostomus* from Rio Araza by Welsfans, while ScotCat states that L509 is now considered *Ancistrus maldonadoi* from the Madre de Dios/Inambari drainages. The profile preserves both claims and does not silently overwrite the catalogue identity. L510 is listed as a Rio Araza *Ancistrus* sp. by Welsfans, while Ancistrus.at assigns L510 to *Ancistrus greeni* and associates L512 with it; these conflicting assignments are not merged. L522's “Argentina” trade label is not treated as proof of a natural collection locality.
- **Evidence limits:** LDA91 and LDA49 have sparse species-level evidence; their unknown water, diet, social and breeding details remain explicitly unresolved. L481, L524, L127, L136 and L278 have reported aquarium data, but conflicting measurement bases and missing life-history details are retained rather than guessed.
- **Profile quality:** All ten drafts include the ten distinct Feeding fields, bottom-only References, community-suitability verdict/reason, unresolved research items and unverified South African legal status. No unsupported sex-specific adult-size differences were added.
- **Images and catalogue scope:** No images were marked cleared. All ten remain on the existing image-verification backlog. No water-type assignments, catalogue row counts or unrelated records were changed.
- **Inventory effect:** The GitHub register remains **821 fish rows** and **521 canonical pleco listings**. Before this batch, the current source audit found **193 canonical pleco records with researched drafts** and **328 outstanding**. This batch adds ten, bringing the total to **203 canonical researched drafts** and **318 outstanding**. Fourteen other canonical pleco entries have pending placeholders rather than researched drafts and are not counted as researched; one additional legacy profile ID is not present in the current canonical register and is excluded from the count.
- **Status:** **Completed & verified.** GitHub Actions deployment workflow [#1872](https://github.com/spanseg-gif/AA/actions/runs/52239886134) passed regression/catalogue tests, TypeScript check, production build, GitHub Pages publication, live homepage/bundle/inventory/deployed-commit verification and Chromium rendering. Deployed main commit: `2a241950ab4f0f2c1f151cbac3cb055358c01caa`.
- **Source links:** Exact source URLs are consolidated in the References section at the bottom of each profile.


### Canonical inventory adjustment — LDA68/L448 consolidation (28 December 2026)

- Confirmed LDA68 as an allocation alias of the existing L448 *Panaqolus* identity; the duplicate candidate row was removed and LDA68 retained as a searchable alias.
- This is an expected, audited reduction of one duplicate freshwater row: **821 → 820 total fish**, **738 → 737 freshwater**, and **521 → 520 canonical pleco listings**.
- Researched drafts remain **203**; outstanding canonical pleco profiles are now **317**. Brackish, marine and water-type-pending counts are unchanged.
- The 528-row research-clearance queue is not the canonical denominator. No image clearances were added.


## Pleco research batch L449–L460 — 28 December 2026

Ten canonical identities now have common-name-first research drafts: Meta Hypostomus (L449), Santarém Hypancistrus (L450), Santarém Peckoltia (L451), Mustang Cactus Pleco (L452), Moa Pleco (L453), Atabapo Debilittera Hypancistrus (L454), Sacramento Rubbernose Pleco (L455/L456/L457), Peru I Tiger Panaqolus (L458), Peru II Tiger Panaqolus (L459) and Tigre Panaqolus (L460).

- L455, L456 and L457 are consolidated into one *Chaetostoma sacramento* identity. The three codes remain searchable aliases; no separate L456 or L457 catalogue rows remain.
- L458 Peru I and L459 Peru II are distinct Rio Itaya forms and remain separate.
- L454 remains a distinct *Hypancistrus cf. debilittera* locality form; keep it separate from L129, L340 and L474 to avoid mixing populations.
- L449's 40 cm adult-size estimate is explicitly uncertain; use the 150 cm footprint conservatively.
- L450 has a documented small captive-breeding event; L451 breeding remains unknown. L452 has a breeding reference but insufficient protocol detail. L453 captive breeding remains unconfirmed. L454 cave breeding is documented. L455 sources conflict about captive success. L459 has a breeding report without accessible clutch/fry details. L458 and L460 breeding remain unknown.
- No images were assigned or cleared. South African legal status remains unverified.

**Inventory change:** L455/L456/L457 were already represented as one canonical row in the clearance register. Removing the two duplicate candidate rows and retaining L456/L457 as search aliases does not change canonical row totals. The canonical inventory remains **820 total fish**, **737 freshwater** and **520 pleco listings**. Before this batch: **203 researched drafts**, **317 outstanding**. After these ten profiles: **213 researched drafts**, **307 outstanding**. Brackish, marine and water-type-pending counts are unchanged. The 528-row clearance queue remains a research-tracking list, not the canonical denominator.

**Status:** **Completed & verified.** Workflow [#1881](https://github.com/spanseg-gif/AA/actions/runs/52243135707) passed regression/catalogue tests, TypeScript check, production build, GitHub Pages publication, live inventory/deployed-commit/alias checks and Chromium rendering. Deployed commit: `2da950feef8d6eaabd00ff92b5d663b2cd369078`.

### Post-deployment verification — pleco batch L438–L443 and L445–L448

**Status: Completed & verified.** GitHub Actions run #1871 completed successfully for commit `1a166c80bf52c740bf07e1e22e2dde6242fc9649`. The workflow passed regression and catalogue-population tests, TypeScript/application build, GitHub Pages publication, live-site/bundle/inventory/deployed-commit checks, and Chromium launch of the published app. The preceding profile-data commit was also covered by successful workflow #1870, including the same build, publish and live verification stages.

- Run #1870: https://github.com/spanseg-gif/AA/actions/runs/52239567898
- Run #1871: https://github.com/spanseg-gif/AA/actions/runs/52239585476
- Live application: https://spanseg-gif.github.io/AA/
- Research batch: 10 profiles (L438–L443, L445–L448); L444 remains the existing alias and was not duplicated.
- Image clearance: none added or claimed.

 
## Pleco research batch — next ten outstanding canonical entries (28 December 2026)

Ten existing pleco listings have been researched and connected to their existing catalogue IDs. No catalogue rows were added, removed or renamed:

- **Adonis pleco** — Acanthicus adonis — acanthicus-adonis
- **Anapu Cactus Pleco** — Pseudacanthicus sp. L375 — pleco-l375
- **Anapu Oligancistrus** — L373, Oligancistrus/Spectracanthicus sp. — pleco-l373
- **Anapu Panaqolus** — Panaqolus sp. L403 — pleco-l403
- **Anapu Tiger Pleco** — Panaqolus sp. L374 — pleco-l374
- **Orange-fin Pleco (L208)** — Ancistomus sp. — pleco-l208
- **Ancistomus Pleco (L210)** — provisional Ancistomus/Ancistrini identity — pleco-l210
- **Manacapuru Bristlenose** — Ancistrus sp. L148 — pleco-l148
- **Rusty-edged Bristlenose** — Ancistrus sp. L149 — pleco-l149
- **Cametá Bristlenose** — Ancistrus sp. L156 — pleco-l156

Each profile contains the structured research fields, ten separate Feeding fields and a single References section at the bottom. Common names lead; scientific/provisional identities remain inside profiles. Missing species-specific evidence is marked unresolved rather than replaced with genus-level assumptions.

Identity cautions:
- L148 is retained as the Ancistrus Manacapuru form; a historical duplicate L148 assignment to a Chaetostoma form was declared invalid.
- L373 is listed as Oligancistrus or Spectracanthicus in different specialist references; genus placement remains unresolved.
- L403 and L374 remain separate Anapu Panaqolus identities. Juveniles may be indistinguishable; adult pattern and provenance matter.
- L208 has a documented captive breeding account. L210 remains a separate L-number identity and must not inherit L208 care or breeding details.
- Adonis Pleco adult-size sources differ markedly (about 61 cm versus 100 cm standard length); the profile flags the discrepancy and advises against ordinary home aquarium keeping.
- L375 is reported to exceed 40 cm and needs a very large footprint.

All ten are researched drafts, not completed care approvals or stocking recommendations. No new photographs or image licences were assigned or cleared. Catalogue count remains 821; this is a profile-only update. Build, deployment and live verification are pending.



## Pleco research batch — next ten existing canonical identities (28 December 2026)

Ten existing pleco research-candidate records now have species-level research applied directly to their existing profile IDs. No new catalogue records were created.

- **Angelicus Pleco** — *Hypancistrus* sp. L004/L005 · `pleco-l004`
- **Aripuanã Royal Panaque** — *Panaque cf. armbrusteri* L488 · `pleco-l488`
- **Atabapo Vampire Pleco** — *Leporacanthicus* sp. L473 · `pleco-l473`
- **Bahian Pareiorhaphis** — *Pareiorhaphis bahianus* LDA17 · `pleco-lda17`
- **Baryancistrus Hadrostomus (L219)** — *Baryancistrus hadrostomus* · searchable L-number aliases: L323 and L324 · `pleco-l219`
- **Nova Marabá Baryancistrus** — *Baryancistrus* sp. L084 · `pleco-l084`
- **Belém Cactus Pleco** — *Pseudacanthicus* sp. LDA85 · `pleco-lda85`
- **Belém Hypostomus** — *Hypostomus* sp. LDA83 · `pleco-lda83`
- **Big White-spot Bulldog Pleco** — *Dolichancistrus setosus* L225 · `pleco-l225`
- **Big White-spot Pleco** — *Baryancistrus* sp. L142/LDA33 · `pleco-l142`

Identity safeguards: L004/L005 are one Tocantins population; L028 and L073 remain separate locality records. L219/L323/L324 are one *Baryancistrus hadrostomus* identity, with L323 and L324 searchable aliases under canonical L219; L319 is the separate *Baryancistrus micropunctatus*. L142/LDA33 remain one trade identity. L488 remains provisional (*Panaque cf. armbrusteri*), while LDA83/LDA85 remain undescribed at species level. Conflicting measurements and missing evidence remain explicit.

All ten profiles use the shared helper, including ten distinct Feeding fields, bottom-only References, a community-suitability verdict/reason, unresolved evidence and unverified South African legal status. No images were cleared and no water-type assignments were changed.

**Inventory before this batch:** 520 canonical pleco listings, 213 researched drafts and 307 outstanding. **Expected after merge:** 223 researched drafts and 297 outstanding, subject to latest-main reconciliation.

**Status:** Implemented on the research branch; tests, type-check, production build, deployment and live verification pending.


## Pleco research audit — ten existing canonical identities (28 December 2026)

Ten existing catalogue identities were reviewed and updated in `src/data/fish-research-profiles.ts`. Nine had no prior detailed profile draft; L039 already had a researched draft and its profile was revised rather than counted as a new researched identity:

- **Gainsboro Pleco** — L012/L013 — *Ancistomus feldbergae*; L013 remains the juvenile-form alias, while L163 is kept separate.
- **Common Pleco** — L021/L023 — *Pterygoplichthys pardalis*.
- **Royal Pleco** — L027 locality group — Tapajós *Panaque armbrusteri* and other locality forms retained as provisional *cf.* identities.
- **Peppermint Pleco** — L031/L176/LDA04 — *Parancistrus nudiventris*; L300/LDA48 assignment conflict retained.
- **Lasiancistrus Pleco** — L033 — undescribed *Lasiancistrus* sp.
- **Medusa Pleco** — L034 — *Ancistrus ranunculus*, Near Threatened in the 2018 assessment.
- **Spilomma Pleco** — L036 — *Ancistomus spilomma* (historical combination *Hemiancistrus spilomma*).
- **Honeycomb Pleco** — L037/L161 — *Hypostomus faveolus*; L037a is not an alias and remains separate.
- **Prince Tiger Pleco** — L038 — undescribed *Peckoltia* sp.
- **Black Guyana Pleco** — L039 — *Guyanancistrus niger*.

**Identity safeguards:** L012/L013 remain one species and L163 remains separate; L021/L023 are one *Pterygoplichthys pardalis* listing; L027 locality forms are not all asserted to be the formally described Tapajós species; the L031 L300/LDA48 conflict is documented rather than silently resolved; L034/L255 remain separate; L036 retains the older *Hemiancistrus* combination as taxonomic history; L037/L161 are one species while L037a is excluded from its aliases.

All ten drafts contain the 12-section research structure, ten distinct Feeding fields, bottom-only References, community verdicts/reasons, unresolved evidence and unverified South African legal status. Large adult sizes and specialist habitat requirements are stated conservatively. L034 and L031 include conservation cautions. No images were assigned or cleared; no new catalogue rows or water-type assignments were created.

**Inventory:** 520 canonical pleco listings. Before this batch: 223 distinct researched profiles and 297 outstanding. After this batch: **232 distinct researched profiles and 288 outstanding** (net change: +9). L039 was already included in the before count and is not counted twice. These counts exclude placeholder-only records and do not treat alias/queue rows as canonical listings.

**Status:** Completed & verified for code build and GitHub Pages publication. Workflow #1879 (`52257907035`) passed build, regression/catalogue tests, publication, live bundle/inventory/deployed-commit verification and Chromium launch. Research-count correction is recorded separately; this does not clear images or establish completion of every unresolved field.


## Freshwater fish research batch 06 — ten existing canonical identities (28 December 2026)

Ten existing Freshwater-assigned catalogue entries now have common-name-first research drafts in `src/data/freshwater-fish-research-batch-06.ts`, integrated through `src/data/fish-research-profiles.ts`. No new fish rows, aliases, water-type assignments or images were added.

- **Giraffe cichlid** — *Nimbochromis venustus* — `nimbochromis-venustus`
- **African banded barb** — *Enteromius fasciolatus* — `enteromius-fasciolatus`
- **Border barb** — *Amatolacypris trevelyani* — `amatolacypris-trevelyani`
- **Cherry barb** — *Puntius titteya* — `puntius-titteya`
- **Slender barb** — *Enteromius unitaeniatus* — `enteromius-unitaeniatus`
- **Tiger barb** — *Puntigrus tetrazona* — `puntigrus-tetrazona`
- **Siamese fighting fish** — *Betta splendens* — `betta-splendens`
- **Rainbow cichlid** — *Herotilapia multispinosa* — `herotilapia-multispinosa`
- **African butterfly cichlid** — *Anomalochromis thomasi* — `anomalochromis-thomasi`
- **Agassiz’s dwarf cichlid** — *Apistogramma agassizii* — `apistogramma-agassizii`

Research safeguards:
- Common names lead the catalogue and profile presentation; scientific names remain inside identification details.
- Each draft includes the 12-section profile structure, ten distinct Feeding fields, community verdict/reason, unresolved evidence and one consolidated References section at the bottom.
- Border barb is treated as a conservation-sensitive, Endangered South African native fish. Routine community-aquarium acquisition is not recommended; current legal and permit requirements remain unverified.
- Slender barb has natural-history evidence but insufficient verified aquarium husbandry data. Its community suitability is left Not assessed rather than guessed.
- Rainbow cichlid references differ between typical captive size and a larger maximum standard-length record; both are retained with their measurement context.
- Agassiz’s dwarf cichlid male/female size difference is shown only because a species-specific specialist reference reports distinct maxima. The very acidic pH reported for some wild breeding populations is not presented as a universal target for commercial stock.
- No photograph, image licence or reuse clearance was assigned or claimed. South African legal status remains unverified where noted.

**Inventory effect:** all ten IDs were confirmed as existing entries in the active `Complete fish inventory` section. This is a profile-only update; canonical fish-row count and water-type assignments are unchanged. Image verification remains outstanding for these entries.

**Status:** **Completed & verified.** GitHub Actions deployment workflow [#1901](https://github.com/spanseg-gif/AA/actions/runs/52259311878) passed all 62 regression tests, TypeScript/application build, GitHub Pages publication, live inventory and exact deployed-commit verification, and Chromium rendering. Deployed commit: `e43a515dedbff3699cd74ed0428eb1b55a500e92`. The workflow confirmed all 820 canonical fish names and IDs, 737 freshwater assignments, 83 brackish assignments, 51 marine assignments and 54 water-type-pending entries. The ten batch IDs are present in the active inventory and profile integration. No images were cleared; image verification and South African legal checks remain outstanding as stated above.



## Brackish fish research intake — Batch 13 (28 December 2026)

**Status: Batch 13 deployment and live verification — Completed & verified.** Workflow [#1919](https://github.com/spanseg-gif/AA/actions/runs/52261545654) passed regression and catalogue-population tests, TypeScript checks, production build, GitHub Pages publication, live inventory/deployed-commit checks and Chromium rendering. Deployed commit: `81681a5ada3f3da2bdb3652e4cdc9b45024950ff`. A later image-allocation update is tracked separately; research completeness, image clearance and South African legal review remain incomplete. Ten new canonical identities were screened against the current 820-row GitHub-only register and added once. Each profile is connected to the shared research-profile map and includes twelve research sections, ten distinct Feeding fields, bottom-only References, explicit unknowns and research-incomplete status.

1. **Greenback Mullet** — *Planiliza subviridis*: schools in shallow coastal water and enters lagoons, estuaries and freshwater to feed; spawning is reported at sea. Maximum about 40 cm SL.
2. **Mangrove Red Snapper** — *Lutjanus argentimaculatus*: juveniles use mangroves, tidal creeks and lower freshwater streams; adults move to marine reefs. Reported maximum sizes differ (about 104–150 cm TL).
3. **Long-whiskered Catfish** — *Mystus gulio*: primarily brackish but also occurs in freshwater; schools of about 10–25 are reported. Maximum about 46 cm TL; hatchery evidence is not a home breeding protocol.
4. **Largescale Four-eyes** — *Anableps anableps*: mainly freshwater with brackish lagoon and mangrove occurrence. Surface-oriented livebearer; specialist care needs a very large, shallow aquarium.
5. **Blackchin Tilapia** — *Sarotherodon melanotheron*: West African mangrove lagoons and estuaries; also recorded in fresh and saline waters. Breeding behaviour varies among subspecies.
6. **Blacktail** — *Diplodus capensis*: southern African endemic; juveniles use estuary mouths, while adults are coastal marine fish. Hermaphroditism and group spawning are documented.
7. **Knysna Seahorse** — *Hippocampus capensis*: Endangered South African estuary endemic; male brood pouch, specialist live-prey feeding and CITES Appendix II safeguards.
8. **Striped Eel Catfish** — *Plotosus lineatus*: brackish/marine coastal catfish; juveniles form dense schools. Dorsal and pectoral spines are highly venomous.
9. **Grey Eel-catfish** — *Plotosus canius*: large estuary/lagoons catfish also recorded in lower freshwater reaches and coastal seas; venomous fin spines.

**Research controls:** water-type tags record natural occurrence and life-stage use, not universal captive salinity targets. Knysna Seahorse is conservation-sensitive; no wild collection or routine stocking is recommended. White Steenbras was temporarily removed in this historical batch after an incorrect reading of the unamended TOPS schedule. The 14 December 2007 amendment had deleted it from national TOPS; it has since been restored to the active inventory and must not be marked as nationally prohibited for home keeping. Provincial and fisheries restrictions remain a separate check. Both Plotosus species have venomous spines and are marked No for routine community aquariums. Large predators are not presented as ordinary home-tank choices. All ten remain research-incomplete. No exact-identity licensed images were cleared; current South African legal/import status remains unverified except where conservation cautions are stated.

**Historical Batch 13 inventory change:** 820 → 829 unique canonical fish rows at that checkpoint after temporarily excluding White Steenbras. This was later corrected: White Steenbras is present in the current canonical inventory. The historical water-type snapshot was 743 freshwater, 93 brackish, 58 marine and 54 pending (assignments overlap); those figures are not current totals. Photo slots were 829 at that checkpoint. No Batch 13 image had been assigned or cleared. Catalogue-wide image sourcing and provisional lookalike review are tracked separately.


## Image-source reconciliation and provisional candidate policy — 28 December 2026

The GitHub-only re-audit compared the 830 canonical fish IDs against `src/data/fish-preview.ts`, fish entries in `src/data/catalogue-research.ts`, and `src/data/research-image-candidates.json`. Non-canonical legacy IDs were excluded from the count.

- **88 unique canonical fish IDs** have a sourced image record across those sources.
- **25** exact-taxon, user-confirmed images are eligible for cleared assignment.
- **20** attributed image records are now classified as provisional visual-review candidates, including exact-taxon observations awaiting comparison. They may display with an explicit review label, not as cleared images.
- **1** existing image is held as permission-required because its recorded reuse statement is not a standard open licence.
- **745** canonical fish still have no sourced image candidate in these audited sources.

The catalogue now supports an explicit lookalike record using `imageMatchType: lookalike`, the exact canonical `imageTargetId`, and complete source, creator and licence metadata. The image is labelled as a lookalike awaiting comparison and authorisation. It is not counted as an exact match or cleared until authorised. This addendum supersedes the previous image totals for the current checkpoint only; earlier batch notes remain historical snapshots.

**Status:** Implemented not yet verified. A successful build, deployment, and live image-load audit are still required.


## Image-source discovery batch 02 — 28 December 2026

- Added five exact-taxon photograph candidates to `src/data/research-image-candidates.json`: Cherry barb, African butterfly cichlid, Agassiz's dwarf cichlid, Blue acara, and Altum angelfish.
- All five are `needs_review` exact matches with creator, source-file page, and licence metadata. They are not marked cleared; visual comparison and final authorisation remain outstanding.
- No suitable source was allocated in this pass for Assimilis barb, Border barb, Eight-band barb, Eight-banded false barb, or Filament barb. Do not substitute an uncertain or watermarked photograph.
- Latest prior publication checkpoint: workflow #1942 succeeded, including regression tests, type-check/build, Pages publication, live bundle/inventory checks, and Chromium app-shell rendering. This new batch is a subsequent source change and requires its own full verification.
- Audit caveat: historical image totals are not being carried forward until the source register is reconciled against canonical IDs only. No legacy/non-canonical source identifiers are being used for allocations or totals.
- Live UI observation from the #1942 Chromium check: the published shell still exposes a `DEVELOPMENT PREVIEW · Work in progress` label and extra Chemistry navigation item. These are separate UI discrepancies and should be corrected in a dedicated UI pass.

**Status:** Image candidates implemented; deployment and rendered-image verification pending.


## Image-source allocation update — 28 December 2026

Three additional exact-taxon photo candidates have been added to the GitHub image registry: **Melon barb** (*Haludaria fasciata*; Irvin calicut, CC BY-SA 4.0), **Tiger barb** (*Puntigrus tetrazona*; source caption uses the former combination *Puntius tetrazona*; André Karwath, CC BY-SA 2.5), and **Rainbow cichlid** (*Herotilapia multispinosa*; Klaus Rudloff, CC BY-SA 4.0). All three are provisional `needs_review` records and are not cleared. The candidate for **Filament barb** (*Dawkinsia filamentosa*) was rejected because the Commons file history identifies the current image as watermarked. The **Betta** photo was already present in the preview source and was not duplicated in the registry.

**Reconciled image checkpoint:** 88 unique canonical fish IDs have sourced image records: 51 cleared, 34 exact-taxon provisional visual-review candidates, 2 lookalikes pending individual comparison and authorisation, and 1 permission-required. 742 of the 830 canonical fish still have no sourced image candidate. These counts track source assignment, not proof of live loading or user authorisation. The latest image allocation and regression-count correction are awaiting CI and live verification.


## GitHub-only image inventory reconciliation — 28 December 2026

A fresh canonical-ID reconciliation was run against the bounded `Complete fish inventory` section and the current `src/data/research-image-candidates.json` registry:

- Active canonical fish inventory: **830 unique IDs** and **830 unique common-name titles**.
- Image-candidate registry: **183 records**; only **52 keys** match an active canonical fish ID. The other **131 unmatched keys** are excluded from current catalogue coverage and must not be counted as allocated fish images.
- Among the 52 canonical matches: **26 marked cleared**, **24 marked needs_review**, and **2 lookalikes pending individual authorisation**.
- **778 canonical fish IDs have no matching image-candidate record** in this registry.
- These are registry-state counts, not proof that image URLs load or that rendered images have passed visual review. The 26 cleared records also retain their existing identity/metadata constraints; no new clearance is implied by this reconciliation.


## Image-source discovery batch 03 — 28 December 2026

Five further exact-taxon photo candidates have been added to the GitHub image registry:

- **Filament barb** — *Dawkinsia filamentosa* · `dawkinsia-filamentosa` · Sajan. S · CC BY 3.0 · Wikimedia Commons. Status: `needs_review`. The source file is only 640 × 283 pixels and its file history records a watermark-removal edit; inspect quality and identity before authorisation.
- **Siamese fighting fish (Betta)** — *Betta splendens* · `betta-splendens` · Funfood · CC0 1.0 selected (the uploader also offers CC BY-SA 3.0) · Wikimedia Commons. Status: `needs_review`. Visual comparison and final authorisation remain pending.
- **Dewindti cichlid** — *Aulonocranus dewindti* · `aulonocranus-dewindti` · Stephan Koblm · CC BY 3.0 · Wikimedia Commons. Status: `needs_review`; 640 × 480 photograph.
- **Neon blue cichlid** — *Paracyprichromis nigripinnis* · `paracyprichromis-nigripinnis` · Klaus Rudloff · CC BY-SA 4.0 · Wikimedia Commons. Status: `needs_review`; the Commons file page records VRT confirmation of the licence.
- **Chisel-tooth cichlid** — *Cincelichthys bocourti* · `cincelichthys-bocourti` · NasserHalaweh · CC BY-SA 4.0 · Wikimedia Commons. Status: `needs_review`; the file uses the established synonym *Cichlasoma bocourti*, cross-checked against the accepted taxon.

No image was allocated for **Assimilis barb**, **Border barb**, **Eight-band barb**, or **Eight-banded false barb** in this pass. The available Assimilis crop has unknown original authorship; the Border barb FishBase image retains photographer copyright; and the available Eight-banded false barb FishBase images are CC BY-NC 4.0, which is not a safe general-purpose choice for a project with possible future commercial use. The Borneo Convict barb retail image did not expose a verifiable reuse licence. These sources remain research references only, not app image assets.

**Status:** two provisional exact-taxon candidates added; neither is cleared. No image-render verification is claimed. The next deploy must pass build, catalogue regression, Pages publication, live commit/bundle checks and image URL/render checks before the changes are marked deployed and verified.


## GitHub-only image inventory reconciliation — 28 December 2026 (refresh)

Reconciled the active `Complete fish inventory` section against the current image-candidate registry after discovery batch 04:

- Active canonical fish inventory: **830 unique IDs**.
- Image-candidate registry: **186 records**; **55 keys** match active canonical fish IDs. The remaining **131 unmatched keys** are excluded from current catalogue coverage.
- Canonical matches: **26 marked cleared**, **27 marked needs_review**, and **2 lookalikes pending individual authorisation**.
- **775 canonical fish IDs** have no matching image-candidate record.
- These are registry metadata counts only. They do not prove every URL loads, that every image has been visually verified in the app, or that pending candidates are authorised for final display.


## Image-source discovery batch 04 — 28 December 2026

Three additional photo candidates have been added to the GitHub image registry:

- **Dwarf angelfish (Leopold's angelfish)** — *Pterophyllum leopoldi* · `pterophyllum-leopoldi` · Andrew Bogott (current revision colour-adjusted by Togabi) · CC BY-SA 4.0 · Wikimedia Commons · 2,572 × 2,204 px. Status: `needs_review`.
- **Gibberosa cichlid** — *Cyphotilapia gibberosa* · `cyphotilapia-gibberosa` · George Berninger (current revision colour-adjusted by Togabi) · CC BY-SA 4.0 · Wikimedia Commons · 1,991 × 1,363 px. Status: `needs_review`.
- **Grant's peacock** — *Aulonocara stuartgranti* · `aulonocara-stuartgranti` · Riftreef · CC BY 2.5 selected · Wikimedia Commons. Status: `needs_review`. Important filename mismatch: the source filename says `Aulonocara jacobfreigi.jpg`, but its Commons description identifies the subject as *A. stuartgranti* (Riftreef). Verify the photographed phenotype/variant before authorisation.

All three are provisional exact-taxon candidates, not cleared photographs. No image-render verification or final user authorisation is claimed.


## Image-source discovery batch 05 — 28 December 2026

Three additional exact-taxon photo candidates were identified and added to the GitHub image registry:

- **Copadichromis borleyi** — *Copadichromis borleyi* · `copadichromis-borleyi` · NasserHalaweh · CC BY-SA 4.0 · Wikimedia Commons. Provisional exact-taxon candidate.
- **Frontosa** — *Cyphotilapia frontosa* · `cyphotilapia-frontosa` · Hectonichus · CC BY-SA 3.0 selected (GFDL also offered) · Wikimedia Commons. Provisional exact-taxon candidate.
- **Green chromide** — *Etroplus suratensis* · `etroplus-suratensis` · Peter Corbett · CC BY 2.0 · Wikimedia Commons; Flickr source licence reviewed on Commons. Provisional exact-taxon candidate.

All three remain `needs_review`. The file pages identify the relevant taxa and provide reuse licences, but visual specimen comparison, rendered-image checks and final authorisation remain outstanding. No image is marked cleared.

## GitHub-only image inventory reconciliation — 28 December 2026 (batch 05)

- Active canonical fish inventory: **830 unique IDs**.
- Image-candidate registry: **189 records**; **58 keys** match active canonical fish IDs. The remaining **131 unmatched keys** are excluded from current catalogue coverage.
- Canonical matches: **26 marked cleared**, **30 marked needs_review**, and **2 lookalikes pending individual authorisation**.
- **772 canonical fish IDs** have no matching image-candidate record.
- These are registry metadata counts only; they do not establish that each image URL loads, that each image is visually verified in the app, or that pending candidates are authorised for final display.


## Freshwater photo batch 02 — 28 December 2026

Twelve additional provisional exact-taxon candidates were added from Wikimedia Commons to fish that were absent from the previously audited image sources:

- **Panda Cory** — *Hoplisoma panda* · `hoplisoma-panda` · Chronotopian · CC BY-SA 3.0.
- **Peppered Cory** — *Hoplisoma paleatum* · `hoplisoma-paleatum` · Gourami Watcher · CC BY-SA 3.0. Darker, lower-contrast aquarium photograph; provisional.
- **Tail-spot Pygmy Cory** — *Gastrodermus hastatus* · `gastrodermus-hastatus` · AquariaNR · CC BY-SA 3.0 Germany.
- **Similis Cory** — *Hoplisoma simile* · `hoplisoma-simile` · Sergen Tuncer · CC BY 3.0. Low-resolution candidate; provisional.
- **Julii Cory** — *Hoplisoma julii* · `hoplisoma-julii` · NasserHalaweh · CC BY-SA 4.0.
- **Emerald Cory** — *Brochis splendens* · `brochis-splendens` · NonstickRon · CC BY-SA 2.0.
- **Skunk Cory** — *Brochis arcuata* · `brochis-arcuata` · Pia Helminen · CC BY-SA 3.0 selected from the licences offered.
- **Bearded cory** — *Scleromystax barbatus* · `scleromystax-barbatus` · Birger A (extracted crop; uploaded by -serwacy01-) · CC BY-SA 3.0. Transparent cutout with uneven edges; provisional. Water-type assignment remains pending.
- **Bandit Cory** — *Hoplisoma metae* · `hoplisoma-metae` · Gonzalo Valenzuela · CC BY-SA 2.0.
- **Longnose Corydoras** — *Corydoras acutus* · `corydoras-acutus` · Frank M. Greco · CC BY 3.0. Lower-resolution candidate.
- **Agassiz's Corydoras** — *Brochis agassizii* · `brochis-agassizii` · NasserHalaweh · CC BY-SA 4.0.
- **Elegant Corydoras** — *Gastrodermus elegans* · `gastrodermus-elegans` · Kennyannydenny · CC BY-SA 3.0.

All twelve direct image URLs were opened and visually inspected. Several source captions use older *Corydoras* combinations; those are mapped to the current canonical scientific names above, without changing the catalogue's common-name display. All twelve remain `needs_review`; no candidate is promoted to `cleared` or represented as user-confirmed. Source file URLs, creator credits, licence and caveats are stored in the candidate registry.


## Freshwater photo batch 03 — 28 December 2026

Six provisional exact-taxon candidates and one explicitly uncertain lookalike were added from Wikimedia Commons:

- **Sveni eartheater** — *Geophagus sveni* · `geophagus-sveni` · Klaus Rudloff · CC BY-SA 4.0 · 1,600 × 1,002 px.
- **Nicaraguan cichlid** — *Hypsophrys nicaraguensis* · `hypsophrys-nicaraguensis` · Tomolyka · CC BY-SA 3.0 (GFDL 1.2-or-later also offered). Original 275 × 160 px; retained provisionally with the low-resolution caveat.
- **Panduro dwarf cichlid** — *Apistogramma panduro* · `apistogramma-panduro-trade-pandurini` · Cisamarc · CC BY-SA 3.0 · 2,091 × 1,569 px.
- **Threadfin acara** — *Acarichthys heckelii* · `geophagus-heckelii` · Cedricguppy - Loury Cédric · CC BY-SA 4.0 · 770 × 501 px.
- **Viejita dwarf cichlid** — *Apistogramma viejita* · `apistogramma-viejita` · lienyuan lee · CC BY 3.0 · 2,423 × 1,725 px.
- **Owroewefi acara** — *Guianacara owroewefi* · `guianacara-owroewefi` · Julien Renoult · CC BY 4.0 · 2,048 × 1,536 px.
- **Red terror cichlid** — *Mesoheros festae* · `mesoheros-festae` · Tylwyth Eldar · CC BY-SA 4.0. **Lookalike pending comparison and authorisation**, not exact: Commons caption itself marks the identification with a question mark; preserve the lookalike warning.

The six exact candidates remain `needs_review`. The Red terror image is `lookalike_pending_authorisation` with `imageMatchType: lookalike` and its canonical target ID. It must not be treated as an exact photograph or as cleared.


## Current reconciliation checkpoint — 28 December 2026 (post-deployment #2133)

Rechecked the active bounded inventory and image-bearing GitHub sources on current `main`, commit `bad3dfeb125d276da828a363dd3a487afeb4c6ba`.

- Active canonical fish inventory: **828 unique IDs**.
- Dedicated image registry: **266 keys total; 135 canonical fish matches**.
- Canonical registry status: **26 cleared, 106 needs_review, 2 lookalike_authorised, 1 lookalike_pending_authorisation**.
- Fish-preview image records: **7**; catalogue-research image records: **39**.
- Cross-source overlaps: registry/preview **2**; registry/catalogue-research **9**; preview/catalogue-research **0**.
- Unique canonical fish IDs with at least one image URL/source record: **170/828**.
- Canonical fish IDs still without an image URL/source record: **658**.

Agassiz's dwarf cichlid (`apistogramma-agassizii`) already had an attributed exact-taxon candidate in the image registry. Its app-level empty-image override was corrected and deployed in run #2139; the candidate remains `needs_review` and does not change source coverage.

Deployment run **#2133** (`52373567605`) passed the build, regression, Pages publication, live deployed-commit checks and Chromium launch. This is deployment verification, not full image-by-image visual clearance.


## Correction — Agassiz's dwarf cichlid photo wiring

The dedicated registry already contained an exact-taxon provisional image candidate for Agassiz's dwarf cichlid (`apistogramma-agassizii`): Cisamarc's Wikimedia Commons photograph, CC BY-SA 3.0, original 3,483 × 2,613 px. The candidate remains `needs_review`.

The missing app image was caused by the custom entry in `src/App.tsx` hard-coding empty image fields and `no_match_found`, overriding the existing registry candidate. The app entry now reads its image URL, source, creator, licence, status and review notes from the registry. A regression test was added. Deployment run **#2139** (`52375804002`) passed build, regression, Pages publication and published-app verification for this app correction. Image coverage totals remain **170/828** because this candidate was already counted in the registry.

## Photo-upload purpose and image-quality scope — 28 December 2026

The photo-upload feature is currently for **updating photographs on existing fish records only**. It is not being used to create catalogue fish or add new stock. The administrator can upload a replacement image for an existing fish, add an image where an existing fish has none, or replace a photograph that is blurry, unclear, too dark, poorly framed, too small to identify, outdated, unsuitable, or shows the wrong fish. The fish's canonical record, research and inventory count remain unchanged. New fish creation is a separate future capability and is outside the current photo-upload task.

Current reconciled baseline: **828 existing canonical fish records**; **170/828** have an image URL/source record across the three audited GitHub image sources; **658/828** have no image URL/source record in those sources. The 170 source-bearing records have not all passed a catalogue-wide clarity, framing, subject-accuracy, URL-reachability and live-render audit. Missing-image work and poor-image replacement work must both remain in scope. Image assignments and replacements never increment the fish count.

The Agassiz's dwarf cichlid candidate was already present in the registry as an attributed `needs_review` image; the app override was corrected and deployment **#2139** (`52375804002`) passed build, regression, Pages publication and published-app verification for commit `bf501113a2f4fff5966fa1c7da8df4db260f4158`. The image remains provisional pending review. No source-coverage or fish-inventory count changes result from this wiring fix.

**Status:** source counts reconciled; Agassiz app wiring deployed and smoke-verified; catalogue-wide photo quality and rendered-image audit still outstanding.

## Photo-upload implementation and access-control audit — 28 December 2026

The photo-upload tool is an image-only workflow attached to an existing fish detail record. It stores the override against that fish's existing canonical ID and does not create a fish record. It is intended for replacing unclear, blurry, dark, poorly framed, unsuitable or incorrect photographs, and for assigning an image to an existing fish with no usable image. Photo changes do not change the 828-fish inventory.

Read-only checks of the connected Supabase project confirmed that the `catalogue_image_overrides` table has RLS enabled; public SELECT is allowed for shared catalogue display; and INSERT, UPDATE and DELETE are restricted by database policies to the AA administrator JWT email. The public `aa-catalogue-images` bucket also has administrator-only INSERT, UPDATE and DELETE policies. The upload UI independently hides the panel from non-admin users. No policy or data changes were made.

The override table currently contains **0 rows** (0 pending, 0 synced, 0 failed; 0 AI-generated and 0 photograph uploads). No uploaded photo replacements have been recorded yet.

**Sync caveat:** the component writes the image to Supabase Storage and the override table with `sync_status: pending`; its UI says GitHub canonical sync is a separate step. There is no database trigger on the override table, and the separate GitHub-sync mechanism has not yet been verified. A saved photo may therefore appear in the live app from Supabase before its canonical image record is confirmed in GitHub. Treat GitHub reconciliation as incomplete until the upload's sync status and corresponding GitHub record are checked.

## Automatic photo-to-GitHub deployment pipeline — 28 December 2026

The former manual Supabase-only hand-off has been replaced with an automated GitHub Actions processing path. The workflow checks the administrator photo-upload queue every five minutes and can also be manually dispatched. The upload interfaces now poll for completion and report success only after deployment and live verification.

Processing sequence:
1. Read pending image overrides from the public-read-only catalogue image override table.
2. Validate that each fish ID is already in the bounded canonical inventory; photo processing cannot create fish records.
3. Retrieve the image from the AA public image bucket, verify supported image-file signatures and size, and retain creator/photographer credit, rights/licence, image type, match type and notes.
4. Commit the image under `public/images/catalogue/user-uploads/` and update the GitHub image candidate registry.
5. Trigger the GitHub Pages deployment and wait for that exact commit's deployment workflow to pass.
6. Retrieve the live published image and compare its SHA-256 hash byte-for-byte with the uploaded file.
7. Only after the Pages deployment and byte comparison succeed, use the secured Supabase callback to update the override to `synced`, store its GitHub commit/path and change its public URL to the GitHub Pages image. Failed validation/deployment is recorded as `failed`; the upload is retained for recovery rather than falsely marked complete.

The callback is the active Supabase Edge Function `aa-photo-sync-status`. It verifies the GitHub Actions OIDC signature and restricts accepted tokens to the `spanseg-gif/AA` main-branch photo-sync workflow before using the server-side Supabase service role to update the matching pending row. No GitHub personal access token or service-role key is exposed in the browser.

### Verification and current queue

- Supabase Edge Function `aa-photo-sync-status`: deployed and active (version 1).
- Photo-sync workflow run **#3** (`52379593214`): completed successfully after the GitHub token-expression correction; it reported **no pending photo uploads**.
- Latest GitHub Pages deployment run **#2147** (`52379698860`) for commit `c25af260a8f9fc68b215f78fa8e0a3575ac165bc`: build, regression tests, type-check, Pages publish, live site/bundle/deployed-commit check and Chromium launch all passed.
- Current override table: **0 total, 0 pending, 0 synced, 0 failed**.

The no-pending workflow path and current app deployment are verified. There are no uploaded images in the queue to process today, so the complete image-upload-to-GitHub-to-live-image callback has not yet been exercised with a real uploaded photo. The first real upload will be the end-to-end acceptance test. Fish inventory remains **828**; photo processing does not add fish records.


## Brackish profile completion and duplicate reconciliation — Batch 15 — 29 December 2026

**Status: Completed & verified.** GitHub Actions workflow [#52482495579](https://github.com/spanseg-gif/AA/actions/runs/52482495579) passed regression tests, TypeScript/production build, GitHub Pages publication, live-site/bundle/deployed-commit checks and Chromium app-shell verification for deployed commit `47d2d4d3e7a98631ea1deb14f4517b8353e17f12`.

- Reviewed 15 existing catalogue entries; no new fish identities were added.
- Added 14 research-incomplete profile records: Filament barb (*Dawkinsia filamentosa*), unidentified Bumblebee goby (*Brachygobius* sp.), Snakehead gudgeon (*Giuris margaritaceus*), Clown killifish (*Epiplatys annulatus*), Common carp (*Cyprinus carpio*), River pipefish (*Syngnathus watermeyeri*), Cape moony (*Monodactylus falciformis*), White sea catfish (*Galeichthys feliceps*), Southern mullet (*Chelon richardsonii*), Striped mullet (*Liza tricuspidens*), Evenfin pursemouth (*Gerres methueni*), Spotted grunter (*Pomadasys commersonnii*), Cape stumpnose (*Rhabdosargus holubi*) and River bream (*Acanthopagrus berda*).
- The unidentified *Brachygobius* entry remains genus-level and **Not assessed** for compatibility; no species-specific water, diet or breeding advice is inferred.
- Taxonomy audit found *Ambassis productus* is a junior synonym of *Ambassis ambassis*. Removed the duplicate canonical row `ambassis-productus`; preserved “Longspine Glassy” and “Ambassis productus” as searchable aliases on the single Commerson’s Glassy record `ambassis-ambassis`.
- Corrected the Snakehead gudgeon spelling to *Giuris margaritaceus* while retaining the former spelling as a search alias.
- Removed freshwater primary placement from Cape moony, Southern mullet and River bream. Their adult ecology is coastal/marine with estuarine life-stage use; freshwater tolerance or occasional records are not enough to make them freshwater-primary aquarium listings.
- **Historical Batch 16 checkpoint:** 836 unique fish rows, 796 freshwater, 105 brackish and 62 marine assignments (963 overlapping memberships); zero water-type-pending records. This is an earlier snapshot, not the current catalogue total. No records were added by this batch.
- **Images:** no image files were uploaded or assigned. No exact-identity image with verified reuse permission was cleared; image counts remain unchanged.
- **Remaining research:** South African legal/trade checks and species-specific captive-care unknowns remain open. The automated live check verified the app shell, bundle/deployed commit and selected existing detail pages, but did not individually open all 14 Batch 15 fish detail pages. No image assets were cleared or assigned.


## South African legal audit — first national freshwater-fish screening batch (30 December 2026)

### Scope and method
The current canonical inventory section now contains 886 fish rows, with 886 unique IDs and 886 unique common-name titles. The 30 Marine Batch 01 and 02 additions are included as research-incomplete marine fish profiles; 29 are Marine-only and Copperband butterflyfish is Brackish + Marine. The 836 figure elsewhere in this historical register is an earlier Batch 16 checkpoint; 855 was an intermediate legal-screening snapshot before White Steenbras was restored. Neither is the current catalogue total.

The current 886-row inventory was compared against List 7 (National List of Invasive Fresh-water Fish Species) in Government Gazette 43726, Notice 1003 of 18 September 2020. The Gazette states that the lists took effect 30 days after publication and replaced the 2016 lists. The category matrix distinguishes possession from import, breeding, movement, sale/acquisition and release.

### Exact catalogue match
- **Eurasian carp / Common Carp — *Cyprinus carpio* — `cyprinus-carpio`:** appears in List 7. This is not a blanket national ban on keeping one at home. The entry sets area/catchment-based controls on release and transfer, and a specific exemption for ornamental koi from restricted activities except release. Retain the catalogue record with a plain-language warning: do not release it; do not move or transfer it between catchments; check provincial rules before buying, selling or moving live fish. Do not describe all common carp forms as freely tradable or universally legal.

### Potential name-only hits rejected as false matches
Three records contain historical supplier labels beginning with “Cichlasoma”: *Cincelichthys bocourti*, *Hypsophrys nicaraguensis* and *Mesoheros festae*. These are not matches to the Gazette's *Cichla* (peacock cichlid/bass) genus. Do not remove them on that mistaken text match.

### Result of this batch
No exact List 7 freshwater-fish match was found that establishes a nationwide ordinary-home-possession ban and therefore requires removal under the user's rule. This is only the List 7 freshwater-fish screen. It does not clear the 886 fish against national TOPS, CITES, provincial laws, municipal by-laws, marine lists, or other organism schedules. Continue the remaining screens before marking any species fully cleared.

Source: Government Gazette 43726 (18 September 2020), Notice 1 category/activity matrix and Notice 3 List 7, especially pages 33–35 and 67–70: https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf


## South African legal audit — national freshwater TOPS fish screen (30 December 2026)

The 856 rows in the current inventory section were checked by scientific-name text against the fish taxa visible in the operative 2007 national TOPS schedule and its 14 December 2007 amendment. No exact scientific-name match was found in those 856 rows. White Steenbras was checked again after reinstatement and is not listed in the amended national schedule.

This is a name-level first pass, not a synonym-complete clearance. The 2007 TOPS schedule includes protected freshwater and marine fish, and the 2017 marine TOPS schedule includes *Epinephelus lanceolatus* (Brindle Bass) and all species in family Syngnathidae (seahorses and pipefish), among others. Exact-name or family-level matches must remain excluded from ordinary private aquarium use where the operative schedule prohibits possession; the already documented pipefish/seahorse exclusions remain applicable. Do not infer that a species is legal merely because it is absent from the 2007 freshwater fish rows: marine TOPS, CITES, provincial rules and the Marine Living Resources Act aquarium-fish prohibitions are separate checks. The 30 Marine Batch 01 and 02 marine fish were screened separately against the 2017 marine TOPS schedule below.

A specific correction is required when maintaining the TOPS crosswalk: the 14 December 2007 amendment deleted *Lithognathus lithognathus* (White Steenbras) from the national TOPS protected list. It must not be described as a current national TOPS species on the basis of the unamended February 2007 Gazette. Other fisheries restrictions may still apply to catching, landing, sale or transport, but those must not be misrepresented as a home-aquarium possession ban.

Sources:
- Operative 2007 TOPS schedule and amendment: https://www.gov.za/sites/default/files/gcis_document/201409/29657a.pdf and https://www.gov.za/sites/default/files/gcis_document/201409/305681187.pdf
- 2017 marine TOPS schedule, including *Epinephelus lanceolatus* and Syngnathidae: https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf
- Marine Living Resources Act aquarium fish prohibited list, Government Gazette 27453 (6 April 2005): https://www.gov.za/sites/default/files/gcis_document/201409/27453.pdf

This screen does not constitute full national or provincial legal clearance of the 856 fish rows.


## White Steenbras legal correction and current inventory confirmation — 30 December 2026

The previous legal-exclusion list incorrectly marked **White Steenbras** (*Lithognathus lithognathus*) as prohibited for ordinary home keeping. The 14 December 2007 amendment deleted this species from the national TOPS schedule. It is therefore retained in the active catalogue; do not remove it on the basis of the superseded February 2007 schedule. Separate provincial and fisheries rules for catching, landing, buying, selling or transport still require their own checks and must not be confused with a national home-possession ban.

The current canonical fish inventory section contains **886 entries, 886 unique IDs and 886 unique common-name titles**. White Steenbras is one of those entries under `lithognathus-lithognathus`. The application validates this count directly from the canonical inventory section. This current count supersedes older 836, 851, 855 and 871 checkpoint totals elsewhere in this historical register.


## 2017 Marine TOPS crosswalk — current marine-tagged fish — 30 December 2026

- Compared every marine-tagged fish row in the current 886-fish inventory (103 marine-tagged records) against the marine species list published under NEMBA in Government Gazette 40875, Government Notice 476, 30 May 2017.
- Exact scientific-name searches across all 103 marine-tagged fish returned no matches in the 2017 Marine TOPS schedule.
- The schedule includes listed marine species such as *Latimeria chalumnae*, species in family Pristidae, *Haploblepharus kistnasamyi*, *Epinephelus lanceolatus*, *Rhynchobatus djiddensis*, *Rhincodon typus* and *Cetorhinus maximus*. None matched the current 103 marine-tagged inventory.
- Separate research-only / held candidates already recorded in the legal register, including Brindle Bass (*Epinephelus lanceolatus*) and pipefish/seahorse taxa, remain excluded or on legal hold; they are not counted as active marine-tagged inventory matches.
- This is an exact-name screen of the 103 active marine-tagged inventory rows. It is not a complete synonym or historical-name crosswalk, and it does not clear import/export, CITES, MLRA marine-aquarium permits, provincial rules or municipal rules.

Source: Government Gazette 40875, GoN 476, 30 May 2017, “Lists of marine species that are threatened or protected, restricted activities that are prohibited and exemption from restriction”: https://elearning.environment.gov.za/wp-content/uploads/2024/03/NEMBA-MARINE-TOPS-LISTS-GN-476.pdf


## Northern Cape Schedule 1 specially protected fish — 30 December 2026

A cross-check of the current 886-fish inventory against Northern Cape Nature Conservation Act 9 of 2009 Schedule 1 found three active inventory matches:
- *Galaxias zebratus* — Cape galaxias
- *Sandelia bainsii* — Eastern Province rocky
- *Sandelia capensis* — Cape kurper

Section 32 requires a permit to keep, possess, import, export, transport, breed or trade in these specially protected fish. Section 43(1) also requires a permit to possess live fish or spawn unless listed in Schedule 6; none of the three is a Schedule 6 exemption. The national 2007 TOPS screen remains a separate check; this is a Northern Cape provincial listing.

The three species-specific profile/research legal notes have been updated to state **Northern Cape — PERMIT NEEDED** under Schedule 1 / section 32.


## Freshwater South American ram cichlids — 31 December 2026

- Added a researched-draft profile for **Ram cichlid / German blue ram** (*Mikrogeophagus ramirezi*), including the distinction between wild fish and captive colour strains.
- Added a separate researched-draft profile for **Bolivian ram** (*Mikrogeophagus altispinosus*). Do not merge its broader care range with *M. ramirezi*.
- Both remain Fresh Water → Cichlids → South American Cichlids. No colour strain is a separate species record.
- South African legal status remains blank pending provincial verification. Image review remains outstanding.


## Additional pleco common-name and identification cleanup — 1 January 2027

The following names replace labels that were only an L-number plus a genus. Where a specialist source supplies a common name or a direct translation of a German trade synonym, that name is used. Where no established English common name is published, the catalogue uses a descriptive locality-based working name. These locality-based labels are not presented as standardised trade names.

- **Direct specialist-name translations:** L060 Filament Pleco; L033 White-spotted Delta-tail Catfish; L080 Tiger Dwarf Pleco; L130 Itaituba Pleco; L132 Cupari Pleco; L208 Orange-fin False Shield Pleco; L210 Rondônia False Shield Pleco; L332 White-rimmed Broadhead Pleco.
- **Locality-based working names:** L054/L055/L057 (Rio Araguari), L061 (Rio Pantanari), L078 (Rio Parnaíba), L084 (Nova Marabá/Rio Tocantins), L105 (Orinoco), L117–L119 (Guyana), L139 (Tapajós region near Itaituba), L143 (Altamira/Rio Xingu), L170 (Rio Abacaxis), L175 (Rio Xingu), L179 (Rio Tocantins), L192 (Guárico), L205 (Ucayali), L296/L298/L297 (Rio Aripuanã), L331 (Magdalena), L337 (Rio Lajeado), L341 (Tarapoto), L356 (Ilha Marajó).
- **Taxonomic corrections:** L105, L296 and L341 are placed in *Panaqolus*, not *Panaque*; L139 is labelled *Cochliodon* sp.; L143 is *Pseudancistrus* sp., not *Lasiancistrus*; L175 is *Oligancistrus* sp., not *Spectracanthicus*.
- L358 is Jamanxim Peckoltia, a locality-based working name from the Rio Jamanxim. No established English trade name was found.

References include L-Welse, Welsfans, Welse.net, ScotCat and Aquarist Atlas. See `research/catalogue/references/pleco-l-number-reference.md` for the source links and the limits of each working name.
- **L052/L168:** the current 2018 redescription and 2026 Seriously Fish revision place both locality forms within *Dekeyseria picta*. They now use Atabapo Butterfly Pleco and Rio Negro Butterfly Pleco respectively. The two rows remain locality-specific for now; the species-level relationship is no longer described as unresolved.
- **L197/L269:** both have the specialist trade name Pineapple Pleco, but remain separate catalogue records because L197's identity is still provisional Ancistrini sp. and its relationship to *Spectracanthicus immaculatus* L269 is not settled.
- **L154:** use Orinoco Sailfin Pleco for *Pterygoplichthys multiradiatus*.


## Aquarium catalogue exclusions — 1 January 2027

- **Bahian Pareiorhaphis (LDA17), *Pareiorhaphis bahianus*** — removed from the active aquarium inventory. The available evidence does not establish aquarium-hobby husbandry or a recognised ornamental aquarium population; retain only as a research exclusion, not as a stocked aquarium species.
- **Garbei Stream Pleco (LDA90), *Pareiorhaphis garbei*** — removed from the active aquarium inventory. The reviewed specialist aquarium reference explicitly describes it as unsuitable for hobbyist keeping, with no established captive husbandry record.
- These removals are not based on adult size. Large plecos and specialist stream plecos remain eligible where aquarium husbandry is documented or realistically supportable.
- **Adonis Pleco (*Acanthicus adonis*)** — removed from the active aquarium inventory. Specialist sources describe an adult footprint around 600 × 200 cm and approximately 24,000 L; the fish is not realistically supportable in a private home aquarium. Keep its existing research record as excluded evidence only; do not publish it as an active fish.


## Central American cichlid hybrids (trade forms)
- **Flowerhorn Cichlid** — hybrid trade form; no accepted binomial · Cichlids · Freshwater · `flowerhorn-hybrid`
- **Blood Parrot Cichlid** — hybrid trade form; no accepted binomial · Cichlids · Freshwater · `blood-parrot-hybrid`
- **Blood Dragon Cichlid** — hybrid trade form; no accepted binomial · Cichlids · Freshwater · `blood-dragon-hybrid`
- **Macaw Cichlid** — hybrid trade form; no accepted binomial · Cichlids · Freshwater · `macaw-hybrid`


## Tropical Fish & Aquariums — Gourami additions — 2 January 2027

Two exact-species entries missing from the canonical fish inventory were verified against individual TFA care guides, Seriously Fish and FishBase, then added as separate freshwater profiles:

- **Paradise Fish** — *Macropodus opercularis* · Gouramis · Freshwater · `macropodus-opercularis`
- **Snakeskin Gourami** — *Trichopodus pectoralis* · Gouramis · Freshwater · `trichopodus-pectoralis`

Important source differences are retained in the profiles: Paradise Fish temperature ranges differ substantially between Seriously Fish (10–22°C), TFA (18–26°C) and FishBase (16–26°C); Snakeskin Gourami adult size differs by source and measurement basis (standard length versus total length), and breeding timelines are not identical. TFA's genus-level Parosphromenus entry was not turned into a generic species record because AA already lists named Parosphromenus species separately. Both new profiles remain marked research-incomplete where independent lifespan, disease or life-stage evidence is limited. South African import and home-keeping status remains unverified.


**2026 Iriancistrus taxonomic update:** L200 high-fin/L200a is *Iriancistrus demantoides*; the low-fin L200 form is *Iriancistrus subviridis*; L106 is *Iriancistrus guahiborum*; and L239 is *Iriancistrus beggini*. The L200a/L200b split is retained as AA's internal search distinction: external specialist sources generally use L200 for the low-fin *I. subviridis* and L200a for high-fin *I. demantoides*; L200b is not consistently documented as a standard DATZ code. Do not display L200b as a confirmed universal trade allocation. Source: https://www.ni.bio.br/1982-0224-2026-0004/.
