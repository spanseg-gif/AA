# Pleco L-number reference — internal research

**Primary user-supplied reference:** https://www.planetcatfish.com/arn/numbers.php?mode=l  
**Reference purpose:** Identify and cross-check Loricariidae sold or discussed under L-numbers. This is an internal research source, not a public app page or a complete species dossier.

## How Aquarium Adventures must store L-numbers

- Keep the L-number as a searchable trade/identification code, separate from the accepted scientific name and common name.
- Preserve the supplier's exact label and the source/locality information where available.
- Some L-numbers are alternative identifiers for the same species or form; never create duplicate canonical species records solely because multiple L-numbers exist.
- Some numbers have historically been reused or confused. Verify each code against PlanetCatfish and taxonomic sources before mapping it to a species.
- Keep LDA numbers in a separate identifier field/system; do not merge LDA and L numbers.
- Where the record remains *sp.* or a species identity is uncertain, retain that uncertainty. Do not invent a binomial.
- L-number, LDA-number, CW-number and other collector codes should be searchable aliases/identifiers, not substitutes for the scientific identity.
- A supplier label or code alone does not establish adult size, husbandry, compatibility, conservation status, legal status or image rights.

## Cross-check sources

- PlanetCatfish L-number index: https://www.planetcatfish.com/arn/numbers.php?mode=l
- PlanetCatfish LDA-number index: https://www.planetcatfish.com/arn/numbers.php?mode=lda
- PlanetCatfish species catalogue: https://www.planetcatfish.com/arn/
- Explanation of L and LDA systems, including examples of shared/alternative numbers: https://www.qualitymarine.com/news/what-the-l-505e03/
- Specialist overview noting that L-numbers are informal trade identifiers and may be duplicated/misapplied: https://thescientificfishkeeper.co.uk/2024/07/25/plecos-and-whiptail-catfishes-the-beginners-guide-to-loricariid-catfishes/

## Current AA handling

Batch 05 already includes:
- Leopard frog pleco — L134 — *Peckoltia compta*
- Flash pleco — L204 — *Panaqolus albivermis*
- Gold laser cory — CW010 — *Corydoras* sp. CW010 (unresolved)

Earlier supplier candidates include:
- King Tiger Pleco L380 — *Hypancistrus* sp. (unresolved)
- Rio Itene L519 — *Ancistrus* sp. (unresolved)

These identifiers must be preserved in source provenance and linked to canonical records only after identity review.

## Cross-source review — 27 December 2026

The four user-supplied sources were checked together. The following already-registered fish recur across multiple independent references and must remain one canonical app record each:

| App record | Common name | Scientific identity | Identifier handling |
|---|---|---|---|
| `hypancistrus-zebra` | Zebra Pleco | *Hypancistrus zebra* | L046 is the principal trade identifier; L098 is recorded as a historical/variant allocation in some lists. |
| `pleco-l018` | Gold Nugget Pleco | *Baryancistrus xanthellus* | L018, L081, L085, L177 and LDA060 are linked identifiers for this species; do not create separate species records for each code. L081 was historically treated as a potentially undescribed small-spot form in some older hobby references, but later specialist treatments identify it as *B. xanthellus*. |
| `pleco-l075` | Para Pleco | *Peckoltia sabaji* | L075 is retained as its trade identifier. |

These three species were already present in the GitHub fish publication register, so no duplicate catalogue records were created. Their search aliases are added to the canonical app records. L-numbers remain searchable identifiers, not formal taxonomic names.

### Cross-source interpretation

- L-numbers are informal hobby/trade identifiers, not a formal taxonomic classification. They can remain in use after a species receives a scientific name.
- A single species can carry more than one L-number or an LDA-number; keep the L and LDA systems distinct while linking verified synonyms/allocations to one canonical species.
- A code alone does not prove a specimen's identity. Preserve *sp.*, *cf.* and other uncertainty markers when the species-level assignment is not established.
- Do not turn a locality or L-number into a species synonym without evidence. L121 and L135 may be closely related forms, but specialist references distinguish the Guyana L121 from the Rio Negro-associated L135; L305 is *Peckoltia braueri* and is not the same form.
- The AquariumDomain page supplied is Part 1 (L001–L100), not a complete list. Do not assume a code absent from that part does not exist.
- L260 is discussed by Glass & Gill as *Hypancistrus* sp. L260; the record already exists in the app and now retains its code-based identification rather than an invented binomial.
- The 2025 species description assigns L066, L236, L287, L333, L399 and L400 to *Hypancistrus seideli*; the app keeps one canonical L333 record with all six codes as searchable aliases. L470 is deliberately excluded pending separate evidence.

### References

- AquariumDomain — Understanding Pleco L-numbers and Complete L-number: Reference List (Part 1, L001–L100): https://www.aquariumdomain.com/blogs/UnderstandingPlecoLNumbersReferenceListPart1.shtml
- Glass & Gill — What Are L-Numbers? How Pleco Identification Really Works: https://www.glassandgill.co.za/blogs/plecos/what-are-l-numbers; Snowball Plecos: Why the L-Number Matters More Than the Name: https://www.glassandgill.co.za/blogs/plecos/snowball-pleco-l-number-identification; Gold Spot Pleco care and keeping: https://www.glassandgill.co.za/products/gold-spot-pleco
- Aquarist Atlas — Plecos: https://www.aquaristatlas.com/plecos/
- AquaInfo — L-Numbers and LDA-numbers? The explanation!: https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/
- Neotropical Ichthyology — Two new species of *Hypancistrus* from the rio Xingu (2025): https://www.ni.bio.br/content/v23n1/1982-0224-2024-0080/1982-0224-ni-23-01-e240080.pdf

## Common-name and identity corrections — 1 January 2027

| Canonical record | Corrected public common name | Scientific identity / alias handling | Evidence |
|---|---|---|---|
| `pleco-l110` | Red-spotted Bristlenose | *Ancistrus maximus*; L110 and L157 are one identity, with L157 searchable as an alias | L-Welse lists “L110 = L157” and the species as *Ancistrus maximus*. Its German synonym “Rotflecken-Antennenwels” supports the English rendering “Red-spotted Bristlenose”. |
| `pleco-l121` | Worm-line Dwarf Pleco | *Peckoltia* sp. L121; do not label it *P. braueri*. L135 is a related/locality form and L305 is *P. braueri*. | L-Welse identifies L121 as a Guyana *Peckoltia* sp. and gives “Wurmlinien-Zwergschilderwels”; its L135 profile says L121/L135 are likely the same species but separate locality forms, while L305 is a distinct species. |
| `pleco-l208` | Orange-fin False Shield Pleco | *Ancistomus* sp. L208 | L-Welse gives “Orangeflossen-Trugschilderwels”, rendered as Orange-fin False Shield Pleco. |
| `pleco-l210` | Rondônia False Shield Pleco | *Ancistomus* sp. L210 from the Rio Madeira, Rondônia; keep distinct from L208 | L-Welse gives “Rondonia-Trugschilderwels” and the Rio Madeira locality. |

The English forms “False Shield Pleco” and “Worm-line Dwarf Pleco” are translations of specialist German trade synonyms, not claims that these are globally standardised common names. Keep the L-number visible in search aliases and the profile identifier; do not replace the common name with a generic genus label.

### Specialist references for these corrections

- L-Welse — *Ancistrus maximus* L110 = L157: https://www.l-welse.com/reviewpost/showproduct.php/product/122
- L-Welse — *Peckoltia* sp. L121: https://www.l-welse.com/reviewpost/showproduct.php/product/133
- L-Welse — *Peckoltia* sp. L135 and distinction from L121/L305: https://www.l-welse.com/reviewpost/showproduct.php/product/147
- L-Welse — *Ancistomus* sp. L208: https://www.l-welse.com/reviewpost/showproduct.php/product/223/cat/35
- L-Welse — *Ancistomus* sp. L210: https://www.l-welse.com/reviewpost/showproduct.php/product/225
- Welse.net — L-numbers 201–300: https://www.welse.net/seiten/l_nummern_liste201bis300.htm
- Seriously Fish — *Hypancistrus seideli*: https://www.seriouslyfish.com/species/hypancistrus-seideli
- ScotCat — *Hypancistrus seideli* factsheet: https://www.scotcat.com/loricariidae/hypancistrus_seideli.htm

## Additional cross-source identity review — 27 December 2026

The following identities are now connected to existing app records or searchable aliases. These are identification updates only; the normal care-profile research remains incomplete until the species-specific evidence is entered in the profile categories.

| Canonical app record | Identity / common name | Codes and aliases added or retained |
|---|---|---|
| `pleco-l001` | Gold Spot Pleco — *Pterygoplichthys joselimaianus* | L001 and L022 are assigned to the same described species; ScotCat says they are probably the same, while Welsfans maintains separate L-number/locality pages. Keep L022 searchable under the shared species record, but retain the supplied L-code because the colour and collection-area forms differ. |
| `pleco-l002` | Tiger Pleco / Tiger Peckoltia — *Panaqolus* sp. | L002 and L074; older sources use *Panaque* sp., but current specialist references place the form in *Panaqolus* |
| `pleco-l003` | Kieser / Kaiser Pleco — *Baryancistrus* sp. | L003 |
| `pleco-l004` | Angelicus Pleco — *Hypancistrus* sp. | L004 and L005; AquaInfo describes juvenile/adult forms. L028 and L073 remain separate related forms, not synonyms. |
| `pleco-l006` | Brown Dot Peckoltia — *Peckoltia oligospila* | L006 |
| `pleco-l031` | Peppermint Pleco — *Parancistrus nudiventris* | L031/L31, LDA04/LDA004; L176 and L300/LDA48 remain searchable provisional locality/trade cross-references because specialist sources disagree on their identity. L030 is not an alias. |
| `pleco-l051` | *Hypostomus latifrons* | L051 and L281 |
| `pleco-l092` | Woodeating Lasiancistrus — *Lasiancistrus tentaculatus* | L092 and L194 |
| `pleco-l093` | Blue-fin Thresher Pleco — *Isorineloricaria villarsi* | L093 and L195; retain the app's current genus pending a taxonomic synonym check |
| `pleco-l094` | Cute Pleco — *Aphanotorulus ammophilus* | L094 and L123 |
| `pleco-l107` | Brilliant Bristlenose — *Ancistrus* sp. | L107 and L184 |
| `pleco-l260` | Queen Arabesque / Scribble Pleco — *Hypancistrus* sp. | L260 |
| `hypancistrus-seideli-l333` | King Tiger Pleco — *Hypancistrus seideli* | L066, L236, L287, L333, L399 and L400 are linked to one described species; L470 is not included without separate confirmation |
| `pleco-l340` | Mega Clown / Red Zebra Pleco — *Hypancistrus* sp. | L340 and LDA19 |
| `pleco-l102` | Snowball Pleco — *Hypancistrus cf. inspector* | L102; retain the provisional *cf.* distinction |
| `pleco-l142` | Big White-spot Pleco — *Baryancistrus* sp. | L142, LDA33 and LDA033; one trade identity |
| `pleco-l201` | Colombian Snowball Pleco — *Hypancistrus* sp. L201 | L201; do not silently equate with *H. contradens* |
| `pleco-l471` | Mini Snowball Pleco — *Hypancistrus* sp. L471 | L471; retain code-based genus-level identity |

### Identity cautions retained

- L002 remains undescribed at species level. Older sources use *Panaque* sp.; current specialist catfish references consistently place the Tiger Pleco in *Panaqolus* sp. L002. Do not use the misapplied names *Panaqolus vermiculata* or *Peckoltia vermiculata* for this fish.
- L004/L005 are treated as one profile based on the juvenile/adult-form interpretation; they are not two separate species listings.
- L007 and L029 are consolidated into one public Galaxy Pleco record by AA's catalogue policy and the user's explicit preference. Both L-numbers are searchable aliases of pleco-l007. The profile retains the historical cf. versus unqualified L. galaxias source difference and locality notes; the separate L029 display listing is removed.
- L093's generic placement differs between the app's current record and older L-number references. The shared species epithet is not, by itself, sufficient to rewrite the accepted scientific name.
- L022, L176, L300, L281, L194, L195, L123, L184 and LDA19 are aliases only in this pass; no new fish listing is created for an identifier already linked to an existing species.
- The supplied AquariumDomain page covers Part 1 (L001–L100), so absence from that page is not evidence that a later L-number is invalid.

### References

- AquariumDomain — Understanding Pleco L-numbers and Complete L-number: Reference List (Part 1, L001–L100): https://www.aquariumdomain.com/blogs/UnderstandingPlecoLNumbersReferenceListPart1.shtml
- Glass & Gill — What Are L-Numbers? How Pleco Identification Really Works: https://www.glassandgill.co.za/blogs/plecos/what-are-l-numbers
- Aquarist Atlas — Plecos: https://www.aquaristatlas.com/plecos/
- AquaInfo — L-Numbers and LDA-numbers? The explanation!: https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/

## L001 care-research reconciliation — 2 January 2027

The Gold Spot Pleco profile remains **research-incomplete** because several species-specific fields are not established. The current app profile contains all 12 sections and the approved nine feeding categories.

- **Identity and codes:** *Pterygoplichthys joselimaianus* (Weber, 1991) is the accepted name; *Glyptoperichthys joselimaianus* is the original combination. L001 and L022 are treated as the same accepted species, but specialist records associate L001 with the Rio Tocantins and L022 with Ilha de Marajó. Retain the supplied L-number as a locality/trade identifier; do not create a second species entry.
- **Type locality and distribution:** The formal type locality is the Rio Araguaia near Aruanã, Goiás, within the Tocantins–Araguaia basin. Welsfans also records Rio do Peixe and Rio Vermelho and describes clear water.
- **Adult size:** ScotCat reports about 40 cm total length; Welsfans reports approximately 50 cm TL and documents 307 mm standard length; FishBase reports 39.5 cm standard length. These are not directly comparable measurements. Keep the 50 cm TL planning figure conservative and leave the exact maximum unresolved; do not use the smaller 30–35 cm care-sheet figures as a settled maximum.
- **Aquarium footprint:** ScotCat advises a tank longer than 180 cm for adults; Welsfans lists 150 cm. The app retains at least 180 cm length and broad floor space. The 450–570 L guide is a planning estimate, not a source-established minimum; dimensions, filtration and stocking determine suitability.
- **Water:** Practical overlap is approximately 26–29°C and pH 6.5–7.2. GH sources conflict: Fishkeeping reports 3–10 dGH, while Aquarist Atlas describes tolerance up to about 20 dH. KH and TDS remain unverified.
- **Diet:** Welsfans classifies the fish as omnivorous and reports detritus in stomach contents; Aquarist Atlas describes herbivore-detritivore grazing on aufwuchs, algae and periphyton. The app uses a plant-rich varied diet with complete sinking foods; algae/biofilm are not a complete ration.
- **Feeding:** The profile has exactly nine feeding categories, including adult/juvenile/fry frequency, breeding/recovery feeding, portions and body-condition signs, food variety, preparation, natural diet and feeding management. Fry first foods and a validated fry schedule remain unknown.
- **Breeding:** Egg-layer and bank-burrow spawner. A male excavating a muddy riverbank tunnel is reported; Aquarist Atlas reports male guarding of eggs and fry. ScotCat and Welsfans report commercial pond breeding. Exact maturity, courtship, egg count, incubation and fry-rearing details remain unresolved.
- **Lifespan:** Aquarist Atlas gives a 15–20-year estimate, but a reliable species-specific captive lifespan has not been independently confirmed.
- **Sexing:** No reliable male/female adult body-size difference established. Males are reported to have larger dorsal fins; retain one shared adult-size estimate.
- **South African legal status:** Still unverified; do not infer legal status from trade availability.

### L001 source list

- Welsfans — Pterygoplichthys joselimaianus L001/L022: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=86
- ScotCat — *Pterygoplichthys joselimaianus*: https://www.scotcat.com/loricariidae/pterygoplichthys_joselimaianus.htm
- Aquarist Atlas — Gold-spot Pleco: https://www.aquaristatlas.com/plecos/pterygoplichthys-joselimaianus/
- FishBase — *Pterygoplichthys joselimaianus*: https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Pterygoplichthys&SpeciesName=joselimaianus&print=&sps=
- Eschmeyer’s Catalog of Fishes — *Pterygoplichthys joselimaianus*: https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=58211
- Fishkeeping — Gold Spot Pleco L001/L022 care sheet: https://www.fishkeeping.co.uk/modules/caresheets/caresheet.php?caresheetID=94
- Plazi / Zenodo — taxonomic treatment and type locality: https://zenodo.org/records/12820482

## L002 care-research reconciliation — 2 January 2027

The Tiger Pleco profile remains **research-incomplete** because several species-specific details are not established. The current app profile contains all 12 sections and the approved nine feeding categories.

- **Identity:** *Panaqolus* sp. L002 is an undescribed species-level allocation from the Rio Tocantins near Cametá, Pará, Brazil. Older sources use *Panaque* sp.; specialist references place it in *Panaqolus*. *Panaqolus vermiculata* and *Peckoltia vermiculata* are misapplied names for a different species.
- **L074 relationship:** ScotCat treats L074 as an alternative code for L002, and Catfish Codex considers L074 a probable related locality variety. Welsfans maintains a separate L074 entry from the Rio do Pará near Portel, distinct from L002's Rio Tocantins locality near Cametá. Keep L074 searchable under the existing canonical record for now, but describe the relationship as provisional rather than a proven synonym.
- **Similar forms:** L169 (Rio Demini), L271 (Rio Tapajós), L374 (upper Rio Anapu) and L403 (Rio Anapu) are separately allocated locality forms. Do not merge them into L002 based only on similar tiger striping.
- **Adult size:** Approximately 12–13 cm total length. Welsfans recommends 80 cm aquarium length. One breeding guide describes an 80 × 40 cm footprint for five to six fish; this is a specific breeding-group example, not a universal minimum. A 60 L single-fish recommendation is a low-end secondary guide, not the default for every adult setup.
- **Water:** Practical overlap is approximately 25–28°C and pH 6.5–7.0. GH, KH and TDS remain unverified.
- **Diet:** Wood is essential as a digestive food component. Use continuous suitable wood with vegetables and complete sinking plant-rich foods. Algae is not a dependable staple. Avoid a meat-heavy or high-protein staple; some specialist guidance warns of fatty-deposit problems.
- **Behaviour and breeding:** Generally peaceful, but males may quarrel over caves and food. Cave-spawner; the male guards and fans the eggs. Fry remain in the cave while using the yolk sac. A 1:2–3 male:female ratio and 26–29°C breeding setup are reported by one guide, not established as universal requirements.
- **Feeding:** The profile now uses exactly nine approved categories. A species-specific fry first-food schedule, measured portions and life-stage feeding frequency remain unresolved.
- **Lifespan and legal status:** Reliable captive lifespan and current South African import/possession status remain unverified. The reviewed ScotCat factsheet lists IUCN status as Not Evaluated.

### L002 source list

- Welsfans — *Panaqolus* sp. L002: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=87
- Welsfans — *Panaqolus* sp. L074: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=162
- ScotCat — *Panaqolus* sp. L002: https://www.scotcat.com/loricariidae/panaqolus_sp_l002.htm
- Catfish Codex — *Panaqolus* sp. L2 / L74: https://catfishcodex.com/page-one/panaqolus/panaqolus-sp-l2-l74/
- Tropical Fish Site — Tiger Peckoltia L002: https://www.tropicalfishsite.com/tiger-peckoltia-panaque-sp-l002/
- Welse.net — L-number list L001–L100: https://www.welse.net/seiten/l_nummern_liste1bis100.htm
- Aquarium World — Panaques and Panaqolus: https://aquariumworld.nz/forums/fish/articles-guides/tropical-freshwater/the-canoe-eaters-panaques-and-panaqolus-r11/
- PLOS ONE — Tiger Pleco Panaqolus from the Xingu Basin: https://pmc.ncbi.nlm.nih.gov/articles/PMC5102395/

## Kieser Pleco L003 — research reconciliation — updated 2 January 2027

- **Canonical identity:** Kieser Pleco, *Baryancistrus* sp. L003, from the Rio Tocantins drainage near Cametá, Pará, Brazil. The species remains undescribed. Keep L003 as its own catalogue record; do not assign a binomial.
- **L003/L026 relationship:** ScotCat and Welsfans treat L003 and *Baryancistrus niveatus* (L026) as separate allocations that are often confused. L-Welse explicitly questions whether they may be identical. The 2012 Brazilian export list lists them separately, but both entries show the same MZUSP voucher number (108198), which does not resolve the biological identity. Keep the catalogue records separate while displaying the disagreement; do not claim the distinction is conclusively proven.
- **Adult size:** approximately 25–30 cm total length; ScotCat reports 25 cm, Welsfans about 30 cm and L-Welse over 20 cm. Retain the range rather than selecting one source as a definitive maximum.
- **Aquarium:** Welsfans and L-Welse list 150 cm aquarium length. Treat this as a published planning recommendation, not a universal minimum; a broad footprint, strong filtration, high oxygenation and secure retreats are essential.
- **Water:** practical temperature overlap 26–28°C; pH overlap 6.5–7.2. GH, KH and TDS remain unverified.
- **Diet:** predominantly vegetarian/aufwuchs grazer. Provide plant-based sinking foods and vegetables; frozen bloodworm, insect larvae and prawn/shrimp foods are supplementary. L-Welse recommends several small feedings per day for Baryancistrus; this is specialist husbandry guidance, not a controlled L003 feeding trial.
- **Behaviour:** adults can be highly territorial toward conspecifics and other Baryancistrus. Welsfans allows small groups or individual keeping; ScotCat warns of adult territoriality. A single specimen is the lower-risk default.
- **Sexing:** mature males are reported to have a broader/longer head and longer pectoral-fin spines. No reliable sex-specific adult body-size difference is established.
- **Breeding and lifespan:** Welsfans lists breeding as unknown; no dependable L003-specific captive breeding details, fry data, lifespan or growth curve established. Do not infer a cave-spawning protocol from genus-level descriptions.
- **Feeding structure:** the app profile contains all 12 sections and exactly the nine approved feeding categories. Fry first foods and life-stage-specific measured portions remain unresolved.
- **Legal:** the Brazilian 2012 positive list is historical export context only; it does not determine current South African legal status.

### L003 source list

- ScotCat — Baryancistrus sp. L003: https://www.scotcat.com/loricariidae/baryancistrus_l03.htm
- Welsfans — Baryancistrus sp. L003: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=82
- L-Welse — Baryancistrus sp. L003: https://www.l-welse.com/reviewpost/showproduct.php/product/12
- Brazilian IBAMA — 2012 ornamental freshwater fish positive list: https://www.gov.br/ibama/pt-br/centrais-de-conteudo/arquivos/arquivos-pdf/ini-20mpa-mma-20n01-2012-20-20peixes-20ornamentais-20continentais-pdf
- Save the Little Fish — Kieser Pleco L003: https://savethelittlefish.org/species/L003/


## Batch research reconciliation — Angelicus L004/L005, Brown Dot L006, Galaxy L007, Leopard Peckoltia L008 — 27 December 2026

### L004/L005 Angelicus Pleco

- L004 and L005 are the same Rio Tocantins population near Cametá, with L004 described as juvenile form and L005 as adult form in specialist sources. AA keeps L005 as an alias of L004.
- L028 (Rio Guamá) and L073 (Rio do Pará) are distinct geographic populations and remain separate catalogue identities; do not alias them to L004 without stronger taxonomic evidence.
- Correct identity is Hypancistrus sp.; “Peckoltia angelicus” is an incorrect trade name.
- Size reports: approximately 10 cm standard length / 12 cm total length, with some sources reporting 12–15 cm. Temperature 25–30°C; pH 5.5–7.5; strong current and high oxygenation. Cave-spawner; male brood care; captive breeding reported.
- Sources: Seriously Fish, ScotCat, AquaInfo, Catfish Codex.

- **Feeding structure:** the app profile now uses exactly the nine approved feeding categories; fry-specific first foods, measured portions and conditioning schedules remain unresolved.

### L006 Brown Dot Peckoltia

- Current specialist species treatment uses Peckoltia oligospila (Günther, 1864). Older combinations include Hemiancistrus oligospilus and Chaetostomus oligospilus.
- Native to Rio Tocantins and Rio Capim systems in Pará/Tocantins, Brazil.
- Size: about 10 cm standard length; trade care references commonly report 12–15 cm total length. Water: 24–30°C, pH 5.5–7.5, GH 2–15 dGH. Flowing-stream setup, high oxygenation and rock/wood retreats.
- Omnivorous with likely aquatic-invertebrate preference. Cave-spawner; male brood care. Territorial toward similar-shaped species and conspecifics.
- Sources: Seriously Fish, Fishkeeper, FishBase, AquaInfo.

### L007 Galaxy Pleco

- AA now uses one canonical Galaxy Pleco entry for L007/L029. L007 is historically recorded as Leporacanthicus cf. galaxias and associated with the Rio Guamá; L029 is usually listed as L. galaxias. The trade codes remain searchable aliases on the one entry, while reported differences in spots, snout and dorsal-fin profile are preserved as uncertain variation.
- Evidence conflicts: Seriously Fish treats L007 as an undescribed cf. form with larger spots, shorter snout and higher dorsal fin; ScotCat discusses the possibility that differences may represent age/size variation. AA groups both trade identifiers in one canonical entry by user decision, without claiming that all sources establish formal taxonomic synonymy.
- **Size and footprint:** L007-specific reports are around 25 cm, while Welsfans gives about 30 cm for L. galaxias/L029. Keep standard and total length separate. The profile plans for about 25 cm for L007 and up to 30 cm for L029; Welsfans/L-Welse support a 150 cm tank length as a conservative shared recommendation. Seriously Fish lists a 120 × 45 × 45 cm base (~243 L) for L029.
- **Water:** L007 sources include 26–30°C and 27–30°C; ScotCat/Welsfans give 25–29°C and 26–29°C for L. galaxias. The profile uses 26–29°C and pH 6.0–7.2 as a practical shared range. Seriously Fish's 22–26°C figure for described L. galaxias is retained as a conflicting outlier, not averaged into L007-specific guidance.
- **Diet and breeding:** carnivorous, with snails, mussels and crustaceans among suitable foods; not an algae-cleaner. L029 has been bred in the hobby, but detailed protocols are sparse; L007-specific captive breeding remains unverified.
- Sources: Seriously Fish, Fauna Tropica, ScotCat species page and factsheet.

- **Feeding structure:** the app profile uses exactly the nine approved feeding categories, including daily routines, age-based access, portions, food preparation, competition, leftovers and under/overfeeding signs.

### L008 Leopard Peckoltia

- Identity remains Peckoltia sp. L008, an undescribed species from tributaries of the Rio do Pará near Oeiras do Pará, Brazil. Similarity to L205 does not prove synonymy.
- Size reports: 13–15 cm. Temperature 25–29°C; pH 6.0–7.5; hardness sources vary from soft/medium to 2–20 dGH. L-Welse lists a tank length around 100 cm.
- Generally peaceful and can be kept in groups with enough caves; omnivorous, taking prepared, frozen/live foods and some vegetables. Captive breeding details remain unverified.
- Sources: ScotCat, L-Welse, Akvaforum, AquariumDomain.

### Common limitations across batch

- Species-specific captive lifespan, measured portions, exact juvenile/fry feeding schedules and South African legal status remain unverified unless otherwise noted.
- Profile content distinguishes measured standard length from total length and does not invent male/female body-size differences.


## Permanent pleco duplicate-prevention rule — 27 December 2026

- Publish one canonical entry for one actual pleco species or established fish form, regardless of how many L-numbers are used for it.
- Add all verified equivalent L-numbers as aliases on the canonical record. Search by any listed L-number must return the same canonical profile, not a separate duplicate result.
- Keep distinct species and demonstrably distinct locality forms separate. Do not merge on genus alone, a similar common name, or a shared uncertain sp. label.
- When sources disagree, preserve the disagreement and provenance in the profile/reference notes while avoiding duplicate public entries where the user has chosen a single fish identity.
- L007 and L029 now resolve to one Galaxy Pleco entry (pleco-l007); both codes remain searchable.


### Galaxy Pleco L007/L029 identity note — 27 December 2026

- AA intentionally presents one canonical public entry with both L007 and L029 searchable, following the user's preference.
- This is a catalogue grouping decision, not a claim that every taxonomic source regards the codes as the same biological form. Seriously Fish describes L007 as an undescribed cf. galaxias variant with larger spots, a shorter snout and a higher dorsal fin than L029; ScotCat notes that the differences may instead reflect juvenile/adult variation and illustrates the varieties together as L. galaxias. The historical Brazilian 2012 ornamental-fish list also labels L007 as L. cf. galaxias and L029 as L. galaxias.
- Keep the one public profile, but preserve both code labels and the identification uncertainty. When a specimen's locality or code is known, retain that provenance rather than assuming all variants are interchangeable.
- Sources: Seriously Fish — https://www.seriouslyfish.com/species/leporacanthicus-galaxias ; ScotCat — https://www.scotcat.com/loricariidae/leporacanthicus_galaxias.htm ; Brazilian 2012 list — https://www.gov.br/ibama/pt-br/centrais-de-conteudo/arquivos/arquivos-pdf/ini-20mpa-mma-20n01-2012-20-20peixes-20ornamentais-20continentais-pdf


### L007/L029 combined profile refresh — 2 January 2027

- Retain the established single public Galaxy Pleco entry with both L007 and L029 searchable. This follows the existing AA catalogue decision; it is not a claim that the two codes are definitively identical.
- Seriously Fish (revised 2026) treats L029 as *Leporacanthicus galaxias* and L007 as an undescribed *L. cf. galaxias* variant with larger spots, a shorter snout and a higher dorsal fin. L-Welse also distinguishes L007 from L029 by locality and morphology (L007: Rio Guamá; L029: Rio Tocantins). ScotCat records the same concern but notes that the differences may reflect juvenile/adult variation. Welsfans cross-lists the codes as *L. galaxias* synonyms and records both under the same broader locality range. Preserve this disagreement and specimen provenance.
- Adult planning range remains approximately 25–30 cm TL. L-Welse gives L007 up to 25 cm; Welsfans gives approximately 30 cm for both codes. Use a 150 cm aquarium length as the conservative shared recommendation; Seriously Fish gives a 120 × 45 cm base for L029.
- Water guidance: L007-specific L-Welse/Welsfans values are 26–29°C and pH 5.5–7.5; ScotCat reports 25–29°C and pH 6.0–7.2 for *L. galaxias*. Seriously Fish's revised L029 page gives 22–26°C and pH 5.6–7.0, while Welsfans gives 26–29°C for L029. Keep the L029 temperature disagreement visible rather than averaging incompatible forms.
- The app profile retains exactly the nine approved feeding categories. Diet remains predominantly carnivorous, with snails and other aquatic invertebrates central to the reported feeding ecology. Captive breeding is reported for L029, but not established for L007.
- No rights-cleared exact-taxon image candidate was attached in this audit. Do not reuse photographer-permission-only images as if they were openly licensed.
- Sources: Seriously Fish L029 — https://www.seriouslyfish.com/species/leporacanthicus-galaxias ; Welsfans L007 — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=92 ; Welsfans L029 — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=117 ; L-Welse L007 — https://www.l-welse.com/reviewpost/showproduct.php/product/16/cat/36 ; ScotCat — https://www.scotcat.com/loricariidae/leporacanthicus_galaxias.htm

### L142/LDA033 versus L172 cross-reference correction — 27 December 2026

- L142 and LDA033 are the same Baryancistrus sp. record, as documented by ScotCat: https://www.scotcat.com/loricariidae/baryancistrus_lda33.htm
- Do not include L172 as an alias of L142. Historical lists conflict: the 2012 Brazilian ornamental-fish list associates L172 with Leporacanthicus heterodon, while other specialist references question the L172 assignment and distinguish it from L. heterodon. In either case, it is not the L142/LDA033 Baryancistrus.
- The public L142 entry now carries L142/LDA033 only. L172 remains an unresolved historical identifier and is not routed to the wrong fish profile until its identity is resolved.
- Sources: ScotCat L142/LDA033 — https://www.scotcat.com/loricariidae/baryancistrus_lda33.htm ; Brazilian 2012 list — https://www.gov.br/ibama/pt-br/centrais-de-conteudo/arquivos/arquivos-pdf/ini-20mpa-mma-20n01-2012-20-20peixes-20ornamentais-20continentais-pdf ; Catfish Codex — https://catfishcodex.com/page-one/leporacanthicus/leporacanthicus-heterodon/

### L127/L207 Lujan's Peckoltia — canonical identity confirmation

- L127 and L207 are the same described species, *Peckoltia lujani*. ScotCat explicitly says both L-numbers were assigned to this species; the 2015 description placed it in Peckoltia.
- AA uses `pleco-l127` as the one canonical listing. Both L127 and L207 are searchable aliases; do not create a second L207 result.
- Source: ScotCat — https://www.scotcat.com/factsheets/peckoltia_lujani.htm

### L240/L241 Orinoco Vampire Pleco — catalogue grouping with retained uncertainty

- L240 and L241 are both reported from the upper Orinoco. Fauna Tropica treats them as one variable Leporacanthicus form and notes that many specimens show mixed features; some older code lists still display the identifiers separately.
- AA uses one canonical entry `pleco-l240` with L240 and L241 aliases. Retain the described spot, body and head-profile differences as variation notes; do not claim a formal scientific synonym has been published.
- Sources: Fauna Tropica — https://www.faunatropica.eu/animals/fish/loricariidae/leporacanthicus-sp-l240-l241/ ; Welse.net — https://www.welse.net/seiten/l_nummern_liste201bis300.htm

### Repeated common names checked but not merged

- L043 and L045 are distinct Ancistrus forms from the Mana basin and Crique Cacao respectively; they now have separate Mana and Cacao names.
- L136 is the Demini Angelicus group (L136a/b/c, LDA05/LDA06); it is not the L004 Angelicus population. L158 is similar but not established as a synonym.
- L461 and L462 are separate Bolivian Ancistrini locality forms from Río El Fuerte and Río Las Cascadas.
- L048 and L133 are separate Golden Cloud-type records: L048 is the Xingu form and L133 is the described Scobinancistrus pariolispos record.
- L379 is a Gurupi Hypostomus; L381 is a Gurupi Cochliodon, not another Hypostomus.
- L319 is *Baryancistrus micropunctatus* and remains separate from *B. hadrostomus* L219/L323/L324. L323 and L324 are aliases of L219, not separate catalogue entries. L429/L489 and L405/L498 remain separate locality/code identities; LDA11/LDA24, L511/L512 and LDA62/LDA87 also remain separate pending stronger synonym evidence.
- LDA93 is the Purus Ancistrus, not a Manaus locality species. L423 and L531 are distinct Portel-region Ancistrus forms.
- L227 and L229 are Cochliodon forms from Pucallpa and Requena; they are not Hypostomus. L231 remains the separate Peruvian Hypostomus code.
- L113 is *Megalancistrus parananus*; L234 is a distinct, provisionally unidentified *Megalancistrus* from the São Francisco system. Historical sources that combined the codes are superseded by the locality-based distinction.


### L413/L416 — Oriental Rubbernose Pleco identity consolidation — 27 December 2026

- L413 and L416 are both associated with the described species *Chaetostoma orientale*. The 2022 species description identifies historical aquarium records for L413 as the Maicuru form and L416 as the Xingu/Seiko form, and describes the species from the Maicuru and Seiko rivers.
- AA now uses one common-name profile, **Oriental Rubbernose Pleco**, with L413 and L416 as searchable aliases. Keep locality information with an individual specimen when known; the single profile does not mean all specimens share one collection point.
- Sources: Meza-Vargas et al. (2022), “A New Species of *Chaetostoma* …” DOI: https://doi.org/10.1643/i2021068 ; Welsfans L-number database: https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/ .


### Confirmed L-number identity groups added to the common-name-first catalogue — 27 December 2026

- **L071 / L181 / L249:** one species listing, displayed as **Peppermint Bristlenose**. ScotCat identifies the three L-numbers as one species; Aquarium Glaser and Catfish Codex support the shared identity and show that locality differs between the numbered forms. Keep locality/provenance distinctions when known. This is not L183 (*Ancistrus dolichopterus*), despite superficial similarity.
  - https://www.scotcat.com/loricariidae/ancistrus_sp_l71.htm
  - https://www.aquariumglaser.de/en/10-catfishes/10b-catfishes-suckermouths-plecos-and-l-numbers/ancistrus_white_seam_en/
  - https://catfishcodex.com/page-one/ancistrus/ancistrus-sp-l71/
- **L012 / L013:** one Gainsboro Pleco listing, *Ancistomus feldbergae*. The code-to-life-stage mapping is disputed: the original 2012 description and FishBase identify L012 as juvenile, while Catfish Codex says L012 adult/L013 juvenile; Welsfans lists L012 as a synonym of L013 without resolving age mapping. Keep L013 searchable, but do not label either code as a fixed adult/juvenile stage. L163 remains a separate provisional Rio do Pará locality record; the original description could not resolve its biological identity from photographs alone.
  - https://www.l-welse.com/reviewpost/showproduct.php?product=21
  - https://www.l-welse.com/reviewpost/showproduct.php/product/22/cat/35
  - https://catfishcodex.com/page-one/ancistomus/ancistomus-feldbergae/
  - https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=Ancistomus


### Angelicus Pleco locality forms — L004/L005, L028 and L073

- Current specialist treatment groups these codes within one undescribed *Hypancistrus* species complex but explicitly distinguishes the collection populations: L004/L005 from the Rio Tocantins near Cametá; L028 from the Rio Guamá near Ourém; and L073 from the Rio do Pará near Portel.
- AA keeps **three locality listings**: Angelicus Pleco (L004/L005), Guamá Angelicus Pleco (L028), and Portel Angelicus Pleco (L073). L004 and L005 are one population and remain aliases. L028 and L073 are separate searchable catalogue records, not aliases of L004/L005 and not formally described species of their own.
- Older L-number references sometimes group all four codes as one trade species. The 2026 Seriously Fish treatment is more explicit that the numbers represent separate populations. Preserve the source disagreement in the research notes; do not collapse the locality records.
- Sources: Seriously Fish (2026 revision) https://www.seriouslyfish.com/species/hypancistrus-sp-l004 ; ScotCat L028 locality/breeding account https://www.scotcat.com/articles/article50.htm ; Welsfans Hypancistrus L-number database https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=hypancistrus ; L-Welse L028 record https://www.l-welse.com/reviewpost/showproduct.php/product/39/cat/30 ; Catfish Codex https://catfishcodex.com/page-one/hypancistrus/hypancistrus-sp-l4-l5-l28-l73/ .


### Further confirmed pleco identity groups and L233 correction — 27 December 2026

- **L140 / LDA61 / LDA62:** ScotCat identifies these as one *Peckoltia* allocation, commonly called White Tiger Peckoltia. https://www.scotcat.com/loricariidae/peckoltia_sp_l140.htm
- **L211 / L295:** Welsfans and L-Welse explicitly identify these as the same Peckoltia allocation from Rondônia. https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=302 ; https://www.l-welse.com/index.php?page=l3
- **L218 / L247:** same species, described in 2026 as *Peckoltia kahxi*. https://www.scotcat.com/loricariidae/peckoltia_kahxi.htm ; https://www.l-welse.com/reviewpost/showproduct.php/product/262
- **L221 / L223:** one Paru Flathead *Guyanancistrus* allocation. https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=312
- **L385 / L492:** Welsfans treats L492 as *Pseudolithoxus cf. kinja* and lists *Pseudolithoxus kinja* as its synonym; retain L492's Branquinho locality and provisional qualifier. https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=2472 ; https://www.scotcat.com/loricariidae/pseudolithoxus_kinja5.htm
- **L224 / L233:** 2022 species description and specialist records identify L233 as *Hypostomus fuscomaculatus* (L233/LDA09), not identical with L224. https://pfeil-verlag.de/wp-content/uploads/2022/04/IEF-1176-www.pdf ; https://www.scotcat.com/loricariidae/hypostomus_fuscomaculatus.htm ; https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=324
- **Additional aliases:** L206/LDA26, L120/L182, L141/L215, L151/L216 and L104/L162/LDA22. https://www.scotcat.com/loricariidae/panaqolus_sp_l206.htm ; https://www.scotcat.com/loricariidae/ancistrus_sp_l120_2.htm ; https://catfishcodex.com/page-one/ancistomus/ancistomus-snethlageae/ ; https://www.scotcat.com/loricarfamily.htm ; https://www.tankarium.com/clown-pleco/ .


## Pleco research batch L009–L025 — 27 December 2026

- **L009 Smoky Peckoltia:** remains Peckoltia sp.; Rio do Pará basin near Oeiras do Pará; about 15 cm TL. Welsfans https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=94 ; ScotCat https://www.scotcat.com/loricariidae/peckoltia_sp_l009_3.htm
- **L011 Red-fin Thresher Pleco:** L011/L035/L108/L116/L131 are treated as *Aphanotorulus cf. emarginatus* locality forms (Xingu, Araguaia, Napo, Trombetas and Tapajós respectively). Some numbered forms may represent distinct species or geographic colour forms, so retain locality provenance. Welsfans https://www.suedamerikafans.de/en/wels-datenbank/arten-gruppe/?artgruppe_name=Aphanotorulus+emarginatus ; ScotCat https://www.scotcat.com/loricariidae/aphanotorulus_emarginatus.htm ; Seriously Fish https://www.seriouslyfish.com/species/aphanotorulus-emarginatus/ ; L-Welse https://www.l-welse.com/index.php?page=l2
- **L014 Goldie Pleco:** Scobinancistrus aureatus; L014 historical code. ScotCat https://www.scotcat.com/factsheets/scobiancistrus_aureatus.htm ; Fauna Tropica https://www.faunatropica.eu/animals/fish/loricariidae/scobinancistrus-aureatus-l14/ ; Brazilian recovery plan https://www.gov.br/mma/pt-br/composicao/sbc/dpes/planos-de-recuperacao-para-especies-aquaticas-ameacadas-de-extincao/plano_de_recuperacao_peixes_do_xingu_e_tapajos.pdf
- **L015 Candy Stripe Peckoltia:** Peckoltia cf. vittata; trade sources differ in certainty of the binomial. Catfish Codex https://catfishcodex.com/page-one/peckoltia/peckoltia-cf-vittata/ ; AquaInfo https://aquainfo.nl/en/article/peckoltia-vittata-candy-striped-pleco-l015/
- **L016 Blue-spotted Pleco:** the taxonomic revision identifies L016 (Altamira) and L030 (Belo Monte) as locality forms of Spectracanthicus punctatissimus; it identifies L353, not L315, as the Iriri form. L315 remains disputed: ScotCat's later note (2019) and Aquarist Atlas associate it with S. punctatissimus, while Welsfans retains a separate Spectracanthicus sp. L315 entry and older specialist trade documentation describes it as distinct from L030. Keep L315 out of the L016 catalogue aliases pending stronger taxonomic resolution; do not claim it is definitively a separate species. Distinct from L031 Parancistrus nudiventris. ScotCat https://www.scotcat.com/loricariidae/spectracanthicus_punctatissimus.htm ; FishBase https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Spectracanthicus&speciesname=punctatissimus ; taxonomic revision https://www.scielo.br/j/ni/a/VggmyGcj3f9pF7NP6SzKQVk/?ilang=pt_BR&lang=en
- **L017 Wolverine Pleco:** Hopliancistrus wolverine, formally described in 2021. Specialist sources identify this species as L017/LDA15; add LDA15 as a searchable alias. L017 was historically used for a different Pseudancistrus fish now listed as L067, then reassigned to H. wolverine. Keep L067 separate. Adult size reports range from about 15 cm TL (ScotCat/L-Welse) to 22 cm TL (Welsfans); use 150 cm aquarium length conservatively. Temperature consensus 27–30°C; practical pH 6.0–7.0. Breeding and lifespan remain unresolved. Sources: ScotCat https://www.scotcat.com/loricariidae/hopliancistrus_wolverine.htm ; L-Welse https://www.l-welse.com/reviewpost/showproduct.php/product/26/cat/39 ; Welsfans https://www.suedamerikafans.de/en/wels-datenbank/lda-nummern/ ; Eschmeyer’s Catalog https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=76441 ; Oliveira et al. 2021 https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0244894
- **L019 Xingu Baryancistrus:** remains undescribed Baryancistrus sp. L019 from Rio Xingu near Altamira; keep distinct from other genus-level records. ScotCat https://www.scotcat.com/loricariidae/baryancistrus_sp_l19.htm
- **L020 Polka-dot Pleco:** L020/L354 are associated with Spectracanthicus zuanoni. Taxonomic revision https://www.scielo.br/scielo.php?pid=S1679-62252014000100001&script=sci_arttext ; Fishkeeper https://www.fishkeeper.co.uk/fish/freshwater/catfish/polka-dot-plec-l020
- **L024 Red-fin Cactus Pleco:** Pseudacanthicus pitanga; LDA118 retained as alias based on species-reference material; remains distinct from L025. ScotCat https://www.scotcat.com/loricariidae/pseudacanthicus_pitanga.htm ; Fauna Tropica https://www.faunatropica.eu/animals/fish/loricariidae/pseudacanthicus-pitanga-l24/ ; Fishkeep https://fishkeep.ing/species/pseudacanthicus-pitanga/
- **L025 Scarlet Cactus Pleco:** Pseudacanthicus pirarara, formally described from Rio Xingu basin; separate from L024. ScotCat https://www.scotcat.com/loricariidae/pseudacanthicus_pirarara.htm ; Welsfans https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=110 ; Fauna Tropica https://www.faunatropica.eu/animals/fish/loricariidae/pseudacanthicus-pirarara-l25/

### L065 Blizzard Cactus Pleco — identity, variation and captive breeding

- L065 remains an undescribed Pseudacanthicus-like form from Rio Manacapuru, a tributary of the Rio Negro. Do not assign a formal species name.
- Adult size sources range from approximately 20 cm to 30 cm total length; a captive account records dominant males around 25 cm. A 150 cm aquarium baseline is conservative for a mature territorial fish.
- Juvenile white blotches may fade, blur or disappear with growth. Pattern differences occur even within one clutch and are not sufficient to split catalogue records.
- L065 has been compared with L097, L282 and L380. The relationship remains unresolved; keep all codes separate rather than assuming they are synonyms.
- Captive cave spawning has been documented, with male guarding of eggs/wrigglers and successful fry rearing. One keeper account describes about 75 wrigglers, but exact incubation and routine fry schedules remain unverified.
- Sources: ScotCat https://www.scotcat.com/loricariidae/pseudacanthicus_sp_l65.htm ; L-Welse https://www.l-welse.com/reviewpost/showproduct.php?cat=all&product=77 ; Welsfans https://www.suedamerikafans.de/wels-datenbank/welsart/?art=153 ; Andrew White, TFH Magazine https://www.tfhmagazine.com/articles/freshwater/the-blizzard-cactus-cat-spawning-a-spectacular-pleco-full ; Markus Kaluza, Journal of the Catfish Study Group 22(1), 2021 https://www.catfishstudygroup.org/pdf/journal/2021_1.pdf .

### L067 Yellow-spotted Stream Pleco — Pseudancistrus asurini identity

- L067 is the formally described Pseudancistrus asurini Silva, Roxo & Oliveira, 2015, from the Rio Xingu near Altamira and Rio Iriri, Pará, Brazil.
- Documented standard length is 195.8 mm; specialist sources report approximately 25 cm total length and recommend a 120 cm aquarium.
- Specialist records give 26–30°C and pH 5.0–7.0. It is primarily a vegetarian aufwuchs grazer, with animal foods also taken.
- Adult males develop a broader head and stronger snout odontodes; males may be territorial toward other large loricariids. Small groups or individual keeping are both reported.
- L067 is not L017. L017 is now Hopliancistrus wolverine; the old trade confusion must not create a catalogue alias or duplicate.
- Sources: Silva, Roxo & Oliveira (2015), ZooKeys 482:21–34 https://doi.org/10.3897/zookeys.482.6909 ; Welsfans https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=155 ; ScotCat https://www.scotcat.com/loricariidae/pseudancistrus_asurini.htm ; Aquarium World https://aquariumworld.nz/forums/fish/articles-guides/tropical-freshwater/gold-nuggets-and-snowflakes-baryancistrus-r10/ .

## Pleco batch L068–L087 identity and care review — 27 December 2026

- **L068 — Cotton-spotted Pleco:** specialist records place it in *Baryancistrus* sp., from the Transamazonica corridor between Altamira and Marabá, Pará. Reported above 25 cm, 150 cm tank baseline, 26–30°C and pH 6.0–7.0; predominantly herbivorous. Captive breeding and detailed life-history information are not established.
- **L069 — Orange-black Pleco:** undescribed Tapajós form from near Santarém, about 15 cm and a 100 cm tank baseline. Genus placement differs: L-Welse calls it *Peckoltia* sp.; Welsfans retains *Ancistomus* sp. Keep the disagreement visible.
- **L070 — Zombie Pleco:** *Hypancistrus* sp. from the Rio Tapajós near Santarém; reports range from about 12 to 18 cm, with 80–100 cm aquarium guidance. Warm, oxygen-rich water, caves and sinking animal foods are important. Cave spawning and male brood care are reported.
- **L071/L181/L249 — Peppermint Bristlenose:** one undescribed *Ancistrus* allocation, not three species. Adult size reported around 25–30 cm, 120 cm aquarium baseline. Preserve code-specific collection locality; do not confuse with L183 *Ancistrus dolichopterus*.
- **L072 — Yellow Prince Tiger Pleco:** undescribed *Peckoltia* sp. from Rio Tocantins near Cametá; around 12 cm, 80 cm aquarium baseline, 25–29°C and pH 5.5–7.5. Omnivorous; peaceful small-group keeping is reported.
- **L075 — Para Pleco:** *Peckoltia sabaji* Armbruster, 2003. L075, L124 and L301 are linked identifiers; LDA02 is a separate LDA code associated with the same species. Formal description reports Guyana Shield drainages and a maximum 19.77 cm standard length; aquarium sources commonly cite 20–25 cm total length. Plant/aufwuchs-oriented with animal foods accepted.
- **L076 — Orange-seam Pleco:** undescribed orange-fringed form, usually listed as *Peckoltia* sp., around 12–15 cm. L099 is reported by some specialist sources as a colour form of L076; AA's existing L099 candidate remains separate pending explicit duplicate-allocation reconciliation. L265 is a similar-looking but geographically separate form and stays distinct.
- **L077 — Bruno Pleco:** undescribed *Hypostomus* in the cochliodon group from the Rio Parnaíba basin. Sources disagree over whether L077 is linked to L137 *Hypostomus soniae* from the Tapajós. Keep the AA L077 and L137 candidates separate pending specimen/locality reconciliation; do not conflate standard length and total length.
- **L078 — Velhomonge Pleco:** specialist L-number records identify L078 as *Hypostomus velhomonge*, distributed across tributaries of the Rio Parnaíba basin in Maranhão and Piauí. Reported around 30 cm and 150 cm aquarium baseline.
- **L087 — Iron-faced Pleco:** undescribed *Hypostomus* sp. from Rio Xingu near Altamira; reported 25–30 cm, 150 cm tank baseline, 26–30°C and pH 5.5–7.5. Captive breeding is not established.
- No L-number alone is treated as proof of species identity. All uncertain aliases and taxonomic placements remain flagged rather than being silently consolidated.

### Sources for L068–L087

- Welsfans — L-number database, L068–L078: https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/
- Welsfans — Baryancistrus sp. L068: https://www.suedamerikafans.de/wels-datenbank/welsart/?art=156
- L-Welse — L-number index: https://www.l-welse.com/index.php?page=l1
- L-Welse — Peckoltia sp. L069: https://www.l-welse.com/reviewpost/showproduct.php/product/81
- Welsfans — Ancistomus/Peckoltia sp. L069: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=157
- ScotCat — Hypancistrus sp. L070: https://www.scotcat.com/loricariidae/hypancistrus_sp_l70.htm
- L-Welse — Hypancistrus sp. L070: https://www.l-welse.com/reviewpost/showproduct.php/product/82
- ScotCat — Ancistrus sp. L071: https://www.scotcat.com/loricariidae/ancistrus_sp_l71.htm
- Catfish Codex — Ancistrus sp. L071: https://catfishcodex.com/page-one/ancistrus/ancistrus-sp-l71/
- ScotCat — Peckoltia sp. L072: https://www.scotcat.com/loricariidae/peckoltia_sp_1072.htm
- Armbruster (2003) — Peckoltia sabaji, Zootaxa 344:1–12: https://doi.org/10.11646/zootaxa.344.1.1
- FishBase — Peckoltia sabaji: https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=862&genusname=Peckoltia&speciesname=sabaji
- Aquarium Glaser — L076/L099 colour-form interpretation: https://www.aquariumglaser.de/en/fisharchive/peckoltia-sp-l76-2/
- Catfish Codex — L076/L099: https://catfishcodex.com/page-one/peckoltia/peckoltia-sp-l76-l99/
- Seriously Fish — Hypostomus sp. L077/137: https://www.seriouslyfish.com/species/hypostomus-sp
- AquaInfo — L077/L137 interpretation: https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/
- L-Welse forum — Hypostomus velhomonge/L078 identification: https://www.l-welse.com/forum/showthread.php?t=37102
- Welsfans — Hypostomus sp. L087: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=175
- L-Welse — Hypostomus sp. L087: https://www.l-welse.com/reviewpost/showproduct.php/product/2/cat/2


## Pleco research batch L428–L437 — 28 December 2026

| L-number | Common name | Scientific identification used | Research points |
|---|---|---|---|
| L428 | Curuá Hypancistrus | *Hypancistrus* sp. | Rio Curuá near Alenquer; about 12 cm TL; 26–30°C; 80 cm aquarium reference; omnivorous; captive breeding unknown. |
| L429 | Jatapu Hypancistrus | *Hypancistrus* sp. | Rio Jatapu; about 12 cm TL; 26–30°C; pH 6.0–7.5; cave use; breeding reports conflict. |
| L430 | Jatapu Peckoltia | *Ancistomus* sp. (older trade label *Peckoltia* sp.) | Rio Jatapu; about 25 cm TL; 25–29°C; 150 cm aquarium reference; omnivorous. |
| L431 | Jatapu Lithoxus | *Lithoxus* sp. | Rio Jatapu; about 8 cm TL; 26–30°C; insectivorous; strong flow and oxygen. |
| L432 | Curuá Lithoxus | *Lithoxus* sp. / *Paralithoxus* sp. in conflicting sources | Rio Curuá; about 8 cm TL; 26–30°C; insectivorous; genus unresolved. |
| L433 | Maicuru Lithoxus | *Lithoxus* sp. / *Paralithoxus* sp. in conflicting sources | Rio Maicuru; about 8 cm TL; 26–30°C; insectivorous; genus unresolved. |
| L434 | Jauaru Lithoxus | *Lithoxus* sp. / *Paralithoxus* sp. in conflicting sources | Rio Jauaru/Jauari; about 8 cm TL; 26–30°C; insectivorous; genus unresolved. |
| L435 / LDA66 | Mazaruni-Rio Branco Paralithoxus | *Paralithoxus cf. raso* | Rio Branco and Mazaruni; about 7 cm TL; 23–27°C; pH 5.5–7.5; insectivorous; one identity with two allocation codes. |
| L436 | Maicuru Pseudancistrus | *Pseudancistrus* sp. | Rio Maicuru; over 20 cm TL; 26–30°C; 120 cm aquarium reference; predominantly aufwuchs/vegetarian. |
| L437 | Curuá Pseudancistrus | *Pseudancistrus* sp. | Rio Curuá; over 20 cm TL; 26–30°C; 120 cm aquarium reference; predominantly aufwuchs/vegetarian. |

### Identity and alias audit

- L430 is catalogued under *Ancistomus* sp. following the specialist database's current placement; *Peckoltia* sp. remains a legacy search alias.
- L432–L434 have conflicting generic placements across specialist databases. Keep the existing locality identities separate and expose the uncertainty rather than silently choosing a synonym.
- L435 and LDA66 identify the same *Paralithoxus cf. raso* allocation.
- L187 is reused for *Chaetostoma dorsale*, *C. pearsei* and an undescribed Rio Zuata form. They remain separate species-level records.
- L200 high-fin/L200a is *Iriancistrus demantoides* and low-fin L200 is *Iriancistrus subviridis* following the 2026 multilocus revision; retain the two species as separate records. AA's L200b label is an internal disambiguation and is not consistently documented as a standard L-number allocation.
- L413 and L416 refer to *Chaetostoma orientale*; retain L416 as an alias of the L413 canonical listing.
- L417 remains in the current *Spectracanthicus* generic concept; *Oligancistrus* is treated as a junior synonym of *Spectracanthicus*, not as a separate genus-level catalogue duplicate.

### Sources

- Welsfans L-number database: https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/?db_lnr_bis=500&db_lnr_von=401
- Welsfans L428: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=966
- Welsfans L429: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=967
- Catfish Codex L429: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-sp-l429/
- Welsfans L430: https://www.suedamerikafans.de/wels-datenbank/welsart/?art=872
- Welsfans L431: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=972
- L-Welse L432: https://www.l-welse.com/reviewpost/showproduct.php/product/1470
- L-Welse L433: https://www.l-welse.com/reviewpost/showproduct.php/product/1471
- L-Welse L434: https://www.l-welse.com/reviewpost/showproduct.php/product/1472/cat/all
- Welsfans L435/LDA66: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=77
- Welsfans L436: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=976
- Welsfans L437: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=980
- DATZ 11/2008 press review: https://www.suedamerikafans.de/datz-112008-wels-presseschau/
- DATZ 12/2009 press review: https://www.suedamerikafans.de/es/datz-122009-wels-presseschau/


## Allocation alias reconciliation — 28 December 2026

- **L448 / LDA67 / LDA68:** one *Panaqolus* sp. aff. *maccus* locality identity. LDA68 is now a searchable alias on L448; the separate candidate row is removed. L104/L105 remain separate pending stronger evidence.
- **L445 / L187a / Villavicencio I:** L187a and Villavicencio I are searchable aliases for *Chaetostoma joropo*.
- **L225 versus L442:** keep separate. Current taxonomy identifies L225 as *Dolichancistrus setosus* and L442 as *Dolichancistrus fuesslii*; an older allocation claim is insufficient to merge them.
- **L443 versus L187:** keep separate. L443 remains *Chaetostoma* sp. aff. *dorsale* from the upper Rio Meta and is not confirmed as the L187 *C. dorsale* from a different drainage.
- **L439 versus L491:** possible identity overlap remains unresolved; retain both until diagnostic evidence confirms an equivalence.


## Pleco research batch L449–L460 — 28 December 2026

| L-number | Common name | Scientific identification | Research notes |
|---|---|---|---|
| L449 | Meta Hypostomus | *Hypostomus* sp. | Probably Rio Meta; up to 40 cm is uncertain; 150 cm reference; 25–29°C, pH 6–7. |
| L450 | Santarém Hypancistrus | *Hypancistrus* sp. | Santarém/Tapajós; about 15 cm; 80–100 cm reference; 26–30°C; peaceful; captive breeding reported. |
| L451 | Santarém Peckoltia | *Peckoltia* sp. | Santarém; about 14 cm; 100 cm reference; 26–30°C; pH 5.5–7.5; roots and caves; breeding unknown. |
| L452 | Mustang Cactus Pleco | *Pseudacanthicus* sp. | Rio Tapiche; up to 32 cm; 150 cm reference; 25–29°C; pH 6–7.5; carnivorous and territorial. |
| L453 | Moa Pleco | *Panaqolus* sp. | Rio Moa; about 18 cm; 120 cm reference; 25–27°C; wood-dependent vegetarian diet; captive breeding unconfirmed. |
| L454 | Atabapo Debilittera Hypancistrus | *Hypancistrus cf. debilittera* | Rio Atabapo; 13–14 cm; 80 cm reference; 25–29°C; blackwater; cave spawner; keep separate from L129/L340/L474 populations. |
| L455 / L456 / L457 | Sacramento Rubbernose Pleco | *Chaetostoma sacramento* | Three historical L-numbers for one described species; about 15 cm; 100 cm reference; strong current and high oxygen; temperature sources conflict. |
| L458 | Peru I Tiger Panaqolus | *Panaqolus* sp. | Rio Itaya; about 12 cm; 80 cm reference; 26–29°C; wood-eater; distinct from L459. |
| L459 | Peru II Tiger Panaqolus | *Panaqolus* sp. | Rio Itaya; about 12 cm; 80 cm reference; 26–29°C; wood-eater; breeding report exists but details are limited. |
| L460 | Tigre Panaqolus | *Panaqolus* sp. | Rio Tigre; 12–15 cm; 80–100 cm reference; 25–29°C; pH 6–8; wood-eater. |

### Identity notes

- L455/L456/L457 are treated as one *Chaetostoma sacramento* identity in the 2024 species description and current specialist listings. Older hobby accounts debated whether the colour/locality forms were distinct; retain their trade labels as aliases and note the historical debate.
- L458 Peru I and L459 Peru II are separate Rio Itaya allocations, not synonyms.
- L454 is one locality form within the *Hypancistrus debilittera* group; do not merge it with L129, L340 or L474.
- L453 is distinct from other Rio Moa Panaqolus forms; do not merge based on shared river alone.

### Sources

- L-Welse L449: https://www.l-welse.com/reviewpost/showproduct.php/product/1610
- Welsfans L-number list: https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/?db_lnr_bis=500&db_lnr_von=401
- Welsfans L450: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=512
- L-Welse L451: https://www.l-welse.com/reviewpost/showproduct.php/product/1546
- ScotCat L452: https://www.scotcat.com/loricariidae/pseudacanthicus_sp_l452.htm
- Catfish Codex L452: https://catfishcodex.com/page-one/pseudacanthicus/pseudacanthicus-sp-l452/
- Catfish Codex L453: https://catfishcodex.com/page-one/panaqolus/panaqolus-sp-l453/
- Catfish Codex L454: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-cf-debilittera-l454/
- Meza-Vargas, Ramirez & Lujan (2024), *Chaetostoma sacramento*: https://zse.pensoft.net/article/118522/
- Aquarium Glaser L455/L456/L457: https://www.aquariumglaser.de/en/fisharchive/chaetostoma-sacramento-l455-l456-l457-2/
- Catfish Codex L455/L456/L457: https://catfishcodex.com/page-one/chaetostoma/chaetostoma-sp-l455/
- Panaqolus.at: https://www.panaqolus.at/panaqolus/
- L-Welse L459: https://www.l-welse.com/reviewpost/showproduct.php/product/1898
- Welsfans L460: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=49
- L-Welse L460: https://www.l-welse.com/reviewpost/showproduct.php/product/859
- DATZ 07/2013 press review: https://www.suedamerikafans.de/en/datz-072013-wels-presseschau/


## 28 December 2026 — additional Pleco identity reconciliations

- **Brilliant Bristlenose — L107/L184/LDA003:** specialist Ancistrus references group LDA003 and L184 with L107. Retain one canonical Brilliant Bristlenose record (`pleco-l107`); keep LDA003 and the former Black-and-white Bristlenose label searchable aliases. Sources: Ancistrus.at LDA003 and L107 profiles; Catfish Codex L107.
- **Joropo Rubbernose Pleco — L445/L187a/Villavicencio I:** retain the existing AA consolidation under `pleco-l445`. Some specialist references continue to treat L187a as an undescribed *Chaetostoma* form, while L-Welse and the prior AA allocation record associate it with *Chaetostoma joropo*. Preserve this disagreement in the profile; verify individual specimens by locality and diagnostic features rather than treating every L187a-labelled fish as proven.
- **Blue Panaque L239:** use *Iriancistrus beggini* following the 2026 multilocus revision that erected *Iriancistrus* and transferred *Baryancistrus beggini*. Older aquarium references may still use the former combination.
- **Blue Phantom L128:** retain the provisional trade identity. The 2026 revision's transfer of *Hemiancistrus subviridis* to *Iriancistrus* does not establish that L128 is conspecific.
- **Black Cactus Pleco L320:** retain *Pseudacanthicus* sp. L320. A historical proposed association with *P. fordi* is not sufficiently established for a species-level assignment.
- **Black-eyed Yellow Bristlenose L144:** describe the modern captive yellow form separately from the uncertain historical wild L144 identity; the L144 trade label is used inconsistently.



## 28 December 2026 — Pleco research batch 2 identity notes

- **L292 and L293:** both are distinct *Ancistrus* sp. identities from the Rio Aripuanã. L292 is the larger white-spotted form; do not merge the L293 allocation into it.
- **L308:** retain *Hypostomus* sp. L308. Its history includes incorrect photographs and an erroneous earlier L289 label; L289 is a separate Ancistrus allocation.
- **L311:** keep at *Hypostomus* sp. level. Aquarium Glaser notes that the match to *H. roseopunctatus* is uncertain because the Bahia export locality does not fit the described southern distribution.
- **L515:** retain *Panaqolus* sp. from the Rio Bodoquero. L-Welse reports a 10 cm fish, 80 cm tank reference and no successful captive breeding at the time of its record.
- **L146:** retain *Peckoltichthys cf. bachi*. Seriously Fish groups L146/L232 with *P. bachi*; Welsfans treats L146/LDA30 as cf. bachi and questions the L232 match. Keep the existing AA alias grouping but retain the uncertainty in the profile.
- **L461 and L462:** separate locality forms from the Rio El Fuerte and Rio Las Cascadas, respectively, within an undescribed cold-stream Ancistrini lineage.
- **L472:** keep *Pterygoplichthys cf. gibbiceps* separate from L165 pending confirmation.
- **LDA41:** retain *Chaetostoma* sp. LDA41. “Mato Grosso Bulldog Pleco” is a descriptive catalogue common name, not a verified established trade name.



## 28 December 2026 — Pleco research batch 3 identity notes

- **LDA78:** *Peckoltia brevis* is not the same as L205 according to L-Welse; keep the records separate despite older sources that group them.
- **L354:** the described species is *Spectracanthicus zuanoni*; some specialist databases use *Oligancistrus zuanoni*. L20 is a synonym/locality allocation for the same species.
- **L238:** *Delturus* sp. L238 and LDA040/LDA40 are one allocation.
- **LDA20:** *Peckoltia caenosa* is associated with both LDA20 and LDA21; keep one canonical record.
- **L523:** undescribed *Hemiancistrus* sp. from Uruguay's Rio Cuareim/Arroyo Catalán Grande; detailed DATZ water and breeding data remain to be verified.
- **L486:** retain conflicting adult-size and tank references (10 cm/100 cm versus 12–14 cm/80 cm); do not average them.
- **L504:** Chaquimayo mountain bristlenose is a small Peruvian Ancistrus with conflicting 22–27°C and 24–26°C references.
- **L463:** retain the seasonal temperature variation and different adult-size ranges reported by L-Welse and Ancistrus.at.
- **L270:** L307 and LDA76/LDA076 are synonyms of the Curuá Una Chocolate Zebra Pleco.
- **L474:** retain *Hypancistrus cf. debilittera* as a separate Cinaruco population; preserve lineages rather than merging it with L129/L340/L454.



## Common-name cleanup for remaining generic labels — 1 January 2027

A further scan found 32 active pleco records whose public labels were only an L-number plus a genus. The catalogue now uses a source-backed English common name where one is available. For records without a published English common name, it uses a locality-based working name so the public label is distinguishable without pretending it is an established trade name. L358 is Jamanxim Peckoltia (L358), a locality-based working name from the Rio Jamanxim; no established English trade name was found.

| L-number | Public catalogue name | Evidence / qualification |
|---|---|---|
| L033 | White-spotted Delta-tail Catfish | Translation of L-Welse's *Weißflecken-Deltaschwanzwels*. |
| L052 | Atabapo Butterfly Pleco | Rio Atabapo/Orinoco locality form of *Dekeyseria picta*; use locality name. |
| L154 | Orinoco Sailfin Pleco | *Pterygoplichthys multiradiatus*; Welsfans and Aquarist Atlas list Orinoco Sailfin Catfish/Pleco. |
| L168 | Rio Negro Butterfly Pleco | Rio Negro locality form of *Dekeyseria picta*; historical name *D. brachyura* is synonymised under *D. picta*. |
| L197 / L269 | Pineapple Pleco | Specialist hobby source uses Pineapple Pleco for both; L197 remains provisional Ancistrini sp., L269 is described as *Spectracanthicus immaculatus*. Do not merge until their relationship is established. |
| L054 / L055 / L057 | Araguari Hypostomus / Araguari Peckoltia / Araguari Baryancistrus | Separate genera and records from the Rio Araguari; locality-based working names. |
| L060 | Filament Pleco | Translation of L-Welse's *Filament-Schilderwels*; specialist profile identifies *Hypostomus nematopterus*. |
| L061 | Pantanari Peckoltia | Rio Pantanari locality; working name. |
| L078 | Parnaíba Hypostomus | Rio Parnaíba drainage; working name. Aquarist Atlas lists *Hypostomus velhomonge* for L078, but AA retains its existing species-level uncertainty pending taxonomic review. |
| L079 / L179 | Tocantins Cactus Pleco | Both are separate *Pseudacanthicus* forms from the Tocantins; keep their L-codes distinct. |
| L080 | Tiger Dwarf Pleco | Translation of L-Welse's *Tiger-Zwergschilderwels*. |
| L084 | Nova Marabá Baryancistrus | Rio Tocantins basin near Nova Marabá; working name. |
| L099 | Anapu Peckoltia | Rio Anapu locality; working name. |
| L105 | Orinoco Clown Pleco | *Panaqolus cf. maccus* from the Orinoco near Puerto Ayacucho; specialist sources use Clown Pleco as a synonym, but retain the cf. identification. |
| L117 / L118 / L119 | Guyana Hypostomus | All three were introduced as *Hypostomus* sp. from Guyana; the L-code distinguishes each form because no separate English common names were verified. |
| L130 / L132 / L139 | Itaituba Pleco / Cupari Pleco / Itaituba Cochliodon | Translations or locality-based names for separate Tapajós-basin forms. L139 is placed as *Cochliodon* sp. following Welsfans. |
| L143 | Altamira Pseudancistrus | Welse.net lists L143 as *Pseudancistrus* sp. (possibly Altamira/Rio Xingu), correcting the previous Lasiancistrus label. |
| L170 | Abacaxis Peckoltia | Rio Abacaxis locality; working name. |
| L175 | Xingu Oligancistrus | L-Welse lists L175 as *Oligancistrus* sp.; do not label it *Spectracanthicus*. |
| L192 | Guárico Hypostomus | Río Guárico / Guariquito locality; working name. |
| L205 | Ucayali Peckoltia | Río Ucayali locality; working name. |
| L296 / L298 | Aripuanã Panaqolus / Aripuanã Hypostomus (L298) | Rio Aripuanã locality; retain separate genera and identities. L308 is another Rio Aripuanã Hypostomus record, so L298 keeps its code in the public name to prevent duplicate common-name titles. |
| L297 | Aripuanã Hypancistrus | Rio Aripuanã locality; ScotCat records the common name as L297 only, so this is a locality-based working name. |
| L331 | Magdalena Hypostomus | Rio Magdalena / Rio Meta locality; working name. |
| L332 | White-rimmed Broadhead Pleco | Translation of Welsfans' *Weißsaum-Breitkopfharnischwels*. |
| L337 | Lajeado Lasiancistrus | Rio Lajeado locality; working name. |
| L341 | Tarapoto Panaqolus | Tarapoto, San Martín, Peru locality; working name. |
| L356 | Marajó Hypostomus | Ilha Marajó locality; working name. |
| L358 | Jamanxim Peckoltia (L358) | Rio Jamanxim locality; working name. |

### Sources checked for these names and corrections

- L-Welse — L060 *Hypostomus nematopterus*: https://www.l-welse.com/reviewpost/showproduct.php/product/72/cat/all
- L-Welse — L033 *Lasiancistrus* sp.: https://www.l-welse.com/reviewpost/showproduct.php/product/44/cat/all
- L-Welse — L080 *Peckoltia* sp.: https://www.l-welse.com/reviewpost/showproduct.php/product/92
- L-Welse — L130 Itaituba *Hypostomus*: https://www.l-welse.com/reviewpost/showproduct.php/product/142/cat/47
- L-Welse — L132 Cupari *Hypostomus*: https://www.l-welse.com/reviewpost/showproduct.php/product/144/cat/all
- Welsfans — L139 *Cochliodon* sp.: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=228
- Aquarist Atlas — L078 *Hypostomus* locality and current genus assignment: https://www.aquaristatlas.com/plecos/l-numbers/
- Welsfans — L084 *Baryancistrus*: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=171
- Welsfans — L105 *Panaqolus cf. maccus*: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=193
- L-Welse — L105 *Panaqolus* sp.: https://www.l-welse.com/reviewpost/showproduct.php/product/117/cat/all
- Welse.net — L117–L119, L130–L132, L143, L170, L175, L179 and other L-number locality records: https://www.welse.net/seiten/l_nummern_liste101bis200.htm
- Welse.net — L331, L332, L337, L341 and L356 locality records: https://www.welse.net/seiten/l_nummern_liste301bis400.htm
- Welsfans — L332 *Parancistrus* sp.: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=423
- Welsfans — L296 and L341 *Panaqolus*: https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=Panaqolus
- Welsfans — L297 *Hypancistrus*: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=387
- ScotCat — L297 common name is listed as L297: https://www.scotcat.com/loricariidae/hypancistrus_sp_l297.htm
- Welsfans — L337 *Lasiancistrus*: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=428
- Welsfans — L179 *Pseudacanthicus*: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=269
- AquaInfo — L358 *Peckoltia* sp. from Rio Jamanxim: https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/
- Seriously Fish — *Dekeyseria picta* including L052 and L168, 2026 revision: https://www.seriouslyfish.com/species/dekeyseria-picta/
- ScotCat — 2018 redescription and synonymy of *Dekeyseria brachyura* under *D. picta*: https://www.scotcat.com/loricariidae/dekeyseria_picta.htm
- Welsfans — *Pterygoplichthys multiradiatus* L154 / Orinoco Sailfin Catfish: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=241
- Aquarist Atlas — Orinoco Sailfin Catfish L154: https://www.aquaristatlas.com/plecos/pterygoplichthys-multiradiatus/
- Catfish Codex — Pineapple Pleco common name and L197/L269 comparison: https://catfishcodex.com/page-one/spectracanthicus/spectracanthicus-immaculatus-l269/
- ScotCat — *Spectracanthicus immaculatus* L269: https://www.scotcat.com/loricariidae/spectracanthicus_immaculatus.htm
- ScotCat — L079 *Pseudacanthicus*: https://www.scotcat.com/loricariidae/pseudacanthicus_sp_l79.htm

- Welsfans — L439–L491 L-number database (L491 is *Pseudancistrus* sp. from Rio Jauaperi): https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/?db_lnr_bis=500&db_lnr_von=401
- Save the Little Fish — L439 Leaf Stream Pleco: https://savethelittlefish.org/species/?all=1&by=genus&g=Pseudancistrus
- AquaFisher — L439 Rio Jauaperi; L446 Villavicencio III; L447 separate *Chaetostoma* sp.: https://aquafisher.org/en/haratsinovyie-ryibki/l-numbers-loricariidae/
- L-Welse — L446 *Chaetostoma* sp. “Villavicencio III”: https://www.l-welse.com/reviewpost/showproduct.php/product/1612
- DATZ 11/2010 summary — L446 and L447 are separate bycatch allocations associated with different Meta-region species: https://www.suedamerikafans.de/datz-112010-wels-presseschau/
- AquaInfo — LDA50 is *Hypostominae* sp. and cannot be assigned to an existing genus: https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/


## 2027-01-01 audit continuation — L089/LDA93, LDA50 and Meta/Jauaperi forms

- **L089 versus LDA93 — keep separate.** Ancistrus.at identifies L089 as the Honeycomb-patterned Ancistrus and LDA93 as the Purus Bristlenose. It explicitly warns that LDA93 has sometimes been misidentified as L089. L089 is recorded by Welsfans as exported via Manaus; its exact natural collection locality is uncertain. Older trade material associates L089 with the Purus, but that is not sufficient to overwrite the separate LDA93 identification. Use **Honeycomb-patterned Ancistrus (L089)** and **Purus Bristlenose (LDA93)**.
- **LDA50 — remove the unsupported Mazaruni label.** AquaInfo describes LDA50 as *Hypostominae* sp. that cannot be assigned to an existing genus, with Guyana/export-through-Recife provenance; Welsfans instead records a Recife/Brazil locality. Neither source supports a Mazaruni collection locality or an established English common name. Use the neutral identifier-led label **Unplaced Hypostominae (LDA50)** and retain the provenance conflict as unresolved.
- **L439 versus L491 — likely overlap, not yet a safe merge.** DATZ 10/2016 summary says L491 from the Rio Jauaperi is highly likely identical to L439. Welsfans records both from the same river and flags “identical?”, but also notes a different spotting distribution on L491. Keep both codes provisionally until comparative diagnostic material resolves whether this is one variable species or two forms; make the likely overlap visible in both profiles.
- **L446 versus L447 — keep separate.** DATZ 11/2010 summary says L446 is bycatch with L445, whereas L447 is bycatch with L443 and L444. L-Welse documents L446 as “Villavicencio III”; Welsfans lists L447 separately from the same broad Rio Meta basin. No established English common name for L447 was located; treat “Rio Meta Rubbernose” as a descriptive working label, not a verified original trade name.

Sources:
- Ancistrus.at — L089 Honeycomb-patterned Ancistrus: https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l089/
- Ancistrus.at — LDA93 Purus Bristlenose and misidentification warning: https://www.ancistrus.at/en/ancistrus/ancistrus-sp-lda093/
- Welsfans — L089 locality/export record: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=177
- AquaInfo — LDA50 and L-number explanations: https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/
- Welsfans — LDA50 record: https://www.suedamerikafans.de/en/wels-datenbank/lda-nummern/
- DATZ 10/2016 summary — L439/L491 likely identity: https://www.suedamerikafans.de/datz-102016-wels-presseschau/
- Welsfans — L439: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=978
- Welsfans — L491: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=2471
- DATZ 11/2010 summary — L446/L447 separate bycatch: https://www.suedamerikafans.de/datz-112010-wels-presseschau/
- L-Welse — L446 / Villavicencio III: https://www.l-welse.com/reviewpost/showproduct.php/product/1612
- Welsfans — L447: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=1166


## 2027-01-01 — L224/L388 species reconciliation

- **Merge L224 and L388 under one *Hypostomus latirostris* record.** Zawadzki et al.'s 2018 redescription cites the older L224 and L388 photographs as records of *H. latirostris*. L-Welse explicitly states L388 is identical to *H. latirostris*, despite some colour variation. Keep L224 as the canonical catalogue ID and make L388 a searchable alias; display both codes together. The species is formally described, so replace the provisional *Hypostomus* sp. label with *Hypostomus latirostris*.
- **Keep L389 separate.** It remains an undescribed Rio Cuiabá *Hypostomus* allocation; specialist sources mention a possible relationship to *H. renestoi* but do not establish identity with L224/L388.
- **Do not merge L233.** *Hypostomus fuscomaculatus* is a distinct described species; the L224/L233 historical confusion has already been corrected.

Sources:
- Zawadzki et al. (2018), *Redescription of Hypostomus latirostris (Regan, 1904) with the recognition of a new species of Hypostomus from the upper rio Paraguay basin*: https://www.scielo.br/j/ni/a/jgvrs355wrWH8kCRTbsqGkG/
- L-Welse — L388, identity with *H. latirostris*: https://www.l-welse.com/reviewpost/showproduct.php/product/404
- Welsfans — *Hypostomus latirostris*: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=1541
- Welsfans — L389, possible *H. renestoi* similarity: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=480


## 2027-01-01 — L152 common-name disambiguation

- Rename L152 from the generic **Pineapple Pleco** to **Orinoco Pinecone Pleco (L152)**. Welsfans records L152 as *Pseudorinelepis* sp. from the Río Apure in Venezuela and lists “Orinoco Pinecone Pleco” as its synonym/common name. Aquarium Glaser distinguishes the Orinoco L152 form from the Demini L095 form by locality and colour; do not merge them.
- Keep L152 separate from L197/L269. Those are *Spectracanthicus* trade forms that also circulate under “Pineapple Pleco”; shared hobby wording is not species identity.
- Keep the scientific label *Pseudorinelepis* sp. until a species-level identification is supported. Add “Pineapple Pleco” as a searchable trade alias, not the primary public title.

Sources:
- Welsfans — *Pseudorinelepis* sp. L152 / Orinoco Pinecone Pleco: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=242
- Aquarium Glaser — L095 and L152 are distinct locality forms: https://www.aquariumglaser.de/fischarchiv/pseudorinelepis-sp-l95a/
- Catfish Codex — L197/L269 Pineapple Pleco trade-name overlap: https://catfishcodex.com/page-one/spectracanthicus/spectracanthicus-immaculatus-l269/


## 2027-01-02 — L027 Royal Panaque locality group versus L488 Aripuanã form

- **Keep L027 and L488 as separate catalogue identities. Do not merge L488 into the L027 locality group or make it an L027 alias.** L027 is a locality-coded complex of large striped Royal Panaque populations associated with the Xingu, Tapajós, Tocantins, Araguaia and related rivers. The Rio Aripuanã L488 form was separately introduced in DATZ 09/2016 and is treated as its own L-number by L-Welse and Welsfans.
- **L488 identity remains qualified:** L-Welse lists *Panaque* sp. L488 from the Rio Aripuanã and describes a dentition pattern that differs from the named *P. armbrusteri* populations; it notes L488 resembles the *P. nigrolineatus* group in reduced tooth count and tooth-row arrangement. Welsfans groups it as *Panaque cf. armbrusteri* L488. Retain the app's provisional *Panaque* cf. identification as disputed, rather than upgrading it to *P. armbrusteri* or equating it with L027.
- **L027 is not one uniform locality population.** Keep locality qualifiers (Xingu, Tapajós, Tocantins, Araguaia and other named forms) where known. The 2010 description of *Panaque armbrusteri* is based on the Tapajós population; sources discuss possible related Xingu/Tocantins/Araguaia populations but leave some as *cf.* forms. Do not collapse all L027 trade forms into the formally described Tapajós species without locality evidence.
- **Size caution:** specialist sources give large adult sizes for this group (often 40–60 cm), but reported figures differ by source and locality. Do not use a single 35 cm retailer value as the group-wide maximum. The Aripuanã L488 record is reported around 40 cm in L-Welse, while Welsfans lists 60 cm; preserve the conflict until species-level evidence resolves it.

Sources:
- L-Welse — *Panaque* sp. L488, Rio Aripuanã, diagnostic dentition and husbandry: https://www.l-welse.com/reviewpost/showproduct.php/product/2199/cat/all
- Welsfans — Panaque genus/L-number comparison, separating *P. armbrusteri* L27 from *Panaque cf. armbrusteri* L488: https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=Panaque
- Welsfans — L-number index, L488 locality and size: https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/
- DATZ 09/2016 summary — L488 first introduced as a new Rio Madeira Panaque form: https://www.suedamerikafans.de/en/datz-092016-wels-presseschau/
- Lujan, Hidalgo & Stewart (2010), *Panaque armbrusteri* description; L-Welse entry for Xingu form: https://www.l-welse.com/reviewpost/showproduct.php/product/38/cat/42
- Aquarium Glaser — Royal Panaque locality populations and L488 distinction: https://www.aquariumglaser.de/en/10-catfishes/l330-scientifically-described-panaque-nigrolineatus-laurafabianae/


## 2027-01-02 — L454, L474 and L527 Hypancistrus locality audit

- **Keep L454, L474 and L527 as separate catalogue records.** They are not interchangeable trade aliases and should not be merged into one fish listing.
- **L454** is the Atabapo form, *Hypancistrus cf. debilittera*, from the Río Atabapo. Catfish Codex describes it as the largest of the commonly discussed debilittera-complex forms (about 13–14 cm), with larger eyes and a distinctive upper/lower jaw tooth count; Welsfans records about 13 cm total length and an 80 cm aquarium reference.
- **L474** is the Cinaruco/Sinaruco form from Venezuela. Catfish Codex distinguishes it by a higher upper-jaw tooth count and smaller adult size (around 9–11 cm); Welsfans records about 11 cm and a 60 cm aquarium reference. It is treated by Catfish Codex as part of the *H. debilittera* species complex, but the population identity remains locality-specific.
- **L527** is the Vaupés form from the Río Vaupés near Mitú, Colombia. Welsfans records it separately at about 10 cm and a 60 cm aquarium reference, with breeding unknown. Do not absorb it into the L454 or L474 records merely because it is placed near the *H. debilittera* group in some specialist lists; the evidence retrieved does not establish that it is the same species or population.
- **Breeding safeguard:** Catfish Codex specifically warns that the similar debilittera forms can hybridise and recommends maintaining known localities/lineages separately. Preserve L-number and collection-line records; do not recommend mixing L129/L340/L454/L474 forms for breeding.
- **Measurement caution:** Welsfans presents lengths as total length. Catfish Codex gives approximate maximum sizes and occasionally inconsistent L474 comparisons within its text. Keep the source-specific values visible in the research record rather than averaging them.

Sources:
- Catfish Codex — L454: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-cf-debilittera-l454/
- Catfish Codex — L474: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-cf-debilittera-l474/
- Catfish Codex — L340 comparison and debilittera complex: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-cf-debilittera-l340/
- Welsfans — Hypancistrus genus comparison, L454/L474/L527 localities, lengths and aquarium references: https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=hypancistrus
- Welsfans — L454 detailed profile and breeding record: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=1065
- Armbruster et al. (2007), original *Hypancistrus* species descriptions: https://webhome.auburn.edu/~armbrjw/Hypancistrus4.pdf


## 2027-01-02 — L163 versus L424 Portel Ancistomus

- **Keep L163 and L424 as separate catalogue records for now.** Both are reported from the Rio do Pará near Portel and both are provisionally compared with *Ancistomus feldbergae*, but the available specialist evidence does not establish that they are the same form.
- L-Welse distinguishes L424 from the Xingu L012/L013 form by its more strongly contrasted, sharper and more colourful pattern, and documents cave spawning with male egg guarding. It separately lists L163 as a Rio do Pará form and describes its stronger colours/larger spots relative to L012/L013. Welsfans marks L163 and L424 as “identical?” in each other's similar-species lists, which is a question, not confirmation.
- Seriously Fish treats L163 as an undescribed *Ancistomus* sp. and notes that it is often confused with L013; L163 retains its spots as it matures while L013 tends to become duller. This supports careful separation from the Xingu L012/L013 record, not a merge.
- **Taxonomic label:** retain *Ancistomus cf. feldbergae* as a provisional comparison for L163/L424 where currently used, not an unqualified *A. feldbergae*. The formally described *A. feldbergae* (L012/L013) is associated with the Xingu/Iriri system; Portel forms need further taxonomic comparison.
- **Size conflict:** Welsfans lists about 15 cm total length for L163 and 20 cm for L424; Seriously Fish gives L163 110 mm standard length. Do not compare SL and TL as identical measures or flatten these values into one range.

Sources:
- L-Welse — L163, locality, trade misidentification and breeding notes: https://www.l-welse.com/reviewpost/showproduct.php/product/177/cat/35
- L-Welse — L424, distinct pattern and cave-breeding notes: https://www.l-welse.com/reviewpost/showproduct.php/product/1422/cat/35
- Welsfans — L163, “identical?” comparison with L424: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=253
- Welsfans — L424, “identical?” comparison with L163: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=902
- Seriously Fish — L163 identity, L013 confusion and SL measurement: https://www.seriouslyfish.com/species/ancistomus-sp-l163
- Oliveira et al. (2012), description of *Ancistomus feldbergae*; distribution context is also summarised by Welsfans: https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=Ancistomus



## 2027-01-02 — L294, L426/LDA31 and L102/L501 identity cross-check

### L240/L241 and L294 — Orinoco versus Brazilian Vampire Plecos
- The current catalogue correctly retains **L240 and L241 together** under the canonical Orinoco Vampire Pleco record (pleco-l240), with both codes searchable. The existing merge is supported by the current research note: both are Venezuelan upper-Orinoco forms and Fauna Tropica treats them as one variable trade identity, while the reported phenotype differences remain noted.
- **L294 remains separate** as Galaxy Vampire Pleco (pleco-l294). Seriously Fish lists L294 as a fourth undescribed *Leporacanthicus cf. galaxias* variant, originating in Brazil, and says very little reliable information is available. It is not a synonym of L240/L241 or the described *L. galaxias* L029. Do not create a speculative alias or merge it based only on genus and trade-name similarity.
- Size: the described *L. galaxias* has reported maxima of 25 cm SL (Seriously Fish) and 30 cm in ScotCat; those figures must not be transferred automatically to L294, for which species-specific size evidence remains inadequate.

### L426 and LDA31 — two Panaqolus cf. albomaculatus locality forms
- **Keep L426 and LDA31 separate.** Welsfans lists both as *Panaqolus cf. albomaculatus*, but records different localities: L426 from the Río Marañón (between the Río Tigre confluence and Yurimaguas, Loreto), while LDA31 is from the Río San Alejandro in the Ucayali system. Welsfans gives approximately 15 cm TL and a 100 cm aquarium length for L426, versus approximately 14 cm TL and an 80 cm aquarium length for LDA31.
- The locality difference is material. LDA31's original hobby account independently records the San Alejandro locality and approximately 12–15 cm adult length. The 2013 aquarium-club paper also treats LDA31 as a separate San Alejandro form. Do not merge these as aliases without taxonomic evidence that the two geographically distinct populations are conspecific and represent one trade identity.
- L426 is already represented by pleco-l426; LDA31 remains its own pleco-lda31 catalogue record. No alias mapping should connect them.

### L102 and L501 — Snowball versus Mitu Hypancistrus
- **Keep L102 and L501 separate.** L102 is the Rio Negro (Brazil) Snowball form, usually with larger white spots and a compact body. L501 is the Mitu/Cuduari rapids form in Colombia, often with smaller orange-pink spots and a different dorsal-fin pattern. Aquarium Glaser explicitly separates the forms by locality and appearance, while noting that imported batches can show transitional pattern variation.
- Catfish Codex says it is possible that L102 and L501 may both be forms of *H. inspector*, but stresses the morphological differences and advises against mixing types. The species identity therefore remains qualified: retain L102 as *Hypancistrus cf. inspector* and L501 as *Hypancistrus cf. inspector* only if the app's current working label requires it, but never use one L-number as an alias for the other.
- The described *H. inspector* type locality is the Casiquiare region, distinct from the Rio Negro L102 and Mitu L501 trade localities. Do not upgrade either trade form to unqualified *H. inspector* solely from the shared common name “Snowball/Inspector”.
- Size evidence varies: L102 is commonly reported around 15 cm, with some accounts up to 18–20 cm; Seriously Fish gives 160 mm SL. L501 trade specimens are often reported around 10–15 cm, while broader group sources mention up to 20 cm. Keep SL and TL separate and avoid copying the upper group figure into L501's confirmed maximum.

Sources:
- Seriously Fish — *Leporacanthicus galaxias*, L007/L240/L241/L294 variant distinction and sparse L294 information: https://www.seriouslyfish.com/species/leporacanthicus-galaxias
- ScotCat — *Leporacanthicus galaxias*, morphology and size context: https://www.scotcat.com/factsheets/leporacanthicus_galaxias.html
- Welsfans — *Panaqolus* genus list, L426 and LDA31 localities, lengths and aquarium lengths: https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=Panaqolus
- Welsfans — LDA31 detailed record: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=67
- Welse.net — LDA31 hobby account, Río San Alejandro and 12–15 cm: https://www.welse.net/seiten/lda31.htm
- Aquarium club 2013 paper — LDA31 San Alejandro form and size: https://aquarienverein-helmstedt.de/onewebmedia/ACARA-Post/ACARA-Post-2013/Acara-Post%202013.pdf
- Catfish Codex — *H. inspector* identity debate and L102/L501 caution: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-inspector/
- Catfish Codex — L102: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-cf-inspector-l102/
- Seriously Fish — *Hypancistrus inspector* L102, 160 mm SL and habitat: https://www.seriouslyfish.com/species/hypancistrus-inspector
- Aquarium Glaser — L102 Rio Negro form: https://www.aquariumglaser.de/en/fisharchive/hypancistrus-inspector-l102-snowball-pleco-2/
- Aquarium Glaser — L501 Mitu/Cuduari form: https://www.aquariumglaser.de/en/10-catfishes/10b-catfishes-suckermouths-plecos-and-l-numbers/l501-hypanacistrus-sp-mitu-2/



## 2027-01-02 — L043/L045, L461/L462 and L048/L133 cross-check

### L043 and L045 — Mana and Crique Cacao Ancistrus
- **Keep L043 and L045 separate.** L043 is from the Mana basin; L045 is from Crique Cacao in the Comté drainage, French Guiana. Specialist L-number lists consistently keep the codes separate.
- L043 identification is not fully settled. Ancistrus.at uses *Ancistrus* sp.; L-Welse lists *Ancistrus cf. leucostictus*. AA now records *Ancistrus cf. leucostictus* only as a provisional comparison, not a confirmed species identification. Ancistrus.at gives about 12–13 cm and an aquarium length from 80 cm; L-Welse gives about 13 cm and from 80 cm.
- L045 is *Ancistrus* sp. in specialist references, with a distinctive brown body covered in numerous pale dots and a light reddish-brown caudal-fin seam in juveniles/subadults. Ancistrus.at and Welsfans give about 12–13 cm and an aquarium length from 80 cm. Keep this diagnosis separate from L043.
- Sexing, feeding, lifespan and captive breeding data remain incomplete at species/L-number level; do not transfer generic Ancistrus assumptions as confirmed species-specific facts.

### L461 and L462 — two Bolivian mountain-stream Ancistrini
- **Keep L461 and L462 separate.** Welsfans records L461 from Río El Fuerte near Samaipata at about 10 cm TL and L462 from Río Las Cascadas at about 10 cm TL. Both are in Santa Cruz, Bolivia, but they are separate collection localities with distinct L-codes and are not synonyms.
- Welsfans describes both as undescribed Ancistrini, notes their similarity, and gives 80 cm aquarium-length references. These are specialist reference recommendations, not volume recommendations; AA should express aquarium size in litres only if a researched volume can be justified from footprint and water height.
- Both have incomplete species-specific husbandry and breeding data. Do not infer that one locality form has the same water chemistry, temperature or breeding response as the other without evidence.

### L048 and L133 — Golden Cloud complex: related species assignment, distinct locality forms
- **Keep L048 and L133 as separate catalogue records.** L133 is the described *Scobinancistrus pariolispos* type-species trade form associated with the Tocantins/Tapajós/Itacaiúnas region; L048 is the Xingu/Iriri form generally listed as *S. cf. pariolispos* or *Scobinancistrus* sp.
- The distinction is not a proven separate-species split. The Brazilian Xingu field report says it could not distinguish the commercial L048/L253 forms in the field and that some spot-colour differences may be population variation; a separate Iriri form may also exist. Other sources identify L048 as *S. cf. pariolispos*, while the described *S. pariolispos* type locality is Tocantins.
- The Catfish Study Group comparison illustrates locality-associated colour patterns: L133 (Tocantins), L048 (Xingu) and L368 (Tapajós). The conservation review reports morphological variation associated with locality and suggests possible genetically distinct subpopulations. Keep locality-coded entries separate in the app even though the species complex may be conspecific or closely related.
- Size: FishBase reports *S. pariolispos* to 27 cm TL; ScotCat gives 25 cm; Welsfans lists approximately 40 cm for L133 and L048, and a 150 cm aquarium-length reference. Preserve this conflict and measurement basis; do not copy a 40 cm specialist estimate into the typical adult range without further validation.

Sources:
- Ancistrus.at — L043: https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l043/
- L-Welse — L043, *Ancistrus cf. leucostictus*: https://www.l-welse.com/reviewpost/showproduct.php/product/55
- Ancistrus.at — L045: https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l045/
- Welsfans — L045: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=132
- Welsfans — L461: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=1613
- Welsfans — L462: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=1614
- Welsfans — *Scobinancistrus* genus comparison, L048/L133: https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=Scobinancistrus
- Welsfans — L133: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=208
- Welsfans — L048: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=136
- IBAMA Xingu field report (2008), L048/L253 population and spot-pattern observations: https://piwik.ibama.gov.br/phocadownload/peixesornamentais/2008/2008-relatorio_xingu.pdf
- Catfish Study Group Journal, locality comparison of L133/L048/L368: https://www.catfishstudygroup.org/pdf/journal/2016_3.pdf
- Brazilian recovery plan for Xingu/Tapajós fishes, *S. pariolispos* range and locality-linked colour variation: https://www.gov.br/mma/pt-br/composicao/sbc/dpes/planos-de-recuperacao-para-especies-aquaticas-ameacadas-de-extincao/plano_de_recuperacao_peixes_do_xingu_e_tapajos.pdf
- FishBase — *S. pariolispos*, 27 cm TL: https://www.fishbase.org/summary/53555
- ScotCat — *S. pariolispos*, 25 cm: https://www.scotcat.com/loricariidae/scobinancistrus_pariolispos.htm


## 2027-01-02 — Jari Baryancistrus L219/L319/L323/L324 correction

- **Canonical *Baryancistrus hadrostomus* record:** retain L219 as the canonical catalogue ID; L323 and L324 are searchable aliases of this same described species. L-Welse explicitly lists L219, L323 and L324 as synonyms under *B. hadrostomus*. Welsfans' L323/L324 pages identify the same described species and list L219 as a possible identical trade form; the 2019 species description is the taxonomic authority. Do not keep L323 or L324 as independent catalogue records.
- **L319 is a different species:** *Baryancistrus micropunctatus* (de Oliveira, Rapp Py-Daniel & Oyakawa, 2019), from the Jari/Iratapuru system. It is sympatric with *B. hadrostomus* and is explicitly listed separately in specialist records. Do not merge L319 with L219/L323/L324.
- **Size and measurement caution:** Welsfans gives L319 about 30 cm total length and a documented standard length of 189.9 mm; Aquarist Atlas gives a scientific size of 15 cm standard length. These are not directly interchangeable measurements. Retain the source-specific SL/TL distinction and do not publish a false averaged value.
- **L319 husbandry evidence:** Welsfans lists 26–30°C, pH 5.0–7.0, a 200 cm aquarium-length reference and mostly vegetarian feeding; small groups are recommended. The available Aquarist Atlas account describes the species as a periphyton/biofilm grazer by genus/microhabitat inference, not from a published gut-content study. Captive breeding and sex differences remain unverified at species level.
- **Repository correction:** the clearance register now removes the independent L323/L324 rows, lists L323/L324 as aliases on L219, and upgrades L319 to *B. micropunctatus*. The image backlog now uses the canonical L219 image slot for the L323/L324 alias forms.

Sources:
- de Oliveira, R.R., Rapp Py-Daniel, L. & Oyakawa, O.T. (2019), “Two New Species of the Armored Catfish Genus *Baryancistrus* ... from Jari River, Amazon Basin, Brazil,” Copeia 107(3):481–492, DOI: https://doi.org/10.1643/CI-19-201
- L-Welse — *Baryancistrus hadrostomus* L324; synonyms L219/L323/L324: https://www.l-welse.com/reviewpost/showproduct.php/product/339
- Welsfans — *Baryancistrus micropunctatus* L319: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=410
- Welsfans — *Baryancistrus hadrostomus* L323: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=414
- Welsfans — *Baryancistrus hadrostomus* L324: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=415
- Aquarist Atlas — *Baryancistrus micropunctatus*: https://www.cichlidatlas.com/plecos/baryancistrus-micropunctatus/

## 2027-01-02 — L429/L489 and L405/L498 locality verification

### L429 and L489 — two Hypancistrus forms from the Rio Jatapu

- **Keep L429 and L489 as separate trade/locality records.** Catfish Codex reports L429 from the Rio Jatapu during a 2008 expedition and L489 from the same river during a 2016 expedition; it explicitly states that L489 occurs syntopically with L429. Co-occurrence at one locality is evidence that both forms are present, not proof that they are the same taxon.
- L429 is reported at about 12 cm TL. Catfish Codex records a field observation of 29.5°C, pH 7.2 and very low conductivity; Welsfans and Catfish Codex give warm, oxygen-rich aquarium guidance. Keep the field measurement distinct from captive target ranges.
- L489 is reported at about 14 cm TL. Catfish Codex describes warm (27–30°C), soft, slightly acidic, well-oxygenated water, but does not supply a verified numeric pH or hardness range. Do not copy L429's exact field chemistry into L489's profile.
- Both accounts describe cave use and male guarding behaviour as typical Hypancistrus guidance; L429's specialist breeding status is not settled, and L489-specific captive breeding has not been established. Mark genus-level expectations separately from species-specific proof.
- Their similarity to L404/L136 does not establish synonymy; those comparison populations occur in different, unconnected river systems.

### L405 and L498 — separate Madeira Peckoltia records, not proven synonyms

- **Keep L405 and L498 as separate L-number records, but do not claim they are proven separate biological species.** Both are associated with the broad Rio Madeira basin, but the specialist records retain different collection information and separate identifiers. No published synonymy or diagnostic study establishing that they are the same fish was located.
- L405 is *Peckoltia* sp. from around Porto Velho, Rondônia, Brazil. L-Welse reports about 15 cm, 25–29°C, pH 5.5–7.0, and an aquarium length from 100 cm for a pair; males are reported to develop stronger odontodes. It is described as relatively peaceful and group keeping is recommended.
- L498 is provisionally *Peckoltia cf. brevis* from the Rio Madeira in Amazonas, Brazil. Welsfans reports about 14 cm TL, 26–30°C, an 80 cm aquarium reference, mostly omnivorous feeding and unknown captive breeding. Its sexing note is genus-level, not a confirmed L498-specific dimorphism.
- Welsfans lists L405 among similar catfishes for L498, which is a reason to compare them carefully, not evidence of synonymy. Keep their water ranges, sizes and locality notes separate; do not transfer L405's pH, breeding or sexing observations to L498.

### Sources

- Catfish Codex — *Hypancistrus* sp. L429: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-sp-l429/
- Catfish Codex — *Hypancistrus* sp. L489: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-sp-l489/
- Welsfans — L429: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=967
- Welsfans — L489/L-number index: https://www.suedamerikafans.de/wels-datenbank/l-nummern/?db_lnr_bis=500&db_lnr_von=401
- L-Welse — *Peckoltia* sp. L405: https://www.l-welse.com/reviewpost/showproduct.php/product/709
- AquaInfo — L401–L411 listing, including L405: https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/
- Welsfans — *Peckoltia cf. brevis* L498: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=2480
- Welsfans — L401–L500 index, including L498: https://www.suedamerikafans.de/wels-datenbank/l-nummern/?db_lnr_bis=500&db_lnr_von=401
- Südamerikafans — DATZ 12/2016 review introducing the L498 Madeira form: https://www.suedamerikafans.de/en/datz-122016-wels-presseschau/


## 2027-01-02 — Cross-check of remaining pleco identity pairs discussed in the audit

### Jatapu Hypancistrus L429 and L489 — retain as separate records
- Both are recorded from the Rio Jatapu system and are reported syntopic, but specialist references describe different pattern forms: L429 has a brown ground colour with orange spots; L489 is grey-brown with pale yellowish spotting across the body and fins. L-Welse gives L429 about 12 cm, 26–30°C and pH 6.0–7.5; L489 about 15 cm, 26–30°C and pH 6.8–7.5. The same river/locality is not evidence of synonymy. Keep both records and their existing separate profiles.
- L429 references: https://www.l-welse.com/reviewpost/showproduct.php/product/1465/cat/30 ; https://www.suedamerikafans.de/en/datz-112009-wels-presseschau/
- L489 references: https://www.l-welse.com/reviewpost/showproduct.php/product/2271/cat/30 ; Welsfans L-number index: https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/

### Madeira Peckoltia L405 and L498 — retain as separate records
- L405 is *Peckoltia* sp. from the Rio Madeira near Porto Velho, Rondônia; L-Welse gives about 15 cm and a 100 cm aquarium-length reference. L498 is *Peckoltia cf. brevis* from the Rio Madeira in Amazonas; Welsfans gives about 14 cm and an 80 cm aquarium-length reference. The provisional *cf. brevis* placement belongs only to L498. Shared drainage and genus do not establish identity. Keep both entries and preserve their locality distinction.
- L405 reference: https://www.l-welse.com/reviewpost/showproduct.php/product/709
- L498 references: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=2480 ; https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=peckoltia

### LDA11 and LDA24 — separate codes; correct the LDA11 locality label
- LDA24 is *Hypostomus* sp. recorded from Recife, Pernambuco, Brazil; Welsfans gives over 20 cm, a 150 cm aquarium-length reference and 25–29°C.
- LDA11 is not the Recife record. Welsfans currently lists *Hypostomus* sp. LDA11 from Mato Grosso (exact locality unknown), over 30 cm, 150 cm aquarium length and 23–28°C. An older LDA-number list instead labels LDA11 *Chaetostoma* sp. “Marbled Mato Grosso”. This is a real source conflict in genus assignment, but both sources associate it with Mato Grosso rather than Recife. Keep the LDA11 and LDA24 records separate; revise the LDA11 display label away from “Recife Hypostomus” to a neutral Mato Grosso LDA11 label and retain the *Hypostomus* versus *Chaetostoma* disagreement as unresolved. Do not publish the Recife locality for LDA11.
- LDA11 references: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=56 ; https://www.welse.net/seiten/ldanumrn.php
- LDA24 reference: https://www.suedamerikafans.de/en/wels-datenbank/lda-nummern/

### Saucipata Ancistrus L511 and L512 — retain as separate code records
- Both are *Ancistrus* sp. associated with the Río Saucipata area in Peru. L511 is recorded from the Río Saucipata itself; L512 is only given as “somewhere near” the Río Saucipata, with its exact collection point deliberately withheld in the original DATZ reporting. Welsfans lists each at about 10 cm, 60 cm aquarium length and 20–23°C. The DATZ summary distinguishes the codes and notes a green appearance in L512 juveniles under favourable lighting. There is not enough evidence to declare them synonyms or the same population; preserve both records and the uncertainty around L512 locality.
- References: https://www.suedamerikafans.de/en/datz-august-2018-wels-presseschau/ ; https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/ ; https://l-welse.com/index.php?page=l6

### Tapajós Peckoltia LDA62 and LDA87 — do not merge
- Both are separately listed as *Peckoltia* sp. from the Rio Tapajós. Welsfans gives LDA62 about 12 cm and an 80 cm aquarium-length reference; LDA87 about 15 cm and 100 cm. No source located establishes them as synonyms. Keep LDA87 separate from the L140/White Tiger Peckoltia identity group.
- **Important allocation conflict:** ScotCat explicitly treats L140, LDA061 and LDA062 as one *Peckoltia* identity, while Welsfans lists LDA62 as its own Tapajós entry and lists LDA61 as a separate Xingu entry that is merely similar to L140. AA currently links LDA61/LDA62 to L140 based on ScotCat. Preserve that current alias mapping provisionally, but mark LDA62's allocation as disputed and do not silently create a second LDA62 record or claim the conflict is resolved. LDA87 remains a distinct record.
- References: ScotCat L140: https://www.scotcat.com/loricariidae/peckoltia_sp_l140.htm ; Welsfans LDA62: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=599 ; Welsfans LDA87: https://www.suedamerikafans.de/en/wels-datenbank/wels-literatur-quellen-details/?db_link_limit=&meta=&quelle=6624 ; Welsfans LDA index: https://www.suedamerikafans.de/en/wels-datenbank/lda-nummern/ ; L-Welse forum historical LDA list: https://www.l-welse.com/forum/showthread.php?page=3&s=599c025f6d0a177c990df3c2a01f2f31&t=147

### L319/L219/L323/L324 confirmation
- The 2019 species description and specialist databases support *Baryancistrus micropunctatus* as L319 and *B. hadrostomus* as L219/L323/L324. Welsfans explicitly records L319 as sympatric with L323/L324, so these are not one species. The L323/L324 aliases remain on L219; L319 remains its own canonical species.
- References: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=410 ; https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=414 ; https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=415 ; https://doi.org/10.1643/CI-19-201


### Tapajós Ancistrus L213 and L309 — retain as separate locality forms
- L213 is the Pimental White-spotted Ancistrus from Pimental on the Rio Tapajós; L-Welse gives 10–12 cm and describes white tail-fin tips with no white dorsal-fin seam. L309 is recorded upstream of São Luís on the Rio Tapajós; specialist accounts describe a flatter-bodied, relatively small Ancistrus with a distinctive variable pattern and a notably short male tentacle beard. The two have different locality references and diagnostic descriptions. They remain separate L-number identities; the shared Tapajós basin is not evidence of synonymy.
- L213 references: https://www.l-welse.com/reviewpost/showproduct.php/product/228 ; https://www.welse.net/seiten/l_nummern_liste201bis300.htm
- L309 references: https://www.l-welse.com/reviewpost/showproduct.php/product/324 ; https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=399 ; https://www.aquariumglaser.de/en/10-catfishes/10b-catfishes-suckermouths-plecos-and-l-numbers/ancistrus_sp_l309_en/

### Snowflake Bristlenose L530 and Purus Bristlenose LDA93 — retain as separate identities
- L530 is a small, slender, densely white-spotted *Ancistrus* from the Rio Negro basin, with a black body and fins; specialist references give about 10–12 cm and 25–29°C. LDA93 is the larger Purus Bristlenose, described with a distinctive high black mark at the dorsal-fin base, changing honeycomb/spot pattern and an elongated lower caudal lobe; specialist references give 15–18 cm standard length and a 100 cm aquarium-length reference. LDA93 has sometimes been misidentified as L089, but that does not make it L530. Keep L530 and LDA93 separate.
- L530 references: https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l530/ ; https://www.ancistrus.at/en/2025/07/19/four-new-l-numbers-for-long-known-ancistrus-species/
- LDA93 references: https://www.ancistrus.at/en/ancistrus/ancistrus-sp-lda093/ ; https://www.suedamerikafans.de/en/wels-datenbank/lda-nummern/


## 2027-01-02 — Araza Ancistrus L509 identity update

- The best-supported current identification for **L509 is *Ancistrus maldonadoi* Bifi & Ortega, 2020**. ScotCat explicitly states that L509 is now considered *A. maldonadoi*, and Ancistrus.at lists L509 as a trade identifier/synonym for the described species. The reported Madre de Dios/Inambari distribution is consistent with the Rio Araza/Marcapata locality recorded for L509.
- Welsfans still lists the L509 allocation provisionally as *Ancistrus cf. megalostomus*. Retain this as a historical source disagreement, but it is outweighed by the later species description and the specialist L509 assignment from Ancistrus.at.
- Size figures use different measurement bases: Ancistrus.at gives 12–13 cm (ML); Welsfans gives about 17 cm TL and a 120 cm aquarium-length reference. Do not average ML and TL. Keep both figures and use the larger footprint conservatively.
- Temperature reports overlap at 20–23°C; Ancistrus.at gives pH 7.0–8.5. GH, KH and TDS remain unverified.
- The L510 allocation also warrants an updated review: Ancistrus.at explicitly identifies L510 as *Ancistrus greeni*, while Welsfans records L510 from the Rio Araza/Marcapata as *Ancistrus* sp. These records are compatible with a later species-level assignment, not necessarily contradictory. However, L512 is treated as a synonym/variant by Ancistrus.at but is recorded from a separate, vague Saucipata locality by Welsfans; do not merge L512 until this allocation is reconciled.

Sources:
- ScotCat — *Ancistrus maldonadoi*, L509: https://www.scotcat.com/loricariidae/ancistrus_maldonadoi.htm
- Ancistrus.at — *Ancistrus maldonadoi*, L509: https://www.ancistrus.at/en/ancistrus/ancistrus-maldonadoi-bifi-ortega-2020/
- Welsfans — L509–L512 locality and allocation list: https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/
- Ancistrus.at — *Ancistrus greeni*, L510/L512: https://www.ancistrus.at/en/ancistrus/ancistrus-greeni-l510-isbruecker-2001/


## 2027-01-02 — Iriancistrus genus revision applied to pleco identities

The 2026 multilocus revision of *Hemiancistrus* recognises *Iriancistrus* as a new genus for four Orinoco-basin species. Apply the new combinations in AA rather than retaining obsolete genus names in current catalogue fields:

- **L200 low-fin:** *Iriancistrus subviridis* (formerly *Hemiancistrus subviridis*).
- **L200 high-fin / L200a:** *Iriancistrus demantoides* (formerly *Baryancistrus demantoides*).
- **L239:** *Iriancistrus beggini* (already updated in AA; retain former *Baryancistrus beggini* only as historical nomenclature).
- **L106:** *Iriancistrus guahiborum* (formerly *Hemiancistrus guahiborum*; some hobby references also use *Guyanancistrus guahiborum*).
- **L128:** retain its unresolved trade identity. The revision does not establish it as *I. subviridis*; the authors leave the possible relationship unresolved.
- Keep L200 high-fin and low-fin as separate species. The dorsal/adipose-fin membrane and oral-disc/dentition characters are more reliable than fin height or spot pattern alone. L200b is used by AA as a local low-fin discriminator, but external specialist sources commonly call the low-fin fish L200; do not imply L200b is universally standard.

Primary source: Meza-Vargas, V., Lujan, N.K., Armbruster, J.W. & Reis, R.E. (2026), “Comprehensive multilocus phylogeny and taxonomic revision of the armored catfish genus *Hemiancistrus*,” *Neotropical Ichthyology* 24(4), e260004: https://www.ni.bio.br/1982-0224-2026-0004/. Supporting current specialist summaries: Welsfans *Iriancistrus* genus list; Catfish Codex *Iriancistrus* overview; AquaInfo 2026 revision summary.


## 2027-01-02 — L429/L489 and L405/L498 source reconciliation

- **L429 and L489:** Both are recorded from the Rio Jatapu and are reported syntopically, but they remain separate L-number forms. Welsfans lists L429 at about 12 cm TL with an 80 cm aquarium-length reference, and L489 at about 15 cm TL with a 100 cm reference. Catfish Codex reports L489 at about 14 cm, so retain an L489 source-specific range of approximately 14–15 cm TL rather than choosing one figure. L429's original field account reports swift current, rocks, 29.5°C, pH 7.2 and 16 μS/cm; this is a field observation, not a universal aquarium target. L489's field discovery account is from a later expedition and reports no established continuing trade population. Do not transfer L429 field chemistry to L489.
- **L405 and L498:** Keep separate. L405 is *Peckoltia* sp. from around Porto Velho in the Madeira drainage; L-Welse reports about 15 cm and a 100 cm aquarium reference. L498 is provisionally *Peckoltia cf. brevis* from the Rio Madeira in Amazonas; Welsfans reports about 14 cm and an 80 cm aquarium reference. Different locality records and provisional identification do not prove species-level separation, but they are not established synonyms and must not be merged.
- **L405 water correction:** L-Welse reports 25–29°C and pH 5.5–7.0. Welsfans' Peckoltia genus table corroborates 25–29°C and locality/size information but does not provide an L405-specific pH range. Remove any statement that Welsfans independently reports pH 5.5–7.5 for L405.
- **L498 water:** Welsfans reports 26–30°C; no reliable L498-specific pH, GH, KH or TDS figures were found in the reviewed record. Do not borrow L405's water values.

Sources:
- Welsfans — Hypancistrus sp. L429: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=967
- Catfish Codex — Hypancistrus sp. L429: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-sp-l429/
- Catfish Codex — Hypancistrus sp. L489: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-sp-l489/
- Welsfans — Hypancistrus genus list, including L429/L489: https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=hypancistrus
- L-Welse — Peckoltia sp. L405: https://www.l-welse.com/reviewpost/showproduct.php/product/709
- Welsfans — Peckoltia cf. brevis L498: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=2480
- Welsfans — Peckoltia genus list, including L405/L498: https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=peckoltia


## 2027-01-02 — Welsfans audit: L019, L043, L127, L136, L350 and L462

The user-supplied Südamerikafans / Welsfans L-Wels database was checked directly against these six open pleco audit records. The entries below are source reconciliation, not a claim that every 12-section care profile is complete. Welsfans' recommended aquarium length is recorded as a source reference, not automatically converted into a universal minimum volume.

### L019 — Xingu Baryancistrus
- **Identity:** retain *Baryancistrus* sp. L019; do not invent a species epithet. Welsfans identifies the Rio Xingu near Altamira, Brazil, as the origin.
- **Welsfans data:** approx. 40 cm TL; 250 cm aquarium-length reference; 26–30°C; pH 5.0–7.0; clear water; predominantly vegetarian; plants are eaten; small-group keeping recommended, individual keeping possible; captive breeding unknown.
- **Cross-source conflict:** ScotCat gives approx. 30 cm TL and 25–30°C, pH 6.0–7.2. Do not silently collapse 30 and 40 cm into a false exact size. Retain source-specific estimates and plan conservatively for the larger adult size and substantial footprint.
- **Profile openings to check:** explicit TL vs SL; aquarium footprint and volume in litres; GH/KH/TDS; current/oxygenation; cave requirements; practical feeding frequency and portion guidance; species-specific sexing and breeding evidence; lifespan and conservation status.

### L043 — Mana Bristlenose / L043
- **Identity correction required:** Welsfans identifies this as *Ancistrus cf. leucostictus* L043, not an established *Ancistrus* species. Retain the cf. qualifier and do not upgrade it to *A. leucostictus* without stronger evidence. Origin is La Mana River, French Guiana.
- **Welsfans data:** approx. 15 cm TL; 100 cm aquarium-length reference; 24–28°C; pH 6.0–8.0; predominantly herbivorous; small-group keeping recommended, individual keeping possible; breeding unknown; males have more and larger head tentacles; yellow caudal-fin edging is noted.
- **Cross-source check:** the specialist listing distinguishes L043 from *Ancistrus leucostictus* itself (listed separately from the Essequibo River). Do not merge them merely because the names are similar.
- **Profile openings to check:** GH/KH/TDS; SL vs TL; substrate/current/habitat detail; exact cave and breeding observations; feeding schedule and balanced vegetable/complete-food guidance; lifespan and conservation status.

### L127 — Lujan's Peckoltia
- **Identity:** *Peckoltia lujani*; L127 and L207 are one species and must remain one canonical record. Welsfans confirms the same species name and synonym allocation.
- **Welsfans data:** approx. 16 cm TL; documented SL 75.1 mm; 100 cm aquarium-length reference; 25–29°C; pH 5.5–7.5; Orinoco basin, Venezuela; clear-water habitat; omnivorous; small groups recommended, individual keeping possible; sexual maturity reported from approx. 9 cm; genus-level odontode differences are described.
- **Profile openings to check:** keep SL and TL distinct; reconcile source-specific tank dimensions/volume in litres; GH/KH/TDS; feeding frequency, portions and animal/plant balance; cave/breeding details and egg/fry data; lifespan and conservation status. Do not duplicate L207 as a separate fish.

### L136 — Demini Angelicus Pleco group
- **Identity caution:** Welsfans has separate records for L136/LDA5, L136/LDA6 and L136c. ScotCat describes L136a as LDA05 and L136b as LDA06, with L136c as a distinct spotting form; it also warns identification is difficult. AA's current catalogue aliases should not imply that every L136 suffix or LDA code is interchangeable without qualification. Preserve the user's existing one-profile grouping only if the app explains these are colour/pattern forms of the Demini *Hypancistrus* group, not proven identical specimens.
- **Welsfans data (L136/LDA5 and LDA6):** approx. 12 cm TL; 80 cm aquarium-length reference; 26–29°C; pH 5.5–7.5; Rio Demini, middle Rio Negro basin, Brazil; clear water; omnivorous with vegetables, pleco chips and frozen foods including mosquito larvae; small groups recommended, individual keeping possible; males with stronger/longer odontodes and broader head, females with wider waist; captive breeding recorded as multiple; hybridisation with *H. seideli* (L333) is reported.
- **Cross-source conflict:** ScotCat gives 25–29°C and pH 6.0–7.2, and confirms approx. 12 cm. Keep the overlap rather than presenting one source's outer limits as consensus.
- **Profile openings to check:** document L136a/b/c and LDA05/06 mapping carefully; GH/KH/TDS; exact aquarium footprint/volume; food frequency/portion/access; breeding details and hybridisation caution; lifespan and conservation status. Do not show sex-specific size unless a real size difference is documented.

### L350 — Coal Pleco / Peruvian Lyre-tail
- **Identity:** Welsfans records *Peckoltia pankimpuju* L350, with genus placement marked uncertain (incertae sedis), and lists *Hemiancistrus pankimpuju* as a synonym. Retain the species name with the taxonomic uncertainty note; do not remove it or replace it with an unsupported generic name.
- **Welsfans data:** approx. 50 cm TL; documented SL 130.1 mm; 200 cm aquarium-length reference; 23–27°C; pH 6.0–8.0; upper Amazon / Ucayali–Marañón region, Peru; strong current, large stones/rocks; predominantly vegetarian; small-group keeping recommended, individual possible.
- **Major size conflict:** ScotCat reports 13 cm, while Welsfans lists approx. 50 cm TL but only 130.1 mm documented SL. These figures are not directly reconcilable from the database alone. Keep the 13 cm hobby account as a conflicting report, distinguish measured SL from estimated TL, and do not publish a falsely settled adult maximum. The identity of dark trade specimens also needs caution where source photographs/forms differ.
- **Profile openings to check:** adult size uncertainty and specimen identity; GH/KH/TDS; convert aquarium-length reference to a reasoned footprint/volume recommendation in litres without pretending it is a Welsfans volume; feeding detail and frequency; breeding/lifespan evidence; conservation status and current South African legal status.

### L462 — Las Cascadas Mountain Pleco
- **Identity:** retain *Ancistrini* sp. L462; it is not described to genus/species level in Welsfans. Do not label it *Ancistrus* without evidence. Origin is Río Las Cascadas, Santa Cruz, Bolivia, in the Río Grande–Mamoré–Madeira–Amazonas system, at about 1,300 m elevation.
- **Welsfans data:** approx. 10 cm TL; 80 cm aquarium-length reference; small-group keeping recommended, individual keeping possible; plant-eating and captive breeding are unknown; L461 is listed as a similar catfish, not a synonym.
- **Profile openings:** Welsfans does not supply temperature, pH, GH, KH, TDS, diet, or breeding evidence for L462. Do not borrow L461 values or generic Ancistrus parameters as species-specific facts. Seek locality/habitat evidence and mark unavailable values unresolved. Keep L461 and L462 as separate entries unless a taxonomic source establishes synonymy.

### Sources checked
- Welsfans — L019: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=104
- ScotCat — L019: https://www.scotcat.com/loricariidae/baryancistrus_sp_l19.htm
- Welsfans — L043: https://www.suedamerikafans.de/wels-datenbank/welsart/?art=128
- Welsfans — L127/L207: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=215
- Welsfans — L136/LDA5: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=224
- Welsfans — L136/LDA6: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=225
- Welsfans — L136c: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=226
- ScotCat — L136 group: https://www.scotcat.com/loricariidae/hypancistrus_sp_l136.htm
- Welsfans — L350: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=441
- ScotCat — L350: https://www.scotcat.com/loricariidae/peckoltia_pankimpuju.htm
- Welsfans — L462: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=1614


## 2027-01-02 — L001 Gold Spot Pleco combined audit

- **Canonical identity:** retain one Gold Spot Pleco record as *Pterygoplichthys joselimaianus* (Weber, 1991). The current catalogue alias list is `Gold Spot Pleco`, `L001`, `L022`; no separate L022 record was found in the code search. ScotCat says L001 and L022 are probably the same species, while AquaInfo treats them as two numbers for this species. Keep the code supplied with each fish because colour forms are described differently. The TFA family guide's association of L001 with Adonis Pleco is a misallocation for AA's record; do not reassign L001 or add Adonis.
- **Adult size:** keep source measurements separate. ScotCat reports about 40 cm total length; Welsfans reports about 50 cm total length and a documented 307 mm standard-length specimen; FishBase reports 39.5 cm standard length; Fishkeeper gives 35 cm and Fishkeeping 30 cm. Do not average standard length and total length or publish the smaller care-sheet figures as a settled maximum. Plan conservatively for a 40–50 cm total-length adult.
- **Footprint and volume:** Welsfans lists 150 cm aquarium length; ScotCat recommends a large aquarium over 180 cm. Retain at least 180 cm length as the conservative adult planning recommendation. The existing 450–570 L planning range is an AA practical estimate based on a broad adult footprint, not a published species-specific minimum volume; dimensions and usable floor area matter more than litres alone.
- **Water:** the overlap of Welsfans (26–30°C, pH 5.0–7.5), ScotCat (25–29°C, pH 6.5–7.2) and Fishkeeper (24–29°C, pH 6.5–7.8) supports a practical working range of 26–29°C and pH 6.5–7.2. Hardness is not settled: Fishkeeping reports GH 3–10 dGH, while Fishkeeper gives dH up to 20. No reliable species-specific KH or TDS target was found.
- **Diet and feeding:** classify as an omnivorous grazer/forager with a plant-rich diet, complete sinking catfish foods and occasional animal-protein foods. Algae and biofilm are not sufficient alone. Daily deliberate feeding is a practical starting recommendation, not a measured species-specific schedule. The app's feeding notes now use exactly the nine approved feeding categories and retain portions, food preparation, competition/access, leftovers and under/overfeeding signs.
- **Breeding:** natural nesting is associated with long tunnels in muddy riverbanks; commercial pond breeding is reported. Home-aquarium breeding is considered difficult. Maturity, courtship, clutch size, incubation, fry development and species-specific parental-care details remain unresolved.
- **Other profile checks:** males are reported to have larger fins, especially the dorsal fin; do not invent separate male/female body-size ranges. Exact captive lifespan remains unknown. IUCN status is Least Concern in the cited 2022 assessment. South African legal status still needs separate verification.
- **Image status:** added the exact-taxon Wikimedia Commons photograph by Mark Barton to `src/data/research-image-candidates.json` as a provisional `needs_review` image, with source-page, creator and CC BY 3.0 metadata. The catalogue resolver now has a canonical-ID candidate to display; visual confirmation is still pending, so it is not marked cleared.

Sources:
- ScotCat — *Pterygoplichthys joselimaianus*: https://www.scotcat.com/loricariidae/pterygoplichthys_joselimaianus.htm
- Welsfans — L001: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=86
- FishBase — *Pterygoplichthys joselimaianus*: https://www.fishbase.org/summary/Pterygoplichthys-joselimaianus
- Fishkeeper — Marbled Sailfin Plec L001/L022: https://www.fishkeeper.co.uk/fish/freshwater/catfish/marbled-sailfin-plec-l001-l022
- Fishkeeping — Gold Spot Pleco L001/L022: https://www.fishkeeping.co.uk/modules/caresheets/caresheet.php?caresheetID=94
- AquaInfo — *Pterygoplichthys joselimaianus* L001/L022: https://aquainfo.nl/artikel/pterygoplichthys-joselimaianus-l001/
- TFA — Adonis Pleco identity cross-check: https://tropicalfishandaquariums.com/plecos/adonis-pleco/


## 2027-01-02 — L002 Tiger Pleco combined audit

- **Canonical identity:** retain one Tiger Pleco record as undescribed *Panaqolus* sp. L002 from the Rio Tocantins basin near Cametá, Pará, Brazil. Do not assign *Panaqolus tankei*; that is the described L398 from the Rio Xingu. Do not use *Panaqolus vermiculata* or *Peckoltia vermiculata*, which Aquarium Glaser identifies as misapplied names for another fish.
- **L074 locality conflict:** ScotCat calls L074 an additional L-number for L002; Catfish Codex describes L074 as a likely related variety/locality form; Welsfans lists L002 separately from L074 and gives L074's origin as the Rio do Pará near Portel. Keep L074 searchable as a provisional linked trade code, but do not claim the two locality forms are definitively identical. Preserve the L074 locality distinction.
- **Other similar Panaqolus:** keep L169 (Rio Demini), L271 (Rio Tapajós), L374 (upper Rio Anapu), L403 (lower Rio Anapu) and L398 (*P. tankei*, Rio Xingu) separate. Similar banding or a shared genus does not establish synonymy. The TFA Tiger Pleco page assigns L002 to *P. tankei*; this conflicts with the L002 Tocantins identity and the L398 Xingu description, so do not use that assignment.
- **Adult size and footprint:** ScotCat and Aquarium Glaser give about 12 cm TL; Welsfans and Catfish Codex give about 13 cm TL. Retain 12–13 cm TL as the source-supported range. Welsfans recommends an 80 cm aquarium length. A breeder's 80 × 40 cm group setup for five to six fish is a source-specific example, not a universal minimum. No reliable L002-specific minimum volume in litres is established; the 60 L single-fish figure is low-end and must not override footprint, filtration and shelter needs.
- **Water:** ScotCat and Tropical Fish Site report 24–28°C; Welsfans reports 25–29°C. Use 25–28°C as the conservative overlap. pH reports overlap at approximately 6.5–7.0. No reliable L002-specific GH, KH or TDS target was established; do not transfer L074 values as confirmed L002 requirements.
- **Diet and feeding:** wood is an essential dietary component, not optional decoration. Classify as a xylivorous/wood-eating grazer with a predominantly plant-oriented diet; provide permanent aquarium-safe wood, vegetables and complete sinking plant-rich foods. Aquarium Glaser warns against a meat-heavy diet because of fatty-deposit risk; occasional animal foods described by other sources should remain minor. The app's feeding section now uses exactly the nine approved categories and includes food access, portions, leftover removal and signs of under/overfeeding.
- **Breeding:** cave-spawner with male brood care; a male guards/fans the eggs in a single-entrance cave. Captive breeding is reported, although not frequent. The one-male-to-two-or-three-females ratio, 80 × 40 cm group footprint and 26–29°C breeding setup are source-specific observations, not universal requirements. Fry remain in the cave while using the yolk sac; exact egg count, incubation and first external foods remain unresolved.
- **Other profile checks:** males develop stronger odontodes and a slimmer waist; do not invent male/female adult body-size differences. Lifespan, exact fry schedule, disease predispositions and current South African legal status remain unresolved.
- **Image:** no verified L002 image assignment was confirmed during this audit pass; retain the current image state and do not attach a lookalike without a verified species match and rights metadata.

Sources:
- Welsfans — L002: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=87
- Welsfans — L074: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=162
- ScotCat — L002: https://www.scotcat.com/loricariidae/panaqolus_sp_l002.htm
- Aquarium Glaser — L002: https://www.aquariumglaser.de/en/10-catfishes/panaqolus-sp-l2-2/
- Catfish Codex — L002/L074 and similar forms: https://catfishcodex.com/page-one/panaqolus/panaqolus-sp-l2-l74/
- Tropical Fish Site — L002 care and breeding: https://www.tropicalfishsite.com/tiger-peckoltia-panaque-sp-l002/
- Tropical Fish & Aquariums — conflicting L002/*P. tankei* assignment: https://tropicalfishandaquariums.com/plecos/tiger-pleco/
- PLOS ONE — description of *Panaqolus tankei* from the Xingu: https://pmc.ncbi.nlm.nih.gov/articles/PMC5102395/


## 2027-01-02 — L003 Kieser Pleco combined audit

- **Identity and catalogue:** retain one Kieser Pleco record as *Baryancistrus* sp. L003 from the Rio Tocantins drainage near Cametá, Pará, Brazil. The species remains undescribed; do not assign a binomial. Keep Kaiser Pleco as a spelling/trade-name alias only. L026 is *Baryancistrus niveatus*, a separate look-alike; do not merge it with L003.
- **Adult size and footprint:** ScotCat reports about 25 cm TL, Welsfans about 30 cm TL and L-Welse more than 20 cm. Retain 25–30 cm TL as the working adult range rather than a falsely exact maximum. Welsfans and L-Welse both give a 150 cm aquarium-length recommendation; treat this as a source reference, with broad floor area, secure retreats and filtration also required. No verified L003-specific minimum volume in litres was found.
- **Water:** ScotCat reports 26–30°C and pH 6.5–7.2; Welsfans 25–29°C and pH 5.5–7.5; L-Welse 24–28°C and pH 6–8. The three-source overlap is 26–28°C and pH 6.5–7.2. GH, KH and TDS remain unverified.
- **Habitat and setup:** Welsfans records clear water and Rio Tocantins origin. L-Welse emphasises oxygen-rich water, wood and regular food access. Provide strong flow and high oxygenation with quieter refuges, stable wood/rock/cave structures and efficient filtration.
- **Social behaviour:** ScotCat warns that adults can be extremely territorial, especially toward other Baryancistrus. Welsfans recommends small groups but says individual keeping is possible. Keep a single adult as the lower-risk default; only attempt a small group with a very large footprint, separated retreats and multiple feeding stations.
- **Diet and feeding:** Welsfans and L-Welse classify the fish as predominantly vegetarian; ScotCat lists vegetables plus frozen bloodworm, insect larvae and prawn/shrimp foods. Use a plant-focused grazer diet, with animal foods as occasional supplements. L-Welse recommends several feeds per day for Baryancistrus; treat this as specialist husbandry guidance rather than a measured L003-specific schedule. The app profile now has exactly the nine approved feeding categories and includes portions, access, leftovers and under/overfeeding signs.
- **Breeding and other gaps:** Welsfans marks breeding unknown; no reliable species-specific captive breeding, egg, fry, lifespan or first-food details were found. Sexing clues include a broader/longer male head and longer pectoral-fin spines; do not invent a male/female body-size difference. South African legal status remains unverified.
- **Image status:** no L003 image assignment was found in the current research image candidate registry during this audit. Do not reuse an L026 or other Baryancistrus photo as an L003 image without an exact identity check and rights metadata.

Sources:
- ScotCat — Baryancistrus sp. L003: https://www.scotcat.com/loricariidae/baryancistrus_l03.htm
- Welsfans — Baryancistrus sp. L003: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=82
- L-Welse — Baryancistrus sp. L003: https://www.l-welse.com/reviewpost/showproduct.php/product/12
- Welsfans — Baryancistrus genus comparison: https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung=7
- ScotCat — Baryancistrus niveatus L026: https://www.scotcat.com/loricariidae/baryancistrus_niveatus.htm


## 2027-01-02 — Angelicus Pleco L004/L005 combined audit

- **Canonical identity:** retain one Angelicus Pleco record as undescribed *Hypancistrus* sp. L004/L005 from the Rio Tocantins near Cametá, Pará, Brazil. L004 and L005 represent the same population at different growth stages in classic specialist references; L005 remains a searchable alias, not a separate listing. Do not use the false scientific/trade combination *Peckoltia angelicus* as the taxonomic identity.
- **Locality boundaries:** L028 (Rio Guamá near Ourém) and L073 (Rio do Pará near Portel) are geographically distinct populations. Seriously Fish places the codes within one undescribed Angelicus species complex but explicitly distinguishes the river populations. AA keeps three searchable catalogue records: L004/L005, L028 and L073. Do not add L028 or L073 as aliases of L004.
- **Look-alike/related forms:** L136 is a Demini *Hypancistrus* group and is not the L004 Tocantins population. Do not merge on the shared Angelicus trade wording alone.
- **Adult size and footprint:** common adult size is about 12 cm TL; Seriously Fish gives 100 mm SL, while AquaInfo reports 12–15 cm. Keep measurement bases distinct. Seriously Fish recommends a 120 × 30 cm base; Welsfans and L-Welse give 100 cm aquarium length. Retain the larger 120 × 30 cm footprint reference as the conservative baseline.
- **Water:** use 26–28°C and pH 6.5–7.5 as practical working values. Sources report 24–28°C (AquaInfo), 25–29°C (ScotCat) and 26–30°C (Seriously Fish, Welsfans and L-Welse). GH reports are broad: 1–20 dGH (Seriously Fish) and 0–20 dGH (L-Welse); L-Welse gives KH 0–5 dKH. No reliable TDS target was found.
- **Flow and layout:** strong current and high oxygenation are required; Seriously Fish suggests filter turnover of 8–12 times per hour. Provide shaded resting areas, smooth rocks, wood and multiple secure caves; keep the water clean and avoid organic waste accumulation.
- **Diet and feeding:** carnivore-leaning omnivore. Adults become more animal-food oriented; juveniles may accept vegetable matter more readily. Rotate quality sinking foods with brine shrimp, mosquito larvae, insect larvae, mussel and other suitable invertebrates. Do not describe it as an algae cleaner. The profile now uses exactly the nine approved feeding categories and preserves portions, food access, leftovers and signs of under/overfeeding.
- **Social and breeding:** peaceful with suitable community fish but territorial around caves; small groups are possible with enough shelters. Avoid mixing with other *Hypancistrus* species because hybridisation has been reported. Captive breeding is established; males guard and fan the clutch in caves. Do not copy L028-specific clutch/fry data into the L004/L005 profile without evidence.
- **Other gaps:** exact captive lifespan, growth rate, population-specific fry schedule, disease predispositions and current South African legal status remain unresolved. Males show broader heads and stronger odontodes; do not invent a sex-specific body-size difference.
- **Image status:** no L004 image candidate was found in the current image-candidate registry during this audit. Do not use an L028/L073 or L136 photograph as an L004 image without confirming population identity and image rights.

Sources:
- Seriously Fish — Hypancistrus sp. L004: https://www.seriouslyfish.com/species/hypancistrus-sp-l004
- ScotCat — Hypancistrus sp. L004/L005: https://www.scotcat.com/loricariidae/hypancistrus_sp_l004.htm
- Welsfans — Hypancistrus L004: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=89
- L-Welse — Hypancistrus sp. L005: https://www.l-welse.com/reviewpost/showproduct.php/product/14
- AquaInfo — Angelicus Pleco L004: https://aquainfo.nl/en/article/hypancistrus-sp-angelicus-pleco-l004/
- Catfish Codex — L004/L005/L028/L073 locality forms: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-sp-l4-l5-l28-l73/


## 2027-01-02 — Galaxy Pleco L007/L029 combined audit

- **Catalogue decision retained:** one public Galaxy Pleco record remains the explicit AA/user preference. Catalogue aliases stay `Galaxy Pleco`, `Galaxy Vampire Pleco`, `Tusken Pleco`, `L007`, `L029`; there is no separate `pleco-l029` record. This is a search/catalogue grouping, not a claim that all sources establish biological synonymy.
- **Identity conflict:** Seriously Fish's 2026 revision identifies L029 as *Leporacanthicus galaxias* and L007 as an undescribed *Leporacanthicus cf. galaxias* variant with larger spots, shorter snout and a higher dorsal fin. The Brazilian 2012 ornamental-fish list likewise lists L007 as *L. cf. galaxias* and L029 as *L. galaxias*. ScotCat notes the differences may instead reflect juvenile/adult variation and illustrates them together as *L. galaxias*. Welsfans currently treats L007 and L029 as the same *L. galaxias*. Preserve this disagreement in the combined profile; do not remove the L029 alias or claim certainty.
- **Adult size and footprint:** L029 is reported by Seriously Fish at 250 mm standard length and a 120 × 45 × 45 cm base (about 243 L). ScotCat and Welsfans report about 30 cm total length; Welsfans documents 113.7 mm standard length and recommends 150 cm aquarium length. L007 size reports are less consistent and do not always state the measurement basis. Retain code-specific measurements and plan conservatively for a large adult; do not mix SL and TL.
- **Water:** L007-specific Welsfans/L-Welse guidance is around 26–29°C (L-Welse up to 30°C) and pH 5.5–7.5. L029 has conflicting temperatures: Seriously Fish 22–26°C, ScotCat 25–29°C and Welsfans 26–29°C. Keep the L029 outlier visible instead of forcing one false consensus. pH reports for L029 overlap around 6.0–7.0; Seriously Fish gives GH 0–10 dGH. No dependable KH/TDS target is established.
- **Diet and feeding:** treat the grouped fish as carnivorous bottom-feeders, with suitable sinking carnivore foods and animal foods such as shrimp, krill, mussel, snails and other aquatic invertebrates. Some sources allow limited vegetable/mixed foods, but algae-only feeding is inappropriate. The app profile now uses exactly the nine approved feeding categories and includes portions, food preparation, access, leftovers and under/overfeeding signs.
- **Behaviour and breeding:** territoriality toward conspecifics and similar bottom-dwellers is possible; provide substantial floor area, separated shelters and multiple feeding stations. L029 has been bred in the hobby and is reported to excavate riverbank burrows in nature. L007-specific captive breeding and fry details remain unverified; do not transfer L029 breeding claims to L007 as confirmed facts.
- **Other gaps:** reliable captive lifespan, L007-specific growth and sex-size ranges, code-specific GH/KH/TDS, disease predispositions and current South African legal status remain unresolved. IUCN Least Concern (2023) is for described *L. galaxias*; do not automatically apply that assessment to the L007 cf. form.
- **Image status:** no L007/L029 image candidate was found in the current image-candidate registry during this audit. Do not use a similar *Leporacanthicus* species image without exact identity and rights evidence.

Sources:
- Seriously Fish — *Leporacanthicus galaxias*, L029 and cf. variants: https://www.seriouslyfish.com/species/leporacanthicus-galaxias
- ScotCat — *Leporacanthicus galaxias*: https://www.scotcat.com/loricariidae/leporacanthicus_galaxias.htm
- ScotCat — L007/L029 juvenile-adult discussion: https://www.scotcat.com/factsheets/leporacanthicus_galaxias.html
- Welsfans — L007: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=92
- Welsfans — L029: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=117
- L-Welse — L007: https://www.l-welse.com/reviewpost/showproduct.php/product/16/cat/36
- Brazilian 2012 ornamental-fish positive list: https://www.gov.br/ibama/pt-br/centrais-de-conteudo/arquivos/arquivos-pdf/ini-20mpa-mma-20n01-2012-20-20peixes-20ornamentais-20continentais-pdf


### L009 Smoky Peckoltia combined audit — 2 January 2027

- **Identity and catalogue:** retain one *Peckoltia* sp. L009 record. Welsfans labels it “sold as *Peckoltia arenaria*”; that trade identification is not proof of a confirmed binomial. Keep it distinct from L008; the shared Rio do Pará/Oeiras region does not establish synonymy.
- **Adult size and footprint:** Welsfans reports about 15 cm TL; L-Welse reports about 14–15 cm TL. Tank guidance is 100 cm (Welsfans) to 100–120 cm (L-Welse); use 100–120 cm as a planning range with a broad floor area and multiple caves.
- **Water:** both specialist sources report 25–29°C. pH reports are 5.5–7.5 (Welsfans) and 6.0–7.5 (L-Welse); use 6.0–7.5 as the narrower shared working range. L-Welse reports GH 0–15 dGH and KH 0–7 dKH; TDS remains unknown.
- **Behaviour and diet:** small-group keeping is recommended by Welsfans, individual keeping is possible, and L-Welse describes a calm, peaceful fish with moderate intraspecific aggression when shelters are sufficient. Diet is mainly omnivorous; do not present it as a strict herbivore or algae cleaner.
- **Breeding and lifespan:** Welsfans marks breeding unknown; no dependable L009-specific captive breeding, fry, lifespan or growth details were found.
- **Feeding:** profile now uses exactly the nine approved feeding categories, with practical daily feeding guidance, portion control, leftover removal, access competition and under/overfeeding signs. Exact species-specific age schedules remain unverified.
- **Legal and image status:** current South African legal status remains unverified. No rights-cleared exact-taxon image candidate was attached during this pass.
- **Sources:** Welsfans — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=94 ; L-Welse — https://www.l-welse.com/reviewpost/showproduct.php/product/18/cat/32 ; ScotCat — https://www.scotcat.com/loricariidae/peckoltia_sp_l009_3.htm ; Welse.net — https://www.welse.net/seiten/l_nummern_liste1bis100.htm ; Akvaforum — https://akvaforum.no/lex/fish.cfm/3892/Peckoltia-sp-L009



## 2027-01-02 — L009 Smoky Peckoltia combined audit

- **Identity:** retain one Smoky Peckoltia record as undescribed *Peckoltia* sp. L009 from the Rio do Pará basin near Oeiras do Pará, Pará, Brazil. Do not assign *Peckoltia arenaria* as a confirmed species name; Welsfans records that it is sometimes sold under that name, not that the identification is proven.
- **Related-code check:** L-Welse suggests L009 and L049 may be the same species, but does not establish synonymy. Keep L009 and L049 separate until stronger taxonomic or locality evidence supports a merge. L008 is also a separate Rio do Pará-area form; shared genus and drainage do not prove identity.
- **Adult size and footprint:** Welsfans reports about 15 cm TL; L-Welse gives 14–15 cm TL. Tank-length references are 100 cm (Welsfans) and 100–120 cm (L-Welse). Use 100–120 cm as a planning range with broad bottom area, wood, multiple caves and secure retreats; no exact universal minimum volume in litres is established.
- **Water:** both Welsfans and L-Welse report 25–29°C. pH guidance is 5.5–7.5 (Welsfans) and 6.0–7.5 (L-Welse); use 6.0–7.5 as the narrower shared working range. L-Welse reports GH 0–15 dGH and KH 0–7 dKH; these are broad single-source ranges, not confirmed optima. TDS remains unknown.
- **Social behaviour:** Welsfans recommends small groups but says individual keeping is possible. L-Welse describes generally peaceful behaviour with moderate intraspecific aggression when enough hiding places are provided. Use multiple caves and feeding stations; no obligatory shoal size is established.
- **Diet and feeding:** classify as an omnivorous bottom-forager. Offer complete sinking foods, suitable vegetables and appropriate frozen/live invertebrates. Do not rely on algae or leftovers as the staple. The app profile now uses exactly the nine approved feeding categories, including portions, preparation, access, leftovers and under/overfeeding signs.
- **Breeding and other gaps:** Welsfans lists breeding as unknown; no reliable L009-specific captive breeding, clutch, incubation or fry-first-food details were established. Captive lifespan, growth curve, TDS, disease predispositions and current South African legal status remain unresolved.
- **Image status:** no L009 image candidate was found in the current image-candidate registry during this audit. Do not use an L008 or L049 image as an L009 image without confirming identity and rights metadata.

Sources:
- Welsfans — Peckoltia sp. L009: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=94
- L-Welse — Peckoltia sp. L009: https://www.l-welse.com/reviewpost/showproduct.php/product/18/cat/32
- ScotCat — Peckoltia sp. L009 image/gallery record: https://www.scotcat.com/loricariidae/peckoltia_sp_l009_3.htm
- Welsfans — Peckoltia genus records: https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=peckoltia


## 2027-01-02 — L011 Red-fin Thresher Pleco locality-group audit

- **Identity and aliases:** retain one Red-fin Thresher Pleco record as *Aphanotorulus cf. emarginatus* (also treated as *Squaliforma cf. emarginata* in some specialist sources). L011 (Rio Xingu), L035 (Rio Araguaia), L108 (Rio Napo), L116 (Rio Trombetas) and L131 (Rio Tapajós) are supported locality codes within the current group treatment by Seriously Fish, ScotCat and Welsfans. L131 is included in the catalogue and is supported; remove the old contradictory unresolved note saying it was not added. Keep L153 and the Río Palacio form outside the current AA group pending a separate decision.
- **Taxonomy:** Ray & Armbruster (2016) place the group in *Aphanotorulus*; Aquarium Glaser notes that some specialists/trade sources still use *Squaliforma*. Retain *Aphanotorulus cf. emarginatus* as the AA profile identity and record the alternate genus usage, without implying every locality form is formally confirmed as *A. emarginatus*.
- **Adult size and footprint:** Seriously Fish reports 400 mm standard length; Welsfans lists about 50 cm total length and a 200 cm aquarium recommendation; Aquarium Glaser reports around 40 cm. Do not mix SL and TL. Use 200 cm aquarium length as the conservative adult planning recommendation. Seriously Fish says 120 × 45 × 45 cm (about 243 L) is barely adequate for one fish, not a comfortable universal recommendation.
- **Water:** use 26–28°C as a practical overlap of Seriously Fish (25–28°C), Welsfans (25–29°C) and Aquarium Glaser's L011-specific 26–30°C. pH overlap is 6.4–7.2 (Seriously Fish 6.4–7.2; ScotCat 6.0–7.5). Seriously Fish reports GH 5–10 dGH. No dependable KH/TDS target was found.
- **Habitat and behaviour:** flowing, highly oxygenated water over sand, rocks and stones. This is a peaceful, relatively non-territorial but very large fish; provide strong filtration, broad open floor space, shaded retreats and stable décor. Smaller tankmates may be intimidated by its size.
- **Diet and feeding:** omnivorous and generally unfussy; provide vegetables/algae-grazing opportunities, complete sinking foods and suitable frozen invertebrates. Aquarium Glaser reports strong algae-grazing behaviour for L011, but do not assume aquarium algae alone is sufficient. The app profile now uses exactly the nine approved feeding categories, including portions, access, leftovers and under/overfeeding signs.
- **Breeding and other gaps:** captive breeding, clutch, incubation and fry care remain unresolved. Aquarium Glaser reports that L011 may live for decades, but a controlled species-specific lifespan estimate is unavailable. South African legal status remains unverified.
- **Image status:** no L011 image assignment was confirmed in the current image-candidate registry during this audit; verify an exact locality form and rights before attaching a photo.

Sources:
- Seriously Fish — *Aphanotorulus emarginatus* and L011/L035/L108/L116: https://www.seriouslyfish.com/species/aphanotorulus-emarginatus
- ScotCat — *Aphanotorulus emarginatus* locality forms: https://www.scotcat.com/loricariidae/aphanotorulus_emarginatus.htm
- Welsfans — *Aphanotorulus emarginatus* group: https://www.suedamerikafans.de/en/wels-datenbank/arten-gruppe/?artgruppe_name=Aphanotorulus+emarginatus
- Aquarium Glaser — L011 identity and locality forms: https://www.aquariumglaser.de/en/10-catfishes/aphanotorulus-sp-l11-2/
- Ray & Armbruster 2016 — *Aphanotorulus* revision: https://www.mapress.com/zt/article/view/zootaxa.4072.5.1/4170


### L011 Red-fin Thresher and L108 identity reconciliation — 2 January 2027

- Keep the established Red-fin Thresher public record and retain L011, L035, L108, L116 and L131 as searchable codes for now, but do not describe all five as confirmed synonyms.
- L011 is Rio Xingu, L035 Rio Araguaia, L116 Rio Trombetas and L131 Rio Tapajós. Welsfans places L011/L035/L116/L131 in the *Aphanotorulus emarginatus* group; ScotCat also includes L131. The 2026 Seriously Fish page lists L011/L035/L108/L116 and omits L131.
- **L108 is a material identity conflict:** Seriously Fish and ScotCat include L108 (Rio Napo, Ecuador) under *Aphanotorulus emarginatus*, but Welsfans currently identifies L108 as *Aphanotorulus cf. horridus* (also listed as *Squaliforma cf. horrida*), citing the 2016 Ray & Armbruster revision. Keep L108 searchable under the current record only as a provisional cross-reference pending a separate resolution; do not claim confirmed synonymy. Revisit whether L108 requires a separate catalogue entry when its taxonomy is resolved.
- Adult planning: Seriously Fish reports 40 cm standard length; Welsfans reports about 50 cm total length and recommends 200 cm aquarium length. Keep measurement bases distinct. Seriously Fish calls a 120 × 45 cm base barely adequate for one fish. Use 200 cm as the conservative length recommendation.
- Water: Seriously Fish gives 25–28°C, pH 6.4–7.2 and GH 5–10 dGH; Welsfans gives 25–29°C and pH 5.0–7.5. Use 25–28°C and pH 6.4–7.2 as the narrower working range; KH/TDS remain unresolved.
- Welsfans reports a maximum age of 23 years for the group; Aquarium Glaser describes aquarium longevity of decades. Neither should be presented as a proven typical captive lifespan. Captive breeding remains unreported.
- Feeding profile now contains exactly the nine approved feeding categories. Diet is omnivorous; vegetables, algae/aufwuchs foods, complete sinking foods and suitable invertebrates are all included.
- Sources: Seriously Fish — https://www.seriouslyfish.com/species/aphanotorulus-emarginatus/ ; ScotCat — https://www.scotcat.com/loricariidae/aphanotorulus_emarginatus.htm ; Welsfans L011 — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=96 ; Welsfans L108 conflict — https://www.suedamerikafans.de/wels-datenbank/welsart/?art=196 ; Welsfans locality group — https://www.suedamerikafans.de/en/wels-datenbank/arten-gruppe/?artgruppe_name=Aphanotorulus+emarginatus ; Ray & Armbruster 2016 — https://www.mapress.com/zt/article/view/zootaxa.4072.5.1/4170



## 2027-01-02 — Gainsboro Pleco L012/L013 combined audit

- **Identity and aliases:** one catalogue entry for *Ancistomus feldbergae*; keep L013 searchable as an alias. The original 2012 description and FishBase list L012 as the juvenile trade code, while Catfish Codex describes L012 as adult and L013 as juvenile. Welsfans treats L012 as a synonym of L013 without settling the life-stage mapping. Do not present either code as a definitive adult/juvenile label. Keep L163 as a separate provisional Rio do Pará locality record; its biological identity relative to *A. feldbergae* remains unresolved.
- **Adult size and tank:** the original description and FishBase report approximately 17.1 cm standard length; Welsfans documents 131.1 mm SL and about 20 cm total length, while aquarium guides commonly use 20 cm TL. Do not compare SL and TL directly. Plan for about 20 cm TL. Welsfans and L-Welse recommend 150 cm aquarium length; ZooPet lists 300 L. Welsfans and L-Welse recommend 150 cm aquarium length; ZooPet lists 300 L. The profile uses 150 cm and about 300 L as a conservative planning guide.
- **Water:** practical temperature overlap is 26–29°C (ScotCat 25–29°C; Welsfans/L-Welse/Zoopet 26–30°C; Aquarist Atlas 25–30°C) and pH 6.0–7.0 (ScotCat 6.0–7.5; Welsfans/Zoopet 5.0–7.0; L-Welse 5.5–7.5). GH/KH/TDS remain unverified.
- **Habitat and flow:** Xingu/Iriri basin, shallow rapids, strong current, coarse sand, pebbles and flat rocks. FishBase reports daytime sheltering under rocks and night-time epilithon grazing.
- **Diet:** primarily herbivorous epilithic diatom grazer. The original description reports diatoms at about 83% of stomach-content volume, with sponge fragments and sediment also present. In captivity, provide mature biofilm on flat rocks, algae/spirulina wafers and suitable vegetables; complete sinking foods supplement the grazing diet. It is not a wood-eater.
- **Social and breeding:** generally peaceful, but mature males have stronger odontodes and can be territorial around caves. ScotCat describes cave spawning, while Aquarist Atlas says this is presumed from subfamily membership and that captive breeding is not documented. Treat cave spawning as reported/inferred, not a confirmed L012 breeding protocol; clutch and fry details remain unknown.
- **Feeding structure:** full profile now uses exactly the nine approved feeding categories. Species-specific fry first foods, measured portions and captive lifespan remain unresolved.
- **Legal:** current South African import, possession and invasive-species status remains unverified.

Sources:
- ScotCat — https://www.scotcat.com/loricariidae/ancistomus_feldbergae.htm
- Welsfans L012 — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=97
- Welsfans L013 — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=98
- L-Welse L012 — https://www.l-welse.com/reviewpost/showproduct.php?product=21
- L-Welse L013 — https://www.l-welse.com/reviewpost/showproduct.php/product/22/cat/35
- FishBase — https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Ancistomus&speciesname=feldbergae
- Eschmeyer's Catalog — https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=72435
- Catfish Codex — https://catfishcodex.com/page-one/ancistomus/ancistomus-feldbergae/
- ZooPet — https://www.zoopet.com/fiskar/fisk.php?NR=1081


## 2027-01-02 — L012/L013 Gainsboro Pleco combined audit

- **Identity and aliases:** retain one Gainsboro Pleco record as *Ancistomus feldbergae* (Oliveira, Rapp Py-Daniel, Zuanon & Rocha, 2012). L012 is the adult trade form and L013 the juvenile form of the same Xingu species; keep both codes as aliases on one entry. *Peckoltia feldbergae* is the original/former genus combination, not a separate fish.
- **Related locality forms:** keep L163 and L424 separate. They are provisional Rio do Pará/Portel forms compared with *A. feldbergae*, but the specialist evidence does not establish that either is the same population as Xingu L012/L013. L163 and L424 also remain separate from each other pending resolution.
- **Adult size and footprint:** Welsfans reports about 20 cm TL and a documented 131.1 mm SL; ScotCat gives 17 cm and FishBase records 17.08 cm SL. Keep SL and TL distinct and plan conservatively for an adult approaching 20 cm TL. Welsfans and L-Welse recommend 150 cm aquarium length; ZooPet gives 150 cm and 300 L. Use 150 cm length and around 300 L as a conservative planning guide, with broad bottom area and strong filtration.
- **Water:** use 26–29°C as the practical temperature overlap (ScotCat 25–29°C; Welsfans/L-Welse 26–30°C). pH overlap is about 6.0–7.0 (ScotCat 6.0–7.5; Welsfans 5.0–7.0; L-Welse 5.5–7.5). GH/KH/TDS do not have reliable multi-source targets.
- **Habitat and behaviour:** Xingu/Iriri shallow rapids, coarse sand, pebbles and flat rocks; fish hide beneath rocks by day and forage on epilithon at night. Strong flow, high oxygenation, stable rockwork and several caves are appropriate. Generally peaceful, but adult males may compete for caves.
- **Diet and feeding:** primarily an epilithon/aufwuchs grazer with an omnivorous captive feeding response. FishBase reports diatoms as the dominant stomach-content component, with sponge fragments/spicules and fine sediment. Use algae/aufwuchs-focused prepared foods, suitable vegetables and complete sinking foods; occasional frozen/live invertebrates can supplement. The app profile now uses exactly the nine approved feeding categories and includes practical feeding access and leftover management.
- **Breeding and other gaps:** cave spawning and male brood care are reported, but reliable clutch size, incubation and fry-first-food data remain unresolved. Captive lifespan and growth rate are unknown. FishBase reports Least Concern (2018); this is not a South African legal determination.
- **Image status:** no L012 image candidate was found in the current image-candidate registry during this audit; do not use L163/L424 photographs as L012 without confirming the locality form and rights.

Sources:
- Welsfans — Ancistomus feldbergae L012: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=97
- Welsfans — Ancistomus feldbergae L013: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=98
- L-Welse — Ancistomus feldbergae L012: https://www.l-welse.com/reviewpost/showproduct.php?product=21
- L-Welse — Ancistomus feldbergae L013: https://www.l-welse.com/reviewpost/showproduct.php/product/22/cat/35
- ScotCat — Ancistomus feldbergae: https://www.scotcat.com/loricariidae/ancistomus_feldbergae.htm
- FishBase — Ancistomus feldbergae: https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Ancistomus&speciesname=feldbergae
- Catfish Codex — Ancistomus feldbergae L012/L013/L163: https://catfishcodex.com/page-one/ancistomus/ancistomus-feldbergae/
- ZooPet — Ancistomus feldbergae: https://www.zoopet.com/fiskar/fisk.php?NR=1081


## 2027-01-02 — Goldie Pleco L014 combined audit

- **Identity:** *Scobinancistrus aureatus* (Burgess, 1994), L014; Goldie Pleco and Sunshine Pleco are common-name variants. No synonym confirmed.
- **Adult size and tank:** FishBase 29 cm TL; ScotCat 30 cm TL and 300 mm SL; Fauna Tropica 30–35 cm TL; Welsfans/L-Welse up to about 40 cm TL. Plan for 35–40 cm. Welsfans lists 150 cm, Fauna Tropica 180–200 cm, and ScotCat 48 × 24 × 24 in (~454 L); use 180–200 cm and about 450 L or more as conservative adult planning.
- **Water:** practical overlap 26–29°C and pH 5.8–7.0 (ScotCat 25–29°C/pH 5.8–7.2; Welsfans 26–30°C/pH 5.0–7.0; Fauna Tropica 26–32°C). GH and KH reports conflict across Welsfans, L-Welse and Akvaportalen; do not publish a narrow hardness optimum. TDS remains unknown.
- **Habitat and flow:** Xingu/Iriri system, clear water, normal-to-strong current, rocky substrate, roots and wood. High oxygen and reliable filtration are essential; avoid pump/filter failure.
- **Diet:** carnivore-leaning omnivore; natural observations include small crustaceans, sponge fragments, algae and snails. Use protein-rich sinking foods and suitable invertebrates; vegetables are supplementary.
- **Behaviour:** adults become territorial and may injure one another; multiple adults require a very large aquarium and many retreats. Welsfans says small groups are possible and individual keeping is possible.
- **Breeding:** later sources document cave spawning, male brood care and clutches around 150 eggs; L-Welse reports one breeding with 81 juveniles. ScotCat's 2006 statement that breeding had not been documented is historical and superseded by later reports. Detailed fry feeding remains incomplete.
- **Conservation:** Vulnerable (IUCN assessment 2018/2022); the Xingu recovery plan identifies habitat pressure from hydroelectric development.
- **Feeding structure:** profile now uses exactly the nine approved feeding categories.
- **Legal:** current South African legal status remains unverified.

Sources:
- ScotCat — https://www.scotcat.com/loricariidae/scobinancistrus_aureatus.htm
- ScotCat factsheet — https://www.scotcat.com/factsheets/scobiancistrus_aureatus.htm
- Welsfans — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=99
- L-Welse — https://www.l-welse.com/reviewpost/showproduct.php/product/23/cat/37
- Fauna Tropica — https://www.faunatropica.eu/animals/fish/loricariidae/scobinancistrus-aureatus-l14/
- FishBase — https://www.fishbase.org/summary/Scobinancistrus-aureatus
- Akvaportalen — https://akvaportalen.no/scobinancistrus-aureatus-l014/


## 2027-01-02 — Candy Stripe Peckoltia L015 combined audit

- **Identity:** *Peckoltia cf. vittata* L015 from the Rio Xingu. Welsfans and L-Welse retain the cf. qualifier; AquaInfo treats it as *P. vittata*, while Catfish Codex and the 2008 IBAMA expedition report describe a possible species complex and uncertain application of the old description. Keep the cautious cf. identification.
- **Adult size and tank:** Welsfans/L-Welse report about 13 cm TL; Catfish Codex 12 cm; aquarium references up to 14 cm. Plan for 12–14 cm TL. Welsfans/L-Welse list 80 cm aquarium length; 100 cm is a more comfortable plan for groups or a mixed bottom community. No reliable minimum litre volume established.
- **Water:** Welsfans/L-Welse report 26–30°C and pH 5.0–7.0. AquaInfo gives broader 22–30°C and pH 5.0–7.5, GH 2–20 dGH. Treat the GH figure as single-source guidance; KH/TDS remain unverified.
- **Habitat and behaviour:** Rio Xingu, clear water, good water movement and oxygenation. Generally peaceful; Welsfans recommends small groups, while L-Welse reports moderate intraspecific aggression if hiding places are insufficient.
- **Diet:** omnivorous; complete sinking foods, algae wafers, vegetables and suitable frozen/live foods. Not an algae-only cleaner.
- **Breeding:** Welsfans records repeated breeding; Catfish Codex reports cave spawning, male guarding and around 10–50 eggs. Exact incubation and fry-food schedule remain unresolved.
- **Sexing:** mature males develop stronger odontodes behind the gill covers and along the pectoral-fin leading edge; females have a broader gravid abdomen. Do not publish a fixed sex-specific size difference.
- **Legal:** the 2008 IBAMA report is historical Brazilian export context only; current South African legal status remains unverified.
- **Feeding structure:** profile now uses exactly the nine approved feeding categories.

Sources:
- Welsfans — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=100
- L-Welse — https://www.l-welse.com/reviewpost/showproduct.php/product/24/cat/37
- Catfish Codex — https://catfishcodex.com/page-one/peckoltia/peckoltia-cf-vittata/
- AquaInfo — https://aquainfo.nl/en/article/peckoltia-vittata-candy-striped-pleco-l015/
- IBAMA 2008 Xingu report — https://www.gov.br/ibama/pt-br/phocadownload/peixesornamentais/2008/2008-relatorio_xingu.pdf


## 2027-01-02 — L015 Candy Stripe Peckoltia combined audit

- **Identity:** retain one Candy Stripe Peckoltia record as *Peckoltia cf. vittata* L015 from the Rio Xingu near Altamira, Pará, Brazil. Do not remove the “cf.” qualifier: the original *P. vittata* type material came from widely separated localities, and Welsfans notes genetic differences between those populations. The aquarium-trade L015 form is not proven to represent every fish sold as *P. vittata*.
- **Adult size and footprint:** Welsfans and L-Welse report about 13 cm TL; Catfish Codex gives 12 cm and other aquarium sources up to 14 cm. Retain 12–14 cm TL. Welsfans/L-Welse list an 80 cm aquarium-length baseline; 100 cm or more is a more comfortable planning length for a group or mixed bottom community. No reliable minimum volume in litres or exact footprint width is established.
- **Water:** Welsfans and L-Welse report 26–30°C and pH 5.0–7.0. AquaInfo reports broader tolerance (22–30°C, pH 5.0–7.5); use 26–30°C and pH 5.5–7.0 as conservative working values. AquaInfo reports GH 2–20 dGH, but independent confirmation is limited; KH/TDS remain unknown.
- **Social behaviour:** Welsfans recommends small groups and says individual keeping is possible. L-Welse reports cave/territory competition when shelters are limited. Provide several caves, visual breaks and multiple feeding points; no obligatory shoal size is established.
- **Diet and feeding:** omnivorous bottom-forager with a preference for meaty foods. Rotate complete sinking foods with insect larvae, Artemia, shrimp and other suitable frozen foods, plus some vegetables and biofilm grazing. It is not an efficient algae-only cleaner.
- **Breeding:** cave spawner with male brood care. L-Welse reports 10–50 eggs in a tight cave and male guarding until fry leave. Suitable first external foods include Artemia nauplii, frozen Cyclops and Bosmids in mouth-sized portions; use a protected grow-out space with many small shelters. Exact incubation duration and fry-age feeding frequency remain unresolved.
- **Sexing:** mature males develop longer odontodes behind the gill covers and on the body, a broader head and slimmer waist; females have a fuller abdomen and shorter odontodes. Do not create unsupported male/female adult-size ranges.
- **Other gaps:** reliable captive lifespan, growth curve, independent GH confirmation, KH/TDS, measured portions, incubation duration and current South African legal status remain unresolved.
- **Image status:** no L015 image candidate was found in the current image-candidate registry during this audit; do not substitute a visually similar Peckoltia without exact identity and rights evidence.

Sources:
- Welsfans — Peckoltia (cf.) vittata L015: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=100
- L-Welse — Peckoltia cf. vittata L015: https://www.l-welse.com/reviewpost/showproduct.php/product/24/cat/37
- Catfish Codex — Peckoltia cf. vittata L015: https://catfishcodex.com/page-one/peckoltia/peckoltia-cf-vittata/
- AquaInfo — Candy Striped Pleco L015: https://aquainfo.nl/en/article/peckoltia-vittata-candy-striped-pleco-l015/
- Aquatropics — L015 care sheet: https://aquatropics.co.uk/shop/l015-peckoltia-vittata-candy-stripe-peckoltia-cf-vittata-candy-stripe-6-7cm/
- Abyss Aquatics — L015 feeding and sexing notes: https://www.abyssaquatics.co.uk/product/candy-stripe-pleco-l015/


## 2027-01-02 — L017 Wolverine Pleco combined audit

- **Identity:** retain *Hopliancistrus wolverine* de Oliveira et al., 2021 as the formal species identity for Wolverine Pleco L017. The L017 number was historically assigned to a different *Pseudancistrus* fish, now *Pseudancistrus asurini* L067, before being reassigned to *H. wolverine*. L017 and L067 must remain separate.
- **LDA15:** Welsfans' *Hopliancistrus* genus table and some modern aquarium references pair LDA15 with *H. wolverine*, but the original LDA15 assignment has not been confirmed from a primary code register. Keep LDA15 out of the public alias list for now; retain it as an unresolved possible alias, not as a synonym or separate fish entry.
- **Adult size and footprint:** ScotCat and L-Welse report about 15 cm TL; FishBase records 18.2 cm SL; Welsfans' genus table reports up to about 22 cm TL for the L017/LDA15 form. Keep SL and TL separate and plan conservatively for a fish approaching 22 cm TL. L-Welse recommends 120 cm aquarium length; Welsfans lists 150 cm. Use 150 cm as the conservative adult planning length; no dependable minimum volume in litres is established.
- **Water:** use 27–30°C as the conservative temperature overlap (ScotCat 26–30°C; L-Welse 27–30°C). pH sources overlap at about 6.0–7.0 (ScotCat 6.0–7.0; L-Welse 5.5–7.5). L-Welse gives GH 0–20 dGH and KH 0–5 dKH; these are broad single-source ranges. No reliable TDS target was found.
- **Habitat and behaviour:** middle/lower Rio Xingu and lower Rio Iriri rapids, with rocks and crevices in flowing, oxygen-rich water. Generally peaceful toward other species; provide several caves, visual breaks, steady current and reliable filtration. Its cheek hooks and fin spines can snag in nets, so guide it into a container for transfers.
- **Diet and feeding:** omnivorous aufwuchs/biofilm grazer. Offer complete sinking foods, vegetables and small live/frozen invertebrates such as Cyclops, Daphnia and brine shrimp. Do not rely on algae alone.
- **Breeding:** no verified captive spawning report for *H. wolverine* was found in the reviewed specialist sources. Cave spawning and male guarding are inferred from related Hopliancistrus, not confirmed species-specific facts. Egg count, incubation, fry development and first foods remain unresolved.
- **Other gaps:** captive lifespan/growth curve, sex-specific growth, independent GH/KH/TDS confirmation, feeding frequency/portions, South African legal status and the LDA15 code assignment remain unresolved.
- **Image status:** no L017 image candidate was found in the current image-candidate registry during this audit. Confirm the fish is *H. wolverine*, not L067 *Pseudancistrus asurini*, before using an image.

Sources:
- ScotCat — *Hopliancistrus wolverine*: https://www.scotcat.com/loricariidae/hopliancistrus_wolverine.htm
- Oliveira et al. 2021 — *Hopliancistrus* revision: https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0244894
- L-Welse — *Hopliancistrus wolverine* L017: https://www.l-welse.com/reviewpost/showproduct.php/product/26/cat/39
- Welsfans — *Hopliancistrus* genus table: https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung=22
- FishBase — *Hopliancistrus wolverine*: https://www.fishbase.se/summary/69951
- Aquarist Atlas — *Hopliancistrus wolverine*: https://www.cichlidatlas.com/plecos/hopliancistrus-wolverine/


## 2027-01-02 — Wolverine Pleco L017 combined audit

- **Identity:** *Hopliancistrus wolverine* (Oliveira et al., 2021). L017 was historically applied to a *Pseudancistrus* later described as *P. asurini* and assigned L067; it was subsequently reassigned to *H. wolverine*. Do not merge L067. ScotCat and Welsfans also pair LDA15 with H. wolverine, but AA retains LDA15 outside the L017 aliases pending a separate code audit.
- **Adult size and tank:** ScotCat and L-Welse report about 15 cm TL; FishBase records 18.2 cm SL; Welsfans genus table lists up to about 22 cm TL for L017/LDA15. Keep SL/TL separate and plan for up to 22 cm TL. L-Welse lists 120 cm; Welsfans 150 cm; use 150 cm as conservative adult planning length. No reliable litre volume established.
- **Water:** 27–30°C practical overlap (ScotCat 26–30°C; L-Welse 27–30°C); pH 6.0–7.0. L-Welse gives GH 0–20 dGH and KH 0–5 dKH as broad single-source ranges; TDS unverified.
- **Habitat:** middle/lower Rio Xingu, Volta Grande and Rio Iriri to the mouth of Rio Curuá; rapid, flowing, oxygen-rich habitat.
- **Diet and behaviour:** omnivorous; vegetables, sinking foods and suitable live/frozen Cyclops, Daphnia and brine shrimp. ScotCat describes it as peaceful; males have broader heads and more prominent snout bristles.
- **Breeding and lifespan:** captive breeding/fry data and lifespan remain unresolved; do not infer a generic Hopliancistrus spawning protocol.
- **Feeding structure:** profile now uses exactly the nine approved feeding categories.
- **Legal:** current South African legal status remains unverified.

Sources:
- ScotCat — https://www.scotcat.com/loricariidae/hopliancistrus_wolverine.htm
- Oliveira et al. 2021 — https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0244894
- Welsfans genus table — https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung=22
- L-Welse — https://www.l-welse.com/reviewpost/showproduct.php/product/26/cat/39
- FishBase — https://www.fishbase.se/summary/69951
- Eschmeyer's Catalog — https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=76441


## 2027-01-02 — L018 Gold Nugget Pleco combined audit

- **Identity and catalogue grouping:** retain one Gold Nugget Pleco record for *Baryancistrus xanthellus* (Rapp Py-Daniel, Zuanon & Ribeiro de Oliveira, 2011). L018/L085 are the medium-spot Xingu form; L177 is the large-spot Rio Iriri form; LDA60 (also written LDA060) is the associated LDA-system code. Keep these identifiers together as locality/trade forms, not separate species.
- **L081 conflict:** Seriously Fish's 2026 revision recognises L081 as *B. xanthellus*. AquaInfo and older Aquarium World material state that the small-spot L081 form was not included in the original 2011 study and may represent a separate undescribed form. Keep L081 searchable in the existing AA Gold Nugget record for now, but retain the taxonomic uncertainty and do not call it undisputed.
- **Adult size and footprint:** the 2011 description and Seriously Fish record up to 224.1/224 mm SL; FishBase reports 29.7 cm TL; Welsfans lists the L085 form at over 30 cm TL. Keep SL and TL separate. Plan for about 20–30 cm TL depending on locality form. Seriously Fish gives a 120 × 45 cm base; Welsfans records 150–200 cm tank lengths across locality forms, with L085 at 200 cm. For a conservative adult setup covering larger forms, favour 150–200 cm length and a broad base. TFA's 114 L figure is juvenile grow-out only, not an adult home.
- **Water:** use 28–30°C and pH 6.0–7.0 as the conservative working range across TFA, Seriously Fish, Welsfans and L-Welse (the strict temperature overlap is 29–30°C). Seriously Fish gives GH 3–15 dGH; Welsfans/L-Welse values vary by locality; TFA gives KH 1–8 dKH but independent confirmation is limited. No reliable TDS target is established. Keep water warm, clean, highly oxygenated and stable.
- **Habitat and behaviour:** Xingu whitewater rapids, Volta Grande and Rio Iriri, over rock and boulders. Juveniles shelter under flat rocks in shallow rapids; adults shelter among larger submerged rocks. Strong current, high dissolved oxygen, powerful filtration and spotless water are essential. Adult males become highly intolerant of conspecifics; a single adult is the safest default. Groups need a very large footprint, separate caves and visual barriers.
- **Diet and feeding:** primarily an aufwuchs/periphyton grazer; the original description records algae as the main food, with bryozoans and chironomid larvae. Use natural biofilm, algae/spirulina wafers, vegetable-based sinking foods and blanched vegetables. Small frozen aquatic invertebrates add variety but should not displace grazing. It is not an obligate wood-eater. The app profile now uses exactly the nine approved feeding categories.
- **Breeding:** captive breeding remains uncommon. Seriously Fish reports a single successful breeding record for fish traded as L081, but gives no repeatable protocol or fry schedule. TFA's cave-spawning/male-guarding description is a plausible framework, not a fully validated protocol. Do not publish exact maturity age, clutch size, incubation duration or first-food schedule.
- **Conservation and legal status:** FishBase/Seriously Fish report Near Threatened (2018 assessment); recheck the current IUCN assessment before publication as a current status claim. This is not a South African legal determination; local import/possession status remains to be checked.
- **Image status:** the current image-candidate registry has L018 and L085 entries. Preserve the exact locality/form attribution and rights metadata; do not automatically use an L177 or L081 image as an L018 photo without confirming the form.

Sources:
- Seriously Fish — *Baryancistrus xanthellus* (revised 2026): https://www.seriouslyfish.com/species/baryancistrus-xanthellus/
- Rapp Py-Daniel et al. 2011 — original species description: https://doi.org/10.1590/S1679-62252011000200001
- FishBase — *Baryancistrus xanthellus*: https://www.fishbase.se/summary/66161
- Welsfans — B. xanthellus locality records: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=267&infolimit=100
- ScotCat — *Baryancistrus xanthellus*: https://www.scotcat.com/loricariidae/baryancistrus_xanthellus.htm
- L-Welse — B. xanthellus L018/L085/L177: https://www.l-welse.com/reviewpost/showproduct.php/product/27/cat/31
- AquaInfo — L018/L081/L085/L177 distinctions: https://aquainfo.nl/en/article/baryancistrus-xanthellus-golden-nugget/
- Aquarium World — Gold Nugget and Snowflake locality forms: https://aquariumworld.nz/forums/fish/articles-guides/tropical-freshwater/gold-nuggets-and-snowflakes-baryancistrus-r10/


## 2027-01-02 — L020 Polka-dot Pleco / L354 combined audit

- **Identity and catalogue:** retain one Polka-dot Pleco record as *Spectracanthicus zuanoni* Chamon & Rapp Py-Daniel, 2014. L020 is the Rio Xingu near Altamira form; L354 is the Rio Iriri/middle Rio Xingu locality form. L-Welse explicitly lists L354 = L020, and the taxonomic revision treats them as the same described species. Keep L354 as a searchable alias, not a second fish record.
- **Adult size and footprint:** L-Welse reports 10–12 cm TL for L020; Welsfans reports about 13 cm TL and documents 129 mm SL. For L354, Welsfans reports about 20 cm TL and 150 cm aquarium length. Keep SL and TL distinct; plan for the larger L354 form, up to about 20 cm TL, and a 150 cm aquarium length with broad floor area. L-Welse recommends 100 cm for L020. No reliable minimum volume in litres is established.
- **Water:** Welsfans and L-Welse report 26–30°C; Fishkeeper/AquaInfo report 25–30°C. Use 26–30°C as the shared range. pH reports overlap at approximately 6.0–7.0. L-Welse reports GH 0–20 dGH and KH 0–5 dKH; treat these as broad limits, not optima. No dependable TDS target is established.
- **Habitat and behaviour:** clear, shallow Rio Xingu/Rio Iriri water beneath stones and boulders, with strong current over rocky substrate. Welsfans recommends small groups but says individual keeping is possible; L-Welse describes L020 as shy but compatible, with no observed intraspecific aggression and recommends group keeping. Provide multiple secure retreats and oxygen-rich flow.
- **Diet and feeding:** omnivorous periphyton grazer. Provide aufwuchs-based foods, complete sinking foods and suitable supplementary animal foods; algae alone is insufficient. The app profile now uses exactly the nine approved feeding categories.
- **Breeding:** L-Welse reports repeated captive breeding of L020 as a cave spawner with male brood care. Clutches are reported at about 12–15 eggs for young females and 20–25 for adults. Fry have been raised on swollen/decapsulated Artemia eggs, frozen Cyclops or Moina, and fine dry foods. Separate grow-out/protected breeder compartments with many small tubes (preferably two exits) reduce stress. Welsfans also records L354 breeding at L-Wels.Tage 2009, but detailed form-specific results remain limited.
- **Sexing and other gaps:** mature males have elongated odontodes on the gill cover and first pectoral ray and a broader head; females have a fuller abdomen. Captive lifespan, growth curve, TDS, age-based fry schedule and current South African legal status remain unresolved.
- **Image status:** no L020/L354 image candidate was found in the current image-candidate registry during this audit; verify locality form and rights before attaching a photograph.

Sources:
- Chamon & Rapp Py-Daniel (2014) — *Spectracanthicus zuanoni* revision: https://www.scielo.br/scielo.php?pid=S1679-62252014000100001&script=sci_arttext
- Welsfans — *Spectracanthicus zuanoni* L020: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=105
- Welsfans — *Spectracanthicus zuanoni* L354: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=445
- L-Welse — *Oligancistrus zuanoni* L020: https://www.l-welse.com/reviewpost/showproduct.php?cat=all&product=29
- Fishkeeper — *Spectracanthicus zuanoni* L020: https://www.fishkeeper.co.uk/fish/freshwater/catfish/polka-dot-plec-l020
- AquaInfo — *Spectracanthicus zuanoni* L020: https://aquainfo.nl/en/article/spectracanthicus-zuanoni-l020/


## 2027-01-02 — Polka-dot Pleco L020/L354 combined audit

- **Identity and aliases:** *Spectracanthicus zuanoni* (also published as *Oligancistrus zuanoni*). The 2014 taxonomic revision treats L020 and L354 as the same species; AA retains one record with both codes searchable while preserving locality and pattern differences.
- **Locality forms:** L020 — Rio Xingu near Altamira; L354 — Rio Iriri, a tributary of the middle Xingu. L354 has larger white spots and a coarser net-like pattern.
- **Size and tank:** Welsfans reports 13 cm TL for L020 and 20 cm TL for L354; FishBase reports up to 24 cm TL. Use 150 cm aquarium length as the conservative plan for the larger L354 form; L020 references are around 100 cm. No dependable minimum litre volume established.
- **Water:** 26–30°C and pH 6.0–7.0 practical working range. L-Welse reports GH 0–20 dGH and KH 0–5 dKH as broad ranges; TDS remains unknown.
- **Habitat and flow:** clear, shallow, rocky water under stones and boulders, with strong current and high oxygen.
- **Diet:** omnivorous periphyton grazer; use aufwuchs-based foods, vegetables and complete sinking foods, with animal foods supplementary. Aquarium Glaser warns against an excessively protein-rich long-term diet.
- **Social and breeding:** small groups are possible with a secure retreat per fish. Captive breeding is reported for L020/L354; L-Welse describes cave spawning, male brood care and fry foods, but schedules and success rates remain variable.
- **Feeding structure:** profile now uses exactly the nine approved feeding categories.
- **Legal:** current South African legal status remains unverified.

Sources:
- Taxonomic revision — https://www.scielo.br/scielo.php?pid=S1679-62252014000100001&script=sci_arttext
- Welsfans L020 — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=105
- Welsfans L354 — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=445
- L-Welse — https://www.l-welse.com/reviewpost/showproduct.php?cat=all&product=29
- FishBase — https://www.fishbase.se/Summary/SpeciesSummary.php?AT=L020&ID=67309
- AquaInfo — https://aquainfo.nl/en/article/spectracanthicus-zuanoni-l020/
- Aquarium Glaser — https://www.aquariumglaser.de/en/10-catfishes/spectracanthicus-oligancistrus-zuanoni-l-354-2/


## 2027-01-02 — L024 Red-fin Cactus Pleco combined audit

- **Identity:** retain *Pseudacanthicus pitanga* Chamon, 2015 as L024. LDA118 is an associated code in Fishkeep's current species reference; keep it searchable only if the catalogue alias policy has that confirmed. L024 is distinct from L025 *P. pirarara* despite similar red/orange fins and shared genus.
- **Adult size and footprint:** Welsfans reports over 40 cm TL and a documented 300 mm SL specimen; L-Welse also reports over 40 cm TL. Both specialist databases recommend 200 cm aquarium length. Use 200 cm as the conservative adult recommendation, with broad floor area, secure caves and heavy filtration.
- **Water:** Welsfans reports 25–29°C and pH 6.0–7.0; L-Welse reports 26–30°C and pH 5.5–6.5. Use 26–29°C and pH 6.0–6.5 as the conservative overlap. L-Welse gives GH 0–20 dGH and KH 0–5 dKH; no reliable TDS target is established.
- **Diet and behaviour:** Welsfans classifies it as predominantly carnivorous; L-Welse calls it omnivorous and records acceptance of prepared foods. Treat it as animal-food biased: sinking carnivore foods, shrimp, mussel, krill, Artemia and insect larvae, with plant matter supplementary. Welsfans recommends small groups but individual keeping is possible; L-Welse warns that large adults can become territorial around caves.
- **Breeding and sexing:** L-Welse describes cave spawning and male brood care for the genus and reports L024 breeding, but no reliable clutch size, incubation or fry-first-food protocol was established. Males tend to have a broader head, heavier body, larger fins and more odontodes on the first pectoral ray; do not publish a sex-specific maximum length without evidence.
- **Other gaps:** captive lifespan/growth, validated feeding schedules and portions, exact fry protocol, TDS and current South African legal status remain unresolved.
- **Image status:** no verified L024 image assignment was confirmed in the current image-candidate registry during this audit.

Sources:
- Welsfans — *Pseudacanthicus pitanga* L024: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=109
- L-Welse — *Pseudacanthicus pitanga* L024: https://www.l-welse.com/reviewpost/showproduct.php/product/33
- Fauna Tropica — *Pseudacanthicus pitanga* L024: https://www.faunatropica.eu/animals/fish/loricariidae/pseudacanthicus-pitanga-l24/
- Fishkeep — *Pseudacanthicus pitanga* and LDA118: https://fishkeep.ing/species/pseudacanthicus-pitanga/

## 2027-01-02 — L025 Scarlet Cactus Pleco combined audit

- **Identity:** retain *Pseudacanthicus pirarara* Chamon & Sousa, 2016 as L025. It is a separate described species from L024 *P. pitanga*; confirm the code because trade fish can look similar.
- **Adult size and footprint:** Welsfans reports over 40 cm TL and a documented 310 mm SL specimen; L-Welse reports over 40 cm TL. Both recommend at least 200 cm aquarium length. Use 200 cm with broad floor area, large caves and heavy filtration; no verified universal minimum volume in litres is established.
- **Water:** Welsfans reports 26–30°C and pH 5.0–7.0; L-Welse reports 26–30°C, pH 5.5–7.0, GH 0–20 dGH and KH 0–5 dKH. Use 26–30°C and pH 5.5–7.0 as the practical overlap. No dependable TDS target is established.
- **Diet and behaviour:** predominantly carnivorous/scavenging. Provide sinking carnivore foods, shrimp, krill, mussel, Artemia and insect larvae; L-Welse reports fish flesh used for conditioning, but it must be offered carefully and removed promptly. Welsfans recommends small groups; large adults can become territorial toward other large bottom-dwellers if space is limited.
- **Breeding:** repeated captive breeding is reported. L-Welse describes cave spawning and male brood care; some fish may reach maturity around 15 cm. Large clean breeding aquaria, strong current, high oxygenation, protein-rich conditioning and substantial fresh water changes are reported as helpful. Exact clutch size, incubation and fry-first-food details remain unresolved.
- **Sexing and other gaps:** males tend to have broader heads, stronger odontodes, larger dorsal/pectoral fins and stronger colour; no separate male/female length range is established. Captive lifespan/growth, precise fry protocol, measured feeding portions and current South African legal status remain unresolved.
- **Image status:** no verified L025 image assignment was confirmed in the current image-candidate registry during this audit.

Sources:
- Welsfans — *Pseudacanthicus pirarara* L025: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=110
- L-Welse — *Pseudacanthicus pirarara* L025: https://www.l-welse.com/reviewpost/showproduct.php?cat=all&product=34
- ScotCat — *Pseudacanthicus pirarara*: https://www.scotcat.com/loricariidae/pseudacanthicus_pirarara.htm
- Fauna Tropica — *Pseudacanthicus pirarara* L025: https://www.faunatropica.eu/animals/fish/loricariidae/pseudacanthicus-pirarara-l25/


## 2027-01-02 — L024/L025 cactus pleco combined audit

- **L024 identity:** *Pseudacanthicus pitanga* (Chamon, 2015), Red-fin Cactus Pleco. LDA118 is retained as a searchable identifier based on specialist species references. Keep separate from L025.
- **L025 identity:** *Pseudacanthicus pirarara* (Chamon & Sousa, 2016), Scarlet Cactus Pleco. Separate species and catalogue record from L024.
- **Adult size and tank:** L024 Welsfans/L-Welse report over 40 cm TL with a 300 mm SL specimen; L025 Welsfans/L-Welse report over 40 cm TL with a 310 mm SL specimen. Use at least 200 cm aquarium length for both; no universal litre volume established.
- **Water:** L024 sources overlap 26–29°C and pH 6.0–6.5; L025 sources overlap 26–30°C and pH 5.5–7.0. GH/KH are broad source limits, not optima; TDS unverified.
- **Behaviour:** both are large cave-associated cactus plecos. Welsfans recommends small groups, but L-Welse reports territoriality around caves and competition among large bottom-dwellers; a single adult is lower risk unless the aquarium has a very large footprint and separate retreats.
- **Diet:** animal-food biased; use quality sinking carnivore foods, shrimp, mussel, krill, Artemia and insect larvae. L024 is an omnivore/carnivore mix; L025 is predominantly carnivorous. Neither is an algae cleaner.
- **Breeding:** captive cave spawning and male brood care are reported for both; L025 has repeated breeding reports, while precise clutch/incubation/fry details remain incomplete. L024 has no repeatable species-specific fry protocol.
- **Feeding structure:** both profiles use exactly the nine approved feeding categories.
- **Legal:** current South African legal status remains unverified for both.

Sources:
- L024 ScotCat — https://www.scotcat.com/loricariidae/pseudacanthicus_pitanga.htm
- L024 Welsfans — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=109
- L024 L-Welse — https://www.l-welse.com/reviewpost/showproduct.php/product/33
- L025 ScotCat — https://www.scotcat.com/loricariidae/pseudacanthicus_pirarara.htm
- L025 Welsfans — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=110
- L025 L-Welse — https://www.l-welse.com/reviewpost/showproduct.php?cat=all&product=34


## 2027-01-02 — L028 Guamá Angelicus combined audit

- **Identity and catalogue:** retain L028 as a separate Guamá Angelicus locality record for undescribed *Hypancistrus* sp. from the Rio Guamá near Ourém, Pará, Brazil. It belongs to the broader L004/L005/L028/L073 Angelicus species complex, but L028 is not an alias of L004/L005 or L073. Do not use the incorrect trade name “Peckoltia angelicus” as its scientific identity.
- **Adult size and footprint:** L-Welse reports 10–12 cm TL and a 100 cm aquarium-length recommendation; Seriously Fish gives a 120 × 30 cm base for the shared undescribed species. Use 120 × 30 cm as the conservative minimum base reference. Mature males have longer odontodes on the gill covers and first pectoral ray and a broader head; females have a fuller abdomen when ripe.
- **Water:** use 26–30°C and pH 5.5–7.5 as the shared specialist range. L-Welse reports GH 0–20 dGH and KH 0–5 dKH; Seriously Fish gives GH 1–20 dGH. A single L028 breeder reports 27°C, pH 7.4, GH 4–5 dGH, KH 2 dKH and conductivity 140 µS/cm; retain this as one successful tank observation, not a universal target.
- **Habitat and behaviour:** Rio Guamá near Ourém, distinct from L004/L005 at the Rio Tocantins near Cametá and L073 at the Rio do Pará near Portel. A territorial Hypancistrus; a keeper described separate male territories at opposite ends of a 250 L aquarium. Provide multiple caves, feeding points and broken sightlines. Avoid other *Hypancistrus* species because hybridisation has been reported.
- **Diet and feeding:** omnivorous with a strong preference for animal-based foods in the observed L028 account. Offer quality sinking foods, bloodworms, Daphnia, mosquito larvae and freshwater shrimp; vegetables/spirulina may be offered but may be less readily accepted. The app profile now uses exactly the nine approved feeding categories.
- **Breeding:** cave spawner with male brood care. One L028 account reports about 30 eggs (5–6 mm) in one spawn; eggs were gone after roughly two weeks. This is one keeper observation, not a normal clutch or proven incubation time. Fry foods reported for the shared Angelicus group include swollen/decapsulated Artemia eggs, frozen Cyclops or Moina and fine dry foods; exact age-based frequency remains unknown.
- **Other gaps:** captive lifespan/growth, wild-caught/captive-bred proportions, exact KH/TDS tolerance, long-term nitrate ceiling, repeatable fry protocol and current South African legal status remain unresolved.
- **Image status:** no L028 image candidate was found in the current image-candidate registry during this audit; do not substitute L004/L005 or L073 imagery without verifying the Guamá locality and rights.

Sources:
- Seriously Fish — Hypancistrus sp. L004 species account and locality populations (revised 2026): https://www.seriouslyfish.com/species/hypancistrus-sp-l004
- L-Welse — Hypancistrus sp. L028: https://www.l-welse.com/reviewpost/showproduct.php?product=39
- L-Welse — Hypancistrus sp. L004/L005: https://www.l-welse.com/reviewpost/showproduct.php?product=13
- ScotCat — L028 Rio Guamá locality and breeding account: https://www.scotcat.com/articles/article50.htm
- Catfish Codex — L004/L005/L028/L073 locality forms: https://catfishcodex.com/page-one/hypancistrus/hypancistrus-sp-l4-l5-l28-l73/


### L031 Peppermint Pleco combined audit — 2 January 2027

- **Identity:** L031 is the described *Parancistrus nudiventris* (Rapp Py-Daniel & Zuanon, 2005); LDA04 is its corresponding LDA code. Keep L031/L31 and LDA04/LDA004 as searchable formatting variants.
- **L176 conflict:** L-Welse and the Brazilian Xingu/Tapajós recovery plan associate L176 with *P. nudiventris*, while current Welsfans lists *Parancistrus* sp. L176 separately and recommends a larger tank. Keep L176 searchable under the established AA Peppermint record, but do not state that the synonym is undisputed.
- **L300/LDA48 conflict:** CARES (2025) and the Brazilian recovery plan associate L300/LDA48 with *P. nudiventris*. Welsfans currently lists *Parancistrus* sp. L300/LDA48 as a separate locality form approximately 150 km south of Altamira. Keep the codes searchable provisionally, preserve locality details and do not claim definitive synonymy.
- **L030 is not an alias:** older LDA lists include L030 in a broad Peppermint group, but AA's established taxonomic allocation keeps L030 with *Spectracanthicus punctatissimus* (L016/L030). Do not merge it into L031.
- **Size and tank:** Welsfans reports about 25 cm TL and 175 mm documented SL; L-Welse and Aquarium Glaser report over or nearly 25 cm TL; Fauna Tropica gives 17–20 cm. Use 25 cm TL as the conservative adult planning size. Welsfans/L-Welse recommend 150 cm length for L031; use 200 cm for large L176-labelled adults or multiple fish.
- **Water:** L031 sources report 25–29°C (L-Welse) and 26–30°C (Welsfans); use 26–29°C. pH reports are 6.5–7.5 (L-Welse) and 5.0–7.0 (Welsfans); use 6.0–7.0. GH/KH are only broadly reported; TDS remains unknown.
- **Diet and behaviour:** omnivorous, with an aufwuchs/periphyton base and documented molluscs, diatoms, bryozoans, microcrustaceans and insect larvae. Welsfans recommends small groups, individual keeping is possible; provide caves and multiple feeding locations.
- **Breeding and sexing:** one breeding report is cited by Welsfans, but no repeatable method or fry schedule was verified. Adult pectoral-spine odontodes occur, but L-Welse says they do not reliably establish sex.
- **Conservation/legal:** Welsfans and the Brazilian recovery plan list the species as Vulnerable; confirm the current IUCN assessment before treating this as current. This does not establish South African legal status, which remains unverified.
- **Feeding:** the app profile now contains exactly the nine approved feeding categories. The diet is plant/aufwuchs-heavy but omnivorous; it is not a strict herbivore or wood-eater.
- **Image status:** no rights-cleared exact-taxon image candidate was attached during this pass.
- **Sources:** Welsfans L031 — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=119 ; Welsfans L176 — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=266 ; Welsfans L300/LDA48 — https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=391 ; L-Welse L031 — https://www.l-welse.com/reviewpost/showproduct.php/product/42/cat/2 ; L-Welse L176 — https://www.l-welse.com/reviewpost/showproduct.php/product/190/cat/43 ; Fauna Tropica — https://www.faunatropica.eu/animals/fish/loricariidae/parancistrus-nudiventris-l31/ ; Aquarium Glaser — https://www.aquariumglaser.de/en/10-catfishes/parancistrus-nudiventris-l31-lda4-peppermint-pleco-2/ ; Brazilian recovery plan — https://www.gov.br/mma/pt-br/composicao/sbc/dpes/planos-de-recuperacao-para-especies-aquaticas-ameacadas-de-extincao/plano_de_recuperacao_peixes_do_xingu_e_tapajos.pdf ; CARES — https://caresspecies.org/caresSpecies/548/



## 2027-01-02 — Peppermint Pleco L031 combined audit

- **Identity:** *Parancistrus nudiventris* Rapp Py-Daniel & Zuanon, 2005. AA retains one Peppermint Pleco record with L031, L176, L300, LDA04 and LDA48 searchable, while preserving locality uncertainty. Welsfans separates L300/LDA48 from L031/LDA04; L-Welse groups L031/L176/L300/LDA004. Do not hide the disagreement.
- **Adult size and tank:** ScotCat/Welsfans report about 25 cm TL; Welsfans documents 175 mm SL; FishBase 22 cm TL; L-Welse reports over 25 cm. Plan for about 25 cm TL and 150 cm aquarium length. No reliable minimum litre volume established.
- **Water:** 27–29°C and pH 6.5–7.0 practical overlap across ScotCat, Welsfans and L-Welse. L-Welse gives GH 0–20 dGH and KH 0–5 dKH as broad ranges; TDS unverified.
- **Habitat:** endemic to the Rio Xingu, Volta Grande region, with rocky rapids and bedrock crevices. The Brazilian recovery plan records Porto de Moz to Altamira and no confirmed Rio Iriri occurrence; strong current and high oxygen are essential.
- **Diet:** omnivorous aufwuchs/periphyton grazer; diatoms, bryozoans, plant fibres, molluscs and small invertebrates appear in gut-content records. Keep a plant/aufwuchs-dominant base with small animal foods as supplements.
- **Behaviour and breeding:** mainly solitary or pairs; adult males may be territorial. Welsfans lists a breeding report, but repeatable clutch, incubation and fry protocols remain unverified.
- **Conservation:** Vulnerable (VU A3c) in the 2022 IUCN assessment; dam-related habitat loss is a major threat.
- **Feeding structure:** profile uses the shared nine-category feeding helper.
- **Legal:** current South African legal status remains unverified.

Sources: ScotCat https://www.scotcat.com/loricariidae/parancistrus_nudiventris.htm ; Welsfans L031 https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=119 ; Welsfans L300/LDA48 https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=391 ; L-Welse L031 https://www.l-welse.com/reviewpost/showproduct.php/product/42/cat/43 ; L-Welse L176/L300 https://www.l-welse.com/reviewpost/showproduct.php/product/190/cat/43 ; Brazilian Xingu/Tapajós recovery plan https://www.gov.br/mma/pt-br/composicao/sbc/dpes/planos-de-recuperacao-para-especies-aquaticas-ameacadas-de-extincao/plano_de_recuperacao_peixes_do_xingu_e_tapajos.pdf


## 2027-01-02 — L031 Peppermint Pleco combined audit

- **Identity:** retain *Parancistrus nudiventris* Rapp Py-Daniel & Zuanon, 2005 as the described Xingu Peppermint Pleco. L031 and LDA04 are strongly linked; ScotCat and the Brazilian 2012 list also associate L176. Keep L030 separate as *Spectracanthicus punctatissimus* despite one TFA guide's conflicting assignment.
- **L300/LDA48 conflict:** ScotCat and the Brazilian 2012 list associate L300 with *P. nudiventris*, while Welsfans retains a separate *Parancistrus* sp. L300/LDA48 entry and L-Welse lists L176/L300/LDA004 together. Keep the current AA aliases searchable but explicitly disputed; do not present L300/LDA48 synonymy as settled.
- **Adult size and footprint:** ScotCat/Welsfans report about 25 cm TL; Welsfans documents 175 mm SL; FishBase reports 22 cm TL; Fauna Tropica gives 17–20 cm. Keep measurement bases distinct and plan for about 25 cm TL. Welsfans and L-Welse recommend 150 cm aquarium length; Interaquaristik gives 150 cm and about 400 L. Use 150 cm/around 400 L as the conservative planning reference.
- **Water:** use 26–30°C. pH sources overlap at 6.0–7.0 (Welsfans 5.0–7.0; ScotCat 6.0–7.2; Interaquaristik 6.0–7.5). L-Welse reports GH 0–20 dGH and KH 0–5 dKH; treat these as broad limits, not optima. No reliable TDS target is established.
- **Habitat and behaviour:** endemic to the Rio Xingu, especially Volta Grande rocky rapids and bedrock crevices. Strong current and high oxygenation are required. Wild observations describe individuals/pairs; Welsfans recommends small groups but adult males can be territorial. Provide multiple caves and feeding stations; single or carefully planned pair is lower risk.
- **Diet and feeding:** herbivore-leaning omnivore and aufwuchs/periphyton grazer. Provide algae/biofilm and vegetable-rich sinking foods with complete prepared foods and occasional small animal foods; avoid a protein-heavy staple and do not rely on natural algae alone. The app profile uses the nine approved feeding categories.
- **Breeding and sexing:** captive breeding has occurred but is rare. Fauna Tropica reports cave spawning and male care of eggs/young; Welsfans records a breeding report. Exact clutch size, incubation and fry first foods remain unresolved. Mature males have broader heads, strongly bristled pectoral spines and elongated bristles on posterior scutes.
- **Conservation and other gaps:** IUCN 2022 assessment cited by ScotCat/FishBase is Vulnerable (VU A3c), with dam-related Xingu habitat loss a major threat. Captive lifespan/growth, exact fry protocol, current South African legal status and captive-bred provenance remain unresolved.
- **Image status:** no verified L031 image assignment was found in the current image-candidate registry during this audit.

Sources:
- ScotCat — *Parancistrus nudiventris*: https://www.scotcat.com/loricariidae/parancistrus_nudiventris.htm
- Welsfans — *Parancistrus nudiventris* L031/LDA04: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=119
- Aquarium Glaser — L031/LDA04: https://www.aquariumglaser.de/en/10-catfishes/parancistrus-nudiventris-l31-lda4-peppermint-pleco-2/
- L-Welse — L031: https://www.l-welse.com/reviewpost/showproduct.php/product/42/cat/43
- L-Welse — L176/L300/LDA004: https://www.l-welse.com/reviewpost/showproduct.php/product/190/cat/43
- Interaquaristik — L031 tank and water data: https://www.interaquaristik.fr/L-31-Parancistrus-nudiventris/AKI00950
- Brazilian 2012 ornamental-fish list: https://www.ablaquariofilia.org.br/IN-1.pdf#page=29
- Brazilian Xingu and Tapajós recovery plan: https://www.gov.br/mma/pt-br/composicao/sbc/dpes/planos-de-recuperacao-para-especies-aquaticas-ameacadas-de-extincao/plano_de_recuperacao_peixes_do_xingu_e_tapajos.pdf


## 2027-01-02 — L033 Lasiancistrus Pleco combined audit

- **Identity:** retain undescribed *Lasiancistrus* sp. L033 as one species-level L-number entry; no formal binomial has been verified. The fish is distinct from *Ancistrus* species and has a flatter body profile without the prominent male Ancistrus snout tentacles.
- **Origin:** Rio Tocantins downstream of Tucuruí and Rio Araguaia near Marabá, Pará/Tocantins, Brazil. Welsfans records both rivers and clear water; L-Welse records the original DATZ locality in the Rio Araguaia.
- **Adult size and footprint:** Welsfans and L-Welse report about 15 cm TL. L-Welse recommends 100 cm for a young pair and 120 cm for a group; Welsfans recommends 120 cm. Use 120 cm aquarium length as the conservative group/adult planning reference with broad floor area, wood, rocks and several caves.
- **Water:** Welsfans/L-Welse report 25–29°C. pH is 5.5–7.5 (Welsfans) and 6.0–7.5 (L-Welse); use 6.0–7.5 as the practical overlap. L-Welse reports GH 0–20 dGH and KH 0–5 dKH; these are broad published limits, not an optimum. No reliable TDS target is established.
- **Social and sexing:** Welsfans recommends small groups but says individual keeping is possible. L-Welse describes L033 as calm and compatible with other aquarium fish. Mature males have a thicker first pectoral-fin spine and stronger odontodes; females develop a fuller abdomen when ripe. Provide several caves and visual breaks.
- **Diet and feeding:** predominantly vegetarian/aufwuchs grazer with an omnivorous captive feeding response. Use vegetable-rich sinking foods, algae/aufwuchs, quality tablets and pellets, suitable insect larvae and zooplankton; wood may be rasped. The app profile now uses exactly the nine approved feeding categories.
- **Breeding:** captive breeding has been achieved repeatedly. L-Welse describes a hidden cave/rock-crevice spawner; the male guards the clutch until fry hatch. One breeder reports up to about 30 yellow eggs, with larger females producing larger clutches. Fry accept the same foods as adults in suitably small form; a separate grow-out tank or protected breeder box is recommended. More current flow and several slightly cooler water changes are keeper observations, not guaranteed triggers.
- **Other gaps:** captive lifespan, growth curve, species-level disease sensitivities, age-specific feeding frequency, repeatable clutch/incubation data and current South African legal status remain unresolved.
- **Image status:** no L033 image assignment was confirmed in the current image-candidate registry during this audit.

Sources:
- Welsfans — *Lasiancistrus* sp. L033: https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=121
- L-Welse — *Lasiancistrus* sp. L033: https://www.l-welse.com/reviewpost/showproduct.php/product/44/cat/all
- ScotCat — *Lasiancistrus* sp. L033: https://www.scotcat.com/loricariidae/lasiancistrus_l33.htm
- Welse.net — L-number list 1–100: https://www.welse.net/seiten/l_nummern_liste1bis100.htm
