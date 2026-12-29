import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'status'>;

const feeding = (foods: string, method: string, access: string) => [
  'Adult feeding frequency: No species-specific captive schedule was verified; use a modest observed meal as a starting point only and adjust to body condition and water quality.',
  'Juvenile feeding frequency: No species-specific schedule was verified; offer appropriately sized food often enough to support growth while avoiding persistent leftovers.',
  'Fry feeding frequency: A species-specific first-food and feeding-interval protocol was not verified; do not copy a related species schedule.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured captive ration is established; observe consumption and body condition rather than estimating from wild diet.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten food promptly and prevent organic waste accumulating in the substrate.',
  'Signs of underfeeding: Progressive thinning, poor growth, reduced condition or repeated failure to reach food; also assess illness and competition.',
  'Signs of overfeeding: Persistent leftovers, bloating where relevant, excess waste or deteriorating water quality.'
];

const profile = (p: Draft, feed: string[]): FishResearchProfile => ({
  ...p,
  status: 'research-incomplete',
  appliedResearchNotes: [
    { section: '1. Fish identification', notes: [p.identification, p.originAndHabitat] },
    { section: '2. Physical characteristics', notes: [p.adultSizeAndFootprint] },
    { section: '3. Aquarium size and environment', notes: [p.flowOxygenSubstrate] },
    { section: '4. Water parameters', notes: [p.waterAndStability] },
    { section: '5. Substrate and aquarium layout', notes: [p.flowOxygenSubstrate] },
    { section: '6. Feeding and nutrition', notes: [p.dietAndHealth, ...feed] },
    { section: '7. Behaviour and temperament', notes: [p.socialBehaviour] },
    { section: '8. Tankmates and compatibility', notes: [p.communitySuitability.reason] },
    { section: '9. Breeding and reproduction', notes: [p.breeding] },
    { section: '10. Health and common problems', notes: ['Species-specific captive disease patterns and medication sensitivities are not sufficiently established. Quarantine responsibly sourced fish and maintain stable, well-filtered water.'] },
    { section: '11. Special considerations', notes: [p.southAfricaLegal] },
    { section: '12. Overall care assessment', notes: ['Research-incomplete educational record; not a completed care profile or stocking approval.', p.communitySuitability.reason] }
  ]
});

const legal = 'Current South African import, possession, collection, transport and trade requirements have not been verified against official schedules. Check current requirements before acquisition or movement; never release aquarium fish.';
const noImage = 'No exact-identity image with verified AA reuse permission has been cleared for this profile.';

export const BRACKISH_FISH_RESEARCH_BATCH_15: Record<string, FishResearchProfile> = {
  'dawkinsia-filamentosa': profile({
    id: 'dawkinsia-filamentosa', reviewedOn: '2026-12-29',
    identification: 'Filament barb / Blackspot barb — Dawkinsia filamentosa (Valenciennes, 1844), family Cyprinidae. Adult males develop elongated dorsal-fin rays; do not identify juveniles from the male filament character alone.',
    adultSizeAndFootprint: 'FishBase reports up to 18 cm total length. Seriously Fish recommends a base of at least 120 × 45 cm for long-term care. This is a substantial, active barb rather than a small community fish.',
    originAndHabitat: 'Native to India. Reported from clear streams, lakes and ponds, and also lowland rivers, reservoirs, marshes and some estuarine habitats. Freshwater is the supported primary aquarium environment; an estuary record is not proof of a routine brackish aquarium requirement.',
    waterAndStability: 'FishBase reports a broad natural pH and hardness context, but these figures are not a validated captive target range. No species-specific aquarium salinity target was established. Keep freshwater conditions stable and do not add salt solely because brackish occurrence is recorded.',
    flowOxygenSubstrate: 'Specialist aquarium guidance recommends a river-like layout with water-worn rock, sand, fine gravel, high dissolved oxygen and moderate movement. It is intolerant of accumulated organic pollution.',
    socialBehaviour: 'A large, active barb. A reliable species-specific minimum shoal size and conspecific aggression threshold were not established in the sources reviewed; do not invent a group number.',
    dietAndHealth: 'Species-specific wild diet proportions and a complete captive nutritional study were not verified. A varied omnivore diet is a provisional husbandry approach, not a species-specific research result.',
    lifespanGrowthSourcing: 'Maximum reported length is about 18 cm TL. Captive lifespan, growth curve, current South African availability and captive-bred proportions remain unverified.',
    breeding: 'Species-specific aquarium spawning, egg count, incubation and fry first-food details were not verified in the sources reviewed.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for a large, mature freshwater aquarium with the substantial footprint and high water quality this active fish requires. It is not suitable for small community tanks; compatibility with smaller tankmates needs individual assessment.' },
    southAfricaLegal: legal,
    unresolved: ['Verify species-specific aquarium temperature, pH and hardness targets.', 'Confirm practical group size and adult footprint beyond the specialist minimum base.', 'Research captive diet proportions, lifespan and medication sensitivities.', 'Verify aquarium breeding, eggs, incubation and fry first foods.', 'Confirm current South African import and trade requirements.', noImage],
    sources: [
      { label: 'FishBase — Dawkinsia filamentosa', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=344&genusname=Dawkinsia&speciesname=filamentosa' },
      { label: 'Seriously Fish — Dawkinsia filamentosa', url: 'https://www.seriouslyfish.com/species/dawkinsia-filamentosa/' }
    ]
  }, feeding('A varied omnivore diet is a provisional captive approach; species-specific food proportions were not established.', 'Feed across open swimming space and observe all fish; do not assume a fast-moving shoal has eaten evenly.', 'Use only robust, similarly sized tankmates after checking adult size and behaviour; smaller fish may be stressed or outcompeted.')),

  'brachygobius-sp': profile({
    id: 'brachygobius-sp', reviewedOn: '2026-12-29',
    identification: 'Bumblebee goby — Brachygobius sp. This is a genus-level, unidentified catalogue label, not a confirmed species. Trade fish sold under “bumblebee goby” can represent different Brachygobius species; species-specific care must not be assigned until diagnostic identity and source locality are established.',
    adultSizeAndFootprint: 'Unknown because the record is not identified to species. Do not copy the adult size or aquarium minimum of B. doriae, B. sabanus, B. nunus or another congener.',
    originAndHabitat: 'Unknown for this unidentified record. Different Brachygobius species and populations occur in different freshwater, brackish, coastal and peat-swamp habitats.',
    waterAndStability: 'No water chemistry or salinity target can be assigned to an unidentified Brachygobius. Do not prescribe a generic salinity recipe for the genus.',
    flowOxygenSubstrate: 'Species-specific habitat, substrate, flow, oxygen and aquarium footprint are unknown until the fish is identified.',
    socialBehaviour: 'Group size, territoriality and feeding competition vary between species and populations; no species-level conclusion is safe for this record.',
    dietAndHealth: 'A species-specific diet cannot be assigned. Some bumblebee gobies are micropredators and may reject dry foods, but this must not be assumed for an unidentified fish.',
    lifespanGrowthSourcing: 'Identity, adult size, captive lifespan, growth and sourcing are unverified.',
    breeding: 'No species-specific breeding pattern, egg care, parental care or fry first-food schedule can be assigned.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Identity is unresolved at genus level. Do not use this placeholder for compatibility, stocking or salinity advice. Confirm the species and source population first.' },
    southAfricaLegal: legal,
    unresolved: ['Identify the fish to accepted species using diagnostic features and provenance.', 'Confirm whether this is a duplicate trade label for an existing Brachygobius species.', 'Do not infer water type, aquarium size, diet, breeding or compatibility from the genus name.', noImage],
    sources: [
      { label: 'Seriously Fish — Brachygobius doriae (congener comparison; not an identification for this record)', url: 'https://www.seriouslyfish.com/species/brachygobius-doriae' },
      { label: 'Seriously Fish — Brachygobius xanthomelas (trade-name misapplication and unidentified forms)', url: 'https://www.seriouslyfish.com/species/brachygobius-xanthomelas/' }
    ]
  }, feeding('Unknown until the exact species is identified; do not assume dry-food acceptance or a generic micropredator diet.', 'Unknown; observe the actual fish only after identity and safe husbandry requirements are established.', 'No tankmate advice is available for a genus-level unidentified record.')),

  'giuris-margaritacea': profile({
    id: 'giuris-margaritacea', reviewedOn: '2026-12-29',
    identification: 'Snakehead gudgeon — Giuris margaritaceus (Valenciennes, 1837), family Eleotridae. The register spelling “Giuris margaritacea” is corrected to the FishBase-used species spelling; retain the former spelling as a search alias, not a second fish.',
    adultSizeAndFootprint: 'FishBase reports up to 31.2 cm total length. No defensible home-aquarium minimum footprint was found; adult size and predatory behaviour make small community systems unsuitable.',
    originAndHabitat: 'Indo-Pacific distribution. Adults are recorded in freshwater rivers, swamps, coastal streams and floodplains, including estuaries and inshore habitats. A pelagic larval phase occurs in marine water; adult records are predominantly freshwater.',
    waterAndStability: 'FishBase reports tropical conditions around 20–30°C and freshwater/brackish/marine occurrence at the species level. The marine larval phase is not an adult marine aquarium requirement. No captive salinity transition or full pH/GH/KH/TDS target was verified.',
    flowOxygenSubstrate: 'Wild habitats include muddy bottoms, dense aquatic vegetation and undercut banks. Provide substantial floor area, cover and strong filtration if maintained in an appropriately large specialist freshwater system; exact captive footprint is unresolved.',
    socialBehaviour: 'A large sleeper/gudgeon with likely predatory risk to smaller fish. Species-specific conspecific group requirements and aggression thresholds were not established.',
    dietAndHealth: 'FishBase reports aquatic insects and nymphs as main foods, with smaller amounts of algae, aquatic plants and small crustaceans. Captive nutritional balance and feeding frequency remain unverified.',
    lifespanGrowthSourcing: 'Maximum reported size is about 31.2 cm TL. Captive lifespan, aquarium growth and responsible captive-bred availability are unknown.',
    breeding: 'Oviparous plant spawner. The reviewed sources do not establish aquarium egg counts, incubation, parental care or a reliable fry-rearing protocol.',
    communitySuitability: { verdict: 'No', reason: 'Adult size and predatory risk make it unsuitable for routine community aquariums or small tankmates. A large specialist setup would require a separately validated care plan.' },
    southAfricaLegal: legal,
    unresolved: ['Confirm accepted taxonomic spelling and all synonyms with a nomenclatural authority.', 'Establish adult aquarium footprint, diet balance and captive lifespan.', 'Verify captive breeding, egg care and fry first foods.', 'Confirm current South African import and trade requirements.', noImage],
    sources: [
      { label: 'FishBase — Giuris margaritaceus', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Giuris&SpeciesName=margaritaceus' },
      { label: 'FishBase — Giuris margaritaceus biology and size', url: 'https://www.fishbase.se/summary/61527' }
    ]
  }, feeding('Aquatic insects and nymphs are the main documented foods; small crustaceans and some plant material are also recorded. Captive diet balance is unverified.', 'Offer appropriately sized sinking and water-column foods only after confirming each fish feeds; predatory feeding behaviour is a risk to small tankmates.', 'Do not house with small fish or vulnerable invertebrates; avoid competition that prevents the gudgeon from feeding.')),

  'epiplatys-annulatus': profile({
    id: 'epiplatys-annulatus', reviewedOn: '2026-12-29',
    identification: 'Clown killifish — Epiplatys annulatus. Some sources use the combination Pseudepiplatys annulatus; keep one catalogue identity and retain the alternate combination for search. Confirm current accepted genus placement before any future taxonomic migration.',
    adultSizeAndFootprint: 'Seriously Fish reports about 35 mm standard length and a recommended base of 45 × 30 cm. Males are more colourful and develop extended fins; females are smaller and less colourful.',
    originAndHabitat: 'West Africa, including Guinea, Sierra Leone and Liberia. Inhabits lowland swamps, slow streams and small rivers among marginal and aquatic vegetation. Most habitats are freshwater, although slightly brackish localities are reported.',
    waterAndStability: 'Freshwater is the primary aquarium environment. Slightly brackish natural localities do not establish a general brackish captive requirement. Specialist guidance describes warm, soft, acidic water, but a complete validated species-specific range for all populations was not established in this review.',
    flowOxygenSubstrate: 'A mature, densely planted, low-flow aquarium with floating cover, fine substrate and leaf litter is recommended. A secure lid is important for a small surface-oriented killifish.',
    socialBehaviour: 'Relatively gregarious; specialist guidance recommends acquiring around 8–10 fish. Males are more colourful and may display to one another; keep enough cover and observe feeding access.',
    dietAndHealth: 'Small live foods are readily documented in specialist care, including appropriately sized micro-prey. Some fish accept prepared foods, but acceptance should be confirmed rather than assumed.',
    lifespanGrowthSourcing: 'Adult size is around 35 mm SL. Captive lifespan and growth rate were not established in the reviewed sources; preserve locality information where known to avoid mixing distinct populations indiscriminately.',
    breeding: 'Egg-scattering species that deposits eggs among fine plants, moss or spawning mops. Specialist guidance reports incubation around 9–12 days at 24–25°C. Fry initially need microscopic foods such as rotifers before accepting Artemia nauplii; older fry may eat younger fry.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only with very small, peaceful tankmates that share its freshwater conditions and do not outcompete it. A species-focused planted aquarium is safer; larger fish and egg-eating invertebrates threaten adults or eggs.' },
    southAfricaLegal: legal,
    unresolved: ['Confirm current accepted genus placement against a taxonomic authority.', 'Verify full captive temperature, pH and hardness ranges for different source populations.', 'Confirm prepared-food acceptance, lifespan and medication sensitivities.', 'Check current South African import and trade requirements.', noImage],
    sources: [
      { label: 'Seriously Fish — Epiplatys annulatus', url: 'https://www.seriouslyfish.com/species/epiplatys-annulatus' },
      { label: 'Practical Fishkeeping — Clown killifish care and breeding', url: 'https://www.practicalfishkeeping.co.uk/features/clown-killifish-a-tiny-jewel-for-planted-nano-tanks/' },
      { label: 'Tropical Freshwater Fish — Pseudepiplatys annulatus nomenclature and care', url: 'https://tropicalfreshwaterfish.com/species/Pseudepiplatys_annulatus.html' }
    ]
  }, feeding('Small live foods and appropriately sized frozen foods; specialist guidance reports that fry need rotifers initially and later accept Artemia nauplii. Prepared-food acceptance varies.', 'Feed near the surface among floating plants and observe each fish; use fine foods small enough for the mouth.', 'Avoid fast, large or aggressive tankmates. Small shrimp and snails may consume eggs; do not use them in a breeding setup.')),

  'cyprinus-carpio': profile({
    id: 'cyprinus-carpio', reviewedOn: '2026-12-29',
    identification: 'Common carp — Cyprinus carpio Linnaeus, 1758, family Cyprinidae. Koi and ornamental carp are domesticated forms/strains of this species, not separate wild species records.',
    adultSizeAndFootprint: 'FishBase reports up to 129 cm total length, up to 40 kg and a reported age up to 38 years. Aquarium guidance in FishBase cites a system longer than 200 cm and groups of five or more, and explicitly says it is not recommended for home aquariums.',
    originAndHabitat: 'Native wild stocks are associated with rivers draining to the Black, Caspian and Aral Sea basins; the species has been introduced widely. It inhabits large, slow-flowing or still lowland rivers and vegetated lakes, and can occur in freshwater and brackish environments.',
    waterAndStability: 'FishBase reports a broad environmental pH/hardness context and freshwater/brackish occurrence. These are not a species-specific home-aquarium target or a reason to maintain carp in brackish water. Freshwater/pond systems are the appropriate primary context.',
    flowOxygenSubstrate: 'Large water bodies with slow or standing water and soft bottoms are documented. Adult size, biomass, waste production and swimming needs require pond-scale or exceptional systems, not a routine indoor aquarium.',
    socialBehaviour: 'FishBase aquarium guidance suggests groups of five or more, but the required space makes this a pond or very large-system commitment. Do not infer compatibility from its hardy reputation.',
    dietAndHealth: 'Adults and juveniles consume benthic organisms and plant material; floating insects are also taken. Captive feeding should use a suitable complete carp/koi diet with monitored ration and water quality; exact individual schedules are not established here.',
    lifespanGrowthSourcing: 'Maximum reported size is 129 cm TL, maximum reported weight about 40 kg and maximum reported age 38 years. Domesticated strains and hybrids complicate ornamental trade identity; retain strain provenance where known.',
    breeding: 'Polygamous plant spawner. Females deposit large numbers of adhesive eggs on submerged vegetation in shallow, warm margins/backwaters. Tropical populations may spawn repeatedly; temperate populations are more seasonal. No parental care is established.',
    communitySuitability: { verdict: 'No', reason: 'Not recommended for home aquariums by the reviewed FishBase aquarium source. Adult size, group needs and pond-scale waste/space requirements make it unsuitable for ordinary community tanks.' },
    southAfricaLegal: legal,
    unresolved: ['Confirm current South African invasive-species and movement restrictions for common carp and ornamental koi.', 'Confirm strain-specific adult size and pond design requirements.', 'Verify medication sensitivities and long-term captive health guidance.', 'Do not treat brackish tolerance as a brackish aquarium recommendation.', noImage],
    sources: [
      { label: 'FishBase — Cyprinus carpio size and environment', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=360&genusname=Cyprinus&speciesname=carpio' },
      { label: 'FishBase — Cyprinus carpio biology and aquarium guidance', url: 'https://fishbase.org/summary/Cyprinus_carpio.html' }
    ]
  }, feeding('Benthic organisms, plant material and insects are documented foods. Use a complete carp/koi diet appropriate to pond conditions; do not infer a precise ration from wild feeding.', 'Feed at suitable points around a pond or very large system and monitor actual intake and water quality.', 'Do not place in a routine community aquarium; adult size and biomass create unacceptable predation, space and waste risks.')),

  'syngnathus-watermeyeri': profile({
    id: 'syngnathus-watermeyeri', reviewedOn: '2026-12-29',
    identification: 'River pipefish / Estuarine pipefish — Syngnathus watermeyeri Smith, 1963, family Syngnathidae. A South African estuary endemic with a very restricted known range.',
    adultSizeAndFootprint: 'FishBase reports a maximum length of about 13 cm TL. No aquarium minimum footprint has been established; the species is not an ordinary aquarium candidate.',
    originAndHabitat: 'Known from tidal-influence reaches of the Kariega, Kasouga and Bushmans estuaries in the Eastern Cape, associated with submerged aquatic vegetation, especially eelgrass Zostera capensis. It is not a general freshwater pipefish.',
    waterAndStability: 'Brackish estuarine habitat is documented. No safe captive salinity, temperature or chemistry recipe was verified. Do not infer a target from the salinity of a single estuary sample.',
    flowOxygenSubstrate: 'The species depends on submerged estuarine vegetation and sheltered low-flow habitat. Habitat degradation and altered freshwater inflows are conservation concerns; no captive habitat substitute is established.',
    socialBehaviour: 'Pipefishes are cryptic visual feeders with small home ranges. Species-specific group size and captive social compatibility are not established.',
    dietAndHealth: 'Wild feeding ecology and captive diet requirements are poorly documented. Pipefishes are specialised visual feeders; do not assume they will accept standard prepared foods.',
    lifespanGrowthSourcing: 'Listed as Endangered in the FishBase-linked 2024 assessment; older conservation material described it as Critically Endangered. It is known from a very small number of Eastern Cape estuaries, so the latest authoritative status must be checked. Population size, captive lifespan and legal sourcing are not established; do not collect or recommend purchase.',
    breeding: 'Ovoviviparous. The male carries developing embryos in a tail brood pouch. This reproductive biology is documented, but no aquarium breeding or fry-rearing protocol is established.',
    communitySuitability: { verdict: 'No', reason: 'Endangered, highly range-restricted and dependent on threatened estuarine vegetation. It must not be recommended for hobby collection, purchase or routine aquarium stocking.' },
    southAfricaLegal: 'This is an Endangered South African estuary endemic. Current statutory protection and permit requirements still require official legal verification; the profile is not permission to collect, possess, transport or trade the species.',
    unresolved: ['Verify current national and provincial legal protection and permit rules.', 'Confirm the latest extant population locations and conservation status from official sources.', 'Do not attempt hobby sourcing or collection.', 'Captive diet, water targets, lifespan and breeding protocols are not established.', noImage],
    sources: [
      { label: 'FishBase — Syngnathus watermeyeri', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=710&genusname=Syngnathus&speciesname=watermeyeri' },
      { label: 'Frontiers — Remaining populations and conservation genetics of the estuarine pipefish', url: 'https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2021.756595/full' },
      { label: 'IUCN Seahorse, Pipefish and Seadragon Specialist Group — South African syngnathid conservation', url: 'https://iucn-seahorse.squarespace.com/s/South-African-Syngnathid-legislation-document-6e2d.pdf' }
    ]
  }, feeding('Species-specific live-prey requirements are not adequately established; do not prescribe a generic prepared diet.', 'Pipefishes are visual feeders; food must be small, live and recognised by the individual. A validated captive feeding method is unavailable.', 'No community tankmates or competition advice can make collection/stocking appropriate for this Endangered endemic.')),

  'monodactylus-falciformis': profile({
    id: 'monodactylus-falciformis', reviewedOn: '2026-12-29',
    identification: 'Cape moony / Oval moony — Monodactylus falciformis Lacepède, 1801, family Monodactylidae. Distinguish from Silver moony and African moony.',
    adultSizeAndFootprint: 'FishBase reports up to 31 cm TL; the 2025 southern African monograph reports a maximum around 24 cm SL in regional waters. A home-aquarium minimum footprint was not verified.',
    originAndHabitat: 'Western Indian Ocean from the Red Sea to False Bay. Juveniles use estuaries, often in shoals among submerged vegetation; adults are usually on shallow marine reefs and seldom enter estuaries. A general aquarium source says the species can tolerate fresh and salt water, but that does not make freshwater the preferred adult environment.',
    waterAndStability: 'The species is a strong osmoregulator; a wide natural salinity tolerance is reported in the southern African monograph. Two Oceans Aquarium describes it as at home in fresh and salt water, while the regional monograph and FishBase describe juveniles using estuaries and adults mainly marine, with freshwater entry uncommon. This conflict does not justify a freshwater-primary listing or a generic captive salinity target.',
    flowOxygenSubstrate: 'Active shoaling fish of shallow coastal and estuarine waters. Adult swimming space, oxygenation and filtration needs are substantial; a species-specific home-aquarium footprint is not established.',
    socialBehaviour: 'Forms shoals, particularly as juveniles in estuaries. A validated captive group number and adult conspecific behaviour profile were not found.',
    dietAndHealth: 'Two Oceans Aquarium describes feeding on shrimp and small crabs; broader species-specific diet proportions remain incomplete. Do not assume a simple prepared-food diet is sufficient.',
    lifespanGrowthSourcing: 'Maximum reported size is 31 cm TL. Juveniles leave estuaries for marine habitat as they grow; captive lifespan, growth and responsible captive-bred supply are unknown.',
    breeding: 'Spawning occurs in the nearshore marine environment, often near estuary mouths. Southern African sources report a Western Cape breeding season around October–February; captive spawning and larval rearing are not established.',
    communitySuitability: { verdict: 'No', reason: 'A shoaling coastal fish with large adult size and a natural juvenile-estuary/adult-marine pattern. It is not suitable for ordinary freshwater or small brackish community aquariums.' },
    southAfricaLegal: legal,
    unresolved: ['Verify adult group size and realistic captive footprint.', 'Establish species-specific aquarium salinity transition and adult marine parameters.', 'Research balanced captive diet, lifespan and medication sensitivities.', 'Verify captive breeding and larval rearing requirements.', 'Confirm current South African import and trade requirements.', noImage],
    sources: [
      { label: 'SAIAB — Smithiana Monograph No. 4, Monodactylus falciformis', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=228' },
      { label: 'FishBase — Monodactylus falciformis', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=710&genusname=Monodactylus&speciesname=falciformis' },
      { label: 'Two Oceans Aquarium — Cape moony', url: 'https://www.aquarium.co.za/animals/cape-moony-oval-moony' }
    ]
  }, feeding('Shrimp and small crabs are documented foods. Captive diet balance and prepared-food acceptance need further research.', 'Offer suitable foods in the water column and observe all shoal members; do not assume a juvenile accepts the same foods as an adult.', 'Small fish and ornamental shrimp may be prey; adult salinity and size requirements make routine mixed-community advice inappropriate.')),

  'galeichthys-feliceps': profile({
    id: 'galeichthys-feliceps', reviewedOn: '2026-12-29',
    identification: 'White sea catfish / White barbel — Galeichthys feliceps Valenciennes, 1840, family Ariidae. Southern African endemic; do not confuse with other sea catfishes.',
    adultSizeAndFootprint: 'FishBase reports up to 55 cm TL; Two Oceans Aquarium describes average fish around 35 cm. No suitable home-aquarium minimum footprint is established.',
    originAndHabitat: 'Endemic from Walvis Bay, Namibia, around the southern African coast to the Mbashe River in the Eastern Cape. Adults forage in coastal marine waters; juveniles use estuaries, and adult males enter estuaries during mouth-brooding.',
    waterAndStability: 'Natural environment is brackish and marine, with estuarine use linked to reproduction and juvenile feeding. No captive salinity or aquarium chemistry target was verified.',
    flowOxygenSubstrate: 'Demersal fish of muddy and sandy coastal/estuarine bottoms, often in large shoals. Requires extensive bottom area, strong filtration and careful handling; a routine aquarium layout is not suitable.',
    socialBehaviour: 'Often forms large shoals. Captive group size and social compatibility are not established.',
    dietAndHealth: 'Adults consume benthic crustaceans, crabs, polychaetes, molluscs and fish; juveniles forage on amphipods, decapods and insect larvae in estuaries.',
    lifespanGrowthSourcing: 'Maximum reported size is 55 cm TL. Captive lifespan and growth are unknown. Dorsal and pectoral spines are venomous and can cause serious injury.',
    breeding: 'Spawns on shallow reefs. The female produces a small number of very large eggs; the male mouth-broods the developing young for approximately three to four months. Two Oceans Aquarium reports a brood of about 50 eggs.',
    communitySuitability: { verdict: 'No', reason: 'A large shoaling coastal catfish with venomous fin spines and a specialised mouth-brooding life history. It is not suitable for ordinary home aquariums or casual handling.' },
    southAfricaLegal: legal,
    unresolved: ['Verify exact adult footprint and captive group needs.', 'Establish captive salinity, temperature and chemistry targets.', 'Research captive feeding schedule, lifespan and medication sensitivities.', 'Confirm any legal restrictions on capture, transport and trade.', noImage],
    sources: [
      { label: 'FishBase — Galeichthys feliceps', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Galeichthys&SpeciesName=feliceps&pda=1&sps=' },
      { label: 'Two Oceans Aquarium — White sea catfish', url: 'https://www.aquarium.co.za/animals/white-sea-catfish' }
    ]
  }, feeding('Benthic crustaceans, polychaetes, molluscs and fish are documented prey; juveniles also take amphipods, small crustaceans and insect larvae.', 'Forages over sandy and muddy bottoms; no captive ration or prepared-food acceptance is verified.', 'Large shoaling predator with venomous spines; not appropriate for a community feeding arrangement.')),

  'chelon-richardsonii': profile({
    id: 'chelon-richardsonii', reviewedOn: '2026-12-29',
    identification: 'Southern mullet / South African mullet / Harder — Chelon richardsonii (Smith, 1846), family Mugilidae. Southern African endemic.',
    adultSizeAndFootprint: 'FishBase reports up to 40.5 cm TL. No defensible home-aquarium footprint or captive group requirement was verified.',
    originAndHabitat: 'Southern African endemic from central Angola to Port Edward, South Africa. Usually more abundant in the nearshore marine environment, but juveniles and adults also enter estuaries and lower freshwater reaches.',
    waterAndStability: 'Freshwater, brackish and marine occurrence is reported, but nearshore marine habitat is dominant. Natural estuary/freshwater records do not establish a long-term freshwater aquarium target. No captive salinity schedule was verified.',
    flowOxygenSubstrate: 'A mobile coastal schooling mullet associated with surf zones, estuaries and lower river reaches. Requires substantial swimming space, high oxygenation and effective filtration; no home-aquarium minimum is established.',
    socialBehaviour: 'Forms large shoals and makes nomadic movements, often linked to food availability. A captive minimum group size is not established.',
    dietAndHealth: 'The ORI fact sheet reports detritus, benthic diatoms, benthic invertebrates, zooplankton, epiphytes and surf-zone phytoplankton. This complex feeding ecology is difficult to reproduce in an ordinary aquarium.',
    lifespanGrowthSourcing: 'Maximum reported size is about 40.5 cm TL. Captive lifespan, growth and captive-bred availability are unknown.',
    breeding: 'Oviparous with pelagic, non-adhesive eggs. Spawning occurs in the nearshore marine environment, with Western Cape spawning in spring/summer; estuary breaching and rainfall may affect timing.',
    communitySuitability: { verdict: 'No', reason: 'A mobile schooling coastal mullet with a complex grazing/detrital diet and large adult size. It is not suitable for routine freshwater, brackish or marine home-community aquariums.' },
    southAfricaLegal: legal,
    unresolved: ['Verify adult aquarium footprint, group size and oxygen demand.', 'Establish a captive diet that reproduces the species’ varied benthic and planktonic feeding.', 'Confirm captive lifespan, growth and disease sensitivities.', 'Verify captive spawning and larval rearing.', noImage],
    sources: [
      { label: 'ORI / SAAMBR — Southern Mullet fact sheet', url: 'https://www.saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Southern-Mullet-FINAL.pdf' },
      { label: 'FishBase — Chelon richardsonii', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=024&genusname=Chelon&speciesname=richardsonii' }
    ]
  }, feeding('Detritus, benthic diatoms, benthic invertebrates, zooplankton, epiphytes and surf-zone phytoplankton are documented foods; a complete captive replacement diet is not established.', 'Feeds across benthic and planktonic resources; ordinary single-point feeding is unlikely to reproduce the natural feeding range.', 'A schooling coastal fish with large adult size; no routine community tankmate recommendation is established.')),

  'liza-tricuspidens': profile({
    id: 'liza-tricuspidens', reviewedOn: '2026-12-29',
    identification: 'Striped mullet — Liza tricuspidens (Smith, 1935), family Mugilidae. Southern African endemic. Retain this accepted combination for the existing catalogue identity pending any future genus-level taxonomic migration.',
    adultSizeAndFootprint: 'A reliable maximum adult length and home-aquarium footprint were not established in the sources reviewed. Do not invent a size or minimum tank volume.',
    originAndHabitat: 'Southern African endemic from southern Angola to Mozambique. Recorded in estuaries and coastal marine waters; detailed movement patterns remain unknown.',
    waterAndStability: 'Brackish and marine habitat is documented. No species-specific captive salinity, temperature, pH, hardness or TDS target was verified.',
    flowOxygenSubstrate: 'An estuarine/coastal mullet with an algae- and detritus-associated feeding ecology. Captive swimming-space, current, substrate and oxygen requirements remain unresolved.',
    socialBehaviour: 'Species-specific shoaling and captive group requirements were not established in the reviewed SANBI account.',
    dietAndHealth: 'Adults and juveniles in estuaries consume filamentous algae, macrophyte material, epiphytic diatoms and foraminiferans; marine fish also consume isopods and polychaetes.',
    lifespanGrowthSourcing: 'Captive lifespan, growth curve and aquarium sourcing are unknown. Do not infer ornamental suitability from local wild occurrence.',
    breeding: 'Oviparous. SANBI records a main KwaZulu-Natal spawning season from August to November. Captive spawning, egg incubation and larval first foods remain unverified.',
    communitySuitability: { verdict: 'No', reason: 'A coastal/estuarine mullet with unresolved adult size, captive feeding requirements and aquarium footprint. It should not be recommended for routine home aquariums.' },
    southAfricaLegal: legal,
    unresolved: ['Verify maximum adult length and adult group/space requirements.', 'Establish species-specific aquarium salinity and water chemistry.', 'Research captive diet, lifespan and medication sensitivities.', 'Verify captive reproduction and larval care.', noImage],
    sources: [
      { label: 'SANBI Biodiversity Advisor — Liza tricuspidens', url: 'https://biodiversityadvisor.sanbi.org/search/detail/78122' },
      { label: 'FishBase — Liza tricuspidens', url: 'https://biodiversityadvisor.sanbi.org/search/detail/78122' }
    ]
  }, feeding('Filamentous algae, macrophyte material, epiphytic diatoms and foraminiferans are documented estuarine foods; marine fish also consume isopods and polychaetes.', 'Feeds on a mix of attached plant/algal material and small invertebrates; a validated captive feeding method is unavailable.', 'Do not add to an ordinary community aquarium; adult size and diet requirements remain unresolved.')),

  'gerres-methueni': profile({
    id: 'gerres-methueni', reviewedOn: '2026-12-29',
    identification: 'Evenfin pursemouth — Gerres methueni Regan, 1920, family Gerreidae. Gerres rappi is reported as a junior synonym; keep one canonical species record.',
    adultSizeAndFootprint: 'The 2025 southern African monograph reports a maximum around 23 cm standard length; FishBase reports up to 30 cm total length. These measurement types must not be combined.',
    originAndHabitat: 'Western Indian Ocean, from southern Mozambique to Algoa Bay, South Africa, with reports from Madagascar. All life stages are abundant in subtropical KwaZulu-Natal estuaries; only a few subadults/adults are recorded in warm-temperate estuaries.',
    waterAndStability: 'Brackish estuarine and marine coastal habitats are documented. No captive salinity, temperature or chemistry target was verified; estuarine use is not a complete captive-care recipe.',
    flowOxygenSubstrate: 'Schools in coastal and estuarine water. Detailed aquarium current, substrate, oxygen and minimum footprint requirements remain unresolved.',
    socialBehaviour: 'Forms large shoals. Captive group size, aggression and space requirements have not been established.',
    dietAndHealth: 'Invertebrates are documented foods. Early juveniles feed mainly on copepods; larger fish use a protrusible jaw to capture prey on or just below the substrate surface.',
    lifespanGrowthSourcing: 'Maximum size is reported as about 23 cm SL in southern African waters and 30 cm TL by FishBase. Captive lifespan, growth and responsible aquarium sourcing are unknown.',
    breeding: 'Males may become sexually active from around 11 cm SL and females around 14 cm SL. Ripe adults have been recorded in summer, autumn and winter in the Kosi system; large shoals of ripe adults leave the estuary mouth before spawning. Egg/larval and captive rearing details remain unresolved.',
    communitySuitability: { verdict: 'No', reason: 'A shoaling estuarine/coastal fish with a specialised benthic feeding mechanism and unresolved captive requirements. No routine home-aquarium suitability is established.' },
    southAfricaLegal: legal,
    unresolved: ['Confirm adult footprint and group size.', 'Verify species-specific captive salinity, temperature and water chemistry.', 'Research diet proportions and prepared-food acceptance.', 'Verify egg, larval and captive breeding details.', noImage],
    sources: [
      { label: 'SAIAB — Smithiana Monograph No. 4, Gerres methueni', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=230' },
      { label: 'FishBase — Gerres methueni', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Gerres&SpeciesName=methueni&print=&sps=' },
      { label: 'SAIAB — Gerreidae feeding ecology', url: 'https://saiab.ac.za/wp-content/uploads/2024/03/Smithiana-Monograph-No.-4-updated-2024.pdf#page=167' }
    ]
  }, feeding('Invertebrates are documented foods; early juveniles mainly consume copepods, while larger fish capture benthic prey with a protrusible jaw.', 'A specialised suction-feeding mechanism is described; captive prepared-food acceptance and ration are unknown.', 'A shoaling estuarine/coastal fish; no safe home-community feeding or tankmate arrangement is established.')),

  'pomadasys-commersonnii': profile({
    id: 'pomadasys-commersonnii', reviewedOn: '2026-12-29',
    identification: 'Spotted grunter — Pomadasys commersonnii (Lacepède, 1801), family Haemulidae. Small juveniles may lack the dark body spots; do not identify them by spots alone.',
    adultSizeAndFootprint: 'A reliable maximum adult length and home-aquarium footprint were not confirmed in the sources reviewed for this profile. The fish is a substantial estuarine/coastal predator; do not invent a minimum tank size.',
    originAndHabitat: 'Western Indian Ocean from India to False Bay, South Africa. Many individuals are resident within one estuary, but adults make seaward spawning migrations; juveniles use estuaries as nursery and feeding areas.',
    waterAndStability: 'Brackish estuarine and marine coastal use is documented. No captive salinity or chemistry target was verified; freshwater aquarium suitability is not established.',
    flowOxygenSubstrate: 'Uses estuarine sand and mud habitats and shallow coastal waters. Exact captive substrate, current, oxygen and footprint requirements remain unresolved.',
    socialBehaviour: 'Often resident to a particular estuary, with seaward movements associated with spawning. Captive group size and territorial behaviour have not been established.',
    dietAndHealth: 'Adults consume estuarine fish, crustaceans and molluscs. Juvenile diets include benthic amphipods, sand prawns, bivalve siphons and polychaetes; early juveniles consume zooplankton.',
    lifespanGrowthSourcing: 'Captive lifespan and aquarium growth are unknown. Do not infer suitability from the fact that juveniles are common in estuaries.',
    breeding: 'Gonochoristic. Spawning occurs in coastal waters adjacent to estuary mouths; KwaZulu-Natal spawning is reported around August–December. Eggs and larvae develop at sea before juveniles recruit to estuaries.',
    communitySuitability: { verdict: 'No', reason: 'A coastal/estuarine predator with seaward spawning migration and prey that includes fish, crustaceans and molluscs. It is not suitable for routine community aquariums.' },
    southAfricaLegal: legal,
    unresolved: ['Verify adult maximum length and practical aquarium footprint.', 'Establish captive salinity, temperature and chemistry targets.', 'Research captive diet and feeding schedule.', 'Verify egg, larval and captive breeding requirements.', noImage],
    sources: [
      { label: 'SANBI Biodiversity Advisor — Pomadasys commersonnii', url: 'https://biodiversityadvisor.sanbi.org/search/detail/78848' },
      { label: 'DFFE — Aquaculture Yearbook, spotted grunter life stages and feeding', url: 'https://www.dffe.gov.za/sites/default/files/reports/research/fisheries/aquacultureyearbook2017.pdf#page=99' },
      { label: 'Lower Breede River Conservancy — Spotted grunter and estuary dependence', url: 'https://breede-river.org/2024/06/spotted-grunter/' }
    ]
  }, feeding('Fish, crustaceans and molluscs are documented adult prey. Juveniles consume zooplankton, amphipods, sand prawns, bivalve siphons and polychaetes.', 'Feeding position and prey vary with life stage; a validated prepared-food schedule is not established.', 'Predatory diet and adult life cycle make small fish and ornamental invertebrates unsafe tankmates.')),

  'rhabdosargus-holubi': profile({
    id: 'rhabdosargus-holubi', reviewedOn: '2026-12-29',
    identification: 'Cape stumpnose — Rhabdosargus holubi (Steindachner, 1881), family Sparidae. Southern African endemic; adults show a golden midlateral band.',
    adultSizeAndFootprint: 'SANBI reports a maximum recorded length around 40–45 cm TL; FishBase reports 40 cm TL. No suitable home-aquarium minimum footprint was established.',
    originAndHabitat: 'Endemic from St Helena Bay, South Africa, to Maputo, Mozambique. Adults are primarily marine in shallow coastal water; juveniles depend on estuaries and seagrass beds as nursery habitat, then move to the marine environment as they grow.',
    waterAndStability: 'Adult marine habitat and juvenile brackish estuary use are documented. Freshwater aquarium suitability is not established. No species-specific captive salinity or chemistry target was verified.',
    flowOxygenSubstrate: 'Adults use shallow coastal sand and reef areas; juveniles are associated with estuarine seagrass beds. Captive footprint, flow and substrate needs remain unresolved.',
    socialBehaviour: 'Wild juvenile nursery use is documented; captive shoaling and conspecific behaviour have not been established.',
    dietAndHealth: 'Adults feed on echinoderms, crustaceans, molluscs, barnacles, bryozoans and polychaetes. Juveniles graze algae/seagrass surfaces but digest epiphytic diatoms and encrusting organisms.',
    lifespanGrowthSourcing: 'Maximum recorded length is about 40–45 cm TL. Captive lifespan, growth and aquarium sourcing are unknown.',
    breeding: 'Reproductive style remains unknown. Spawning is reported in nearshore marine waters, with regional seasonal windows differing between KwaZulu-Natal and the southeastern Cape.',
    communitySuitability: { verdict: 'No', reason: 'A large marine sparid with an estuary-dependent juvenile stage and complex benthic diet. It is not suitable for ordinary brackish or marine home-community aquariums.' },
    southAfricaLegal: legal,
    unresolved: ['Establish adult footprint, group needs and captive growth.', 'Verify captive salinity, temperature and chemistry targets.', 'Research a balanced captive diet and feeding behaviour.', 'Clarify reproductive mode, eggs, larval phase and captive breeding.', noImage],
    sources: [
      { label: 'SANBI Red List — Rhabdosargus holubi', url: 'https://speciesstatus.sanbi.org/taxa/detail/02926/' },
      { label: 'FishBase — Rhabdosargus holubi', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Rhabdosargus&SpeciesName=holubi&pda=1&sps=' },
      { label: 'Reef Life Survey — Cape stumpnose', url: 'https://reeflife.org/species/rhabdosargus-holubi/' }
    ]
  }, feeding('Adults consume echinoderms, crustaceans, molluscs, barnacles, bryozoans and polychaetes. Juvenile grazing involves algae/seagrass surfaces and epiphytic organisms.', 'Benthic feeding is documented; no captive prepared-food balance or ration has been verified.', 'Large adult size and juvenile nursery ecology make routine community stocking inappropriate.')),

  'acanthopagrus-berda': profile({
    id: 'acanthopagrus-berda', reviewedOn: '2026-12-29',
    identification: 'River bream / Goldsilk seabream — Acanthopagrus berda (Fabricius, 1775), family Sparidae. Western Pacific records labelled A. berda may represent A. pacificus; verify locality and diagnostic characters.',
    adultSizeAndFootprint: 'FishBase reports up to 90 cm TL, 3.2 kg and a reported age up to 14 years. No home-aquarium minimum footprint is defensible for an adult of this size.',
    originAndHabitat: 'Indian Ocean species recorded from South Africa and Mozambique through the Red Sea, Persian Gulf and India. SANBI describes it as estuarine-dependent, with juveniles in protected bays and estuaries and adults mainly in shallow coastal waters over sand and mud.',
    waterAndStability: 'Freshwater, brackish and marine occurrence tags appear in FishBase, but estuarine dependence and coastal adult habitat do not establish freshwater aquarium suitability. Treat it as a brackish/marine coastal fish for habitat context; no captive salinity target is verified.',
    flowOxygenSubstrate: 'Wild habitat includes shallow sandy and muddy coastal grounds and protected estuaries. Adult size requires exceptional swimming space and strong filtration; no practical home-aquarium design is established.',
    socialBehaviour: 'Wild juvenile estuary use is documented. Captive social structure, shoal size and aggression thresholds remain unresolved.',
    dietAndHealth: 'SANBI reports worms, molluscs, crustaceans, echinoderms and small fish as prey. It is a benthic predator/omnivore rather than a small peaceful community fish.',
    lifespanGrowthSourcing: 'Maximum reported length is 90 cm TL, maximum weight 3.2 kg and maximum reported age 14 years. Captive lifespan and ornamental sourcing are unknown.',
    breeding: 'Protandrous hermaphrodite: individuals change sex from male to female. Species-specific aquarium spawning, egg care and larval development were not verified.',
    communitySuitability: { verdict: 'No', reason: 'A large coastal/estuarine sparid reaching up to 90 cm TL, with a predatory benthic diet. It is not suitable for routine home aquariums or small community tankmates.' },
    southAfricaLegal: legal,
    unresolved: ['Confirm population-specific taxonomy and range.', 'Establish adult footprint and captive water/salinity requirements.', 'Research captive feeding, lifespan and health.', 'Verify reproductive details and larval requirements.', 'Confirm current South African import and trade requirements.', noImage],
    sources: [
      { label: 'SANBI Red List — Acanthopagrus berda', url: 'https://speciesstatus.sanbi.org/taxa/detail/2956/' },
      { label: 'FishBase — Acanthopagrus berda', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=710&genusname=Acanthopagrus&speciesname=berda' }
    ]
  }, feeding('Worms, molluscs, crustaceans, echinoderms and small fish are documented prey.', 'Benthic foraging over sandy and muddy grounds is documented; no captive ration or prepared-food schedule is established.', 'Predation risk to small fish and invertebrates is high; adult size rules out ordinary community aquariums.'))
};
