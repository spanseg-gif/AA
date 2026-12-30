import type { FishResearchProfile } from './fish-research-profiles';

const legal = "Current South African import, possession, collection, transport and trade requirements are unverified. Check current national and provincial rules before acquisition or movement; never release aquarium fish.";
const noImage = "An image candidate is assigned in the catalogue registry. Exact versus lookalike status and licence are recorded separately; no image is marked user-cleared.";
type Draft = Omit<FishResearchProfile, 'status'>;
const feeding = (foods: string, method: string, access: string) => [
  'Adult feeding frequency: No species-specific captive schedule verified; use observed, modest meals only where aquarium keeping is appropriate.',
  'Juvenile feeding frequency: No verified species-specific schedule; adjust prey size and meal frequency to growth and actual intake.',
  'Fry feeding frequency: No species-specific first-food schedule or interval verified unless stated in the breeding notes.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific captive ration established; avoid persistent leftovers.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten food promptly and prevent organic waste accumulating in sand, caves or filter intakes.',
  'Signs of underfeeding: Progressive thinning, poor growth, reduced condition or repeated failure to reach food.',
  'Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality.'
];
const batch14ResearchChecklist: { section: string; items: string[] }[] = [
  { section: '1. Fish identification', items: [] },
  { section: '2. Physical characteristics', items: [] },
  { section: '3. Aquarium size and environment', items: [] },
  { section: '4. Water parameters', items: [] },
  { section: '5. Substrate and aquarium layout', items: [] },
  { section: '6. Feeding and nutrition', items: [
    'Adult feeding frequency',
    'Juvenile feeding frequency',
    'Fry feeding frequency and first foods',
    'Breeding and recovery feeding',
    'Portion sizes and signs of inadequate or excessive feeding',
    'Food variety, suitable food types, rotation and nutritional balance',
    'Food size, preparation and suitable prepared foods',
    'Natural diet, feeding classification and feeding adaptations',
    'Feeding behaviour, food access and feeding management'
  ] },
  { section: '7. Behaviour and temperament', items: [] },
  { section: '8. Tankmates and compatibility', items: [] },
  { section: '9. Breeding and reproduction', items: [] },
  { section: '10. Health and common problems', items: [] },
  { section: '11. Special considerations', items: [] },
  { section: '12. Overall care assessment', items: [] }
];
const profile = (p: Draft, feed: string[]): FishResearchProfile => ({
  ...p, status: 'research-incomplete', researchChecklist: batch14ResearchChecklist,
  appliedResearchNotes: [
    { section: '1. Fish identification', notes: [p.identification, p.originAndHabitat] },
    { section: '2. Physical characteristics', notes: [p.adultSizeAndFootprint, 'No unsupported sex-specific size difference is shown.'] },
    { section: '3. Aquarium size and environment', notes: [p.flowOxygenSubstrate, 'A validated minimum aquarium size is not available unless explicitly stated.'] },
    { section: '4. Water parameters', notes: [p.waterAndStability, 'Wild salinity records are not captive targets.'] },
    { section: '5. Substrate and aquarium layout', notes: [p.flowOxygenSubstrate] },
    { section: '6. Feeding and nutrition', notes: [p.dietAndHealth, ...feed] },
    { section: '7. Behaviour and temperament', notes: [p.socialBehaviour] },
    { section: '8. Tankmates and compatibility', notes: [p.communitySuitability.reason] },
    { section: '9. Breeding and reproduction', notes: [p.breeding] },
    { section: '10. Health and common problems', notes: ['Species-specific captive disease patterns and medication sensitivities are not established. Quarantine responsibly sourced fish; maintain stable water and seek aquatic veterinary advice for illness.'] },
    { section: '11. Special considerations', notes: [p.southAfricaLegal, noImage] },
    { section: '12. Overall care assessment', notes: ['Research-incomplete educational record; this is not a completed care profile or stocking approval.', p.communitySuitability.reason] }
  ]
});

const campbelliFeed = [
  'Adult feeding frequency: Seriously Fish reports that older individuals need not be fed daily; 2–3 meals per week is sufficient in its aquarium-care account.',
  'Juvenile feeding frequency: Feed according to observed intake and growth; no measured daily ration is published.',
  'Fry feeding frequency: No species-specific first-food or fry schedule is documented.',
  'Suitable food types: Juveniles may accept chironomid larvae (bloodworm), small earthworms and chopped prawn. Adults accept fish flesh strips, whole prawns, mussels, live river shrimp and larger earthworms.',
  'Feeding behaviour and method: Predatory ambush feeder with a protrusible mouth; offer suitably sized meaty foods and observe acceptance.',
  'Portion sizes: No measured ration is published; avoid excess and adjust to body condition and leftovers.',
  'Feeding access in community aquariums: Predatory feeding means small fish and crustaceans are unsafe; provide a dedicated feeding space.',
  'Leftover food and removal: Remove uneaten meaty foods promptly because the species produces substantial waste.',
  'Signs of underfeeding: Progressive thinning, poor condition, poor growth or repeated refusal to feed; post-import stress may cause refusal.',
  'Signs of overfeeding: Persistent leftovers, excess waste, fouled substrate or deteriorating water quality. Do not feed mammal or bird meat; avoid routine feeder fish.'
];
const microlepisFeed = [
  'Adult feeding frequency: No species-specific captive schedule verified.',
  'Juvenile feeding frequency: No measured captive schedule verified; FishBase reports young fish take zooplankton.',
  'Fry feeding frequency: No verified first-food schedule.',
  'Suitable food types: FishBase reports adults eating small shrimps, fish fry and small fishes; additional foods include crabs, worms and insect larvae. Young fish take zooplankton. Plant material is also recorded in the diet.',
  'Feeding behaviour and method: Predatory/benthopelagic feeder; match food size to the fish and observe whether it accepts prepared foods.',
  'Portion sizes: No measured species-specific captive ration established.',
  'Feeding access in community aquariums: Small fish, fry and shrimp are potential prey; do not assume community compatibility.',
  'Leftover food and removal: Remove uneaten animal foods promptly and maintain strong filtration.',
  'Signs of underfeeding: Progressive thinning, poor growth, reduced condition or repeated failure to reach food.',
  'Signs of overfeeding: Persistent leftovers, excess waste, fouled substrate or deteriorating water quality.'
];

export const BRACKISH_FISH_RESEARCH_BATCH_14: Record<string, FishResearchProfile> = {
  'catathyridium-jenynsii': profile({
    id: 'catathyridium-jenynsii', reviewedOn: '2026-12-29',
    identification: 'Paraná Freshwater Sole — Catathyridium jenynsii (Günther, 1862), family Achiridae (American soles). Also called Common Freshwater Sole and Lenguado de Río. This is a true freshwater flatfish, not a brackish-water species.',
    adultSizeAndFootprint: 'FishBase reports 23.7 cm maximum length; another cited record gives up to 25 cm standard length. The measurement bases differ, so retain both as reported rather than treating them as identical. No validated ornamental aquarium minimum is published.',
    originAndHabitat: 'South America, Paraná and Uruguay river basins. FishBase records it as demersal and freshwater, occurring in ponds. Do not infer brackish tolerance from the estuarine lower reaches of the wider river systems.',
    waterAndStability: 'Freshwater only in the reviewed species records. Species-specific captive temperature, pH, GH, KH and TDS targets were not verified. Do not add a Brackish tag based on the Aquarist Atlas discovery grouping.',
    flowOxygenSubstrate: 'A bottom-dwelling sole associated with ponds and river basins. A soft sand or fine sediment floor is a cautious habitat-matching inference, not a verified captive prescription. Provide stable oxygenation and avoid sharp gravel that could abrade the underside.',
    socialBehaviour: 'No reliable species-specific captive social study or group-size recommendation was found. Do not assume it is a schooling fish or a conventional community bottom-dweller.',
    dietAndHealth: 'Species-specific diet proportions and aquarium food acceptance were not established in the reviewed sources. Do not invent a pellet, algae or live-food formula. Further field and captive feeding research is required.',
    lifespanGrowthSourcing: 'Maximum size is reported as 23.7 cm, with a separate source giving 25 cm SL. Captive lifespan, growth rate, captive-bred availability and South African trade availability are unverified.',
    breeding: 'Species-specific captive breeding, egg type, clutch size, incubation and fry-rearing details were not verified. Do not substitute general flatfish reproduction for a confirmed C. jenynsii account.',
    communitySuitability: { verdict: 'No', reason: 'The fish is a specialised, bottom-dwelling freshwater sole with no reliable ornamental care, diet, breeding or tankmate guidance established. Do not recommend it for a normal community aquarium or treat it as brackish.' },
    southAfricaLegal: legal,
    unresolved: ['Find species-specific aquarium husbandry evidence, if any.', 'Verify natural prey and prepared-food acceptance.', 'Resolve total-length versus standard-length maximum-size reporting.', 'Find species-specific breeding, egg and larval information.', 'Verify South African import, possession and trade status.'],
    sources: [
      { label: 'FishBase Field Guide — Catathyridium jenynsii', url: 'https://fishbase.org/Fieldguide/FieldGuideSummary.php?GenusName=Catathyridium&SpeciesName=jenynsii&pda=1&sps=' },
      { label: 'FishBase species summary — Catathyridium jenynsii', url: 'https://www.fishbase.org/summary/23473' },
      { label: 'Fish Wiki — Common Freshwater Sole', url: 'https://fish-wiki.com/fish/catathyridium-jenynsii/' }
    ]
  }, feeding('Species-specific natural diet and captive food acceptance remain unverified; do not prescribe an untested staple diet.', 'Demersal sole; any future feeding trial should establish whether it accepts benthic invertebrates and prepared sinking foods.', 'No safe community-feeding arrangement or tankmate list has been established; the profile is marked not suitable for routine stocking.')),
  'cyclopsetta-sp-colombia': profile({
    id: 'cyclopsetta-sp-colombia', reviewedOn: '2026-12-29',
    identification: 'Colombian Toothed Flounder (trade form) — sold as Cyclopsetta sp. "Colombia". This is not a formally identified species: "Colombia" is a locality/trade label, and Aquarium Glaser reportedly believes the fish belongs to genus Cyclopsetta and resembles C. querna. Do not replace the provisional label with a species binomial.',
    adultSizeAndFootprint: 'The Aquarium Glaser import account described specimens 8–12 cm at import. No measured adult length is recorded for this trade form. The 25–40 cm estimate on Aquarist Atlas is borrowed from the similar C. querna, not a verified measurement of the Colombian fish. The cited 151–341 L care-card range is likewise an analogy, not a validated minimum.',
    originAndHabitat: 'Imported from Colombia according to the trade label; no verified collection locality or georeferenced wild record is available. It is a flattened ambush predator associated with soft bottom habitat. The exact species and native range remain unresolved.',
    waterAndStability: 'Aquarist Atlas reports the importer kept this form at about 2.5 g salt per litre and says it does well in slightly brackish water. This is a single importer report, not a universal salinity target. Temperature, pH, GH, KH and TDS are not established.',
    flowOxygenSubstrate: 'A soft sandy floor is needed for a flatfish that rests and ambushes from the bottom. Provide a large unobstructed bottom area, stable oxygenation and filtration suitable for a fish-eating predator. No validated minimum footprint is recorded.',
    socialBehaviour: 'An ambush predator. Small fish are specifically reported as prey and should not be treated as tankmates. A solitary setup or only robust tankmates too large to swallow is the conservative interpretation; no validated conspecific group guidance exists.',
    dietAndHealth: 'Aquarist Atlas reports small fish as its preferred prey. Do not assume acceptance of dry prepared foods or a complete captive diet without observation. Avoid feeding wild-caught feeder fish of unknown health status.',
    lifespanGrowthSourcing: 'No formal species identity, measured maximum size, captive lifespan, growth curve or conservation assessment is available for this trade form. IUCN assessment is not applicable until the taxon is resolved.',
    breeding: 'No breeding record is documented for this form. The Atlas page describes the general flatfish pattern of pelagic eggs and drifting larvae; treat that as order/group context, not a confirmed Cyclopsetta sp. "Colombia" breeding record.',
    communitySuitability: { verdict: 'No', reason: 'The identity is unresolved, adult size is estimated from a different species, and it is a predatory fish-eater that will consume small tankmates. The only salinity guidance is a single importer report; do not present it as a routine community fish.' },
    southAfricaLegal: legal,
    unresolved: ['Resolve the species identity using diagnostic morphology or DNA and retain the trade locality label meanwhile.', 'Obtain a measured adult size and life-stage information.', 'Verify the importer-reported 2.5 g/L salinity and establish a safe captive range.', 'Establish diet, prepared-food acceptance, lifespan and growth.', 'Find any species-specific spawning or larval-rearing record.', 'Verify South African import and possession requirements.'],
    sources: [
      { label: 'Aquarist Atlas — Cyclopsetta sp. "Colombia" (trade form)', url: 'https://www.aquaristatlas.com/oddballs/cyclopsetta-sp-colombia/' },
      { label: 'Aquarium Glaser — Cyclopsetta sp. imported from Colombia', url: 'https://www.aquariumglaser.de/en/26-flatfishes/cyclopsetta-sp/' },
      { label: 'FishBase — Cyclopsetta genus search', url: 'https://www.fishbase.se/summary/Cyclopsetta.html' },
      { label: 'FAO — species and fisheries reference portal', url: 'https://www.fao.org/fishery/en/collection/species' }
    ]
  }, feeding('Small fish are the only prey type explicitly reported for this trade form. Prepared-food acceptance and nutritional completeness are unverified.', 'Ambushes prey from the sandy bottom; use appropriately sized, health-screened food only if the fish is lawfully and responsibly maintained.', 'Small fish are prey, not tankmates. No community compatibility claim is justified.')),
  'datnioides-campbelli': profile({
    id: 'datnioides-campbelli', reviewedOn: '2026-12-29',
    identification: 'New Guinea Tiger Perch — Datnioides campbelli Whitley, 1939, family Datnioididae. Distinctive golden-yellow body with four to six broad, diffuse dark bars. Do not merge with other Datnioides species.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 350 mm standard length and recommends a minimum aquarium base of 210 × 60 cm (about 756 L) for consideration. This is already a very large specialist setup, not a normal home community tank.',
    originAndHabitat: 'Southern New Guinea, especially the lower Fly River basin. Euryhaline: recorded in brackish tidal creeks and in freshwater tributaries and swamps at least 900 km inland. Both Freshwater and Brackish tags are justified by direct habitat records.',
    waterAndStability: 'Seriously Fish gives 20–28°C, pH 7.5–9.0 and hardness 15–30 dGH. The species is euryhaline, but no controlled aquarium salinity-transition schedule is published. Do not turn the wild habitat range into an arbitrary SG prescription.',
    flowOxygenSubstrate: 'A very large open swimming footprint, strong filtration and stable oxygenation are essential. Habitat spans tidal creeks, large tributaries and swamps; do not claim a single current or substrate type for all populations.',
    socialBehaviour: 'Seriously Fish reports juveniles may form groups, while adults are not gregarious and can be aggressive towards conspecifics and similarly shaped fishes. It recommends keeping adults singly or in a group of five or more; do not infer that a small pair is safe.',
    dietAndHealth: 'Seriously Fish reports juveniles may take chironomid larvae (bloodworm), small earthworms and chopped prawn; adults accept fish flesh strips, whole prawns, mussels, live river shrimp and larger earthworms. Older fish need not be fed daily; the source suggests 2–3 meals per week. Do not feed mammalian or avian meat, and avoid routine feeder fish because of nutritional and pathogen risks. The species produces substantial waste.',
    lifespanGrowthSourcing: 'Maximum reported size 350 mm SL. Captive lifespan, growth rate and reliable captive-bred availability are not established. Preserve provenance because species identification among tiger perches can be confused.',
    breeding: 'Species-specific captive spawning, egg incubation and fry-rearing data were not verified. Do not present general datnioid or perch reproduction as a confirmed D. campbelli protocol.',
    communitySuitability: { verdict: 'No', reason: 'The adult fish reaches about 35 cm SL and requires at least a 210 × 60 cm aquarium base according to specialist guidance. Adults are reported as aggressive to conspecifics and similarly shaped fish; specialist guidance recommends one adult or a group of five or more. It is not suitable for ordinary home community aquariums.' },
    southAfricaLegal: legal,
    unresolved: ['Confirm adult size and growth curve from captive records.', 'Establish life-stage salinity transition and captive water stability requirements.', 'Confirm long-term captive group stability; specialist guidance recommends a single adult or a group of five or more.', 'Document a complete captive diet and long-term health outcomes.', 'Research species-specific breeding and fry care.', 'Verify South African import and possession status.'],
    sources: [
      { label: 'Seriously Fish — New Guinea Tiger Perch', url: 'https://www.seriouslyfish.com/species/datnioides-campbelli/' },
      { label: 'FishBase — Datnioides campbelli', url: 'https://www.fishbase.org/summary/Datnioides-campbelli' }
    ]
  }, campbelliFeed),
  'datnioides-microlepis': profile({
    id: 'datnioides-microlepis', reviewedOn: '2026-12-29',
    identification: 'Indonesian Tiger Datnoid — Datnioides microlepis Bleeker, 1854, family placement varies between sources: Seriously Fish uses Datnioididae, while FishBase currently lists Lobotidae. Also called Finescale Tigerfish. This is a freshwater species; it must not be assigned Brackish merely because other Datnioides species enter estuaries.',
    adultSizeAndFootprint: 'FishBase reports a maximum around 55 cm total length. A reliable universal home-aquarium minimum is not established in the reviewed sources; a fish of this size and predatory habit requires an exceptionally large, secure aquarium.',
    originAndHabitat: 'Southeast Asian freshwater rivers and associated lowland habitats, including the Indonesian range. Seriously Fish describes it as an exclusive inhabitant of large lowland freshwater rivers and says it is not thought to enter brackish environments.',
    waterAndStability: 'Freshwater only in the reviewed habitat assessment. FishBase records 22–26°C. A complete validated captive pH, GH, KH and TDS range was not confirmed here. Do not add salt as a default treatment.',
    flowOxygenSubstrate: 'A large river species requiring substantial swimming space, effective filtration and high oxygen. Fine habitat-specific substrate and flow prescriptions for aquarium use are not consistently documented.',
    socialBehaviour: 'A large predator. Safe adult group size, conspecific aggression and community behaviour are not adequately established. Do not assume peaceful behaviour from juveniles.',
    dietAndHealth: 'FishBase reports adults eating small shrimps, fish fry and small fishes, with additional records of crabs, worms and insect larvae; young individuals take zooplankton. Plant material is also reported. Exact captive diet proportions and prepared-food acceptance were not verified. Avoid nutritionally poor feeder fish.',
    lifespanGrowthSourcing: 'Maximum reported size is approximately 55 cm TL and maximum published weight 10 kg. FishBase lists Least Concern globally (assessed 9 August 2019) but notes the species is protected in Thailand. Captive lifespan and reliable growth curves are not established; trade identity must be checked against other tiger perches.',
    breeding: 'No dependable species-specific aquarium breeding or fry-rearing protocol was verified.',
    communitySuitability: { verdict: 'No', reason: 'A freshwater-only predator reaching approximately 55 cm TL. Adult footprint, group needs and tankmate safety exceed ordinary home-community expectations. Do not label it brackish.' },
    southAfricaLegal: legal,
    unresolved: ['Verify a complete species-specific captive temperature and chemistry range.', 'Establish minimum adult footprint and group/territorial requirements.', 'Confirm diet balance, prepared-food acceptance and long-term health.', 'Find documented captive spawning and fry-rearing data.', 'Verify South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Indonesian Tiger Datnoid', url: 'https://www.seriouslyfish.com/species/datnioides-microlepis/' },
      { label: 'FishBase — Datnioides microlepis', url: 'https://www.fishbase.org/summary/Datnioides-microlepis.html' },
      { label: 'Wikimedia Commons image source — Finescale tigerfish', url: 'https://commons.wikimedia.org/wiki/File:Datnioides_microlepis_Natural_History_Museum_University_of_Pisa.jpg' }
    ]
  }, microlepisFeed),
  'datnioides-undecimradiatus': profile({
    id: 'datnioides-undecimradiatus', reviewedOn: '2026-12-29',
    identification: 'Mekong Tiger Perch — Datnioides undecimradiatus (Roberts & Kottelat, 1994), family placement varies between sources: FishBase currently lists Lobotidae, while specialist aquarium references use Datnioididae. The specific epithet refers to the usual number of soft anal-fin rays. It is a freshwater Mekong species, not a brackish fish.',
    adultSizeAndFootprint: 'Reported maximum is about 40 cm standard length in specialist species references. Exact captive adult size and a validated aquarium minimum are not firmly established.',
    originAndHabitat: 'Known from the middle and lower Mekong basin in Thailand, Laos, Cambodia and Vietnam, including major tributaries. Seriously Fish describes it as an exclusive inhabitant of large, deep, typically lowland freshwater rivers and says it is not thought to enter brackish environments.',
    waterAndStability: 'Freshwater only. Do not tag Brackish because of its appearance in a mixed brackish discovery list. Exact captive temperature, pH, GH, KH and TDS targets need further verification.',
    flowOxygenSubstrate: 'Large, deep freshwater river habitat. A large swimming area, strong filtration and stable oxygenation are essential. Exact captive current, substrate and shelter needs are not fully documented.',
    socialBehaviour: 'Large predatory tiger perch. Group size, territorial behaviour and compatibility with other datnioids are not established well enough for a routine community recommendation.',
    dietAndHealth: 'Predatory diet; fish and crustacean prey are reported for related field accounts, but a complete species-specific captive diet was not verified. Avoid feeder fish of uncertain health and nutrition.',
    lifespanGrowthSourcing: 'The species is assessed as Vulnerable in IUCN-linked taxonomic resources. Captive lifespan, growth curve and responsible captive-bred supply are not established; conservation and sourcing risks should be highlighted.',
    breeding: 'No reliable captive spawning, egg incubation or fry-rearing protocol was verified.',
    communitySuitability: { verdict: 'No', reason: 'A large freshwater river predator with conservation concerns and no validated ordinary home-aquarium footprint or community guidance. It is not a brackish species and should not be promoted as one.' },
    southAfricaLegal: legal,
    unresolved: ['Verify maximum total length and sex-specific growth.', 'Establish aquarium water parameters and minimum adult footprint.', 'Confirm natural diet and complete captive feeding protocol.', 'Find species-specific breeding and larval data.', 'Check current conservation assessment and responsible captive-bred availability.', 'Verify South African import and possession status.'],
    sources: [
      { label: 'Seriously Fish — Mekong Tiger Perch', url: 'https://www.seriouslyfish.com/species/datnioides-undecimradiatus' },
      { label: 'FishBase — Datnioides undecimradiatus', url: 'https://www.fishbase.org/summary/Datnioides-undecimradiatus' },
      { label: 'Wikimedia Commons — Datnioides undecimradiatus image', url: 'https://commons.wikimedia.org/wiki/File:Datnioides_undecimradiatus_(Roberts_%26_Kottelat,_1994).jpg' }
    ]
  }, feeding('Predatory foods; species-specific captive dietary ratios and prepared-food acceptance are not established.', 'Offer only appropriate meaty foods in a specialist setting; monitor actual intake and water quality.', 'Small fish and invertebrates are potential prey; no ordinary community compatibility is supported.')),
  'epinephelus-lanceolatus': profile({
    id: 'epinephelus-lanceolatus', reviewedOn: '2026-12-29',
    identification: 'Giant Grouper — Epinephelus lanceolatus (Bloch, 1790), family Epinephelidae. Also known as Queensland groper. This is a valid species, not a generic grouper trade label.',
    adultSizeAndFootprint: 'FishBase records up to 270 cm total length and 400 kg. This is a very large, long-lived marine predator; no home-aquarium minimum can be responsibly recommended.',
    originAndHabitat: 'Indo-Pacific from the Red Sea to Algoa Bay, South Africa, and eastward into the Pacific. Reef-associated, recorded in marine and brackish environments from shallow water to deep reef habitats. Juveniles use coastal and estuarine areas; adults are associated with reefs.',
    waterAndStability: 'Marine and brackish natural occurrence is recorded. This does not mean a juvenile should be maintained in arbitrary low salinity. A captive salinity-transition protocol and species-specific aquarium chemistry range were not verified.',
    flowOxygenSubstrate: 'Large reef-associated fish needing extraordinary volume, strong life-support filtration, high oxygen and secure open swimming space. No ordinary domestic aquarium footprint is suitable for adult growth.',
    socialBehaviour: 'Large ambush predator; adult size and prey capacity make small tankmates unsafe. Captive conspecific social arrangements are not appropriate for ordinary home aquariums.',
    dietAndHealth: 'FishBase records prey including spiny lobsters, fishes (including small sharks and rays), juvenile sea turtles and other crustaceans. In South African estuaries, mud crab (Scylla serrata) is reported as a main prey item. Large individuals may be ciguatoxic; this is a human food-safety warning, not an aquarium disease.',
    lifespanGrowthSourcing: 'Maximum size up to 270 cm TL, common length about 190 cm and maximum published weight 400 kg. FishBase lists the global IUCN category as Data Deficient (assessed 18 November 2016) and reports very high fishing vulnerability. Captive lifespan and growth curves are not established; verify sourcing and conservation rules.',
    breeding: 'Oviparous with pelagic spawning in marine habitats; detailed species-specific captive egg, larval and juvenile protocols were not verified for aquarium hobby use.',
    communitySuitability: { verdict: 'No', reason: 'The adult can reach 2.7 m and 400 kg. It is wholly unsuitable for a home aquarium or ordinary community stocking. The estuarine/brackish juvenile phase must not be mistaken for a small brackish aquarium fish.' },
    southAfricaLegal: legal,
    unresolved: ['Verify current IUCN conservation assessment and population trend.', 'Confirm life-stage-specific use of estuaries and freshwater reaches.', 'No realistic home-aquarium footprint or captive growth plan exists.', 'Verify sourcing, trade controls and South African legal requirements.', 'Find detailed captive breeding and larval-rearing evidence.'],
    sources: [
      { label: 'FishBase Field Guide — Giant Grouper', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Epinephelus&pda=1&print=&speciesname=lanceolatus' },
      { label: 'FishBase species summary — Giant Grouper', url: 'https://www.fishbase.org/summary/Epinephelus-lanceolatus' },
      { label: 'Wikimedia Commons — Giant Grouper photograph', url: 'https://commons.wikimedia.org/wiki/File:Epinephelus-lanceolatus.jpg' }
    ]
  }, feeding('Fish and larger invertebrates are natural prey. Captive feeding is not appropriate to specify for a home aquarium.', 'Large ambush predator; do not offer small ornamental fish as tankmates or feeder fish as an unbalanced staple.', 'Small fish and crustaceans are prey. No community aquarium arrangement is suitable.')),
  'megalops-atlanticus': profile({
    id: 'megalops-atlanticus', reviewedOn: '2026-12-29',
    identification: 'Atlantic Tarpon — Megalops atlanticus Valenciennes, 1847, family Megalopidae. Also called Tarpon or Grand-écaille. Do not confuse it with Indo-Pacific Tarpon (Megalops cyprinoides), a separate species already researched in Batch 01.',
    adultSizeAndFootprint: 'FishBase records up to 250 cm total length, 161 kg and a reported maximum age of 55 years. A normal home aquarium cannot provide the swimming space or life-support needed.',
    originAndHabitat: 'Atlantic Ocean, from Nova Scotia and Bermuda south to Brazil in the west and Mauritania to Angola in the east. Uses coastal waters, bays, lagoons, estuaries, mangroves and freshwater rivers; anadromous movements connect marine and inland habitats.',
    waterAndStability: 'Freshwater, brackish and marine habitats are all recorded. This is a migratory life history, not a recommendation to move captive fish rapidly between salinities. No universal aquarium salinity schedule is established.',
    flowOxygenSubstrate: 'An active, powerful surface-swimming fish and obligate air-breather. It requires enormous unobstructed swimming space, high water quality and safe surface access. Adult requirements are beyond home aquarium scale.',
    socialBehaviour: 'Often occurs in groups and schools, especially when young. Adult space, group size and safe captive social arrangements cannot be met in a home aquarium.',
    dietAndHealth: 'Carnivorous; feeds on fishes and crustaceans. Air-breathing behaviour means the fish must have unrestricted access to the surface. No home-aquarium diet or husbandry plan is appropriate.',
    lifespanGrowthSourcing: 'Maximum recorded size 250 cm TL, 161 kg and 55 years. Captive lifespan and full life-cycle requirements are not suitable for a home aquarium; wild populations and fisheries are regionally managed.',
    breeding: 'Spawning occurs in ocean waters, sometimes in areas temporarily isolated from the open sea. Transparent leptocephalus larvae migrate into estuaries. FishBase notes some populations may complete their life cycle in freshwater lakes. No routine home-aquarium breeding protocol exists.',
    communitySuitability: { verdict: 'No', reason: 'An anadromous, air-breathing fish that can reach 2.5 m, 161 kg and 55 years. It is not a home aquarium species, despite its freshwater and brackish life-stage use.' },
    southAfricaLegal: legal,
    unresolved: ['Confirm current IUCN status and regional management measures.', 'Detailed migratory timing and spawning locations vary regionally.', 'No domestic aquarium footprint, group or life-support requirements are appropriate.', 'Verify any import, trade or public-aquarium permits in South Africa.'],
    sources: [
      { label: 'FishBase Field Guide — Atlantic Tarpon', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=780&genusname=Megalops&speciesname=atlanticus' },
      { label: 'FishBase species summary — Atlantic Tarpon', url: 'https://www.fishbase.org/summary/1079' },
      { label: 'Wikimedia Commons — Atlantic Tarpon photograph', url: 'https://commons.wikimedia.org/wiki/File:Atlantic_Tarpon_Megalops_Atlanticus_(251803267).jpeg' }
    ]
  }, feeding('Fish and crustaceans are documented natural prey. Captive diet planning is not applicable to a home aquarium.', 'Active predator and surface breather; never obstruct surface access.', 'Small fish and crustaceans are prey. No home community arrangement is suitable.')),
  'omobranchus-zebra': profile({
    id: 'omobranchus-zebra', reviewedOn: '2026-12-29',
    identification: 'Zebra Blenny — Omobranchus zebra (Bleeker, 1868), family Blenniidae. Also called Zebra Oyster-blenny. Distinguish it from O. ferox and O. punctatus; close-congener photographs must remain explicitly labelled as lookalikes.',
    adultSizeAndFootprint: 'FishBase reports a maximum of 6 cm standard length. A species-specific minimum aquarium footprint is not established. The small adult size does not remove the need for stable brackish/marine conditions and suitable crevices.',
    originAndHabitat: 'Indo-West Pacific, including India, Malaysia, Indonesia, Singapore and the Philippines. Adults are reported from mangroves and brackish waters; Singapore observations describe fish sheltering in rotting mangrove timber exposed at low tide.',
    waterAndStability: 'FishBase lists brackish and marine environments. A freshwater phase is not established as a routine captive requirement. Aquarist Atlas and aquarium-trade notes differ on salinity presentation; do not prescribe a universal SG. The Atlas page reports one aquarist recommendation around 5 g/L marine salt, which is a source-specific practice, not a validated species-wide target.',
    flowOxygenSubstrate: 'Provide stable, well-oxygenated brackish/marine water with abundant small crevices, oyster-shell-like hard structure or mangrove-root shelter. Avoid sharp edges and provide resting places close to the bottom.',
    socialBehaviour: 'Oviparous with distinct pairing reported. The Singapore field record found individuals sheltering in timber crevices; territorial thresholds and group size in captivity remain uncertain. Observe pairs and provide multiple refuges.',
    dietAndHealth: 'Small blennies are generally micro-predators, but a complete species-specific captive diet and feeding trial were not verified. Offer suitably small marine invertebrate foods and quality prepared foods only after confirming acceptance.',
    lifespanGrowthSourcing: 'Maximum reported size 6 cm SL. Captive lifespan, growth curve, reliable captive-bred supply and long-term aquarium survival data are not established.',
    breeding: 'Oviparous. Eggs are demersal and adhesive, attached to substrate by a filamentous adhesive pad or pedestal. Larvae are planktonic and occur in shallow coastal water. No reliable home-aquarium incubation duration or fry first-food schedule was verified.',
    communitySuitability: { verdict: 'Conditional', reason: 'A small brackish/marine blenny that may suit a mature specialist aquarium with crevices and appropriately sized foods, but salinity, group compatibility and captive diet are poorly documented. Avoid assuming it is a freshwater fish or a beginner species.' },
    southAfricaLegal: legal,
    unresolved: ['Confirm captive salinity range and reconcile source-specific salt recommendations.', 'Establish suitable aquarium footprint, group size and territorial behaviour.', 'Verify a complete diet and acceptance of prepared foods.', 'Document egg incubation and larval rearing timing.', 'Confirm captive-bred availability and South African import status.'],
    sources: [
      { label: 'FishBase Field Guide — Zebra Blenny', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Omobranchus&SpeciesName=zebra&print=&sps=' },
      { label: 'FishBase species summary — Omobranchus zebra', url: 'https://fishbase.org/summary/25046' },
      { label: 'Singapore Biodiversity Records — Blennies in mangrove tree stumps exposed at low tide', url: 'https://lkcnhm.nus.edu.sg/app/uploads/2017/06/sbr2017-158-159.pdf' },
      { label: 'Aquarist Atlas — Zebra Blenny', url: 'https://www.aquaristatlas.com/oddballs/omobranchus-zebra/' }
    ]
  }, feeding('Small marine invertebrate foods and suitable micro-prey are a cautious starting point; complete captive nutritional requirements and prepared-food acceptance need verification.', 'Small bottom-associated blenny; offer appropriately small foods near sheltered crevices and observe actual intake.', 'No reliable minimum group size or community feeding protocol is established; provide multiple feeding/refuge points and avoid larger predators.')),
  'platycephalus-indicus': profile({
    id: 'platycephalus-indicus', reviewedOn: '2026-12-29',
    identification: 'Bartail Flathead — Platycephalus indicus (Linnaeus, 1758), family Platycephalidae. A large bottom-dwelling flathead with a strongly flattened head and banded caudal fin.',
    adultSizeAndFootprint: 'FishBase records up to 100 cm total length, a common length around 60 cm and up to 3.5 kg. A typical adult is still far too large for a home aquarium; no realistic domestic minimum footprint is appropriate.',
    originAndHabitat: 'Indo-West Pacific, from the Red Sea and East Africa to the Philippines, southern Japan and Korea, and northern Australia. Marine and brackish, bottom-associated; estuaries and shallow coastal habitats are used by juveniles, but the species is not a freshwater aquarium fish.',
    waterAndStability: 'FishBase lists brackish and marine environments. Do not add a Freshwater tag solely because juveniles may enter river mouths or low-salinity estuaries. Captive salinity, temperature, pH and hardness ranges are not established for a home aquarium.',
    flowOxygenSubstrate: 'Bottom-dwelling ambush predator associated with sandy and muddy substrate. It needs a broad unobstructed floor, stable oxygenation and robust filtration. Adult footprint exceeds ordinary domestic aquariums.',
    socialBehaviour: 'Solitary or ambush-feeding behaviour is typical of flatheads; exact conspecific tolerance in captivity is not established. Small tankmates are prey.',
    dietAndHealth: 'Carnivorous ambush predator feeding on fishes and crustaceans. Do not mix with small fish or shrimp. Species-specific prepared-food acceptance and complete captive diet were not verified.',
    lifespanGrowthSourcing: 'Maximum reported size 100 cm TL and 3.5 kg. Captive lifespan and growth curve are not established. Fisheries and market supply should not be assumed to be captive-bred.',
    breeding: 'Species-specific captive spawning and larval-rearing protocols were not verified. Do not substitute general flatfish reproductive biology for a documented P. indicus breeding account.',
    communitySuitability: { verdict: 'No', reason: 'A large marine/brackish ambush predator reaching about 1 m. Its adult size, prey risk and bottom-area needs make it unsuitable for ordinary home aquariums.' },
    southAfricaLegal: legal,
    unresolved: ['Confirm adult size variation across the broad Indo-West Pacific range.', 'Verify life-stage-specific salinity use and any freshwater incursions.', 'No domestic adult footprint or captive community compatibility is appropriate.', 'Verify captive lifespan, diet and breeding records.', 'Check South African import, trade and food-fish restrictions.'],
    sources: [
      { label: 'FishBase Field Guide — Bartail Flathead', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=344&genusname=Platycephalus&speciesname=indicus' },
      { label: 'FishBase — Platycephalus indicus', url: 'https://www.fishbase.org/summary/Platycephalus-indicus' },
      { label: 'Wikimedia Commons — Bartail Flathead photograph', url: 'https://commons.wikimedia.org/wiki/File:Platycephalus_indicus_mangaluru.jpg' }
    ]
  }, feeding('Fish and crustaceans are the expected prey for a large flathead predator; exact captive diet balance is not established.', 'Ambushes from the bottom; provide appropriate meaty foods only in a specialist facility.', 'Small fish and crustaceans are prey. Not suitable for a community aquarium.')),
  'gymnothorax-polyuranodon': profile({
    id: 'gymnothorax-polyuranodon', reviewedOn: '2026-12-29',
    identification: 'Freshwater Moray — Gymnothorax polyuranodon (Bleeker, 1854), family Muraenidae. Also called Manytoothed Moray or Spotted Freshwater Moray. It is a true moray eel, not a freshwater eel of the family Anguillidae.',
    adultSizeAndFootprint: 'FishBase reports up to 150 cm total length. The Australian Museum records photographed aquarium specimens of 650–735 mm TL and says the species grows to at least 90 cm. A very large, escape-proof specialist aquarium is required; no domestic minimum is validated.',
    originAndHabitat: 'Indo-West Pacific, including Sri Lanka, Indonesia, Borneo, New Guinea, Philippines, Fiji, Australia and nearby islands. Found in freshwater streams, estuaries and some marine records, often within 20–30 km of the sea. A field study found 81% of 36 Australian Wet Tropics records in freshwater streams; adults and juveniles occupied fresh and mildly brackish water (salinity below 5), with no nearshore marine observations.',
    waterAndStability: 'FishBase lists freshwater, brackish and marine records, but Ebner et al. (2011) show the adult phase is primarily freshwater and mildly brackish in the Australian Wet Tropics. The single marine-salinity record was an estuarine elver. Retain Freshwater + Brackish for the main habitat directory; do not use the isolated elver record as a general marine-aquarium recommendation.',
    flowOxygenSubstrate: 'Uses freshwater pools and lower streams, often with large boulders, as well as estuarine reaches. Provide secure rockwork, large smooth retreats, excellent filtration and an escape-proof lid. It must be able to extend and turn without compression.',
    socialBehaviour: 'A nocturnal predator. Captive social compatibility and conspecific group size are not established. Morays may bite defensively and should not be hand-fed or handled.',
    dietAndHealth: 'Nocturnal predator feeding on fishes and invertebrates including crabs, shrimps and octopuses. FishBase records reports of ciguatera poisoning in this species; this is a human food-safety warning, not an aquarium disease diagnosis.',
    lifespanGrowthSourcing: 'Maximum size 150 cm TL. Captive lifespan and growth rate are not established. The species is uncommon and often misidentified in trade; verify identity and provenance. South African legal and import status is unverified.',
    breeding: 'The complete life cycle and reproductive ecology remain unresolved. An estuarine elver record suggests a possible marine larval phase, but no reliable captive spawning, egg incubation or fry-rearing protocol was verified.',
    communitySuitability: { verdict: 'No', reason: 'A potentially 1.5 m nocturnal predator requiring secure large retreats and capable of eating fish and crustaceans. It is not suitable for ordinary community aquariums or small tanks; never handle or hand-feed it.' },
    southAfricaLegal: legal,
    unresolved: ['Resolve full life-cycle movements and possible marine larval phase.', 'Confirm captive water stability, temperature and chemistry requirements.', 'Establish realistic specialist aquarium footprint and escape-proof enclosure design.', 'Document captive feeding and long-term health outcomes.', 'Find reliable captive breeding and larval rearing evidence.', 'Verify South African import and possession requirements.'],
    sources: [
      { label: 'FishBase Field Guide — Freshwater Moray', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=598&genusname=Gymnothorax&speciesname=polyuranodon' },
      { label: 'Australian Museum — Freshwater Moray', url: 'https://australian.museum/learn/animals/fishes/freshwater-moray-gymnothorax-polyuranodon-bleeker-1853/' },
      { label: 'Ebner et al. 2011 — Is the elusive Gymnothorax polyuranodon really a freshwater moray?', url: 'https://pubmed.ncbi.nlm.nih.gov/21722111/' },
      { label: 'Fishes of Australia — Gymnothorax polyuranodon', url: 'https://fishesofaustralia.net.au/Home/species/3814' }
    ]
  }, feeding('Fishes and a variety of invertebrates including crabs, shrimps and octopuses are documented prey. Offer varied appropriate marine/freshwater carnivore foods only under specialist care.', 'Nocturnal predator; use feeding tongs from a safe distance and never hand-feed or handle the eel.', 'Fish and ornamental crustaceans may be eaten. No ordinary community compatibility is supported.'))
};
